# Kams Website

This is a minimal static website (HTML/CSS/JS) for "Kams Website" located in this folder. The project is configured to reference the example custom domain `https://kams.website` (placeholder). To make `kams.website` live you must register the domain and point DNS records to a hosting provider.

How to run locally

- Using Python 3 (quick):

```powershell
cd "C:\Users\antho\OneDrive\Desktop\New folder"
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

- Or use VS Code Live Server extension and open the folder, then click "Go Live".

Custom domain (placeholder)

- This repository contains a `CNAME` file with the value `kams.website`. That file is used by static hosts like GitHub Pages to set a custom domain for the site.
- If you want the real domain to resolve to this site, register `kams.website` (or any domain you prefer) at a registrar, then follow your host's DNS instructions (GitHub Pages, Netlify, Vercel, etc.).

Files

- `index.html` — homepage (Kams Website)
- `styles.css` — basic styles
- `script.js` — simple interactive behavior
- `CNAME` — contains the placeholder custom domain `kams.website`

Notes

- This is a static site. It does not perform real web searches from the page (browsers restrict cross-origin requests). For advanced web-backed AI features, you would need a server component and APIs.

Deployment (GitHub Pages)

- This project is preconfigured for GitHub Pages. The `CNAME` file contains `kams.website` (placeholder). To publish the site using GitHub Pages and connect the custom domain, follow these steps:

	1. Create a GitHub repository (on GitHub.com) e.g. `yourusername/kams-website`.
	2. From your project folder run these commands locally (PowerShell):

```powershell
cd "C:\Users\antho\OneDrive\Desktop\New folder"
git init
git add .
git commit -m "Initial commit: Kams Website"
git branch -M main
git remote add origin https://github.com/<your-username>/kams-website.git
git push -u origin main
```

	3. In the GitHub repository Settings → Pages, the site source should be `GitHub Actions / deployment` (the included Actions workflow `pages.yml` deploys automatically when you push `main`).
	4. In the repository root the `CNAME` file tells GitHub Pages to use `kams.website` as the custom domain.

DNS configuration for `kams.website` (when you own the domain)

- If you host on GitHub Pages, add these DNS records at your domain registrar for the apex (root) domain `kams.website`:

	- Type: A, Name: @, Value: 185.199.108.153
	- Type: A, Name: @, Value: 185.199.109.153
	- Type: A, Name: @, Value: 185.199.110.153
	- Type: A, Name: @, Value: 185.199.111.153

- For the `www` subdomain, add a CNAME record:

	- Type: CNAME, Name: www, Value: `<your-username>.github.io`

	After DNS changes propagate, GitHub Pages will provision HTTPS automatically. Use a DNS propagation checker (e.g., whatsmydns.net) to confirm.

Notes and restrictions

- I cannot register or update DNS for you — you must register `kams.website` (or another domain) and update DNS at your registrar.
- After you push the repository to GitHub, GitHub Actions will build and deploy the site automatically. If the site does not appear, check the repository Pages settings and the Actions tab for failure logs.

If you want me to continue, I can:

- Provide the exact `git` command sequence (already above) and walk you through pushing the repo to GitHub.
- Help craft the DNS records for a specific registrar if you tell me which registrar you use.
- Alternatively, set up Netlify or Vercel deployment instructions instead.
