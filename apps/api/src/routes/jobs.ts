import type { FastifyInstance } from "fastify";
import { getDb } from "../db/migrate.js";
import { listJobs, getJobById, getLastUpdated } from "../db/jobs.js";

export async function registerJobsRoutes(app: FastifyInstance) {
  app.get("/api/jobs", async (req, reply) => {
    const query = req.query as { source?: string; limit?: string; offset?: string; fresh?: string };
    const db = getDb();
    const freshHours = query.fresh === "24" ? 24 : query.fresh === "168" ? 168 : undefined;
    const { jobs, total } = listJobs(db, {
      source: query.source || undefined,
      limit: query.limit ? parseInt(query.limit, 10) : 50,
      offset: query.offset ? parseInt(query.offset, 10) : 0,
      freshHours,
    });
    const lastUpdated = getLastUpdated(db);
    reply.header("Cache-Control", "public, max-age=60");
    return reply.send({ jobs, total, lastUpdated });
  });

  app.get<{ Params: { id: string } }>("/api/jobs/:id", async (req, reply) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return reply.code(400).send({ error: "Invalid id" });
    const db = getDb();
    const job = getJobById(db, id);
    if (!job) return reply.code(404).send({ error: "Not found" });
    return reply.send(job);
  });
}
