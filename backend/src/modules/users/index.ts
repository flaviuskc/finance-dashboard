import fp from "fastify-plugin";
import { usersRoutes } from "./routes/users.routes.js";

export default fp(async (fastify) => {
  await fastify.register(usersRoutes, {
    prefix: "/users",
  });
});