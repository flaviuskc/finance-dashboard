import Fastify from "fastify";
import { validatorPlugin } from "./plugins/validator.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { registerErrorHandler } from "./shared/errors/error-handler.js";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  registerErrorHandler(app);
  app.register(validatorPlugin);
  app.register(healthRoutes);

  return app;
}