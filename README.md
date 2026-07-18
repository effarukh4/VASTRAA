# Vastraa — Ethnic Wear Shop

A React shopping app for ethnic wear and accessories, built for the *React
Masterclass — Context API & Redux Toolkit* . Browse by
category, save pieces to a wishlist, and check out — all state management
lives under the hood rather than being called out anywhere in the UI.

## Run it

```bash
npm install
npm run dev
``

## Features

- **Categories** — Women, Men, Accessories, Clothes, filterable from the nav
- **Cart** — add, remove, adjust quantity, running total, checkout flow (slide-out bag drawer)
- **Wishlist** — heart any product to save it for later, move it to the bag in one tap (slide-out drawer)
- Loading and error states while the catalog fetches

## Why the state is split this way

- **Redux** owns anything that's core commerce logic and could grow complex:
  the product catalog (fetched async) and the cart (add/remove/quantity math).
- **Context** owns the wishlist — a simpler, more contained piece of shared
  state that doesn't need Redux's machinery, which is exactly the kind of
  case Context is meant for.

## Folder structure

```
src/
├── app/store.js
├── context/WishlistContext.jsx
├── features/
│   ├── products/productsSlice.js
│   └── cart/cartSlice.js
├── components/
│   ├── layout/     (Navbar, Hero, Footer)
│   ├── product/    (ProductCard, ProductGrid)
│   └── cart/       (CartDrawer, WishlistDrawer)
├── data/catalogApi.js
├── App.jsx
└── main.jsx
public/
├── products.json   (the "API" the async thunk fetches)
└── images/         (product photos, referenced by path in products.json)
    ├── shalwar-kameez.jpg
    ├── polo-shirt.jpg
    ├── chino-pants.jpg
    ├── mules.jpg
    ├── womens-shirt.jpg
    ├── trouser.jpg
    ├── dupatta.jpg
    ├── slides.jpg
    ├── heels.jpg
    ├── handbag.jpg
    ├── tote-bag.jpg
    ├── wallet.jpg
    └── cardholder.jpg
```

## Stack

React 18 · Vite · Redux Toolkit · React Redux · Context API · React Icons

## Note

Product photography is placeholder stock imagery for demo purposes — this
is a learning project, not a real storefront.
