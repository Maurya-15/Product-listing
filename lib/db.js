import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite"; // built into Node.js, nothing to install

function openDatabase() {
  const db = new DatabaseSync(process.env.DATABASE_PATH || "./db/products.db");

  // First run: create the table and seed rows. Later runs keep the existing data.
  const table = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'products'")
    .get();
  if (!table) {
    const schemaPath = path.join(process.cwd(), "db", "schema.sql");
    db.exec(fs.readFileSync(schemaPath, "utf8"));
  }

  return db;
}

// Opened on first use, not on import, so a failure is caught by the route's try/catch.
// Kept on globalThis because dev hot reloads re-run this file and would open it again.
export function getDb() {
  if (!globalThis.sqliteDb) {
    globalThis.sqliteDb = openDatabase();
  }
  return globalThis.sqliteDb;
}
