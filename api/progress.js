// Progress sync: one saved copy per sync code, stored in Vercel Blob.
// GET  /api/progress?code=XXXX  -> { state, savedAt } or 404
// PUT  /api/progress?code=XXXX  body { state, savedAt } -> { savedAt }
// Each save is written under a new, randomly suffixed name (never served stale by the CDN);
// list() finds the newest and older copies are deleted.
import { put, list, del } from '@vercel/blob';
import { createHash } from 'node:crypto';

const MAX_BYTES = 512 * 1024;
const CODE = /^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/;

function folder(code) {
  return 'progress/' + createHash('sha256').update('fd-sync:' + code).digest('hex').slice(0, 40) + '/';
}
async function copies(prefix) {
  const { blobs } = await list({ prefix, limit: 100 });
  return blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');           // the Mac app loads lessons from file://
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const code = String(req.query.code || '').toUpperCase();
  if (!CODE.test(code)) return res.status(400).json({ error: 'bad code' });
  const prefix = folder(code);

  try {
    if (req.method === 'GET') {
      const [latest] = await copies(prefix);
      if (!latest) return res.status(404).json({ error: 'nothing saved yet' });
      const r = await fetch(latest.url);
      return res.status(200).json(await r.json());
    }
    if (req.method === 'PUT') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (!body || typeof body.state !== 'object' || typeof body.savedAt !== 'number') return res.status(400).json({ error: 'bad body' });
      const text = JSON.stringify({ state: body.state, savedAt: body.savedAt });
      if (text.length > MAX_BYTES) return res.status(413).json({ error: 'too large' });
      const old = await copies(prefix);
      await put(prefix + 'state.json', text, { access: 'public', addRandomSuffix: true, contentType: 'application/json' });
      if (old.length) await del(old.map(b => b.url));
      return res.status(200).json({ savedAt: body.savedAt });
    }
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: 'storage error' });
  }
}
