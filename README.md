# Sri Seta Astrology Platform (ශ්‍රී සෙත ජ්‍යොතිෂ සේවය)

> An advanced, full-stack, AI-driven astrology and consultation web platform that modernizes traditional Sri Lankan astrological services. It combines Generative AI, cloud database persistence, authentic proprietary astrological insights, and a luxury glassmorphic design to provide personalized horoscope readings in authentic Sinhala.

---

## 🌟 Project Overview

**Sri Seta Astrology Platform** is a complete digital solution tailored for traditional astrological consultations (led by senior astrologer Shriani Samaraweera). The platform bridges centuries-old Vedic and Sri Lankan astrological methods with cutting-edge software engineering. 

Users can register, log in to an isolated personal account, enter their birth details (Birth Date, Janma Lagna, Navamshaka, and 9 planetary house positions), and receive an instant, in-depth astrological analysis generated via **Google Gemini AI**. All user data and generated reports are stored securely in **MongoDB Atlas** with user-level isolation. In addition, the platform features a comprehensive Zodiac & Planetary Overview carousel (ග්‍රහ ලොව පෙර දැක්ම), an interactive consultation booking workflow and direct WhatsApp consultation linking.

<img width="1024" height="572" alt="9a10bb28-b41d-44f7-a176-ee1f6c3d4764" src="https://github.com/user-attachments/assets/683248e2-a4a1-424e-9783-9939254e5e50" />

---

## 🎯 Key Features & Capabilities

* **🤖 Personalized AI Horoscope Engine (Google Gemini AI)**:
  - Generates deep, authentic Sinhala astrological readings based on traditional Sri Lankan planetary rules and Bhava positions.
  - Covers key life domains: Higher Education (අධ්‍යාපනය), Marriage & Relationships (විවාහය), Career & Profession (රැකියාව), Wealth & Property (දේපළ), Children (දරුපල), and Foreign Travel (විදේශගතවීම).
  - Built-in traditional astrological fallback engine ensuring 100% uptime even during external API downtime.

* **🔐 Secure Authentication & Multi-User Isolation**:
  - JWT (JSON Web Token) authentication architecture with `bcryptjs` password hashing.
  - Private user profiles where each user's horoscope charts and reports are strictly separated and stored in **MongoDB Atlas**.
  - One-click clear feature allowing users to safely reset their form inputs, cached readings, and cloud records.

* **🪐 Original Zodiac & Planetary Insights (ග්‍රහ ලොව පෙර දැක්ම)**:
  - Specially curated traditional Sri Lankan astrological descriptions for all 12 Rashi/Lagna signs.
  - Interactive, auto-sliding carousel displaying authentic astrological characteristics, governing planets (අධිපති ග්‍රහයින්), and traits.

* **🎨 Luxury Glassmorphic UI/UX**:
  - Bespoke dark-gold celestial theme with smooth Framer Motion micro-interactions, responsive mobile-first navigation, and tailored Sinhala typography.
  - Interactive modals for authentication, chart entry, and consultation requests.

* **📱 Consultation & Service Booking Integration**:
  - Integrated Service Booking modal connecting users directly to Astrologer Shriani Samaraweera.
  - Automated WhatsApp message generation formatted with the user's birth chart parameters for personalized inquiries.

---

## 🔐 Enterprise Authentication (WSO2 Asgardeo / Choreo Labs)

Sri Seta Astrology integrates **WSO2 Asgardeo / Choreo Labs** to provide enterprise-grade Identity and Access Management (IAM) alongside existing email/password accounts:

* **Identity Provider**: WSO2 Asgardeo / Choreo Labs (`orgzu1ng` tenant) powered by **OAuth 2.0** and **OpenID Connect (OIDC)**.
* **Security Flow**: Implements **Authorization Code Flow with PKCE (`S256`)** and confidential server-side token exchange at `/api/auth/callback/asgardeo` using `CHOREO_CLIENT_ID` and `CHOREO_CLIENT_SECRET`, with strict `choreo_oidc` session cookie cleanup and dynamic origin callback handling.
* **User Onboarding**: Supports a custom **Self-Registration** flow with **Email OTP verification** so new users can register and sign in seamlessly.
* **UI & Access Control**: Features a responsive official blue **"Continue with WSO2 / Choreo Labs"** login button with active expanding ring animations inside the authentication card, unlocking personalized **Horoscope (`පලාපල විස්තර`)** content upon sign-in.

---

