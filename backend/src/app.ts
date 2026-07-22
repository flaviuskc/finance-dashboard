import Fastify from "fastify";
import { validatorPlugin } from "./plugins/validator.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { registerErrorHandler } from "./shared/errors/error-handler.js";
import prismaPlugin from "./plugins/prisma.js";
import jwtPlugin from "./plugins/jwt.js";
import authModule from "./modules/auth/index.js";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  registerErrorHandler(app);

  await app.register(validatorPlugin);
  await app.register(prismaPlugin);
  await app.register(jwtPlugin);
  await app.register(healthRoutes);
  await app.register(authModule);

  return app;
}