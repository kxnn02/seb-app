# Initial Concept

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

# Product Guide: Seb the Stag (SSCR Manila Campus Companion)

## 1. Vision & Purpose
To create a high-trust "Digital Sanctuary" for the SSCR Manila community that provides reliable, real-time information with zero operating costs. The app, personified by **Seb the Stag**, acts as an upperclassman mentor, guiding students through campus life and safety.

## 2. Target Audience
*   **Students:** Primary users who need suspension alerts, campus maps, and quick answers.
*   **Admin & Faculty:** Official sources of truth for academic and administrative announcements.
*   **Student Organizations:** Verified creators of event and organizational news.

## 3. Core Features (MVP)

### 3.1. Smart Class Suspension Alerts
*   **Automated Logic:** Immediate alerts for PAGASA Signal No. 3+ (Automatic suspension).
*   **The 2-Source Rule:** Verification from Manila PIO, SSCR Official, or DILG for signals below No. 3 or localized events.
*   **Predictive Alerts:** "Stay Alert" messages when weather signals are active but no official declaration has been made.
*   **Delivery:** Real-time **Push Notifications** via Firebase Cloud Messaging.

### 3.2. Digital Bulletin Board
*   **Verified Content:** Only authorized accounts (Admin/Orgs) can post.
*   **Categorization:** Academic, Events, and Org News to prevent information overload.
*   **Trust:** A clutter-free alternative to chaotic Facebook group chats.

### 3.3. Smart FAQ Assistant
*   **Personality:** "Upperclassman" persona using a friendly Taglish (Filipino-English) tone.
*   **Technology:** Zero-cost, button-based lookup system (not LLM-powered) covering 90% of enrollment, registrar, and cashier queries.

### 3.4. Spatial Features (Maps)
*   **Nearby Essentials:** Integration with Google Maps API (Free Tier) for ATMs, hospitals, and pharmacies in Recto.
*   **Campus Directory:** Searchable text-based directions for campus rooms and offices.

## 4. Platform & Management
*   **Platform:** Native-feel **Mobile Application (Android/iOS)**.
*   **Admin Access:** A **Web-based CMS** for authorized personnel to manage bulletins and FAQs without technical expertise.

## 5. Success Metrics
*   **Accuracy:** 100% reliability in suspension alerts (Zero false alarms).
*   **Engagement:** Adoption by 20% of the student population within the first enrollment cycle.
*   **Sustainability:** Maintenance time kept under 2 hours per week.
