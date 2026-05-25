# FlipForge Profit Calculator

FlipForge is a dark-mode reselling profit calculator built with React, Vite, and Tailwind CSS. It tracks selling fees, profit, margin, ROI, flip quality, notes, local history, dashboard totals, search, sorting, and CSV export.

## Folder Structure

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── src
    ├── App.jsx
    ├── main.jsx
    ├── components
    │   ├── BackgroundEffects.jsx
    │   ├── Button.jsx
    │   ├── CalculatorForm.jsx
    │   ├── Dashboard.jsx
    │   ├── HistoryTable.jsx
    │   ├── InputField.jsx
    │   ├── PresetEditor.jsx
    │   ├── RatingBadge.jsx
    │   └── StatCard.jsx
    ├── data
    │   └── marketplaces.js
    ├── styles
    │   └── index.css
    └── utils
        ├── calculations.js
        ├── csv.js
        └── storage.js
```

## What Each Area Does

- `src/App.jsx`: Holds the main app state and connects the calculator, presets, dashboard, and history table.
- `src/components`: Reusable visual pieces. This keeps the app easier to edit because each feature has its own component.
- `src/data/marketplaces.js`: Default marketplace fee presets for eBay, Depop, Mercari, Poshmark, Etsy, and Custom.
- `src/utils/calculations.js`: Profit, fee, margin, ROI, rating, currency, and dashboard math.
- `src/utils/storage.js`: Saves and loads flips and edited presets from the browser with `localStorage`.
- `src/utils/csv.js`: Exports saved flip history to a CSV file.
- `src/styles/index.css`: Tailwind setup plus the custom glass, RGB, glow, and animation styles.

## Install And Run

1. Install Node.js from [nodejs.org](https://nodejs.org/).
2. Open this project folder in a terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the local app:

```bash
npm run dev
```

5. Open the local URL Vite shows, usually:

```text
http://localhost:5173
```

## Build For Production

Run:

```bash
npm run build
```

Vite creates a production-ready `dist` folder.

## Deploy Online For Free

### Vercel

1. Create a free account at [vercel.com](https://vercel.com/).
2. Push this project to GitHub.
3. In Vercel, choose `Add New Project`.
4. Select the GitHub repo.
5. Keep the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click deploy.

### Netlify

1. Create a free account at [netlify.com](https://netlify.com/).
2. Push this project to GitHub.
3. Choose `Add new site` and connect the repo.
4. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy the site.

## Notes

Marketplace fees are editable because platform rates can change. Saved fee edits and flip history are stored in the browser, so they stay on the same device and browser unless local site data is cleared.
