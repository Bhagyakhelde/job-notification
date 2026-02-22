import type { Database } from "sql.js";
import type { Job, JobInsert } from "./schema.js";

export function insertJobs(database: Database, jobs: JobInsert[]): void {
  const sql = `
    INSERT INTO jobs (external_id, source, title, company, location, description, source_url, application_url, posted_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(source, external_id) DO UPDATE SET
      title = excluded.title,
      company = excluded.company,
      location = excluded.location,
      description = excluded.description,
      source_url = excluded.source_url,
      application_url = excluded.application_url,
      posted_at = excluded.posted_at,
      fetched_at = datetime('now')
  `;
  const stmt = database.prepare(sql);
  for (const j of jobs) {
    stmt.bind([
      j.external_id,
      j.source,
      j.title,
      j.company,
      j.location,
      j.description ?? null,
      j.source_url,
      j.application_url ?? null,
      j.posted_at ?? null,
    ]);
    stmt.step();
    stmt.reset();
  }
  stmt.free();
}

/** freshHours: only jobs with fetched_at in last N hours (default: no filter) */
export function listJobs(
  database: Database,
  opts: { source?: string; limit?: number; offset?: number; freshHours?: number }
): { jobs: Job[]; total: number } {
  const { source, limit = 50, offset = 0, freshHours } = opts;
  let where = "1=1";
  const params: (string | number)[] = [];
  if (source) {
    where += " AND source = ?";
    params.push(source);
  }
  if (freshHours != null && freshHours > 0) {
    where += " AND datetime(fetched_at) >= datetime('now', ?)";
    params.push(`-${freshHours} hours`);
  }

  const countSql = `SELECT COUNT(*) as c FROM jobs WHERE ${where}`;
  const countStmt = database.prepare(countSql);
  countStmt.bind(params);
  const total = countStmt.step() ? (countStmt.get()[0] as number) : 0;
  countStmt.free();

  const listSql = `
    SELECT id, external_id, source, title, company, location, description, source_url, application_url, posted_at, fetched_at
    FROM jobs WHERE ${where}
    ORDER BY fetched_at DESC
    LIMIT ? OFFSET ?
  `;
  const listStmt = database.prepare(listSql);
  listStmt.bind([...params, limit, offset]);
  const jobs: Job[] = [];
  while (listStmt.step()) {
    const row = listStmt.getAsObject();
    jobs.push({
      id: row.id as number,
      external_id: row.external_id as string,
      source: row.source as Job["source"],
      title: row.title as string,
      company: row.company as string,
      location: row.location as string,
      description: (row.description as string) ?? null,
      source_url: row.source_url as string,
      application_url: (row.application_url as string) ?? null,
      posted_at: (row.posted_at as string) ?? null,
      fetched_at: row.fetched_at as string,
    });
  }
  listStmt.free();
  return { jobs, total };
}

export function getJobById(database: Database, id: number): Job | null {
  const stmt = database.prepare(`
    SELECT id, external_id, source, title, company, location, description, source_url, application_url, posted_at, fetched_at
    FROM jobs WHERE id = ?
  `);
  stmt.bind([id]);
  if (!stmt.step()) {
    stmt.free();
    return null;
  }
  const row = stmt.getAsObject();
  stmt.free();
  return {
    id: row.id as number,
    external_id: row.external_id as string,
    source: row.source as Job["source"],
    title: row.title as string,
    company: row.company as string,
    location: row.location as string,
    description: (row.description as string) ?? null,
    source_url: row.source_url as string,
    application_url: (row.application_url as string) ?? null,
    posted_at: (row.posted_at as string) ?? null,
    fetched_at: row.fetched_at as string,
  };
}

export function getLastUpdated(database: Database): string | null {
  const stmt = database.prepare("SELECT MAX(fetched_at) as t FROM jobs");
  if (!stmt.step()) {
    stmt.free();
    return null;
  }
  const t = stmt.getAsObject().t;
  stmt.free();
  return (t as string) ?? null;
}
