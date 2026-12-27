# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- A ring of dots shows how much of today is done, in each habit's colour
- Tap a habit's round button to tick it off, or to add one step for count habits
- Small dots under each name show its last 7 days
- The arrows beside the ring go to earlier days, so you can fix one you missed
- Habits that aren't due wait at the bottom
- Tap a habit's name for its streaks, to edit it, or to move it up or down
- Progress page: a month of dots for all habits or just one, or a whole year (like a GitHub contribution graph)
- Optional sync between phone and laptop with a private sync code
- Count habits too, like "8 glasses of water"
- An **Install** button at the top puts it on your home screen
- Habit ideas to add with one tap
- An evening reminder at 8 pm, and again at 10 pm if today isn't filled in (India time)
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
- **Android (Chrome):** tap **Install** at the top. If nothing pops up, use the menu ⋮ → **Add to Home screen**.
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
| `api/remind.js` | Turns evening reminders on or off for a device |
| `api/nightly.js` | Sends the reminders. Vercel starts it at the times in `vercel.json` under `schedules` |
| `api/_push.js` | Shared notification code. The signing keys are made on first use and kept in the private Blob store |
| `icons/` | Home-screen icons |
| `fonts/` | The Urbanist typeface, bundled so it works offline (SIL Open Font License) |

To update the app on phones after changing `index.html`, change `VERSION` in `sw.js` too.
