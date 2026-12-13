# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- Each habit has a row of 7 dots, one per day of the week: tap a dot to fill it
- See a streak for each habit, and go back to past weeks
- Progress page: a month calendar of dots for every habit, plus % done, perfect days and best streak
- Count habits too, like "8 glasses of water"
- Works offline and installs on your phone's home screen

Your data stays in your browser on that device. Use **Settings → Copy backup** to save it, and **Restore** to move it to another device.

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
| `icons/` | Home-screen icons |

To update the app on phones after changing `index.html`, change `VERSION` in `sw.js` too.
