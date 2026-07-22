import { FastifyInstance } from "fastify";
import { AuthRepository } from "../repositories/auth.repository.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";
import { RegisterInput, LoginInput } from "../schemas/auth.schema.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { UnauthorizedError } from "../../../shared/errors/UnauthorizedError.js";
import { AuthResponse, AuthUser } from "../types/auth.types.js";

export class AuthService {
  constructor(
    private readonly fastify: FastifyInstance,
    private readonly authRepository: AuthRepository,
  ) {}

  private async createAuthResponse(user: AuthUser): Promise<AuthResponse> {
    const accessToken = await this.fastify.jwt.sign({
      sub: user.id,
      email: user.email,
      iat: user.iat,
      exp: user.exp,
    });

    return {
      accessToken,
      user,
    };
  }

  async register(data: RegisterInput) {
    const existingUser = await this.authRepository.findUserByEmail(data.email);

    if (existingUser) {
      throw new ConflictError("Email is already registered.");
    }

    const passwordHash = await hashPassword(data.password);

    const user = await this.authRepository.createUser({
      name: data.name,
      email: data.email,
      passwordHash,
    });

    return this.createAuthResponse(user);
  }

  async login(data: LoginInput) {
    const user = await this.authRepository.findUserByEmail(data.email);

    if (!user) {
      throw new UnauthorizedError("Invalid credentials.");
    }

    const isPasswordValid = await verifyPassword(
      data.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid credentials.");
    }

    return this.createAuthResponse(user);
  }
}
