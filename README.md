# Mini E-Commerce Store

A clean, responsive mini e-commerce store built with React, Redux Toolkit, React Router, and Tailwind CSS. It supports product browsing, search, filtering, sorting, a product detail view, and a full cart/checkout flow.

## Features

- Product grid with search, category filter, and price sorting
- Product detail page with quantity selection
- Cart management (add, remove, update quantity)
- Checkout summary with order placement
- Responsive layout and modern UI

## Tech Stack

- React 19 + Vite
- Redux Toolkit + React Redux
- React Router
- Tailwind CSS
- DummyJSON API

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Source

This project uses the DummyJSON products API:
https://dummyjson.com/products

## Project Structure

```text
src/
	Components/   # Reusable UI components
	Pages/        # Route-level pages
	store/        # Redux store and slices
```

## Notes

- Category data is loaded from `/products/categories`.
- Search uses a 500ms debounce before requesting `/products/search`.
