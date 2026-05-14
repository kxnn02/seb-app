# Tech Stack: Seb the Stag

## 1. Frontend (Mobile & Web)
*   **Framework:** **React Native with Expo** (Managed Workflow).
    *   *Why:* Fast cross-platform development, easy OTA (Over-The-Air) updates, and robust push notification support.
*   **Language:** **TypeScript**.
    *   *Why:* Type safety ensures higher code quality and easier maintenance.
*   **Styling:** **NativeWind (Tailwind CSS)**.
    *   *Why:* Rapid UI development with utility classes; ideal for the pixel-art grid system.
*   **State Management:** **Zustand**.
    *   *Why:* Extremely lightweight and performant for real-time alert updates and user preferences.

## 2. Backend & Services (Zero Cost)
*   **Platform:** **Firebase**.
    *   **Database:** **Cloud Firestore** (NoSQL). Real-time sync for alerts and bulletins.
    *   **Authentication:** **Firebase Auth** (Email/Password or Anonymous for students).
    *   **Push Notifications:** **Firebase Cloud Messaging (FCM)**.
    *   **Hosting:** **Firebase Hosting** for the Admin Web CMS.
*   **Storage:** **Firebase Storage** (Free Tier) for bulletin board images and assets.

## 3. APIs & Integrations
*   **Maps:** **Expo Maps (Native)**.
    *   *Why:* Uses native Apple/Google maps on the device, minimizing API key usage and costs.
*   **Weather Data:** **PAGASA / OpenWeather** (Free Tier).
    *   *Why:* To fetch tropical cyclone signals for automated suspension triggers.

## 4. Development & Tools
*   **Version Control:** Git (GitHub).
*   **CI/CD:** GitHub Actions (Free Tier) for automated builds.
*   **Design:** Pixel-art assets (custom-made or sourced) aligned with the "tarsi" style.
