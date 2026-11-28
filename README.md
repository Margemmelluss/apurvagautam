# Apurva Gautam’s portfolio

A static portfolio with three chapters. About is the homepage, Work lives at `/work/`, and Contact lives at `/contact/`. Each chapter has its own HTML document and shares the same stylesheet and navigation script.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in a browser. There is no build step.

Click or tap a chapter to open it. On desktop, you can also scroll directly over the chapter selector or focus a chapter link, use the arrow keys, and press Enter. Browsers that support cross-document view transitions animate chapter changes. The navigation also works without JavaScript, and the site respects reduced-motion settings.

Press Start 2P and Space Mono are hosted locally. Their licenses are in `assets/fonts/`.
