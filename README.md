# HomeRecord — React Frontend

The React + Vite frontend for HomeRecord. Connects to the Node.js backend API.

---

## Quick start

### 1. Install dependencies
```bash
cd homerecord-frontend
npm install
```

### 2. Start the dev server
```bash
npm run dev
```
App runs at **http://localhost:3000**

The Vite proxy forwards all `/api` calls to `http://localhost:3001` (your backend).
Make sure the backend is running first.

### 3. Build for production
```bash
npm run build
# Output goes to /dist — deploy this folder
```

---

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | HomePage | Marketing landing page with address search |
| `/search` | SearchPage | Live property search with filters |
| `/report/:id` | ReportPage | Full interactive report with deep dive modals |
| `/checkout/:id` | CheckoutPage | Stripe payment for $39 report |
| `/login` | LoginPage | Sign in |
| `/register` | RegisterPage | Create account |
| `/portal` | PortalPage | Homeowner dashboard — submit records |
| `/admin` | AdminPage | Admin review queue (admin role only) |

---

## Project structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Router + route guards
├── index.css                 # Global CSS variables
├── context/
│   └── AuthContext.jsx       # Login state, JWT management
├── services/
│   └── api.js                # All backend API calls
├── components/
│   ├── layout/
│   │   └── Navbar.jsx        # Top navigation
│   └── ui/
│       └── index.jsx         # Button, Input, Badge, Modal, Toast, etc.
└── pages/
    ├── HomePage.jsx           # Landing page
    ├── SearchPage.jsx         # Search + results
    ├── ReportPage.jsx         # Full report
    ├── LoginPage.jsx          # Login + Register (combined)
    ├── RegisterPage.jsx       # Re-export
    ├── CheckoutPage.jsx       # Checkout + Portal + Admin (combined)
    ├── PortalPage.jsx         # Re-export
    └── AdminPage.jsx          # Re-export
```

---

## Deploying to production

### Option A — Vercel (easiest, free)
```bash
npm install -g vercel
vercel
# Follow prompts — it auto-detects Vite
```
Set environment variable:
```
VITE_API_URL=https://your-backend.railway.app
```

### Option B — Netlify
```bash
npm run build
# Drag the /dist folder to netlify.com/drop
```
Add a `_redirects` file in `/public`:
```
/*  /index.html  200
```

### Option C — Serve from backend
Copy the `/dist` folder into your Express backend and serve it as static files:
```js
app.use(express.static('dist'));
app.get('*', (req, res) => res.sendFile('dist/index.html'));
```

---

## Environment variables

Create a `.env` file:
```
VITE_API_URL=http://localhost:3001
VITE_STRIPE_PK=pk_test_...
```

---

## What's next
- [ ] Wire in Stripe Elements for real card payments
- [ ] Add FEMA flood zone service
- [ ] Add email notifications
- [ ] Add property map view on search page
- [ ] Mobile responsive polish
