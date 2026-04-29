# MINIMART — Luxury eCommerce

> Luxury home appliances, furniture, chandeliers & interior decor. Ilorin, Kwara State.

---

## Quick Start

```bash
# 1. Unzip and open folder in VS Code

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Then open http://localhost:5173

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State | Zustand |
| Backend | Firebase (Firestore) |
| Payments | Paystack (test mode) |

---

## Configuration

### 1. Firebase Setup
Open `src/lib/firebase.js` and replace the placeholder config:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

Get these from: https://console.firebase.google.com → Your Project → Project Settings

Make sure to enable **Firestore Database** in your Firebase project.

### 2. Paystack Setup
Open `src/components/Checkout/Checkout.jsx` and replace the test key:

```js
key: 'pk_test_YOUR_PAYSTACK_TEST_KEY',
```

Get your test key from: https://dashboard.paystack.com → Settings → API Keys

> ⚠️ The current key is a placeholder test key. Use your own for real testing.

---

## Project Structure

```
minimart/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor/          # Custom dual-layer cursor
│   │   ├── Navbar/          # Glass morphing navbar
│   │   ├── Hero/            # Immersive hero with real BG image
│   │   ├── Manifesto/       # Brand philosophy + stats
│   │   ├── CategoryExplorer/ # ⭐ Signature cinematic hover interaction
│   │   ├── ProductGrid/     # Editorial asymmetric grid
│   │   ├── ProductModal/    # Product detail overlay
│   │   ├── CartSidebar/     # Slide-in cart panel
│   │   ├── Checkout/        # 3-step checkout + Paystack + Firebase
│   │   └── Footer/          # Brand footer
│   ├── data/
│   │   └── products.js      # All product & category data
│   ├── lib/
│   │   └── firebase.js      # Firebase config
│   ├── store/
│   │   └── cartStore.js     # Zustand cart state
│   ├── styles/
│   │   └── globals.css      # Design tokens + Tailwind base
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## Adding Products

Edit `src/data/products.js`. Each product needs:

```js
{
  id: 5,
  name: 'Product Name',
  category: 'Category Label',
  categoryId: 'furniture', // links to CATEGORIES
  price: 1200000,          // in Naira (no kobo)
  span: 'normal',          // 'wide', 'tall', or 'normal'
  image: 'https://...',    // Unsplash or your hosted image
  description: '...',
  specs: [['Key', 'Value'], ...],
}
```

---

## Replacing Images

All images currently pull from Unsplash. Replace any `image` URL in `src/data/products.js` with your own hosted images for production.

---

## Build for Production

```bash
npm run build
```

Output goes to `/dist` — deploy to Vercel, Netlify, or any static host.
