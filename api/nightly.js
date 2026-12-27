// Runs at 8 pm and 10 pm India time (see "schedules" in vercel.json).
// It's private: only Vercel's scheduler can start it.
import { allSubs, readSub, saveSub, dropSub, send } from './_push.js';

const WORDS = {
  20: { title: 'How did today go?', body: 'Tap to tick off what you did.' },
  22: { title: 'Before you sleep', body: "Today isn't filled in yet. It takes 10 seconds." },
};

export function slotAt(now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 3600e3);
  const h = ist.getUTCHours();
  return { day: ist.toISOString().slice(0, 10), time: h === 20 || h === 21 ? 20 : h >= 22 ? 22 : null };
}

export async function runNightly(now) {
  const { day, time } = slotAt(now), out = { sent: 0, skipped: 0, gone: 0, failed: 0 };
  if (!time) return out;
  const slot = day + '@' + time;
  for (const path of await allSubs()) {
    try {
      const rec = await readSub(path);
      if (!rec) continue;
      // Skip if that time is off, today is already filled in, or this one was sent before.
      if (!rec.times.includes(time) || rec.done === day || rec.last === slot) { out.skipped++; continue; }
      const r = await send(rec.sub, WORDS[time]);
      if (r === 'gone') { await dropSub(path); out.gone++; continue; }
      await saveSub(path, { ...rec, last: slot });
      out.sent++;
    } catch (e) { out.failed++; console.error('reminder failed', e?.statusCode || '', e?.message || e); }
  }
  return out;
}

export async function POST() {
  const out = await runNightly(new Date());
  console.log('nightly', JSON.stringify(out));
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
}
