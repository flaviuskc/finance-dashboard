import fp from "fastify-plugin";
import { AuthRepository } from "../modules/auth/repositories/auth.repository.js";
import { REFRESH_TOKEN_CLEANUP_INTERVAL_MS } from "../modules/auth/constants/auth.constants.js";

export default fp(async (fastify) => {
  const authRepository = new AuthRepository(fastify.prisma);

  const runCleanup = async () => {
    try {
      const { count } = await authRepository.deleteExpiredRefreshTokens();
      fastify.log.info({ count }, "Deleted expired refresh tokens");
    } catch (error) {
      fastify.log.error(error, "Failed to clean up expired refresh tokens");
    }
  };

  await runCleanup();

  const interval = setInterval(runCleanup, REFRESH_TOKEN_CLEANUP_INTERVAL_MS);
  interval.unref();

  fastify.addHook("onClose", async () => {
    clearInterval(interval);
  });
});
