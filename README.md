# 🌶️ Ramniklal 1985 — Love The Spices

> *Aight check it out, fam. We talkin' straight authentic, high-grade, stone-ground Indian spices and royal mukhwas that'll wake your kitchen all the way up. No filler, no cap, 100% pure flavor straight out the vault since 1985.*

---

## 🎙️ What's The Word? (Overview)

Look, a lot of folks out here sellin' blend-ins with zero aroma, but **Ramniklal** been runnin' the spice game since **1985** out of Mahuva, Gujarat. We built this fullstack e-commerce experience from the ground up so you can cop that **cold-ground Lal Mirch, golden Haldi, Shahi Garam Masala, and royal supari-free Mukhwas** without breaking a sweat.

We talkin' ultra-crisp UI, instant search, dynamic bag calculations, persistent wishlist sync, and a locked-down Next.js App Router backend. It’s clean, it’s fast, and it hits different.

---

## ⚡ The Secret Sauce (Tech Stack)

We pulled up with the freshest tech on the block. Peep the setup:

* **Next.js 16 (App Router + Turbopack)** — Blazing fast server components and dynamic API route handlers. No sluggish reloads around here.
* **React 19** — Cookin' with the newest concurrent features and server actions.
* **Prisma ORM (v5)** — Fully type-safe database queries. No wild guesses.
* **SQLite / PostgreSQL Ready** — Local SQLite for instant local dev, ready to deploy to Supabase or AWS RDS when it's time to scale up.
* **Tailwind CSS v4** — Custom retro color palettes (`#221A5A`, `#BE5F4E`, `#DDE2D1`) giving that pure heritage aesthetic.
* **Framer Motion 12** — Smooth animations, particle bursts, and seamless page transitions.
* **Zod** — Strict schema validations so nobody slides malformed payloads into the kitchen.
* **Lucide Icons & Canvas Confetti** — Clean visual language and celebratory checkout pops.

---

## 🔥 Features That Straight Slap

### 1. 🪔 The Heritage Spice Splash Screen
When you pull up to the site, you get hit with a luxury spice grinding animation. Golden turmeric dust, red chilli particles, and a brass mortar-and-pestle grindin' down the authentic blends. It sets the tone immediately.

### 2. 🌶️ Pure Spices Showcase & Custom Weights
From **Mahuva Lal Mirch** to **16-Spice Roasted Garam Masala** and **Royal Kadak Chai Masala**, select your jar weight (`250g`, `500g`, `1kg`) and drop it straight in your bag with zero friction.

### 3. 👑 100% Supari-Free Royal Mukhwas
We got that real-deal **Royal Paan Mukhwas** with Damask rose gulkand and roasted dhana dal. Completely tobacco-free and supari-free. Pure refreshment.

### 4. 🔒 Authentication On Lock
* **Email & Password Login** — Encrypted with `bcryptjs` (salt rounds 10), issuing signed JWT tokens in `httpOnly`, `SameSite=Lax`, `Secure` cookies.
* **Password Complexity Guard** — Minimum 8 characters with uppercase, lowercase, and numbers. No lazy `password123` allowed.
* **Passwordless Mobile OTP** — Gated for production with SMS gateway integration, plus local dev testing.

### 5. ❤️ Real-Time Favourites & Wishlist Sync
Smash the heart icon on any card to save your favorites. If you're shoppin' as a guest, it stays in `localStorage`. Once you sign in, it auto-merges straight into your database account. Plus, you get a **"Move All to Cart"** button on the `/favourites` page so you can clear the whole board at once.

### 6. 🛒 Smart Bag & Server-Verified Checkout
* **Free Shipping Meter** — Real-time progress bar tracking how close you are to free express shipping (orders ₹499+).
* **Promo Code Engine** — Slide in `RAMNIK10`, `JOY10`, or `SPICE10` for an instant 10% discount.
* **Confetti Pop** — Hit checkout and watch the confetti rain down with your unique order tracking number (`RAM-XXXXXX-XXXX`).

---

## 🛡️ Security Locked Down (No Finessing)

Ain't nobody messin' with this backend. We did a full security audit and put everything on lock:

| Security Layer | How We Got It Locked |
| :--- | :--- |
| **Server-Side Pricing** | The client can't forge prices. Server fetches authentic unit prices from Prisma, verifies quantities, validates coupons, and calculates the exact final total. |
| **Rate Limiting** | Dual-mode sliding window limiter (Upstash Redis for serverless scale + in-memory fallback) shutting down brute-force and credential stuffing. |
| **Input Sanitization** | Every single API endpoint runs through Zod schemas before touching business logic or the database. |
| **HTTP Security Headers** | CSP (zero `unsafe-eval`), `X-Frame-Options: DENY`, `nosniff`, `HSTS`, `Referrer-Policy: strict-origin-when-cross-origin`. |
| **Zero Source Map Leaks** | `productionBrowserSourceMaps: false` and `poweredByHeader: false` keep internal code hidden in production. |
| **SAQ-A Tier Payments** | Zero credit card data touches our database. Only clean payment method labels and external gateway tokens. |

---

## 🚀 Runnin' The Play (Getting Started)

Wanna get this runnin' on your own machine? It’s real simple, baby.

### 1. Clone The Repo
```bash
git clone https://github.com/anuraag45/Love-the-Spices.git
cd Love-the-Spices
```

### 2. Install The Goods
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-ultra-secure-high-entropy-jwt-secret-key-32-chars-min"
NODE_ENV="development"
ALLOW_DEMO_SEED="true"
```

### 4. Push The Prisma Schema
```bash
npx prisma db push
```

### 5. Fire Up The Dev Server
```bash
npm run dev
```

Now open [http://localhost:3000](http://localhost:3000) in your browser and get ready to experience the flavor! 🌶️✨

---

## 📡 API Endpoints (The Roster)

| Method | Endpoint | What It Does |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Signs up a new customer with bcrypt hash & JWT cookie. |
| `POST` | `/api/auth/login` | Authenticates email & password, sets session cookie. |
| `POST` | `/api/auth/logout` | Clears authentication session cookie. |
| `GET` | `/api/auth/me` | Returns active user session data. |
| `POST` | `/api/auth/otp` | Dispatches and verifies phone OTP. |
| `GET` | `/api/products` | Queries the spice catalog with category filtering and keyword search. |
| `GET` | `/api/wishlist` | Pulls the active user's saved wishlist items. |
| `POST` | `/api/wishlist` | Saves a spice item to the user's wishlist in DB. |
| `DELETE` | `/api/wishlist` | Removes an item from the user's wishlist. |
| `PUT` | `/api/wishlist` | Merges guest localStorage items into user account upon login. |
| `POST` | `/api/orders` | Places order, calculates prices server-side, saves shipping & returns order ID. |
| `GET` | `/api/orders` | Fetches the authenticated customer's order history. |

---

## 📦 Building For Production

When you're ready to ship this to production (Vercel, AWS, or Docker):

```bash
npm run build
npm run start
```

---

## 🤝 Community & Support

* **Heritage Brand**: Ramniklal Artisanal Spices & Mukhwas (Est. 1985, Mahuva)
* **Tagline**: *Shuddhata Aur Swad Ka Asli Sangam!*

*Made with big love, pure spices, and relentless engineering.* 🌶️🔥
