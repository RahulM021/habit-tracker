// Shared by api/remind.js (turn reminders on and off) and api/nightly.js (send them).
import { get, put, list, del } from '@vercel/blob';
import { generateVAPIDKeys, sendNotification } from 'web-push';
import { createHash } from 'node:crypto';

const KEYS = 'push/keys.json';
const SUBS = 'push/subs/';
const SITE = 'https://habit-tracker-ten-psi-64.vercel.app';

async function read(pathname) {
  try {
    const r = await get(pathname, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) return null;
    return JSON.parse(await new Response(r.stream).text());
  } catch (e) {
    if (e?.name === 'BlobNotFoundError') return null;
    throw e;
  }
}
const write = (pathname, data, opts = {}) =>
  put(pathname, JSON.stringify(data), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, ...opts });

// The signing keys are made once, on first use, and never leave private storage.
export async function keys() {
  const have = await read(KEYS);
  if (have) return have;
  const made = await generateVAPIDKeys();
  try { await write(KEYS, made, { allowOverwrite: false }); return made; }
  catch (e) { const other = await read(KEYS); if (other) return other; throw e; }
}

// Only real browser push services, so this can't be used to call other sites.
const HOSTS = [/^fcm\.googleapis\.com$/, /^(.+\.)?push\.services\.mozilla\.com$/, /^(.+\.)?push\.apple\.com$/, /^(.+\.)?notify\.windows\.com$/];
export function cleanSub(s) {
  try {
    const u = new URL(s.endpoint);
    if (u.protocol !== 'https:' || u.port || s.endpoint.length > 1000 || !HOSTS.some(h => h.test(u.hostname))) return null;
    const { p256dh, auth } = s.keys;
    if (!/^[\w-]{80,100}=*$/.test(p256dh) || !/^[\w-]{20,30}=*$/.test(auth)) return null;
    return { endpoint: s.endpoint, keys: { p256dh, auth } };
  } catch { return null; }
}

export const pathOf = endpoint => SUBS + createHash('sha256').update(endpoint).digest('hex') + '.json';
export const readSub = p => read(p);
export const saveSub = (p, rec) => write(p, rec);
export const dropSub = p => del(p);
export async function allSubs() {
  const out = []; let cursor;
  do { const r = await list({ prefix: SUBS, cursor, limit: 1000 }); out.push(...r.blobs.map(b => b.pathname)); cursor = r.hasMore ? r.cursor : null; } while (cursor);
  return out;
}

// Returns 'sent', or 'gone' when the phone has turned notifications off.
export async function send(sub, message) {
  const k = await keys();
  try {
    await sendNotification(sub, JSON.stringify(message), {
      vapidDetails: { subject: SITE, publicKey: k.publicKey, privateKey: k.privateKey }, TTL: 5400, urgency: 'high', timeout: 10000,
    });
    return 'sent';
  } catch (e) {
    if (e?.statusCode === 404 || e?.statusCode === 410) return 'gone';
    throw e;
  }
}
