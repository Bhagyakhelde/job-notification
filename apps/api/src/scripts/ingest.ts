import { initDb } from "../db/migrate.js";
import { runIngestion } from "../services/ingestion.js";

initDb()
  .then(() => runIngestion())
  .then((r) => {
    console.log("Ingestion done:", r);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
