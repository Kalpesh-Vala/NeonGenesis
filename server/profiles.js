import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
const digest = t => createHash('sha256').update(t).digest('hex');
export class Profiles {
  constructor(path) {
    this.db = new DatabaseSync(path);
    this.db.exec(`PRAGMA journal_mode=WAL;
   CREATE TABLE IF NOT EXISTS guests (id TEXT PRIMARY KEY, token TEXT UNIQUE, name TEXT, xp INTEGER DEFAULT 0);
   CREATE TABLE IF NOT EXISTS results (match TEXT, guest TEXT, mode TEXT, kills INTEGER, deaths INTEGER, result TEXT, stamp INTEGER, PRIMARY KEY(match,guest));`);
  }
  guest(token, name) {
    if (typeof token === 'string' && token.length === 64) {
      const guest = this.db.prepare('SELECT id,name FROM guests WHERE token=?').get(digest(token));
      if (guest) return {
        ...guest,
        token
      };
    }
    token = randomBytes(32).toString('hex');
    const id = randomUUID();
    name = typeof name === 'string' && /^[\p{L}\p{N} _-]{1,18}$/u.test(name.trim()) ? name.trim() : 'Pilot';
    this.db.prepare('INSERT INTO guests(id,token,name) VALUES(?,?,?)').run(id, digest(token), name);
    return {
      id,
      token,
      name
    };
  }
  finish(id, match) {
    this.db.exec('BEGIN');
    try {
      for (const p of match.players) if (!p.ai) {
        const result = this.db.prepare('INSERT OR IGNORE INTO results VALUES(?,?,?,?,?,?,?)').run(id, p.id, match.mode, p.kills, p.deaths, match.result, Date.now());
        if (result.changes) this.db.prepare('UPDATE guests SET xp=xp+? WHERE id=?').run(25 + 10 * p.kills, p.id);
      }
      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
  }
  stats(id) {
    return {
      xp: this.db.prepare('SELECT xp FROM guests WHERE id=?').get(id)?.xp || 0,
      history: this.db.prepare('SELECT * FROM results WHERE guest=? ORDER BY stamp DESC LIMIT 12').all(id),
      leaders: this.db.prepare('SELECT id,name,xp FROM guests WHERE xp>0 ORDER BY xp DESC LIMIT 10').all()
    };
  }
}
