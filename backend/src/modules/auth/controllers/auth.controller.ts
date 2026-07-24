import { FastifyReply } from "fastify";
import { BodyRequest } from "../../../shared/types/http.js";
import { AuthService } from "../services/auth.service.js";
import { LoginInput, RegisterInput } from "../schemas/auth.schema.js";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async register(request: BodyRequest<RegisterInput>, reply: FastifyReply) {
    const response = await this.authService.register(request.body);

    return reply.status(201).send(response);
  }

  async login(request: BodyRequest<LoginInput>, reply: FastifyReply) {
    const response = await this.authService.login(request.body);

    return reply.status(200).send(response);
  }
}