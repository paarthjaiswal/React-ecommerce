<!-- PORTFOLIO:META:START
{
  "order": 3,
  "title": "React E-Commerce",
  "subtitle": "Redux storefront with JWT auth & checkout",
  "timeframe": "March 2026",
  "span": "1x1",
  "previewType": "iframe",
  "skills": ["React", "Redux Toolkit", "REST APIs", "JWT Auth", "Tailwind CSS"],
  "techStack": ["React 19", "Redux Toolkit", "React Router 7", "Tailwind CSS v4", "Vite"],
  "description": [
    {
      "label": "Problem",
      "text": "E-commerce frontends need synchronized auth sessions, catalog filtering, cart updates, and checkout state across protected routes."
    },
    {
      "label": "Outcome",
      "text": "Built a modular React 19 and Redux Toolkit SPA with JWT persistence, multi-facet product filtering, and end-to-end order checkout."
    }
  ],
  "impactMetric": "4 Redux slices syncing JWT cart & orders",
  "roleFit": "Frontend / Full-Stack Engineer",
  "architectureFlow": ["React Router Views", "Redux Toolkit Store", "Async API Modules", "REST + JWT Backend"],
  "benchmarks": [
    { "label": "State Store", "value": "Redux Toolkit (4 slices)" },
    { "label": "Auth Flow", "value": "Bearer JWT via localStorage" },
    { "label": "Routing", "value": "15 routes (4 JWT-protected)" }
  ],
  "schemaSnippet": "export const store = configureStore({\n  reducer: {\n    user: authSlice,\n    productlist: productReducer,\n    cart: cartSlice,\n    order: orderSlice\n  },\n});"
}
PORTFOLIO:META:END -->

# React E-Commerce

> Modular React 19 and Redux Toolkit storefront featuring JWT authentication, catalog filtering, and checkout workflows.

## Overview

A single-page e-commerce storefront built with React, Redux Toolkit, and Tailwind CSS v4 that connects to a REST backend for user accounts, product discovery, cart persistence, and order placement.

- **The Problem:** Shopping flows break down without a single source of truth linking auth tokens, server-synced cart items, and checkout addresses.
- **The Solution:** Centralizes state across four Redux Toolkit slices (`user`, `productlist`, `cart`, `order`) with route guards and token-authenticated API thunks.

## Key Features

- **JWT Auth & Route Guards:** Supports sign-up, login, `localStorage` (`jwt_token`) session restoration, and `<Protect>` route wrappers for private pages.
- **Catalog Filtering & Sorting:** Filters products by backend categories and brands while sorting by rating or price via `CategoryFilter` and `ProductList`.
- **Product Detail Views:** Displays galleries, ratings, color/size selectors, and add-to-cart actions at `/product/:id`.
- **Server-Synced Cart:** Creates, updates quantities, deletes items, and clears the cart through authenticated `/cart` endpoints.
- **Multi-Address Checkout:** Uses `react-hook-form` to add shipping addresses, select saved addresses, choose cash/card payment, and place orders.
- **Profile & Theme Persistence:** Edits user details and saved addresses on `/myprofile` with persistent light/dark mode toggling in `Navbar`.

## Tech Stack & Architecture

- **Frontend:** React 19, Vite 6, React Router DOM 7
- **State & Forms:** Redux Toolkit, React Redux, React Hook Form
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), Headless UI, Heroicons, Lucide, React Feather, React Icons
- **API & Tooling:** Fetch REST client, `json-server` (dependency), ESLint 9

```mermaid
flowchart LR
  UI[React Pages & Features] --> Router[React Router & Protect Guard]
  Router --> Store[Redux Toolkit Store]
  Store --> API[Async API Modules]
  API --> Backend[REST & JWT Backend :8080 / :3000]
```

- **Feature-First Layout:** Separates domain logic in `src/Features/*` (Auth, Cart, CategoryFilter, ProductList, order) from route shells in `src/Pages/*`.
- **Unified Store Wiring:** `src/app/store.js` combines `user`, `productlist`, `cart`, and `order` slices and restores sessions on boot in `src/App.jsx`.
- **Token-Scoped Requests:** `authAPI.js`, `cartApi.js`, and `orderApi.js` inject `Authorization: Bearer <token>` headers from `localStorage`.

## Run Locally

**Prerequisites:** Node.js, npm, and a running backend server on `http://localhost:8080` (`http://localhost:3000` for filtered `/products` queries).

```bash
git clone https://github.com/paarthjaiswal/React-ecommerce.git
cd React-ecommerce
npm install
npm run dev
```
