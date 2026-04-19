# 🔥 Ember — Vue 3 E-Commerce Store

A full-featured, production-ready e-commerce storefront built with Vue 3, TypeScript, Pinia, and Tailwind CSS. Designed with a warm, modern aesthetic and packed with bonus features.

![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![Pinia](https://img.shields.io/badge/Pinia-2.1-FFD859)

## ✨ Features

### Core
- **Product Listing** — Grid layout with category filtering, search, and sort options
- **Product Detail Pages** — Image gallery with thumbnails, related products, breadcrumbs
- **Shopping Cart** — Persistent cart with add/remove/update quantity, slide-over drawer
- **Checkout** — Multi-section form with real-time field validation and order processing
- **Responsive Design** — Mobile-first layout, collapsible filters, touch-friendly UI
- **Loading & Error States** — Skeleton loaders, error boundaries, empty states

### Bonus
- **🌙 Dark Mode** — Toggle with OS preference detection, persisted to localStorage
- **📄 Pagination** — Smart pagination with page numbers, ellipsis, and nav arrows
- **👀 Recently Viewed** — Tracks last 8 viewed products via localStorage
- **💀 Skeleton Loaders** — Shimmer animations for improved perceived performance
- **🧪 Unit Tests** — Vitest tests for cart logic and utility functions (19 test cases)

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API + `<script setup>`) |
| State | Pinia |
| Routing | Vue Router 4 |
| Styling | Tailwind CSS 3 |
| Build | Vite 5 |
| Language | TypeScript 5 |
| Testing | Vitest + @vue/test-utils |
| API | [DummyJSON](https://dummyjson.com) |

## 📁 Project Structure

```
src/
├── assets/          # Global CSS (Tailwind layers, custom components)
├── components/
│   ├── cart/        # CartDrawer
│   ├── checkout/    # CheckoutForm with validation
│   ├── common/      # ErrorState, EmptyState, StarRating, Skeleton, Pagination
│   ├── layout/      # AppHeader, AppFooter
│   └── products/    # ProductCard, ProductGrid, ProductFilters, ImageGallery, RecentlyViewed
├── composables/     # useFormatters (price, rating, truncation helpers)
├── router/          # Vue Router config with lazy-loaded routes
├── stores/          # Pinia stores (products, cart, theme, recentlyViewed)
├── types/           # TypeScript interfaces
└── views/           # Page components (Home, Products, ProductDetail, Cart, Checkout, OrderSuccess, 404)
tests/               # Vitest unit tests
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/vue-ecommerce.git
cd vue-ecommerce

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm run test
```

## 📸 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, category pills, featured products |
| Products | `/products` | Filterable grid with sidebar, pagination |
| Product Detail | `/product/:id` | Gallery, add-to-cart, related products |
| Cart | `/cart` | Full cart management, order summary |
| Checkout | `/checkout` | Validated form, order review |
| Order Success | `/order-success` | Confirmation page |

## 🎨 Design

- **Font**: DM Serif Display (headings) + Plus Jakarta Sans (body)
- **Colors**: Warm orange brand palette (`#ee7711`) with neutral grays
- **Animations**: Page transitions, skeleton shimmer, scale-in, slide-up
- **Dark Mode**: Full dark theme with smooth transitions

## 📝 License

MIT — feel free to use this as a portfolio project, learning reference, or starter template.
