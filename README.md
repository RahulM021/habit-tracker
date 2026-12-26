# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- Today is one big column of dots: tap a dot to tick that habit off
- The six days before today sit beside it. Tap one to fix a day you missed, with Undo if you slip
- Habits that aren't due today wait at the bottom
- Tap a habit's name for its streaks, to edit it, or to move it up or down
- Progress page: a month calendar for all habits or just one, or a whole year of dots (like a GitHub contribution graph)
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
| `fonts/` | The Gabarito typeface, bundled so it works offline (SIL Open Font License) |

To update the app on phones after changing `index.html`, change `VERSION` in `sw.js` too.
