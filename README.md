# ThinkAndCode — SmartLink Platform

Dynamic NFC & QR Hardware Stand Platform for local businesses, restaurants, retail, and clinics. Enables physical NFC tags and dynamic QR stands to route customers dynamically without reprinting hardware.

---

## 🚀 Core Features

* **Dynamic NFC & QR Redirection:**
  * **NFC Route:** `/n/[token]` (Ultra-fast HTTP 307 redirect, cache-busting).
  * **QR Route:** `/q/[token]` (Dynamic tracking and routing).
* **Two Operating Modes:**
  * **Mode A (Direct Redirect):** Instant redirect directly to Google Reviews, WhatsApp, Instagram, or any custom URL.
  * **Mode B (Branded Landing Page):** Custom mobile-optimized landing page (`/smartlink/p/[slug]`) with business logo, interactive modules, digital menu, WhatsApp ordering, and social links.
* **🛡️ Smart Review Shield (Growth ₹999 Tier):**
  * **4–5 Star Reviews:** Directs satisfied customers to Google Maps to boost public store rating.
  * **1–3 Star Reviews:** Completely blocks Google Maps; intercepts complaints privately into the business owner's private inbox (`SLFeedback`).
* **Multi-Card Business Management:**
  * Manage 1, 2, or multiple physical stands from a single unified dashboard (`/smartlink/dashboard`).
  * Independent destination control per stand (e.g., Counter stand for Reviews, Table stands for Digital Menu).
* **Role-Based Access Control (RBAC):**
  * `SUPER_ADMIN`: Full system access, card inventory generation, batch assignment.
  * `BUSINESS_OWNER`: Hardware destination configuration, page builder, private review inbox, and scan analytics.

---

## 🏷️ Plan Tiers

| Tier | Price | Highlights |
| :--- | :--- | :--- |
| **Starter** | **₹299** | Single direct destination redirect, PIN-protected self-serve updates, zero login/dashboard needed. |
| **Pro** | **₹499** | Branded mobile landing page, logo upload, digital menu, WhatsApp ordering, multi-card dashboard, scan analytics. |
| **Growth** | **₹999** | Everything in Pro + **Smart Review Shield** (4–5★ to Google Maps, 1–3★ to private owner inbox). |

---

## 🛠️ Tech Stack

* **Framework:** Next.js 16 (App Router, Server Components, Route Handlers)
* **Language:** TypeScript 5
* **Database & ORM:** PostgreSQL (Neon Serverless) with Prisma ORM 7 (`@prisma/adapter-pg`)
* **Styling:** Tailwind CSS
* **Authentication:** Custom JWT sessions stored in HTTP-only cookies

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
# Database (Neon Serverless PostgreSQL)
DATABASE_URL="postgresql://user:password@ep-host.region.aws.neon.tech/dbname?sslmode=require"

# JWT Secret for Session Authentication
JWT_SECRET="your-strong-random-secret-key"

# App Public Domain (Used for NFC/QR redirects and card URLs)
NEXT_PUBLIC_APP_URL="https://yourdomain.com"

# Admin Initial Credentials
ADMIN_Email="admin@gmail.com"
ADMIN_PASSWORD="your-secure-password"

# Optional Gemini API Key (For AI Quiz feature)
GEMINI_API_KEY=""
```

---

## 💻 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Generate Prisma Client:**
   ```bash
   npx prisma generate
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🚢 Deployment

### Vercel Deployment
1. Connect your repository to Vercel.
2. Add all environment variables in **Project Settings → Environment Variables**.
3. Vercel automatically runs `npm run build` (`prisma generate && next build --webpack`).

### VPS Deployment (Ubuntu / Nginx / PM2)
1. Install Node.js 20+ and PM2:
   ```bash
   npm install -g pm2
   ```
2. Build and start with PM2:
   ```bash
   npm run build
   pm2 start npm --name "smartlink" -- start
   pm2 startup && pm2 save
   ```
3. Configure Nginx as reverse proxy to port `3000` with SSL (Certbot).

---

## 📂 Key Platform Routes

* `/smartlink` — Public marketing page
* `/smartlink/login` — Sign in for Business Owners and Super Admin
* `/smartlink/activate/[token]` — Self-serve card activation & destination update
* `/smartlink/p/[slug]` — Customer-facing mobile landing page
* `/smartlink/dashboard` — Merchant Dashboard (Cards, Page Builder, Review Inbox, Analytics)
* `/smartlink/admin/inventory` — Super Admin hardware inventory & batch management
