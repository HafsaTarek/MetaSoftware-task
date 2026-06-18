# Product Explorer

A responsive React Single Page Application (SPA) that fetches products from the Fake Store API and allows users to search and filter products by category in real time.

## Features

- Fetch products from Fake Store API
- Real-time search functionality
- Category filtering
- Responsive design
- Loading and error handling
- Empty state handling
- Reusable React components
- Optimized filtering using `useMemo`

---

## Technologies Used

- React.js
- Vite
- Axios
- Bootstrap 5
- CSS3

---

## Installation & Setup

### Clone the repository

```bash
git clone https://github.com/HafsaTarek/MetaSoftware-task.git
```

### Navigate to the project folder

```bash
cd product-explorer
```

### Install dependencies

```bash
npm install
```

### Run the application

```bash
npm run dev
```

---

## Project Structure

```text
src/
│
├── components/
│   ├── ProductCard.jsx
│   ├── SearchBar.jsx
│   ├── CategoryFilter.jsx
│   ├── LoadingSpinner.jsx
│   └── EmptyState.jsx
    └── Navbar.jsx
│
├── hooks/
│   └── useProducts.js
│
├── services/
│   └── api.js
│
├── pages/
│   └── Products.jsx
│
├── App.jsx
└── main.jsx
```

---

## API Used

Fake Store API

```text
https://fakestoreapi.com/products
```

---

## Challenges & Solutions

### 1. Optimizing Search and Filtering

**Challenge:** Filtering products on every render can become inefficient as the application grows.

**Solution:** Used `useMemo` to memoize the filtered products list and avoid unnecessary recalculations.

---

### 2. Handling API States

**Challenge:** Users need feedback while data is loading or when an error occurs.

**Solution:** Implemented dedicated loading, and empty state components to improve user experience.

---

### 3. Component Reusability

**Challenge:** Keeping the code maintainable and scalable.

**Solution:** Broke the UI into reusable components such as:

- ProductCard
- SearchBar
- CategoryFilter
- LoadingSpinner
- EmptyState
