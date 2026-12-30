// Storage for the reading counts: one SQLite table with a row per page view,
// plus sign-in state for the owner. A row holds the page, how the reader got
// there, and how long it was read. It holds nothing about who the reader was,
// and rows from the same person cannot be tied together.
import { DurableObject } from 'cloudflare:workers';

const KEEP_DAYS = 400;
const MAX_VIEWS_PER_DAY = 20000; // stays inside Cloudflare's free write limit
const MAX_FAILS = 5;
const FAIL_WINDOW = 15 * 60 * 1000;

const day = (offset = 0) => new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
const encoder = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const digest = (text) => crypto.subtle.digest('SHA-256', encoder.encode(text));
const same = async (a, b) => crypto.subtle.timingSafeEqual(await digest(a), await digest(b));

export class Traffic extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.fails = new Map(); // address -> recent wrong passwords; memory only, never stored
    this.today = '';
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS views (
        day TEXT NOT NULL, id TEXT NOT NULL, path TEXT NOT NULL,
        kind TEXT NOT NULL, from_path TEXT, source TEXT, missing INTEGER NOT NULL,
        secs INTEGER, depth INTEGER, out_host TEXT,
        PRIMARY KEY (day, id)
      ) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID;`);
  }

  all(query, ...args) { return this.sql.exec(query, ...args).toArray(); }

  // ---- Counting ----

  view(v) {
    const today = day();
    if (today !== this.today) {
      this.sql.exec('DELETE FROM views WHERE day < ?', day(KEEP_DAYS));
      this.count = this.all('SELECT COUNT(*) n FROM views WHERE day = ?', today)[0].n;
      this.today = today;
    }
    if (this.count >= MAX_VIEWS_PER_DAY) return;
    this.count += this.sql.exec(
      'INSERT OR IGNORE INTO views (day, id, path, kind, from_path, source, missing) VALUES (?, ?, ?, ?, ?, ?, ?)',
      today, v.id, v.path, v.kind, v.from, v.source, v.missing).rowsWritten ? 1 : 0;
  }

  end(id, secs, depth, out) {
    // A page opened before midnight UTC may close after it.
    this.sql.exec(`UPDATE views SET secs = MAX(COALESCE(secs, 0), ?), depth = MAX(COALESCE(depth, 0), ?), out_host = COALESCE(?, out_host)
      WHERE day IN (?, ?) AND id = ?`, secs, depth, out, day(), day(1), id);
  }

  // ---- Reports ----

  stats(days) {
    const since = day(days - 1);
    const top = (column, where, limit = 15) => this.all(
      `SELECT ${column} name, COUNT(*) n FROM views WHERE day >= ? AND ${where} GROUP BY 1 ORDER BY n DESC, name LIMIT ${limit}`, since);
    return {
      days, since, until: day(),
      totals: this.all(`SELECT COUNT(*) views, COALESCE(SUM(kind = 'visit'), 0) visits, COALESCE(SUM(secs), 0) secs
        FROM views WHERE day >= ? AND missing = 0`, since)[0],
      median: this.all(`SELECT AVG(secs) secs FROM (
          SELECT secs, ROW_NUMBER() OVER (ORDER BY secs) r, COUNT(*) OVER () c FROM views WHERE day >= ? AND missing = 0 AND secs IS NOT NULL
        ) WHERE r IN ((c + 1) / 2, (c + 2) / 2)`, since)[0].secs,
      daily: this.all(`SELECT day, COUNT(*) views, SUM(kind = 'visit') visits FROM views WHERE day >= ? AND missing = 0 GROUP BY day ORDER BY day`, since),
      pages: this.all(`
        WITH v AS (SELECT * FROM views WHERE day >= ? AND missing = 0),
        timed AS (SELECT path, secs, ROW_NUMBER() OVER (PARTITION BY path ORDER BY secs) r, COUNT(*) OVER (PARTITION BY path) c FROM v WHERE secs IS NOT NULL),
        med AS (SELECT path, AVG(secs) secs FROM timed WHERE r IN ((c + 1) / 2, (c + 2) / 2) GROUP BY path),
        onward AS (SELECT from_path path, COUNT(*) n FROM v WHERE from_path IS NOT NULL GROUP BY 1)
        SELECT v.path, COUNT(*) views, SUM(v.kind = 'visit') starts, med.secs, AVG(v.depth) depth, COALESCE(onward.n, 0) onward
        FROM v LEFT JOIN med ON med.path = v.path LEFT JOIN onward ON onward.path = v.path
        GROUP BY v.path ORDER BY views DESC, v.path LIMIT 50`, since),
      moves: this.all(`SELECT from_path, path, COUNT(*) n FROM views WHERE day >= ? AND kind = 'click' AND missing = 0 AND from_path <> path
        GROUP BY 1, 2 ORDER BY n DESC, from_path LIMIT 20`, since),
      starts: top('path', "kind = 'visit' AND missing = 0"),
      sources: top("COALESCE(source, '')", "kind = 'visit' AND missing = 0"),
      outbound: top('out_host', 'out_host IS NOT NULL'),
      missing: this.all(`SELECT path name, COUNT(*) n, MAX(COALESCE(from_path, source)) linked FROM views WHERE day >= ? AND missing = 1
        GROUP BY 1 ORDER BY n DESC, name LIMIT 15`, since),
      times: this.all(`SELECT CASE WHEN secs < 10 THEN 0 WHEN secs < 30 THEN 1 WHEN secs < 60 THEN 2 WHEN secs < 180 THEN 3 WHEN secs < 600 THEN 4 ELSE 5 END bucket,
        COUNT(*) n FROM views WHERE day >= ? AND missing = 0 AND secs IS NOT NULL GROUP BY 1`, since)
    };
  }

  pageFlow(days, path) {
    const since = day(days - 1);
    return {
      path,
      before: this.all(`SELECT CASE kind WHEN 'click' THEN from_path WHEN 'back' THEN 'Back button' ELSE COALESCE(source, 'Direct or unknown') END name, COUNT(*) n
        FROM views WHERE day >= ? AND path = ? GROUP BY 1 ORDER BY n DESC, name LIMIT 15`, since, path),
      after: this.all(`SELECT path name, COUNT(*) n FROM views WHERE day >= ? AND from_path = ? GROUP BY 1 ORDER BY n DESC, name LIMIT 15`, since, path)
    };
  }

  // ---- Sign-in ----

  async login(attempt, password, address, sessionDays) {
    const now = Date.now();
    for (const [a, times] of this.fails) if (now - times.at(-1) > FAIL_WINDOW) this.fails.delete(a);
    const recent = (this.fails.get(address) || []).filter((t) => now - t < FAIL_WINDOW);
    if (recent.length >= MAX_FAILS) return { locked: true };
    // Count the attempt before checking it, so parallel guesses cannot slip past the limit.
    this.fails.set(address, [...recent, now]);
    if (!(await same(attempt, password))) return {};
    this.fails.delete(address);
    const expires = String(now + sessionDays * 86400000);
    return { token: `${expires}.${await this.sign(expires, password)}` };
  }

  async checkSession(token, password) {
    const [expires, signature] = String(token).split('.');
    if (!password || !signature || !(Number(expires) > Date.now())) return false;
    return same(signature, await this.sign(expires, password));
  }

  // Signed with a random stored key and the password, so changing the password signs everyone out.
  async sign(expires, password) {
    let key = this.all("SELECT value FROM meta WHERE key = 'session-key'")[0]?.value;
    if (!key) {
      key = hex(crypto.getRandomValues(new Uint8Array(32)));
      this.sql.exec("INSERT INTO meta (key, value) VALUES ('session-key', ?)", key);
    }
    const hmac = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return hex(await crypto.subtle.sign('HMAC', hmac, encoder.encode(`${expires}\n${password}`)));
  }
}
