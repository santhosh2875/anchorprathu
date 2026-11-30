# Prathu · Anchor & Host — portfolio site

A separate, **anchor-first** site for Prathosh ("Prathu"). Where the acting portfolio
(`../website projects/prathu-2`) is a casting deck, this one sells him as the host who
**runs the room**: college culturals of thousands, concerts, weddings & receptions,
corporate nights, sangeet, destination weddings.

Built from his own voice brief: **90+ events, 60+ weddings & receptions**, 5 languages on the mic.

## Live site
https://santhosh2875.github.io/anchorprathu/ (GitHub Pages, from the `main` branch). Every push to
`main` updates it in about a minute. Only the site files are in the repo; the raw photos, videos
and voice note in this folder are kept out by `.gitignore`.

## Run it
```bash
python -I serve.py
```
Open http://localhost:5190. (`serve.py` supports video seeking and serves requests in
parallel, like GitHub Pages. Plain `python -m http.server` breaks video seeking, and iPhones
won't play the videos at all without it.)

To open it on your phone on the same Wi-Fi: `python -I serve.py 5190 0.0.0.0`, then visit
`http://<your PC's IP>:5190`.

## Sections
1. **Hero** — him live on video. Phones: full-screen. Desktop (1000px+): the video plays on a
   glowing "LED screen" beside the giant wordmark. Plays from the beginning, **with sound**.
   Browsers never let a page start sound by itself on a first visit, so if one blocks it, the video
   plays muted and the sound turns on at the visitor's first tap, click or key press. A *Mute* button
   stays, and the video pauses when scrolled away or when the tab is hidden. It loops back to the start just before the
   videographer's end logo.
2. **LED ticker** — his credits scrolling like event signage.
3. **Intro + numbers** — counted up once.
4. **He'll run your room** — a photo grid of his six kinds of stage, sized by importance
   (a compact two-column grid on phones).
5. **On stage** — two sliding photo rows (drag/swipe, tap to open).
6. **Watch him work** — three clips with their own frames as posters; one plays at a time.
7. **Also on screen** — film posters + link to the acting portfolio.
8. **Booking** — WhatsApp-led, same contact details as the acting site.

Every photo is used **once** on the page — nothing repeats.

## Edit
All words, photos and clips live in **`src/data.js`**.
- Photos: `img/<name>.webp` (full) and `img/thumb/<name>.webp` (720px, used by the sliding rows).
  In `PHOTO_ROWS`, mark tall photos with `v: true` so they show at 4:5 instead of 3:2.
- Videos: `media/`. Poster frames (exact frames from each clip) are in `img/poster/`.
  If you change the hero clip, also update `HERO.start`, `loopFrom`, `loopTo` and its poster.

## Updating (important)
Phones keep copies of the files for up to 10 minutes. So every file link carries a version,
like `?v=20261130-3`. **When you change `src/style.css`, `src/main.js`, `src/data.js` or the hero
poster, change that version everywhere** (search for `?v=` in `index.html`, `src/main.js`
and `src/data.js`) so visitors get the new files straight away.

## Design
A streaming-app look in black and red, the same colors as his acting site so the two
feel like one family: `#141414` background, `#1f1f1f` cards, white text, grey `#b3b3b3`,
one red `#e50914` (wordmark, main buttons, numbers, badges). Colors only: no logos or
branding of any streaming service. All colors are tokens at the top of `src/style.css`.
Fonts: **Anton** (display) + **Manrope** (body).

## Contact (same as the acting site)
WhatsApp/Call 79040 47456 · vjprathuofficial@gmail.com · instagram.com/actorprathu
