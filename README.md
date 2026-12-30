# Muhammed Raafat Portfolio

React + TypeScript + Vite portfolio.

## Run locally (recommended)

Install dependencies and start Vite:

```bash
npm install
npm run dev
```

On Windows PowerShell, if script execution blocks `npm`, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (this project uses port `3000`). Do not use the VS Code Live Server extension to serve the source `index.html`: Live Server does not compile the React/TypeScript entry point. In VS Code, use **Terminal → Run Task → Start Portfolio (Vite)**.

## Build and preview the production site

```bash
npm run build
npm run preview
```

Windows PowerShell:

```powershell
npm.cmd run build
npm.cmd run preview
```

Open the preview URL printed by Vite. The production build uses the GitHub Pages repository path; the dev server uses `/`.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds the app and deploys `dist/` to GitHub Pages whenever code is pushed to `main` (or when manually started).

In the repository settings, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then push the project to the `main` branch and check the Actions run.

Expected project URL:

`https://muhammed-elgarf.github.io/Portfolio-Muhammed-Raafat/`

## Assets

Public files are referenced using Vite's `import.meta.env.BASE_URL`, so their URLs work both on the local Vite server and under the GitHub Pages repository subpath.

## Local development, VS Code Live Server, and GitHub Pages

- For live development with hot reload, run `npm.cmd run dev` and open the URL printed by Vite (normally `http://localhost:3000/`).
- To use the VS Code **Go Live** button, first run `npm.cmd run build`. The workspace Live Server setting serves the generated `dist` folder on port `5500`. Re-run the build after source changes before clicking Go Live again.
- To test the production output with Vite, run `npm.cmd run preview` and open the URL printed in the terminal.
- GitHub Actions builds the project and deploys the `dist` folder to GitHub Pages on pushes to `main`. In repository Settings → Pages, set the source to **GitHub Actions**.
