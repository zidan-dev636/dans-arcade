// Top Skor online Dans Arcade. Database Neon Postgres lewat HTTP,
// connection string dari env DATABASE_URL di Vercel. Skor per bulan
// (zona Asia/Jakarta), reset otomatis karena bulan baru = baris baru.
const GAMES = ['dino', 'snake', 'block'];
const CAPS = { dino: 999999, snake: 999999, block: 9999999 };

function currentMonth() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit'
  }).formatToParts(new Date());
  const y = parts.find(p => p.type === 'year').value;
  const m = parts.find(p => p.type === 'month').value;
  return y + '-' + m;
}

async function sql(query, params = []) {
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error('DATABASE_URL belum diisi');
  const url = new URL(raw);
  url.searchParams.delete('channel_binding');
  const res = await fetch('https://' + url.hostname + '/sql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Neon-Connection-String': url.toString()
    },
    body: JSON.stringify({ query, params })
  });
  if (!res.ok) throw new Error('Database error ' + res.status);
  const data = await res.json();
  return data.rows || [];
}

let tableReady = false;
async function ensureTable() {
  if (tableReady) return;
  await sql(`CREATE TABLE IF NOT EXISTS dans_arcade_scores (
    month TEXT NOT NULL,
    game TEXT NOT NULL,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (month, game, name)
  )`);
  tableReady = true;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    await ensureTable();
    const month = currentMonth();
    if (req.method === 'GET') {
      const rows = await sql(
        `SELECT game, name, score FROM dans_arcade_scores
         WHERE month = $1 ORDER BY game, score DESC, updated_at ASC`,
        [month]
      );
      const top = { dino: [], snake: [], block: [] };
      for (const r of rows) {
        if (top[r.game] && top[r.game].length < 10)
          top[r.game].push({ name: r.name, score: r.score });
      }
      return res.status(200).json({ month, top });
    }
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const name = String(body.name || '').trim().replace(/\s+/g, ' ').slice(0, 24);
      const game = String(body.game || '');
      const score = Math.floor(Number(body.score));
      if (name.length < 2 || !GAMES.includes(game) || !Number.isFinite(score) || score <= 0 || score > CAPS[game])
        return res.status(400).json({ error: 'Data skor tidak valid' });
      await sql(
        `INSERT INTO dans_arcade_scores (month, game, name, score)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (month, game, name)
         DO UPDATE SET score = GREATEST(dans_arcade_scores.score, EXCLUDED.score),
                       updated_at = now()`,
        [month, game, name, score]
      );
      return res.status(200).json({ ok: true, month });
    }
    return res.status(405).json({ error: 'Method tidak didukung' });
  } catch (e) {
    return res.status(500).json({ error: 'Top Skor online belum tersedia' });
  }
};
