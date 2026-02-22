import initSqlJs, { type Database } from "sql.js";
import { join, dirname } from "path";
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const apiRoot = join(__dirname, "..", "..");
const dbPath = process.env.DATABASE_PATH || join(apiRoot, "data", "jobs.db");

let db: Database | null = null;
let saveToFile: (() => void) | null = null;

export async function initDb(): Promise<void> {
  if (db) return;
  const dir = dirname(dbPath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const SQL = await initSqlJs();
  if (existsSync(dbPath)) {
    const buf = readFileSync(dbPath);
    db = new SQL.Database(buf);
  } else {
    db = new SQL.Database();
  }
  migrate(db);
  saveToFile = () => {
    if (db) writeFileSync(dbPath, db.export());
  };
}

function getDbInstance(): Database {
  if (!db) throw new Error("DB not initialized. Call initDb() first.");
  return db;
}

export function getDb(): Database & { save?: () => void } {
  const d = getDbInstance();
  (d as Database & { save?: () => void }).save = saveToFile ?? undefined;
  return d as Database & { save?: () => void };
}

export function migrate(database: Database): void {
  database.run(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      external_id TEXT NOT NULL,
      source TEXT NOT NULL,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT,
      source_url TEXT NOT NULL,
      application_url TEXT,
      posted_at TEXT,
      fetched_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(source, external_id)
    )
  `);
  database.run(`CREATE INDEX IF NOT EXISTS idx_jobs_source ON jobs(source)`);
  database.run(`CREATE INDEX IF NOT EXISTS idx_jobs_fetched_at ON jobs(fetched_at)`);
  database.run(`CREATE INDEX IF NOT EXISTS idx_jobs_posted_at ON jobs(posted_at)`);
}
