# My habits

A simple personal habit tracker. One HTML file, no build step, no accounts.

- Yes/no habits ("Meditate") and count habits ("8 glasses of water")
- Pick which days each habit is for, and morning / afternoon / evening
- Streaks, rest days that don't break a streak, 30-day completion rate
- 7-day chart and a 20-week calendar heatmap
- Works offline and installs on your phone's home screen

Your data stays in your browser on that device. Use **Settings → Copy backup** to save it, and **Restore** to move it to another device.

## Use it on your phone

1. Turn on GitHub Pages: repo **Settings → Pages → Branch: `main` / root → Save**.
2. After a minute your app is at `https://<your-username>.github.io/<repo-name>/`.
3. Open that link on your phone:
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
