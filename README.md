# 🛍️ ShopReact — E-Commerce App

A full-featured e-commerce single-page application built with React, Redux Toolkit, and Tailwind CSS.

## Features

- **Authentication** — Register & login with Formik + Yup validation, session persisted in localStorage
- **Protected Routes** — Exam, Cart, Product Details all require login
- **Product Listing** — Fetched from [DummyJSON API](https://dummyjson.com) with pagination (12/page) and search
- **Featured Slider** — Auto-playing product slider on the Home page with prev/next controls
- **Product Details** — Full details page with Add to Cart and stock info
- **Shopping Cart** — Add, remove, increase/decrease quantity, clear cart, total price
- **Contact Us** — Formik form with phone input (react-phone-number-input) and Yup validation
- **Multi-language** — English / Arabic with RTL support via React Context
- **404 Page** — Styled not-found page with back button

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tool |
| Redux Toolkit | Cart state management |
| React Router v7 | Navigation & protected routes |
| Formik + Yup | Form handling & validation |
| Axios | API requests |
| Tailwind CSS v4 | Styling |
| React Context | Auth & language state |

## Project Structure

```
src/
├── components/
│   ├── login.jsx          # Register form (Formik + Yup)
│   ├── Home.jsx           # Hero + featured products slider
│   ├── Products.jsx       # Product grid with pagination & search
│   ├── ProductDetails.jsx # Single product page
│   ├── Cart.jsx           # Shopping cart
│   ├── ContactUs.jsx      # Contact form with phone input
│   ├── Header.jsx         # Navbar with logout & cart badge
│   ├── NotFound.jsx       # 404 page
│   └── ProtectedRoute.jsx # Auth guard wrapper
├── contexts/              # React Context definitions
├── contextProviders/      # Auth & Language providers
└── redux/
    ├── store.js
    └── reducers/cartSlice.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## API

Products are fetched from [DummyJSON](https://dummyjson.com/docs/products) — a free fake REST API for e-commerce prototyping.

> **Note:** Authentication is simulated client-side using localStorage. In production, use a real backend with JWT tokens and password hashing.
