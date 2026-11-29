# Max Boving site

Plain HTML versions of the homepage and About page, ready to build from.

## Files

- `index.html`: the homepage
- `about.html`: the About page
- `Max_Boving_Software_Engineer.pdf`: current resume
- `resume-viewer.js`: PDF.js controls for the About page, with a browser PDF fallback
- `assets/wordpress-logo.png`: logo used in the WordPress callout
- `design-source/`: the original files from the design canvas, for reference only

## Publishing

The repository's GitHub Pages workflow publishes this directory. Booking buttons use the existing Cal.com event. Review dated claims and linked articles before publishing updates.

## Styling

- Font: Nunito from Google Fonts (`family=Nunito:wght@400;500;600;700`).
- Colors are defined once as OKLCH variables in `:root` at the top of each page (`--ink`, `--slate`, `--fog`, `--sky`, `--pacific`, `--deep` and so on). The accent blue is `#1C64A3`.
- Styles are inline on purpose, so each section is self-contained while you move things around. Pull them into a stylesheet or components when you build the real site.
