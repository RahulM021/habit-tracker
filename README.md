# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- Each habit has a row of 7 dots, one per day of the week: tap a dot to fill it
- See a streak for each habit, and go back to past weeks
- Progress page: a month calendar of dots for every habit, or a whole year of dots (like a GitHub contribution graph)
- Optional sync between phone and laptop with a private sync code
- Count habits too, like "8 glasses of water"
- Works offline and installs on your phone's home screen

## Sync between phone and laptop

1. On your phone: **Settings → Turn on sync**. You get a code like `ABCDE-FGHJK-MNPQR-STVWX`.
2. On your laptop: **Settings → enter that code → Connect**.

Both devices now share the same habits. Changes sync within a few seconds, and when the app is opened. It works offline too and catches up when you're back online. Keep the code private: anyone who has it can see and change your habits.

**Delete all data:** Settings → Delete all data. With sync on, this also clears your other synced devices and the online copy.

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
| `api/sync.js` | Sync endpoint (Vercel Function) that saves your data in a private Vercel Blob store |
| `api/_merge.js` | Combines changes from two devices; the newest change for each day wins |
| `icons/` | Home-screen icons |

To update the app on phones after changing `index.html`, change `VERSION` in `sw.js` too.
