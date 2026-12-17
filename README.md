<div align="center">

<img src="img/logo-920.webp" alt="Fuga Tattoo logo" width="200">

# Fuga Tattoo

Portfolio and booking website for an independent tattoo artist.

### 🌐 [fugatattoo.pages.dev](https://fugatattoo.pages.dev)

[![Live site](https://img.shields.io/badge/live-fugatattoo.pages.dev-ff3fa4?style=flat-square)](https://fugatattoo.pages.dev)
![HTML](https://img.shields.io/badge/HTML5-1a0b14?style=flat-square&logo=html5)
![CSS](https://img.shields.io/badge/CSS3-1a0b14?style=flat-square&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-1a0b14?style=flat-square&logo=javascript)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-1a0b14?style=flat-square&logo=cloudflare)

<img src=".github/capturas/portada.webp" alt="Home page" width="900">

</div>

## Overview

Fuga Tattoo is a single-page website where clients can browse the artist's work, request an appointment, order a gift card and book a tattoo stand for events. It is a hand-built static site with no frameworks, templates or build step, deployed on Cloudflare Pages. The content is in Spanish.

## Features

- **Gallery** filtered by style (fineline, anime & manga, micro-realism), with a full-screen viewer that opens from each card.
- **Gift card** with a free amount, a live preview of the message on the back and a dealing and flip animation.
- **Booking and event forms** sent by email, with no backend.
- **Motion design**: WebGL neon background, ink reveal on the gallery, halftone portrait and a custom cursor. All animations respect `prefers-reduced-motion`.
- **Responsive** layout tested on phones, tablets and desktops in portrait and landscape.

<div align="center">

<img src=".github/capturas/galeria.webp" alt="Gallery filtered by style" width="900">

<img src=".github/capturas/tarjeta-regalo.gif" alt="Gift card animation" width="900">

<img src=".github/capturas/regalo.webp" alt="Gift card form" width="640">
<img src=".github/capturas/movil.webp" alt="Mobile view" width="250">

</div>

## Technical notes

| Area | Approach |
|---|---|
| Stack | Semantic HTML, modern CSS and vanilla JavaScript. No dependencies. |
| Performance | Responsive WebP images in two sizes, self-hosted WOFF2 fonts, deferred scripts. |
| Security | Strict Content Security Policy and security headers (`_headers`), no third-party scripts, EXIF data removed from photos. |
| Forms | [Web3Forms](https://web3forms.com) with a public send-only key. Honeypot, minimum fill time and rate limiting against spam. |
| Accessibility | Keyboard navigation, visible focus, alt text and reduced-motion support. |
| Legal | Privacy policy and legal notice under the EU GDPR and Spanish LSSI. |

## Project structure

```
├── index.html          main page
├── privacidad.html     privacy policy
├── aviso-legal.html    legal notice
├── 404.html            error page
├── css/styles.css      styles
├── js/app.js           gallery data, forms and cursor
├── js/fx.js            visual effects
├── img/                optimized images
├── fonts/              self-hosted fonts and licences
└── _headers            Cloudflare Pages headers
```

## Deployment

The site is static. Upload the repository contents, excluding `README.md` and `.github/`, to a Cloudflare Pages project. Files in `/img/` are cached for 30 days, so give a replaced image a new file name.
