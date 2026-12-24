# 键造局 Keycraft Lab

Build a 75% mechanical keyboard: theme, case, switches and lube, with live price, weight and sound. The workshop gets a build sheet with every part and a progress list the customer can follow.

A working concept designed and built by Tidewright. The business, people and prices are invented, and everything you change stays in your browser.

| Page | What it is |
|---|---|
| `/` | The customer's view. Switch to 店主端 at the top, or open it on a computer to see both sides together |
| `/#owner` | The owner's view |
| `/slides/` | Five 3:4 Rednote cards with the app running live inside them |

## Slides

Press **干净截图 Clean Screenshot Mode** to hide the controls. Arrow keys or a swipe turn the page. Esc, or a tap outside the card, brings the controls back. `/slides/?clean&slide=3` opens one card directly.

## Files

- `js/parts.js`: 82-key layout, parts, prices and weights. `js/draw.js`: the keyboard, the switch cutaway and the force curve.
- `js/sound.js`: every key sound, made in the browser with no recordings. `js/app.js`: all pages.
- `js/kit.js`, `js/slides-kit.js`: language, saved state and the card layout.

## Running it

GitHub Pages can serve this folder as it is.

```
npm install
npm run build                     # tests, then a smaller copy in dist/
python3 -m http.server 8123       # then, in another window:
python3 tests/flows.py            # every journey in a real browser (needs Playwright)
```

Fonts are under the SIL Open Font Licence (`fonts/OFL.txt`).
