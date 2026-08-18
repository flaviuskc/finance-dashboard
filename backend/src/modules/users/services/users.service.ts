import { FastifyInstance } from "fastify";
import { NotFoundError } from "../../../shared/errors/NotFoundError.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { toUserResponse } from "../mappers/users.mapper.js";

export class UsersService {
  constructor(
    private readonly fastify: FastifyInstance,
    private readonly usersRepository: UsersRepository,
  ) {}

  async getMe(userId: string) {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    return toUserResponse(user);
  }
}
