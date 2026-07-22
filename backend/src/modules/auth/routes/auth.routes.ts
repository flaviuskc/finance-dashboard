import { FastifyInstance } from "fastify";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { AuthService } from "../services/auth.service.js";

export async function authRoutes(fastify: FastifyInstance) {
  const authRepository = new AuthRepository(fastify.prisma);

  const authService = new AuthService(
    fastify,
    authRepository,
  );

  const authController = new AuthController(authService);

  fastify.post(
    "/register",
    authController.register.bind(authController),
  );

  fastify.post(
    "/login",
    authController.login.bind(authController),
  );
}