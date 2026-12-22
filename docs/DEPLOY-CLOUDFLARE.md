# Deploy to GitHub + Cloudflare Pages

## 1. Push to GitHub

1. Create a repo (e.g. `at-dental-clinic`).
2. Ensure **no secrets** are committed (`.env`, old `js/config.js`).
3. Push this project to `main`.

## 2. Cloudflare Pages

1. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the GitHub repo.
3. Build settings:

   | Setting | Value |
   |--------|--------|
   | Production branch | `main` |
   | Build command | `npm run build:site` |
   | Build output directory | `dist` |

4. Deploy. Your site is served from `dist/` (static HTML + `data/clinic.json`).

## 3. Decap CMS (`/admin`)

1. In `admin/config.yml`, set `backend.repo` to `YOUR_GITHUB_USER/at-dental-clinic` and update `site_url` / `display_url` to your Cloudflare URL.
2. Create a [GitHub OAuth App](https://github.com/settings/developers):
   - **Homepage URL:** `https://your-domain.pages.dev`
   - **Callback URL:** `https://api.netlify.com/auth/donetoc` is for Netlify; for Cloudflare + GitHub backend, use Decap’s [PKCE / GitHub OAuth guide](https://decapcms.org/docs/github-backend/) (OAuth app callback: `https://your-domain.pages.dev/admin/` or documented proxy URL).
3. Add your friend as a **collaborator** on the GitHub repo (Write access).
4. They open `https://your-domain/admin`, log in with GitHub, edit **Clinic information**, and **Publish** — that commits `content/clinic.json` and triggers a new Cloudflare build.

### Local CMS (optional, for you)

```bash
npm run cms:proxy
```

In `admin/config.yml`, temporarily enable `local_backend: true`, open `/admin` via `npm run serve`, and edit without committing until you disable local backend again.

## 4. Content model

- Source of truth: [`content/clinic.json`](../content/clinic.json)
- Published copy: `dist/data/clinic.json` (used by the public site at `/data/clinic.json`)

After handoff, your friend should only need `/admin` and GitHub login — not the codebase.