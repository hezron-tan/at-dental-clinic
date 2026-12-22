# A.T. Dental Clinic

Static public site for **A.T. Dental Clinic** ([Strata](https://html5up.net/strata) template + brand styling). Clinic copy lives in **`content/clinic.json`**. Friends can edit it in the browser with **[Decap CMS](https://decapcms.org/)** at `/admin` (GitHub login).

No database, no patient/staff portal — suitable for Cloudflare Pages.

## Local development

```bash
npm install
npm run serve
```

Open `http://127.0.0.1:4173`. The build copies `content/clinic.json` → `dist/data/clinic.json` for the public page.

## Edit content (handoff)

1. Set `admin/config.yml` → `backend.repo` to your GitHub repo.
2. After deploy, open `https://<your-site>/admin`, log in with GitHub (collaborator access).
3. Edit **Clinic information** and publish — Cloudflare rebuilds from the new commit.

See **[docs/DEPLOY-CLOUDFLARE.md](docs/DEPLOY-CLOUDFLARE.md)** for GitHub + Cloudflare Pages + OAuth setup.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run build:site` | Build static site into `dist/` |
| `npm run serve` | Build + serve `dist/` locally |
| `npm test` | Playwright tests (public site) |
| `npm run cms:proxy` | Optional local Decap backend while developing |

## Brand

- Collateral: `docs/brand/`
- Theme overrides: `css/strata-public.css`

## License

Site template: HTML5 UP (CCA 3.0). Clinic content is yours.