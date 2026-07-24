import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { UsersController } from "../controllers/users.controller.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { UsersService } from "../services/users.service.js";
import { currentUserResponseSchema } from "../schemas/users.schema.js";

export async function usersRoutes(fastify: FastifyInstance) {
  const app = fastify.withTypeProvider<ZodTypeProvider>();
  
  const usersRepository = new UsersRepository(fastify.prisma);

  const usersService = new UsersService(
    fastify,
    usersRepository,
  );

  const usersController = new UsersController(usersService);

  app.get(
    "/me", 
    {
      preHandler: [fastify.authenticate],
      schema: {
        response: {
          200: currentUserResponseSchema,
        },
      },
    },
    usersController.getMe.bind(usersController)
  );
}