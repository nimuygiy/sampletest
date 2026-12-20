import express from "express";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";

const root = dirname(fileURLToPath(import.meta.url));
const dbPath = join(root, "db", "illyeok.sqlite");
const PORT = Number(process.env.PORT) || 2027;

if (!existsSync(dbPath)) {
  const seeded = spawnSync(process.execPath, [join(root, "scripts", "seed.js")], {
    cwd: root,
    stdio: "inherit"
  });
  if (seeded.status !== 0 || !existsSync(dbPath)) {
    console.error("Database missing. Run npm run seed first.");
    process.exit(1);
  }
}

const db = new DatabaseSync(dbPath, { readOnly: true });
const app = express();

function seoulToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function isPreview(req) {
  return req.query.preview === "1" || req.query.preview === "all";
}

function isOpen(date, preview) {
  if (preview) return true;
  return date <= seoulToday();
}

function publicDay(row, preview) {
  const open = isOpen(row.date, preview);
  if (!open) {
    return {
      date: row.date,
      month: row.month,
      day: row.day,
      weekday: row.weekday,
      open: false
    };
  }
  return {
    date: row.date,
    month: row.month,
    day: row.day,
    weekday: row.weekday,
    open: true,
    theme: row.theme,
    banner: {
      slogan: row.banner_slogan,
      cta: row.banner_cta,
      kicker: row.banner_kicker,
      sub: row.banner_sub,
      side: row.banner_side,
      bg: row.banner_bg,
      fg: row.banner_fg,
      accent: row.banner_accent,
      ink: row.banner_ink,
      pattern: row.banner_pattern
    }
  };
}

app.get("/api/meta", (req, res) => {
  const preview = isPreview(req);
  const today = seoulToday();
  const opened = preview
    ? 365
    : db.prepare("SELECT COUNT(*) AS n FROM days WHERE date <= ?").get(today).n;
  res.json({
    year: 2027,
    today,
    preview,
    opened,
    total: 365,
    first: "2027-01-01",
    last: "2027-12-31"
  });
});

app.get("/api/month/:month", (req, res) => {
  const month = Number(req.params.month);
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    res.status(400).json({ error: "month must be 1-12" });
    return;
  }
  const preview = isPreview(req);
  const rows = db.prepare("SELECT * FROM days WHERE month = ? ORDER BY day").all(month);
  res.json({
    month,
    theme: rows[0]?.theme ?? "",
    today: seoulToday(),
    preview,
    days: rows.map((row) => publicDay(row, preview))
  });
});

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim();
  const preview = isPreview(req);
  if (!q) {
    res.json({ q, results: [] });
    return;
  }
  const like = `%${q.replace(/[%_]/g, "")}%`;
  const sql = preview
    ? `SELECT date, month, day, article_title, banner_slogan
       FROM days
       WHERE article_title LIKE ? OR article_dek LIKE ? OR article_body LIKE ? OR banner_slogan LIKE ?
       ORDER BY date
       LIMIT 24`
    : `SELECT date, month, day, article_title, banner_slogan
       FROM days
       WHERE date <= ?
         AND (article_title LIKE ? OR article_dek LIKE ? OR article_body LIKE ? OR banner_slogan LIKE ?)
       ORDER BY date
       LIMIT 24`;
  const rows = preview
    ? db.prepare(sql).all(like, like, like, like)
    : db.prepare(sql).all(seoulToday(), like, like, like, like);
  res.json({
    q,
    results: rows.map((row) => ({
      date: row.date,
      month: row.month,
      day: row.day,
      title: row.article_title,
      slogan: row.banner_slogan
    }))
  });
});

app.get("/api/day/:date", (req, res) => {
  const date = req.params.date;
  const row = db.prepare("SELECT * FROM days WHERE date = ?").get(date);
  if (!row) {
    res.status(404).json({ error: "not found" });
    return;
  }
  const preview = isPreview(req);
  if (!isOpen(date, preview)) {
    res.status(403).json({
      error: "locked",
      date,
      day: row.day,
      open: false
    });
    return;
  }
  res.json({
    date: row.date,
    month: row.month,
    day: row.day,
    weekday: row.weekday,
    open: true,
    theme: row.theme,
    banner: {
      slogan: row.banner_slogan,
      cta: row.banner_cta,
      kicker: row.banner_kicker,
      sub: row.banner_sub,
      side: row.banner_side,
      bg: row.banner_bg,
      fg: row.banner_fg,
      accent: row.banner_accent,
      ink: row.banner_ink,
      pattern: row.banner_pattern
    },
    article: {
      title: row.article_title,
      dek: row.article_dek,
      body: row.article_body,
      category: row.article_category,
      source: row.article_source,
      url: row.article_url
    }
  });
});

app.use(express.static(join(root, "public")));

app.get("*", (_req, res) => {
  res.sendFile(join(root, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Daily Banner 2027 running at http://localhost:${PORT}`);
});