## 🛠️ Technology Stack & Architecture

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, Vite |
| **Styling & Design System** | Tailwind CSS, Custom Glassmorphism, Sinhala Fonts |
| **Animations & Icons** | Framer Motion, Lucide React |
| **Routing** | React Router v7 |
| **Backend & Microservices** | Node.js Serverless Functions (Vercel Edge / Node runtime) |
| **Database** | MongoDB Atlas (Cloud NoSQL), Mongoose ODM |
| **Artificial Intelligence** | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| **Authentication & Security** | WSO2 Asgardeo / Choreo Labs (OAuth 2.0 / OIDC + PKCE), JWT (JSON Web Tokens), `bcryptjs` (Salt & Hash) |
| **Hosting & Deployment** | Vercel Serverless Platform |

---

## 📸 Screenshots

<img width="1422" height="794" alt="Hero & Astrology Showcase" src="https://github.com/user-attachments/assets/e0f0db6c-e883-4b9b-95b5-f78b9e5c4028" />

<img width="1422" height="750" alt="Personalized AI Horoscope Modal" src="https://github.com/user-attachments/assets/3f11a4dd-7a99-4384-ab24-7bcb159b7f68" />

<img width="1424" height="775" alt="Screenshot 2026-10-19 at 17 35 58" src="https://github.com/user-attachments/assets/3bc9b047-a249-4120-8a8d-d1a883ab4b0f" />

<img width="1424" height="775" alt="Screenshot 2026-10-19 at 17 36 20" src="https://github.com/user-attachments/assets/d36c46c2-f488-45db-a825-e5ad7e6792fe" />

<img width="1424" height="775" alt="Screenshot 2026-10-19 at 17 37 12" src="https://github.com/user-attachments/assets/d104dc9a-a73d-46f5-99b5-95ee250abdc4" />

<img width="1414" height="760" alt="Services & Consultation Details" src="https://github.com/user-attachments/assets/3f45a074-bab3-488a-b06e-a96ee63b8c77" />

<img width="1422" height="794" alt="Weekly Horoscope Live Feed" src="https://github.com/user-attachments/assets/38375849-3cd5-4234-8dd2-20b70414aa06" />

---

## 👥 Registered Users (Testing & Evaluation)

For demonstration, evaluation, and grading purposes, you can use the following pre-registered user accounts:

| Name (නම) | Email (ඊමේල්) | Password (මුරපදය) | Access Level |
| :--- | :--- | :--- | :--- |
| **Dulana** | `dulanachathurma99@gmail.com` | `123456` | Registered Member |
| **Samaraweera** | `s@gmail.com` | `123456` | Registered Member |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/dulanachathurma/sriseta-astrology-platform.git
   cd sriseta-astrology-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory (see `.env.example` for all options):
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GEMINI_API_KEY=your_gemini_api_key

   # WSO2 Asgardeo / Choreo Labs (OAuth 2.0 / OIDC)
   VITE_CHOREO_CLIENT_ID=your_choreo_labs_client_id
   VITE_CHOREO_ISSUER=https://api.asgardeo.io/t/your_org_name
   CHOREO_CLIENT_ID=your_choreo_labs_client_id
   CHOREO_CLIENT_SECRET=your_choreo_labs_client_secret_if_confidential
   CHOREO_ISSUER=https://api.asgardeo.io/t/your_org_name
   ```

4. **Run local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
├── api/                           # Vercel Serverless Functions
│   ├── auth/                      # Authentication endpoints (login, register)
│   ├── horoscope/                 # AI Horoscope generator handler
│   ├── user/                      # User profile & horoscope storage endpoints
│   ├── models/                    # Mongoose database models (User.js)
│   └── lib/                       # MongoDB connection & user store helpers
├── public/                        # Static assets, branding & images
├── src/
│   ├── components/                # Modular UI components (HoroscopeModal, ServiceForm, etc.)
│   ├── context/                   # Global state providers (AuthContext.jsx)
│   ├── pages/                     # Route-level views (Home.jsx)
│   ├── utils/                     # Site configuration and helpers
│   ├── App.jsx                    # Root layout and routing
│   └── main.jsx                   # Application entry point
├── apiDevPlugin.js                # Vite local dev plugin to emulate serverless routes
├── vercel.json                    # Vercel deployment configuration
└── README.md                      # Project documentation
```

---

## 🌐 Deployment

The project is configured for continuous zero-config deployment on **Vercel**:
1. Connect your GitHub repository to Vercel.
2. In the Vercel Project Settings, add the required Environment Variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `VITE_CHOREO_CLIENT_ID`
   - `VITE_CHOREO_ISSUER`
   - `CHOREO_CLIENT_ID`
   - `CHOREO_CLIENT_SECRET`
   - `CHOREO_ISSUER`
3. Trigger a deployment. Both static frontend assets and serverless functions deploy automatically.

---

## 📄 License & Attribution

© 2026 **ශ්‍රී සෙත ජ්‍යොතිෂ සේවය (Sri Seta Astrology Service)**. All Rights Reserved.
Developed with ❤️ by [Dulana Chathurma](https://github.com/dulanachathurma).
