import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { AuthService } from "../services/auth.service.js";
import {
  loginSchema,
  registerSchema,
} from "../schemas/auth.schema.js";

export async function authRoutes(fastify: FastifyInstance) {
  const app = fastify.withTypeProvider<ZodTypeProvider>();

  const authRepository = new AuthRepository(fastify.prisma);

  const authService = new AuthService(
    fastify,
    authRepository,
  );

  const authController = new AuthController(authService);

  app.post(
    "/register",
    {
      schema: {
        body: registerSchema,
      },
    },
    authController.register.bind(authController),
  );

  app.post(
    "/login",
    {
      schema: {
        body: loginSchema,
      },
    },
    authController.login.bind(authController),
  );
}