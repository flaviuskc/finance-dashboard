import { randomUUID } from "node:crypto";
import { FastifyInstance } from "fastify";
import { AuthRepository } from "../repositories/auth.repository.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";
import { RegisterInput, LoginInput } from "../schemas/auth.schema.js";
import { hashValue, verifyValue } from "../utils/password.js";
import { hashToken } from "../utils/token.js";
import { UnauthorizedError } from "../../../shared/errors/UnauthorizedError.js";
import { AuthResponse, AuthUser } from "../types/auth.types.js";

import {
  ACCESS_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_DAYS,
} from "../constants/auth.constants.js";
import { JwtPayload } from "../types/jwt.types.js";
import { toUserResponse } from "../mappers/user.mapper.js";

export class AuthService {
  constructor(
    private readonly fastify: FastifyInstance,
    private readonly authRepository: AuthRepository,
  ) {}

  private getRefreshTokenExpiration(): Date {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_DAYS);

    return expiresAt;
  }

  private async createRefreshToken(user: AuthUser): Promise<string> {
    const refreshToken = await this.generateRefreshToken(user);
    const hashedToken = hashToken(refreshToken);

    const expiresAt = this.getRefreshTokenExpiration();

    await this.authRepository.createRefreshToken({
      userId: user.id,
      hashedToken,
      expiresAt,
    });

    return refreshToken;
  }

  private async authenticateUser(user: AuthUser): Promise<AuthResponse> {
    const accessToken = await this.generateAccessToken(user);
    const refreshToken = await this.createRefreshToken(user);

    return {
      accessToken,
      refreshToken,
      user,
    };
  }

  private async generateAccessToken(user: AuthUser): Promise<string> {
    return this.fastify.jwt.sign(
      {
        sub: user.id,
      },
      {
        expiresIn: ACCESS_TOKEN_EXPIRES_IN,
      },
    );
  }

  private async generateRefreshToken(user: AuthUser): Promise<string> {
    return this.fastify.jwt.sign(
      {
        sub: user.id,
        jti: randomUUID(),
      },
      {
        expiresIn: REFRESH_TOKEN_EXPIRES_IN,
      },
    );
  }

  async register(data: RegisterInput) {
    const existingUser = await this.authRepository.findUserByEmail(data.email);

    if (existingUser) {
      throw new ConflictError("Email is already registered.");
    }

    const passwordHash = await hashValue(data.password);

    const user = await this.authRepository.createUser({
      name: data.name,
      email: data.email,
      passwordHash,
    });

    return this.authenticateUser(toUserResponse(user));
  }

  async login(data: LoginInput) {
    const user = await this.authRepository.findUserByEmail(data.email);

    if (!user) {
      throw new UnauthorizedError("Invalid credentials.");
    }

    const isPasswordValid = await verifyValue(data.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid credentials.");
    }

    return this.authenticateUser(toUserResponse(user));
  }

  async refresh(refreshToken: string): Promise<AuthResponse> {
    let payload: JwtPayload;

    try {
      payload = await this.fastify.jwt.verify<JwtPayload>(refreshToken);
    } catch {
      throw new UnauthorizedError("Invalid refresh token.");
    }

    const userId = payload.sub;

    const hashedToken = hashToken(refreshToken);
    const storedToken =
      await this.authRepository.findRefreshTokenByHash(hashedToken);

    if (
      !storedToken ||
      storedToken.userId !== userId ||
      storedToken.expiresAt < new Date()
    ) {
      throw new UnauthorizedError("Invalid refresh token.");
    }

    const wasRotated = await this.authRepository.deleteRefreshToken(
      storedToken.id,
    );

    if (!wasRotated) {
      throw new UnauthorizedError("Invalid refresh token.");
    }

    const user = await this.authRepository.findById(userId);

    if (!user) {
      throw new UnauthorizedError("Invalid refresh token.");
    }

    return this.authenticateUser(toUserResponse(user));
  }

  async logout(refreshToken: string): Promise<void> {
    const hashedToken = hashToken(refreshToken);
    const storedToken =
      await this.authRepository.findRefreshTokenByHash(hashedToken);

    if (storedToken) {
      await this.authRepository.deleteRefreshToken(storedToken.id);
    }
  }
}
