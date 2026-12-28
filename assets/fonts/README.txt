Fonts Directory
===============

By default, index.html loads free open-source web fonts from Google Fonts:
- Bodoni Moda (High-contrast editorial display serif)
- Cormorant Garamond (Classic serif headings, scripture, and body text)
- Great Vibes (Calligraphic script accents)
- Montserrat (Clean UI labels)

Graceful system fallbacks are declared in css/style.css so the invitation remains
legible even if offline.

If you prefer 100% self-hosted fonts for offline or restricted environments,
place your .woff2 font files in this folder and add @font-face rules at the
top of css/style.css using relative paths (e.g., ../assets/fonts/...).
