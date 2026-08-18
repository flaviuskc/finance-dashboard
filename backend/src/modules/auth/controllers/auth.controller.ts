import { FastifyReply, FastifyRequest } from "fastify";
import { BodyRequest } from "../../../shared/types/http.js";
import { AuthService } from "../services/auth.service.js";
import { LoginInput, RegisterInput } from "../schemas/auth.schema.js";
import { UnauthorizedError } from "../../../shared/errors/UnauthorizedError.js";
import { REFRESH_TOKEN_COOKIE_NAME } from "../constants/auth.constants.js";
import { refreshTokenCookieOptions } from "../utils/cookie.js";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private setRefreshTokenCookie(reply: FastifyReply, refreshToken: string) {
    reply.setCookie(
      REFRESH_TOKEN_COOKIE_NAME,
      refreshToken,
      refreshTokenCookieOptions,
    );
  }

  private requireRefreshTokenCookie(request: FastifyRequest): string {
    const refreshToken = request.cookies[REFRESH_TOKEN_COOKIE_NAME];

    if (!refreshToken) {
      throw new UnauthorizedError("Invalid refresh token.");
    }

    return refreshToken;
  }

  async register(request: BodyRequest<RegisterInput>, reply: FastifyReply) {
    const { accessToken, refreshToken, user } = await this.authService.register(
      request.body,
    );

    this.setRefreshTokenCookie(reply, refreshToken);

    return reply.status(201).send({ accessToken, user });
  }

  async login(request: BodyRequest<LoginInput>, reply: FastifyReply) {
    const { accessToken, refreshToken, user } = await this.authService.login(
      request.body,
    );

    this.setRefreshTokenCookie(reply, refreshToken);

    return reply.status(200).send({ accessToken, user });
  }

  async refresh(request: FastifyRequest, reply: FastifyReply) {
    const oldRefreshToken = this.requireRefreshTokenCookie(request);

    const { accessToken, refreshToken, user } =
      await this.authService.refresh(oldRefreshToken);

    this.setRefreshTokenCookie(reply, refreshToken);

    return reply.status(200).send({ accessToken, user });
  }

  async logout(request: FastifyRequest, reply: FastifyReply) {
    const refreshToken = request.cookies[REFRESH_TOKEN_COOKIE_NAME];

    if (refreshToken) {
      await this.authService.logout(refreshToken);
    }

    reply.clearCookie(REFRESH_TOKEN_COOKIE_NAME, refreshTokenCookieOptions);

    return reply.status(204).send();
  }
}
