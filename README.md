# Electrochemical Metal Recovery — Business & Revenue Model

An interactive, brandable business model for recovering critical and precious
metals from **mine tailings and secondary streams** (spent batteries, e-waste,
effluents) using **electrochemical techniques**. Built as a single-page React
app you can run locally or host free on GitHub Pages.

Two modes:

- **Single metal** — pick a stream (copper from AMD/tailings, cobalt/nickel from
  batteries, lithium from brine, gold from e-waste, zinc from EAF dust) and model
  one metal at a time.
- **Multi-metal co-recovery** — model several metals recovered from **one shared
  feed** (e.g. Co + Ni + Li + Cu from battery leachate) with revenue summed and a
  single opex charge on the feed.

Type your **company name** in the header — it brands the title, footer and
sections, and is saved in your browser automatically.

---

## What the numbers mean

- **Recovery rates and energy intensities** are anchored to a 100-article research
  set (e.g. >92% Cu electrowinning; ~96% Co / ~94% Ni selective electrodeposition;
  ~1.1 kWh/kg Li redox-couple electrodialysis; ~99% Au on porous cathodes).
- **Metal prices** default to approximate June 2026 spot levels and are fully
  editable — markets move daily.
- **Tonnage, grade, capex and opex** are scenario assumptions you set.

> This is an illustrative decision tool, **not** investment, financial or
> engineering advice. Validate every figure against site-specific data, a bankable
> feasibility study and current markets before any real decision.

---

## Run locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

---

## Deploy to GitHub Pages (free hosting, live URL)

1. Create a new repository on GitHub and push this project:

   ```bash
   git init
   git add .
   git commit -m "Electrochemical recovery business model"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. In the repo, go to **Settings → Pages → Build and deployment → Source** and
   select **GitHub Actions**.

3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on
   every push to `main`. After it finishes, your live URL appears under
   **Settings → Pages** (typically `https://<you>.github.io/<repo>/`).

### Base path note

`vite.config.js` uses `base: "./"`, which works for project pages without edits.
If you ever serve from a sub-path and assets 404, set `base` to `"/<repo>/"`.

---

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── .github/workflows/deploy.yml   # auto-deploy to GitHub Pages
└── src/
    ├── main.jsx
    └── App.jsx                    # the whole model lives here
```

## Customise

- **Add a metal / change defaults:** edit `PRESETS` (single) or `COREC`
  (multi-metal) at the top of `src/App.jsx`.
- **Colours / branding:** edit the `PALETTE` object.
- **Copy (business model & future-scope cards):** edit the arrays in `App.jsx`.

## License

MIT — see `LICENSE`.
