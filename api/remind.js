// Turns evening reminders on or off for one device.
// Stored: the browser's push address, which times it wants, and the last day it finished.
// No habit names are ever sent here.
import { keys, cleanSub, pathOf, readSub, saveSub, dropSub, send } from './_push.js';

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export async function GET() {
  try { return json({ key: (await keys()).publicKey }); }
  catch (e) { console.error('remind key failed', e); return json({ error: 'Not ready' }, 500); }
}

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'Bad data' }, 400); }
  const sub = cleanSub(b?.sub);
  if (!sub) return json({ error: 'Bad push address' }, 400);
  const path = pathOf(sub.endpoint);
  try {
    const times = Array.isArray(b.times) ? [20, 22].filter(t => b.times.includes(t)) : [20, 22];
    if (!times.length) { await dropSub(path); return json({ ok: true, on: false }); }
    if (b.test) {
      const r = await send(sub, { title: 'Reminders are on', body: 'This is how your evening reminder will look.' });
      if (r === 'gone') return json({ error: 'gone' }, 410);
    }
    const old = await readSub(path);
    const done = /^\d{4}-\d\d-\d\d$/.test(b.done) ? b.done : null;
    const from = /^\d{4}-\d\d-\d\d$/.test(b.from) ? b.from : null;
    await saveSub(path, { sub, times, done, from, last: old?.last || null });
    return json({ ok: true, on: true });
  } catch (e) { console.error('remind failed', e?.statusCode || '', e?.message || e); return json({ error: 'Could not save' }, 500); }
}
