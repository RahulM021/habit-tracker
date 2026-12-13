// Checks the Clerk session token sent by the app and returns the user's ID.
// Uses Clerk's public signing keys, so no secret key is needed here.
import { createRemoteJWKSet, jwtVerify } from 'jose';

const PK = process.env.CLERK_PUBLISHABLE_KEY || 'pk_test_Zm9uZC1jcmlja2V0LTQ5MjcuY2xlcmsuYWNjb3VudHMuZGV2JA';
const ISSUER = 'https://' + Buffer.from(PK.split('_')[2], 'base64').toString('utf8').replace(/\$$/, '');
const JWKS = createRemoteJWKSet(new URL(ISSUER + '/.well-known/jwks.json'));

export async function userIdFrom(request) {
  const h = request.headers.get('authorization') || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWKS, { issuer: ISSUER, clockTolerance: 10 });
    // The token must have been made for this site (or a local test copy).
    const origin = new URL(request.url).origin;
    if (payload.azp && payload.azp !== origin && !/^http:\/\/localhost(:\d+)?$/.test(payload.azp)) return null;
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}
