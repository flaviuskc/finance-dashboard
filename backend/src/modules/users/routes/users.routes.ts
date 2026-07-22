import { FastifyInstance } from "fastify";
import { UsersController } from "../controllers/users.controller.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { UsersService } from "../services/users.service.js";
import { currentUserSchema } from "../schemas/users.schema.js";

export async function usersRoutes(fastify: FastifyInstance) {
  const usersRepository = new UsersRepository(fastify.prisma);

  const usersService = new UsersService(
    fastify,
    usersRepository,
  );

  const usersController = new UsersController(usersService);

  fastify.get(
    "/me", 
    {
      preHandler: [fastify.authenticate],
      schema: {
        response: {
          200: currentUserSchema,
        },
      },
    },
    usersController.getMe.bind(usersController)
  );
}