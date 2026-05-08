# Antigravity Portfolio Website

A modern personal portfolio with a dark futuristic, neon antigravity style inspired by floating interfaces.

## Run

No build step is required.

1. Open this folder.
2. Open `index.html` directly in your browser.

## Tech

- HTML5
- CSS3
- JavaScript
- GSAP + ScrollTrigger (CDN)
- Font Awesome icons (CDN)
- Google Fonts (Inter + Poppins)

## Included Sections

- Hero (particles, floating intro, CTA)
- About (bio + floating cards + glowing skill icons)
- Projects (floating cards + tilt hover)
- Skills (orbit-style planets)
- Contact (floating form + social glow)

## Placeholder Content To Replace

### Identity

- `[Your Name]` in:
  - page title (`index.html`)
  - hero headline (`index.html`)
  - footer (`index.html`)

### Bio

- Replace about paragraphs in the About section (`index.html`).

### Projects

- Edit `projects` array in `script.js`:
  - `title`
  - `desc`
  - `image`
  - `link`

### Contact

- Replace `hello@example.com` mail address in `index.html`.
- Replace social `href="#"` links in `index.html`.

## Notes

- Contact form is frontend-only (`preventDefault`) and shows a success toast.
- Particle system is intentionally lightweight for fast loading.
- Cursor glow auto-disables on touch/no-hover devices.
