import { FastifyReply, FastifyRequest } from "fastify";
import { registerSchema, loginSchema } from "../schemas/auth.schema.js";
import { AuthService } from "../services/auth.service.js";
import { BadRequestError } from "../../../shared/errors/BadRequestError.js";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async register(request: FastifyRequest, reply: FastifyReply) {
    const result = registerSchema.safeParse(request.body);

    if (!result.success) {
      throw new BadRequestError(result.error.message);
    }

    const response = await this.authService.register(result.data);

    return reply.status(201).send(response);
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    const result = loginSchema.safeParse(request.body);

    if (!result.success) {
      throw new BadRequestError(result.error.message);
    }

    const response = await this.authService.login(result.data);

    return reply.status(200).send(response);
  }
}