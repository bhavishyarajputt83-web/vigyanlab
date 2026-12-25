# VigyanLab — विज्ञान प्रयोगशाला

![VigyanLab banner](assets/banner.svg)

**VigyanLab** is a free, open-source interactive science explorer for students, in **Hindi + English**. It runs entirely in the browser — no build step, no accounts, no tracking.

**VigyanLab** विद्यार्थियों के लिए एक मुफ़्त, ओपन-सोर्स इंटरैक्टिव विज्ञान एक्सप्लोरर है — **हिन्दी + English** में। यह पूरी तरह ब्राउज़र में चलता है — कोई बिल्ड स्टेप नहीं, कोई अकाउंट नहीं, कोई ट्रैकिंग नहीं।

## Features · विशेषताएँ

- 🧪 **Interactive periodic table** — all 118 elements with Hindi + English names, symbol, atomic number, atomic mass, category colours, category filter, and search in Hindi, English, symbol, or atomic number (try `gold`, `सोना`, `Au`, `79`).
- ❓ **Science quiz** — 60 questions across physics, chemistry, biology and space, each in Hindi + English with an explanation after every answer, and live score tracking.
- 📱 Works on phones and desktops; plain HTML/CSS/JS with **zero dependencies** and no external CDN calls.
- 🗂️ Clean open data: [`data/elements.json`](data/elements.json) and [`data/quiz.json`](data/quiz.json) — reuse them in your own school projects.
- 🧩 Small tested JS library in [`src/`](src/) for element lookup/filter and quiz logic.

## Run it · चलाएँ

Any static file server works:

```bash
git clone https://github.com/bhavishyarajputt83-web/vigyanlab.git
cd vigyanlab
npx serve .        # or: python3 -m http.server 8080
```

Then open the printed local URL. (Opening `index.html` directly with `file://` will not load the JSON data in most browsers.)

## Tests · परीक्षण

```bash
npm test           # node --test tests/  (Node 18+)
```

## Project structure

```
index.html  styles.css  app.js     # the web app
data/                              # elements.json, quiz.json (open data)
src/                               # element + quiz logic library
tests/                             # node --test unit tests
docs/ROADMAP.md                    # where this is going
```

## Contributing · योगदान

Corrections to Hindi names, new quiz questions, and accessibility fixes are very welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Every factual change should cite a reliable source (NCERT, IUPAC, ISRO, NASA…).

## License

[MIT](LICENSE) — free to use, copy, and build upon, including in classrooms and commercial projects, with attribution.

Maintained by [Bhavishya Rajput](https://github.com/bhavishyarajputt83-web).
