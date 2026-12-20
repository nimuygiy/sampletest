import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { buildCatalog } from "./catalog.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dbDir = join(root, "db");
const dbPath = join(dbDir, "illyeok.sqlite");

mkdirSync(dbDir, { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec(`
  DROP TABLE IF EXISTS days;
  CREATE TABLE days (
    date TEXT PRIMARY KEY,
    year INTEGER NOT NULL,
    month INTEGER NOT NULL,
    day INTEGER NOT NULL,
    weekday INTEGER NOT NULL,
    theme TEXT NOT NULL,
    banner_slogan TEXT NOT NULL,
    banner_cta TEXT NOT NULL,
    banner_kicker TEXT NOT NULL,
    banner_sub TEXT NOT NULL,
    banner_side TEXT NOT NULL,
    banner_bg TEXT NOT NULL,
    banner_fg TEXT NOT NULL,
    banner_accent TEXT NOT NULL,
    banner_ink TEXT NOT NULL,
    banner_pattern TEXT NOT NULL,
    article_title TEXT NOT NULL,
    article_dek TEXT NOT NULL,
    article_body TEXT NOT NULL,
    article_category TEXT NOT NULL,
    article_source TEXT NOT NULL,
    article_url TEXT NOT NULL
  );
`);

const insert = db.prepare(`
  INSERT INTO days (
    date, year, month, day, weekday, theme,
    banner_slogan, banner_cta, banner_kicker, banner_sub, banner_side, banner_bg, banner_fg, banner_accent, banner_ink, banner_pattern,
    article_title, article_dek, article_body, article_category, article_source, article_url
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const catalog = buildCatalog();
if (catalog.length !== 365) {
  throw new Error(`Expected 365 days, got ${catalog.length}`);
}

db.exec("BEGIN");
for (const entry of catalog) {
  const weekday = new Date(`${entry.date}T00:00:00+09:00`).getDay();
  insert.run(
    entry.date,
    2027,
    entry.month,
    entry.day,
    weekday,
    entry.theme,
    entry.banner_slogan,
    entry.banner_cta,
    entry.banner_kicker,
    entry.banner_sub,
    entry.banner_side,
    entry.banner_bg,
    entry.banner_fg,
    entry.banner_accent,
    entry.banner_ink,
    entry.banner_pattern,
    entry.title,
    entry.dek,
    entry.body,
    entry.category,
    entry.source,
    entry.url
  );
}
db.exec("COMMIT");

const count = db.prepare("SELECT COUNT(*) AS n FROM days").get().n;
console.log(`Seeded ${count} days into ${dbPath}`);
db.close();
