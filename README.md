# FlipForge Profit Calculator

FlipForge is a dark-mode reselling profit calculator built with React, Vite, Tailwind CSS, and Supabase Auth. It tracks selling fees, profit, margin, ROI, flip quality, notes, local history, dashboard totals, search, sorting, and CSV export.

## Folder Structure

```text
.
|-- .env.example
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- src
    |-- App.jsx
    |-- main.jsx
    |-- components
    |   |-- AuthPage.jsx
    |   |-- BackgroundEffects.jsx
    |   |-- Button.jsx
    |   |-- CalculatorForm.jsx
    |   |-- Dashboard.jsx
    |   |-- HistoryTable.jsx
    |   |-- InputField.jsx
    |   |-- LoginForm.jsx
    |   |-- PresetEditor.jsx
    |   |-- ProtectedApp.jsx
    |   |-- RatingBadge.jsx
    |   |-- SignupForm.jsx
    |   `-- StatCard.jsx
    |-- data
    |   `-- marketplaces.js
    |-- lib
    |   `-- supabaseClient.js
    |-- styles
    |   `-- index.css
    `-- utils
        |-- calculations.js
        |-- csv.js
        `-- storage.js
```

## What Each Area Does

- `src/App.jsx`: Checks the Supabase session and decides whether to show auth or the protected app.
- `src/components/AuthPage.jsx`: The cyber/RGB sign-in and sign-up screen.
- `src/components/LoginForm.jsx`: Email/password sign in.
- `src/components/SignupForm.jsx`: Email/password account creation.
- `src/components/ProtectedApp.jsx`: The signed-in FlipForge calculator dashboard and sign-out button.
- `src/lib/supabaseClient.js`: Creates the Supabase browser client using only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- `src/data/marketplaces.js`: Default marketplace fee presets.
- `src/utils/calculations.js`: Profit, fee, margin, ROI, rating, currency, and dashboard math.
- `src/utils/storage.js`: Saves and loads flips and edited presets from the browser with `localStorage`.
- `src/utils/csv.js`: Exports saved flip history to a CSV file.

## Commands To Run

Install dependencies:

```bash
npm install
```

Start the local app:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Make A Supabase Project

1. Go to [supabase.com](https://supabase.com/).
2. Sign in or create a free account.
3. Click `New project`.
4. Choose your organization.
5. Enter a project name, database password, and region.
6. Click `Create new project`.
7. Wait for Supabase to finish setting it up.

## Enable Email And Password Auth

1. Open your Supabase project.
2. Go to `Authentication`.
3. Go to `Providers`.
4. Make sure `Email` is enabled.
5. Keep `Confirm email` on if you want users to verify by email, or turn it off while testing.

## Get The Project URL And Anon Public Key

1. Open your Supabase project.
2. Go to `Project Settings`.
3. Go to `API`.
4. Copy the `Project URL`.
5. Copy the `anon public` key.
6. Do not copy or use the service role key in this React app.

## Add Env Variables Locally

1. Copy `.env.example`.
2. Rename the copy to `.env`.
3. Fill it in:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

4. Restart the dev server after changing `.env`.

## Add Env Variables In Vercel

1. Open your Vercel project.
2. Go to `Settings`.
3. Go to `Environment Variables`.
4. Add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Use the Supabase Project URL and anon public key as the values.
6. Save the variables.
7. Redeploy the site.

## Push The Update To GitHub So Vercel Redeploys

Run these commands from the project folder:

```bash
git status
git add .
git commit -m "Add Supabase auth"
git push
```

Vercel redeploys automatically when it sees the new GitHub push.

## Notes

Marketplace fees are editable because platform rates can change. Saved fee edits and flip history are stored in the browser. Supabase Auth protects access to the app, but this version still keeps flip history on the current device unless you later add a Supabase database table for cloud sync.
