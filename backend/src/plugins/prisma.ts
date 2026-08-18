import fp from "fastify-plugin";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "../config/env.js";

export default fp(async (fastify) => {
    const pool = new Pool({
        connectionString: env.DATABASE_URL,
    });

    const adapter = new PrismaPg(pool);

    const prisma = new PrismaClient({
        adapter,
    });

    await prisma.$connect();

    fastify.decorate("prisma", prisma);

    fastify.addHook("onClose", async () => {
        await prisma.$disconnect();
    });
});