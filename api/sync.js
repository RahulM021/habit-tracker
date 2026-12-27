// Sync endpoint: POST your habit data with your sync code in the
// "x-sync-key" header. The server merges it with what's stored for that
// code, saves the result in a private Vercel Blob, and sends it back.
import { get, put } from '@vercel/blob';
import { createHash } from 'node:crypto';
import { mergeState, cleanState } from './_merge.js';

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function read(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return { data: null, etag: null };
  const text = await new Response(r.stream).text();
  return { data: JSON.parse(text), etag: r.blob.etag };
}

// GET /api/sync?check=1 checks that storage works (writes and reads a tiny test file).
export async function GET(request) {
  if (new URL(request.url).searchParams.get('check') !== '1') return json({ ok: true });
  try {
    const stamp = Date.now();
    await put('health/check.json', JSON.stringify({ stamp }), { access: 'private', allowOverwrite: true, contentType: 'application/json' });
    const r = await read('health/check.json');
    return json({ ok: r.data?.stamp === stamp, storage: 'checked' });
  } catch (e) {
    return json({ ok: false, error: String(e?.message || e) }, 500);
  }
}

export async function POST(request) {
  const code = request.headers.get('x-sync-key') || '';
  if (!/^[A-Z0-9-]{20,80}$/.test(code)) return json({ error: 'Missing or invalid sync code' }, 400);
  if (Number(request.headers.get('content-length') || 0) > 1_000_000) return json({ error: 'Too much data' }, 413);
  let incoming;
  try { incoming = cleanState(await request.json()); } catch { return json({ error: 'Bad data' }, 400); }

  const pathname = 'sync/' + createHash('sha256').update('habits:' + code).digest('hex') + '.json';
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const cur = await read(pathname);
      const stored = cleanState(cur.data), merged = mergeState(stored, incoming);
      // Nothing new to save: skip the write.
      if (cur.data && JSON.stringify(merged) === JSON.stringify(stored)) return json(merged);
      const opts = { access: 'private', contentType: 'application/json', addRandomSuffix: false };
      if (cur.etag) { opts.allowOverwrite = true; opts.ifMatch = cur.etag; }
      await put(pathname, JSON.stringify(merged), opts);
      return json(merged);
    } catch (e) {
      // Another device saved at the same moment: read again and retry.
      if (attempt === 3) { console.error('sync failed', e); return json({ error: 'Could not save' }, 500); }
      await new Promise(r => setTimeout(r, 150 * (attempt + 1)));
    }
  }
}
