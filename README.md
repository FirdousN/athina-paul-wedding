# Interactive Christian Wedding Invitation — Athina P.V. & Paul Mathew

A static, single-page Christian wedding invitation built exclusively with **HTML5, CSS3, and Vanilla JavaScript** — styled in **deep oxblood burgundy embossed floral lace cardstock (`#3B1219` / `#280A0F`), warm creamy beige parchment (`#F7F0E4` / `#EFE3D0`), and antique metallic gold (`#E5C67E` / `#C8A252` / `#8E6B28`)**, ready for direct deployment on **GitHub Pages** with zero build tools, zero backend, and zero paid services.

## Wedding Details

- **Bride:** Athina P.V. — Puthussery (H), Mookkanoor, Near Koottala Temple
- **Groom:** Paul Mathew — Son of Mathew Kurian & Dhanya Mathew
- **Date:** Wednesday, 13 January 2027
- **Venue:** St. Mary’s Forane Church, Mookkanoor

## Features

- **3-Stage Interactive 4-Way Embossed Lace Envelope Opening**
  - **Stage 1 (Sealed Burgundy Envelope)**: 4-way triangular embossed burgundy floral lace flaps, centered glossy burgundy wax seal with raised antique-gold monogram (`A & P`), ornate antique-gold Christian cross & *"Praise the Lord"* header, and *"Tap the Seal to Open"* prompt.
  - **Stage 2 (Multi-Layer Unfolding Choreography)**: Wax seal lifts cleanly as all four embossed lace flaps fold outward in 3D, revealing the warm creamy beige invitation card with stacked date watermark (`13 / 01 / 27`) underneath.
  - **Stage 3 (Complete Editorial SPA Invitation)**: Seamless transition into the full single-page invitation — tapping the top crest wax seal or any Replay button folds the envelope shut so guests can experience the opening again.
- **Christian Wedding Theme & Holy Scripture**
  - Ornate antique-gold Christian cross crests, cross filigree dividers, and Christian cross favicon.
  - **Gospel of Mark (10:7–9)** scripture centerpiece, **Psalm 118:24** wedding-day celebration banner, and **1 Corinthians 13:8** footer blessing.
- **Live Wedding Countdown**
  - Displays live Days, Hours, Minutes, and Seconds until January 13, 2027.
  - Automatically displays a wedding-day celebration banner once the countdown ends (preview anytime via `?preview=wedding-day`).
- **Interactive Details, Venue, Optional Music & Sharing**
  - Structured Holy Matrimony ceremony details, Bride’s residence & Groom’s family details, Google Maps directions to St. Mary’s Forane Church, Mookkanoor, one-click **Copy Venue Address**, and **Add to Google Calendar**.
  - Optional background music (`assets/music/wedding-ambient.m4a`) with Play/Pause and Mute/Unmute controls — never autoplays before explicit user interaction.
  - Web Share API with automatic clipboard + WhatsApp/Email fallback, touch-friendly mobile navigation, back-to-top button, and `prefers-reduced-motion` support.

## Personalizing or Updating Details

All wedding details live in `WEDDING_CONFIG` at the top of [`js/script.js`](./js/script.js):

1. **Couple & Wax Seal Monogram (`WEDDING_CONFIG.couple`)**:
   - `brideName`, `brideShort`, `brideParents`, `brideAddress`, `brideFamily`, `brideFamilyNote`
   - `groomName`, `groomShort`, `groomParents`, `groomFamily`, `groomFamilyNote`
   - `monogram` (`A & P`) and `waxLeft` / `waxRight` (`A` / `P`)
2. **Date, Time & Watermark (`WEDDING_CONFIG.event`)**:
   - `dateDisplay`, `ceremonyLabel`, `timeDisplay` (leave empty or add exact ceremony hours like `'10:30 AM – 1:30 PM'`)
   - `weddingDateISO` & `weddingEndISO` — power the live countdown, Google Calendar invite, and stacked editorial `13 / 01 / 27` watermark.
3. **Venue & Directions (`WEDDING_CONFIG.venue`)**:
   - `name`, `displayFull`, `address`, `note`, and `mapsUrl`
4. **Messages & Optional Music**:
   - Customize `WEDDING_CONFIG.messages` or replace `assets/music/wedding-ambient.m4a`.

## Deploying to GitHub Pages

1. Push the project files to the `main` branch of a GitHub repository so `index.html` is at the repository root.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Visit `https://<your-username>.github.io/<repo-name>/` after 1–2 minutes.
# athina-paul-wedding
