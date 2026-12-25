# Contributing to VigyanLab

Thanks for helping students learn science in Hindi + English! 🙏

## Ways to contribute

- **Fix facts** — element data or quiz answers. Please cite a reliable source (NCERT textbooks, IUPAC, ISRO, NASA, Britannica) in your PR.
- **Improve Hindi** — better/more standard Hindi names and translations.
- **Add quiz questions** — append to `data/quiz.json` following the existing shape: `id` (unique), `category` (`physics|chemistry|biology|space`), `questionHi`, `questionEn`, exactly 4 `options`, `answerIndex` (0–3), `explanationHi`, `explanationEn`.
- **Code & accessibility** — keyboard navigation, screen-reader labels, mobile layout.

## Ground rules

1. No build step and no external CDN dependencies — the site must stay plain HTML/CSS/JS so any school can host it.
2. Keep data in `data/*.json`; keep logic in `src/` as pure functions.
3. Run `npm test` before opening a PR; add tests for new logic.
4. Be kind — see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Pull requests

- One topic per PR, with a clear title.
- Describe what changed and, for factual changes, link your source.
- Screenshots help for UI changes.
