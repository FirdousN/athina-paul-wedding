# Interactive Christian Engagement & Marriage Invitation — Athina P.V. & Paul Mathew

A static, single-page Christian **Engagement & Marriage** invitation built exclusively with **HTML5, CSS3, and Vanilla JavaScript** — styled in **deep oxblood burgundy embossed floral lace cardstock (`#3B1219` / `#280A0F`), warm creamy beige parchment (`#F7F0E4` / `#EFE3D0`), and antique metallic gold (`#E5C67E` / `#C8A252` / `#8E6B28`)**, ready for direct deployment on **GitHub Pages** with zero build tools, zero backend, and zero paid services.

## Celebration Details

- **Bride:** Athina P.V. — Puthussery (H), Mookkanoor, Near Koottala Temple
- **Groom:** Paul Mathew — Son of Mathew Kurian & Dhanya Mathew
- **Engagement (Betrothal):** Wednesday, 13 January 2027 — St. Mary’s Forane Church, Mookkanoor
- **Marriage (Holy Matrimony):** Sunday, 17 January 2027

## Features

- **3-Stage Interactive 4-Way Embossed Lace Envelope Opening**
  - **Stage 1 (Sealed Burgundy Envelope)**: 4-way triangular embossed burgundy floral lace flaps, centered glossy burgundy wax seal with raised antique-gold monogram (`A & P`), ornate antique-gold Christian cross & *"Praise the Lord"* header, *"Engagement & Marriage Invitation"* subtitle, and *"Tap the Seal to Open"* prompt.
  - **Stage 2 (Multi-Layer Unfolding Choreography)**: Wax seal lifts cleanly as all four embossed lace flaps fold outward in 3D, revealing the warm creamy beige invitation card with stacked date watermark (`13 / 01 / 27`) underneath.
  - **Stage 3 (Combined Engagement & Marriage SPA)**: Seamless transition into the full single-page invitation featuring both the Engagement (Jan 13) and Marriage (Jan 17) milestones side by side.
- **Christian Theme & Holy Scripture**
  - Ornate antique-gold Christian cross crests, cross filigree dividers, and Christian cross favicon.
  - **Gospel of Mark (10:7–9)** scripture centerpiece, **Psalm 118:24** celebration banner, and **1 Corinthians 13:8** footer blessing.
- **Smart Two-Stage Live Countdown**
  - Counts down live to the **Engagement (Wednesday, 13 January 2027 at St. Mary’s Forane Church, Mookkanoor)**.
  - Once Engagement begins, automatically transitions to counting down to the **Marriage / Holy Matrimony (Sunday, 17 January 2027)**.
  - Preview states anytime via `?preview=marriage-countdown` or `?preview=wedding-day`.
- **Interactive Schedule, Venue, Optional Music & Sharing**
  - Dual Google Calendar buttons (**Save Jan 13** & **Save Jan 17**), Google Maps directions to St. Mary’s Forane Church, Mookkanoor, and one-click **Copy Venue Address**.
  - Background music (`assets/music/Soul_of_Aaromaley.mp3`) plays automatically by default when opening the invitation, with a clean Pause/Play control in the header after opening.
  - Web Share API with automatic clipboard + WhatsApp/Email fallback, touch-friendly mobile navigation, back-to-top button, and `prefers-reduced-motion` support.

## Personalizing or Updating Details

All details live in `WEDDING_CONFIG` at the top of [`js/script.js`](./js/script.js):

1. **Couple & Wax Seal Monogram (`WEDDING_CONFIG.couple`)**:
   - `brideName`, `brideShort`, `brideParents`, `brideAddress`, `brideFamily`, `brideFamilyNote`
   - `groomName`, `groomShort`, `groomParents`, `groomFamily`, `groomFamilyNote`
   - `monogram` (`A & P`) and `waxLeft` / `waxRight` (`A` / `P`)
2. **Engagement & Marriage Events (`WEDDING_CONFIG.events`)**:
   - `engagement`: `dateDisplay`, `timeDisplay` (optional), `venueFull`, `dateISO`, `endISO`
   - `marriage`: `dateDisplay`, `timeDisplay` (optional), `venueFull` (optional church/hall name), `dateISO`, `endISO`
3. **Venue & Directions (`WEDDING_CONFIG.venue`)**:
   - `name`, `displayFull`, `address`, `dateBadge`, `note`, and `mapsUrl`
4. **Messages & Background Music**:
   - Customize `WEDDING_CONFIG.messages` or replace `assets/music/Soul_of_Aaromaley.mp3`.
