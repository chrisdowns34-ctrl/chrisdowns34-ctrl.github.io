# christopherdowns.com

Personal portfolio for Chris Downs. Plain HTML and CSS, no build step.

## Run it locally
Open index.html in a browser, or run `python3 -m http.server` in this folder.

## Publish on GitHub Pages
1. Push this folder to a repo (for example `christopherdowns.github.io` or `portfolio`).
2. In the repo: Settings > Pages > Deploy from a branch > main, root folder.

## Point christopherdowns.com at it (later)
1. Rename `CNAME.example` to `CNAME` (it holds `christopherdowns.com`).
2. At your domain registrar, add four A records for the apex domain to GitHub Pages:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   and a CNAME record for `www` pointing to `<your-username>.github.io`.
3. In Settings > Pages, set the custom domain and turn on Enforce HTTPS once the cert is ready.
