# maxboving.com

Portfolio site for Max Boving. The GitHub Pages deployment serves the static files in `max-boving-site/`.

## Local preview

Serve the deployment directory with any static server:

```sh
python3 -m http.server 8000 --directory max-boving-site
```

## GitHub Pages

The included workflow deploys the repository to GitHub Pages on every push to `main`.

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Add `maxboving.com` as the custom domain in the Pages settings.
3. At your DNS provider, point the apex domain at GitHub Pages using GitHub’s current A records, and add a CNAME for `www` to your GitHub Pages hostname.

## Site content

Edit `max-boving-site/index.html` and `max-boving-site/about.html`. The booking buttons link to `https://cal.com/maxboving/intro-quick-chat`. The About page uses `max-boving-site/portrait.jpg` and previews `max-boving-site/Max_Boving_Software_Engineer.pdf` with PDF.js, falling back to the browser's PDF viewer.
