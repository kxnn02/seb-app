## 1. Executive Summary
This document outlines the refined functional requirements for the SSCR Manila campus companion app. The goal is to deliver a Minimum Viable Product (MVP) that provides maximum value to the Sebastinian community while maintaining a zero-cost operating model and high data reliability.

## 2. Refined Core Features

### 2.1. Class Suspension Alerts (Hero Feature)
*   **Refinement:** Layered Verification Logic.
*   **Logic Path A: Automatic Triggers (Speed-focused)**
    *   **Rule:** If PAGASA raises Tropical Cyclone Wind Signal No. 3 or higher for Metro Manila, Seb fires an immediate "Automatic Suspension" alert.
    *   **Rationale:** Under CHED Memo Order 15, suspension is legally automatic at this threshold. No LGU/SSCR post is required.
*   **Logic Path B: Announced Suspensions (Accuracy-focused)**
    *   **Rule:** "The 2-Source Rule." For signals below No. 3 or for localized flooding/work suspensions, at least two official sources must agree.
    *   **Monitored Sources:** Manila City Mayor/PIO, SSCR Official Page, and **DILG Secretary (Jonvic Remulla)**.
*   **Messaging:** Seb the Stag delivers alerts using an "Upperclassman" persona—friendly, calm, and using a casual Filipino-English (Taglish) mix.
*   **Predictive Pre-alerts:** When weather signals (PAGASA) are raised but no official suspension is declared, Seb sends a "Stay Alert" message to lower anxiety and build trust.

### 2.2. Digital Bulletin Board
*   **Refinement:** Verified Posting Only.
*   **Access Control:** Only SSCR Administration and recognized student organizations (e.g., SSC-R Supreme Student Council) can post.
*   **Organization:** Content is categorized into *Academic*, *Events*, and *Org News* to avoid the clutter typical of Facebook group chats.
*   **Goal:** Maintain the app as an official, high-trust "Digital Sanctuary."

### 2.3. Spatial Features (Maps)
*   **Refinement:** Hybrid Navigation.
*   **Nearby Essentials:** Uses standard Google Maps/Mapbox APIs to show ATMs, hospitals, and pharmacies in the Recto-España area.
*   **Campus Map:** Implemented as a "Smart Directory" rather than interactive floor plans. Rooms and offices are searchable, and the app provides text-based directions (e.g., "St. Ezekiel Hall, 3rd Floor, turn right at the stairs").

### 2.4. Seb the Stag Assistant
*   **Refinement:** Smart FAQ ($0 Cost).
*   **Technology:** Button-based navigation and a rule-based lookup system instead of an LLM-powered chatbot.
*   **Personality:** Responses are pre-written in Seb's "Upperclassman" Taglish voice to ensure personality without API costs.
*   **Scope:** Covers 90% of common campus questions (Enrollment, Registrar location, Cashier hours, etc.).

## 3. Technical Constraints & Budget
*   **Operating Cost:** $0.00/month.
*   **APIs:** Rely exclusively on free tiers (Firebase Cloud Messaging for push, Google Maps free credits).
*   **Backend:** Simple CMS for bulletin board management and FAQ updates.

## 4. Success Criteria
*   **Zero False Alarms:** 100% accuracy in suspension alerts.
*   **High Adoption:** Initial download by at least 20% of the active student population during enrollment.
*   **Sustainability:** Maintenance requires less than 2 hours of admin work per week.

---
*Prepared for the SSCR Manila Community.*