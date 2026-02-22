import Fastify from "fastify";
import cors from "@fastify/cors";
import { initDb } from "./db/migrate.js";
import { registerJobsRoutes } from "./routes/jobs.js";

await initDb();

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });

app.get("/health", async () => ({ ok: true }));

await app.register(registerJobsRoutes);

const port = Number(process.env.PORT) || 4000;
await app.listen({ port, host: "0.0.0.0" });
console.log(`API listening on http://localhost:${port}`);
