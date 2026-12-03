import Fastify from "fastify";
import { prisma } from "@hookline/db";


export function buildApp() {
    const app = Fastify({ logger: true });

    app.get("/health", async (_request, reply) => {
        try {
            await prisma.$queryRaw`SELECT 1`;
            return {status: "ok", database: "connected"}
        } catch (err) {
            app.log.error(err, "Database Health check failed");
            return reply.status(503).send({
                status: "error",
                database: "disconnected"
            })
        }
    });

    return app;
}