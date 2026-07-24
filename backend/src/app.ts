import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { validatorPlugin } from "./plugins/validator.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { registerErrorHandler } from "./shared/errors/error-handler.js";
import prismaPlugin from "./plugins/prisma.js";
import jwtPlugin from "./plugins/jwt.js";
import authModule from "./modules/auth/index.js";
import usersModule from "./modules/users/index.js";
import authPlugin from "./plugins/auth.js";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await app.setValidatorCompiler(validatorCompiler);
  await app.setSerializerCompiler(serializerCompiler);

  registerErrorHandler(app);

  await app.register(validatorPlugin);
  await app.register(prismaPlugin);
  await app.register(jwtPlugin);
  await app.register(authPlugin);
  
  await app.register(healthRoutes);
  await app.register(authModule);
  await app.register(usersModule);

  return app;
}