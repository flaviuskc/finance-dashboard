import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { AuthService } from "../services/auth.service.js";
import {
  authResponseSchema,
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
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "1 hour",
        },
      },
      schema: {
        body: registerSchema,
        response: {
          201: authResponseSchema,
        },
      },
    },
    authController.register.bind(authController),
  );

  app.post(
    "/login",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "1 minute",
        },
      },
      schema: {
        body: loginSchema,
        response: {
          200: authResponseSchema,
        },
      },
    },
    authController.login.bind(authController),
  );

  app.post(
    "/refresh",
    {
      schema: {
        response: {
          200: authResponseSchema,
        },
      },
    },
    authController.refresh.bind(authController),
  );

  app.post(
    "/logout",
    {},
    authController.logout.bind(authController),
  );
}
