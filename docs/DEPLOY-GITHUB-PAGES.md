# Deploy to GitHub Pages

Live URL (after Actions deploy): **https://hezron-tan.github.io/at-dental-clinic/**

## 1. Enable Pages

Repo **Settings → Pages → Build and deployment → Source:** **GitHub Actions**.

Pushes to `main` run [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) (`npm run build:site` → publish `dist/`).

## 2. Decap CMS (`/admin`)

`admin/config.yml` already points `site_url` / `display_url` at the Pages URL.

1. Add your friend as a **collaborator** on the repo (Write access).
2. Set up GitHub OAuth for Decap (GitHub Pages is not Netlify):
   - Follow [Decap: GitHub backend](https://decapcms.org/docs/github-backend/) and [External OAuth clients](https://decapcms.org/docs/external-oauth-clients/) if login fails out of the box.
   - Create a [GitHub OAuth App](https://github.com/settings/developers):
     - **Homepage URL:** `https://hezron-tan.github.io/at-dental-clinic/`
     - **Authorization callback URL:** per your chosen OAuth helper (Decap docs above).
3. Open **https://hezron-tan.github.io/at-dental-clinic/admin/**, sign in with GitHub, edit **Clinic information**, **Publish** — that commits `content/clinic.json` and triggers a new Pages build.

## 3. Content paths

- Source: [`content/clinic.json`](../content/clinic.json)
- Built copy: `dist/data/clinic.json` (loaded via relative `data/clinic.json` on the public site)