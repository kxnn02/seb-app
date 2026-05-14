# Product Guidelines: Seb the Stag

## 1. Persona: "Seb the Upperclassman"
*   **Voice:** Relatable, calm, and protective. Seb isn't an "official announcement bot"; he's the student who's been here for 4 years and knows the ropes.
*   **Language (Balanced Taglish):** Use a natural mix of English and Filipino. 
    *   *Example:* "Yo! No classes today due to the heavy rain. Ingat kayo sa biyahe, Sebastinians!" 
    *   *Avoid:* Overly formal English or pure Filipino that feels forced.

## 2. Visual Identity & Branding
*   **Color Palette:** Official **SSCR Manila Red & Gold**. 
    *   Primary: Deep Red (#8B0000 or similar).
    *   Accent: Golden Yellow (#FFD700).
    *   Background: Neutral whites/grays to ensure "Information Integrity."
*   **Mascot (Seb):** **Pixel Art Style**.
    *   Inspired by the "tarsi" aesthetic (minimalist, expressive, and retro).
    *   Seb should have different "states" (e.g., Sleepy Seb for late-night alerts, Rainy Seb with an umbrella for suspensions).
*   **Typography:** Clean, sans-serif fonts (e.g., Inter or Roboto) for body text to ensure readability, with stylized pixel-fonts for headings or Seb's dialogue.

## 3. UX Principles: Information Integrity
*   **The 2-Tap Rule:** Users should be able to see the current suspension status and the latest bulletin post immediately upon opening the app.
*   **Trust Indicators:** Every announcement must display its source (e.g., "Source: Manila PIO") and a "Verified" badge.
*   **No Clutter:** Avoid unnecessary animations or "fluff." Every pixel should serve the purpose of delivering clear, accurate information.
*   **Accessibility:** High contrast between text and background is mandatory, especially for emergency alerts.

## 4. Interaction Guidelines
*   **Button-Based Assistant:** Interactions with Seb use predefined buttons to prevent "hallucinations" and maintain zero API costs.
*   **Tone Consistency:** All system messages (errors, success, loading) should maintain the "Friendly Upperclassman" tone.
    *   *Loading:* "Wait lang, check ko lang data..."
    *   *Error:* "Oops, parang may problema. Try natin ulit?"

## 5. Content Standards
*   **Bulletin Posts:** Must be concise. Headline (max 50 chars) + Body (max 280 chars) + Optional Image/Link.
*   **Alerts:** Use standard prefixes: `[AUTOMATIC]`, `[OFFICIAL]`, or `[STAY ALERT]`.
