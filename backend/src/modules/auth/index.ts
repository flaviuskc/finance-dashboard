import fp from "fastify-plugin";
import { authRoutes } from "./routes/auth.routes.js";

export default fp(async (fastify) => {
  await fastify.register(authRoutes, {
    prefix: "/auth",
  });
});