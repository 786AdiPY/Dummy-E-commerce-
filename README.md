# E-commerce Template (Frontend-only)

This is an intermediate e-commerce frontend template built with React + Vite.
It is intentionally backend-free: product data is loaded from `public/products.json` and the cart is stored in `localStorage`.

## Features
- Product listing and detail pages
- Cart with quantity updates and persisted in localStorage
- Mock checkout flow (no payments)
- Simple routing with react-router-dom
- Easy to extend with a real backend or mocked API (MSW/JSON Server)

## How to run
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open `http://localhost:5173` (Vite default) in your browser.

## Files of interest
- `public/products.json` — sample product data
- `src/utils/cart.js` — cart persistence helpers (localStorage)
- `src/pages` — page components (Products, ProductDetail, Cart, Checkout)

## For documentation
There's a `docs/documentation_template.md` included with recommended sections to document in your project.

