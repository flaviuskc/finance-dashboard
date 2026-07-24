import { FastifyReply, FastifyRequest } from "fastify";
import { UsersService } from "../services/users.service.js";

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  async getMe(request: FastifyRequest, reply: FastifyReply) {
    const response = await this.usersService.getMe(request.user.sub);

    return reply.status(200).send(response);
  }
}
