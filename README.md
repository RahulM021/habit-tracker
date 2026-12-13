# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- Each habit has a row of 7 dots, one per day of the week: tap a dot to fill it
- See a streak for each habit, and go back to past weeks
- Progress page: a month calendar of dots for every habit, or a whole year of dots (like a GitHub contribution graph)
- Optional sync between phone and laptop with a private sync code
- Count habits too, like "8 glasses of water"
- Works offline and installs on your phone's home screen

## Sign in and sync

Tap **Sign in** (top right) and sign in with Clerk. Do the same on your other devices with the same account, and your habits stay in sync and backed up. Without signing in, the app still works and saves on that device only.

Sign-in uses the Clerk app "My habits" (development instance). The server checks each request's Clerk session token (`api/_auth.js`) and stores each account's data in a private Vercel Blob.

**Delete all data:** Settings → Delete all data. When signed in, this also clears your account and your other signed-in devices.

Without sync, your data stays in that browser only. **Settings → Copy backup** saves a copy either way.

## Use it on your phone

Live at **https://habit-tracker-ten-psi-64.vercel.app** (hosted on Vercel; every push to `main` redeploys it).

Open that link on your phone, then:
- **Android (Chrome):** menu ⋮ → **Add to Home screen** (or **Install app**).
- **iPhone (Safari):** Share button → **Add to Home Screen**.

It then opens full-screen like a normal app, even without internet.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app |
| `manifest.json` | App name, colours and icons for installing |
| `sw.js` | Lets it open offline |
| `api/sync.js` | Sync endpoint (Vercel Function) that saves each account's data in a private Vercel Blob store |
| `api/_auth.js` | Checks the Clerk sign-in token |
| `api/_merge.js` | Combines changes from two devices; the newest change for each day wins |
| `icons/` | Home-screen icons |

To update the app on phones after changing `index.html`, change `VERSION` in `sw.js` too.
