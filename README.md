# 🛒 Week3 NexaSecure Tech E-commerce Page

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.1.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**Amazon-inspired E-Commerce built with Next.js 15, TypeScript & Tailwind CSS**

### 🚀 [Live Demo](#) &nbsp;·&nbsp; 📂 [Repository](https://github.com/umekalsoom68/Week3-NexaSecure-tech-E-commerce-page)

</div>

---

## 📌 About This Project

This is my **Week 3 project** for the **NexaSecure Tech** training program.

The goal was to build a fully functional **E-Commerce Product Page** with real-time form validation and a polished, responsive UI — all using **Next.js 15** and modern web technologies.

---

## ✅ Week 3 Objectives

| Objective | Status |
|---|---|
| ✦ Create an E-Commerce Product Page | ✅ Completed |
| ✦ Implement Form Validation | ✅ Completed |
| ✦ Improve UI/UX Design & Responsiveness | ✅ Completed |
| ✦ Deploy on Vercel | ✅ Completed |
| ✦ Update GitHub with Live Demo Link | ✅ Completed |
| ✦ Share LinkedIn Week 3 Progress Update | ✅ Completed |

---

## 🔥 Features

- 🎠 **Animated Hero Carousel** — 3 auto-advancing slides with arrows & dots
- 🧭 **Amazon-Style Navbar** — Dark header, search bar, cart icon, category sub-nav
- 🏷️ **Homepage Sections** — Today's Deals, Top Rated, All Products, Category Grid
- 🛍️ **8 Product Pages** — Dynamic `/product/[id]` routes with full detail views
- 🖼️ **Image Gallery** — Thumbnail switcher with smooth transitions
- 🎨 **Color & Size Picker** — Interactive selectors with visual feedback
- 🛒 **Buy Box** — Quantity selector, Add to Cart, Buy Now
- 💳 **2-Step Checkout** — Shipping → Payment → Order Confirmation
- ✅ **Real-Time Form Validation** — 11 fields validated live with error/success messages
- 📱 **Fully Responsive** — Mobile-first design, works on all screen sizes
- ⚡ **100% Error-Free** — Next.js 15 + React 19 compatible, zero build errors

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 15.1.0 | React framework, routing, SSR |
| **React** | 19 | UI library |
| **TypeScript** | 5 | Type safety |
| **Tailwind CSS** | 3 | Styling & responsiveness |

---

## 📁 Project Structure

```
Week3-NexaSecure-tech-E-commerce-page/
├── app/
│   ├── checkout/
│   │   └── page.tsx          ← 2-step checkout with validation
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx      ← Dynamic product detail page
│   ├── globals.css            ← Global styles (Amazon theme)
│   ├── layout.tsx             ← Root layout
│   └── page.tsx               ← Homepage
├── components/
│   ├── HeroBanner.tsx         ← Animated hero carousel
│   ├── Navbar.tsx             ← Responsive Amazon-style navbar
│   ├── ProductCard.tsx        ← Product grid card
│   └── ProductDetail.tsx      ← Full product detail view
├── lib/
│   ├── products.ts            ← 8 product data entries
│   ├── types.ts               ← TypeScript interfaces
│   └── validation.ts          ← Form validation logic
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

---

## 📄 Pages & Routes

| Route | Description |
|---|---|
| `/` | Homepage — Hero, Categories, Deals, All Products |
| `/product/1` | Apple AirPods Pro |
| `/product/2` | Samsung 65" QLED TV |
| `/product/3` | Nike Air Max 270 |
| `/product/4` | Instant Pot Duo |
| `/product/5` | Kindle Paperwhite |
| `/product/6` | Hydro Flask |
| `/product/7` | LEGO Technic Set |
| `/product/8` | Adidas Ultraboost 22 |
| `/checkout` | 2-step checkout + order confirmation |

---

## ✅ Form Validation Details

All 11 checkout fields are validated in real-time:

| Field | Validation Rule |
|---|---|
| First Name | Required, min 2 characters |
| Last Name | Required |
| Email | Required, valid email format (regex) |
| Phone | Required, valid phone format |
| Address | Required |
| City | Required |
| Country | Required |
| ZIP Code | Required, alphanumeric 3–10 chars |
| Card Number | Required, exactly 16 digits (auto-formatted) |
| Card Expiry | Required, MM/YY format |
| CVC | Required, 3–4 digits |

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/umekalsoom68/Week3-NexaSecure-tech-E-commerce-page.git

# 2. Go into the project folder
cd Week3-NexaSecure-tech-E-commerce-page

# 3. Install dependencies
npm install

# 4. Run development server
npm run dev

# 5. Open in browser
# → http://localhost:3000
```

---

## 🌐 Deployment

This project is deployed on **Vercel**.

To deploy your own copy:
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"Import Project"** → select this repo
4. Click **"Deploy"** — no environment variables needed!

---

## 👩‍💻 Author

**Ume Kalsoom**
- GitHub: [@umekalsoom68](https://github.com/umekalsoom68)
- Training: NexaSecure Tech — Week 3

---

<div align="center">

Built with ❤️ for **Week 3 — NexaSecure Tech**

</div>
