# Dapur Praktis — Frozen Food Rumahan

> **Lauk Beku Rumahan, Siap Saji dalam 5 Menit.**

A modern, warm, and highly accessible **B2C e-commerce website** for homemade frozen
foods (Dimsum Ayam, Nugget Ayam Homemade, Ayam Ungkep Bumbu Kuning, Tahu Bakso,
Sambal Frozen, and more). Customers browse products, add them to a cart, and check
out directly via a pre-filled WhatsApp message. An integrated **Admin Dashboard**
lets the store owner manage products and microblog articles — all persisted locally
in the browser via `localStorage`.

Built with **pure vanilla HTML5, CSS3, and JavaScript** — no frameworks, no bundlers,
no `npm install`. Open `index.html` directly in a browser, or serve the folder with
any static file server.

---

## ✨ Features

### Public Storefront (`index.html`)
- **Sticky glassmorphism header** with brand logo, in-page navigation, cart indicator
  with animated count badge, and a prominent "Pesan via WhatsApp" CTA.
- **Interactive Three.js 3D hero** — floating geometric "freshness particles" (spheres,
  rounded cubes, icosahedra, tori) and a drifting steam particle field. Reacts to
  `pointermove` and scroll depth. Graceful **CSS fallback** when WebGL/Three.js is
  unavailable or `prefers-reduced-motion: reduce` is set.
- **Warm Bento Grid** of advantages: 100% Tanpa Pengawet, Cepat & Praktis,
  Fresh-Frozen system, Pesan Mudah, Resep Rumahan Asli.
- **Product Showcase** with category filter chips (Semua / Siap Goreng / Siap Kukus /
  Sambal & Pelengkap), live search, image-with-fallback cards, badges
  (Terlaris / Stok Terbatas / New), per-product "+ Keranjang" and "Beli Langsung".
- **Shopping Cart Drawer** — slide-in drawer with quantity steppers, remove item,
  subtotal, empty state, and a WhatsApp checkout that auto-builds a structured
  order message ("Halo Dapur Praktis, saya ingin memesan: ...").
- **Microblog / Latest Updates** — 3 most recent articles with cover, category,
  date, excerpt, and an accessible modal reader for the full content.
- **Testimonials** with avatars, names, and roles (Ibu Rumah Tangga, Anak Kos,
  Pekerja Kantoran), clearly labeled as demo content.
- **4-step "How to Order"** section and a high-contrast CTA banner.
- **Footer** with quick links, social icons, WhatsApp contact, delivery area notice,
  operating hours, payment options, and an admin access link.

### Admin Dashboard (`admin.html`)
- **Demo login screen** with a clear warning: "Sesi Demo / LocalStorage Storage Only.
  Bukan untuk Produksi." Credentials: `admin` / `admin123`. Session persists for 8 hours.
- **Sidebar layout** (collapsible on mobile) with Overview, Kelola Produk,
  Kelola Artikel/Blog, Lihat Toko, and Logout.
- **Overview** metric cards: Total Produk, Total Artikel, Kategori Aktif, and
  Status Operasional (Buka / Tutup Sementara). Includes a "Produk Terbaru" list.
- **Product CRUD** — searchable table with image thumbnail, name, category, price,
  unit, stock status, and badges. Add/Edit modal with: Name, Price, Unit, Category,
  Stock Status, Badges (chip selector), Description, and Image (URL **or** Base64
  file upload with live preview). Delete with confirmation dialog.
- **Microblog CRUD** — searchable card grid. Add/Edit modal with: Title, Date,
  Category, Excerpt, Content (multi-paragraph), and Image (URL or Base64 upload).
- **Seamless localStorage binding** — every product or article change is written to
  `localStorage`; the public page picks it up on reload (or instantly via the
  `storage` event across open tabs).
- **Pre-populated seed data** — 5 appetizing products and 3 blog posts are seeded on
  first run if `localStorage` is empty.

### Cross-cutting
- Fully **responsive** from 320px to 2560px and beyond.
- **Accessible**: ARIA labels, keyboard-navigable modals & drawer, focus-visible
  outlines, `prefers-reduced-motion` support, semantic landmarks, skip link.
- **Loading / empty states** for products, cart, and articles.
- **Toast notifications** for cart actions and admin save/delete operations.
- **Deployment-ready** configs for Vercel, Netlify, and GitHub Pages.

---

## 🎨 Design System

| Token | Value | Role |
| --- | --- | --- |
| Cream | `#FDFBF7` / `#F7F1E5` | Base background (60%) |
| Ivory | `#FFFFFF` | Surface / cards (30%) |
| Olive | `#8B865C` / `#EFECE1` | Soft accent surfaces |
| Terracotta | `#D87355` | Primary CTA (10%) |
| Golden | `#E59850` | Secondary accent / gradients |
| Navy | `#0F1B36` | Text / dark neutral |
| Forest | `#2E6F40` | Success / freshness |

**Typography:** Plus Jakarta Sans (headings), Inter (body), Playfair Display (display).

**Motion:** cubic-bezier easing, scroll-linked parallax, IntersectionObserver
reveal-on-scroll, animated 3D hero, and reduced-motion fallbacks throughout.

---

## 📁 Project Structure

```
dapur-praktis/
├── index.html               # Public landing page
├── admin.html               # Admin dashboard (login + CRUD)
├── vercel.json              # Vercel clean URLs + security headers
├── netlify.toml             # Netlify static config + headers + redirects
├── .nojekyll                # GitHub Pages compatibility
├── README.md                # This file
├── css/
│   └── style.css            # Design system, bento grid, admin styles, responsive
└── js/
    ├── app.js               # Public page: cart, WhatsApp, localStorage sync, render
    ├── admin.js             # Admin: auth, CRUD, modals, image upload
    └── motion.js            # Three.js 3D hero + scroll/reveal effects + fallback
```

---

## 🚀 Local Setup

No build step. Pick any one of these:

### Option A — Open directly
Double-click `index.html`. Everything works, including `localStorage`.
> Some browsers restrict `localStorage` on `file://` for certain features; if you see
> odd behavior, use Option B.

### Option B — Python static server
```bash
cd dapur-praktis
python3 -m http.server 8080
# open http://localhost:8080
```

### Option C — Node (no install)
```bash
cd dapur-praktis
npx serve .          # or: npx http-server -p 8080
```

---

## 🗄️ How localStorage Works

All data lives in the browser under these keys:

| Key | Purpose |
| --- | --- |
| `dp_products` | Array of product objects |
| `dp_posts` | Array of blog post objects |
| `dp_cart` | Current shopping cart |
| `dp_admin_auth` | Admin session `{ user, exp }` |
| `dp_seeded_v1` / `dp_seeded_admin_v1` | Seed-once flags |

- On first load (either page), if the relevant keys are empty, **seed data** is
  written so the store looks alive immediately.
- The public page (`app.js`) **reads** products & posts to render.
- The admin page (`admin.js`) **reads and writes** the same keys.
- Open the public page and admin in two tabs: edits in admin appear in the store
  after a reload, or instantly if both tabs are open (via the `storage` event).
- To reset everything, run in the browser console:
  ```js
  ['dp_products','dp_posts','dp_cart','dp_admin_auth','dp_seeded_v1','dp_seeded_admin_v1']
    .forEach(k => localStorage.removeItem(k));
  location.reload();
  ```

### Product object shape
```json
{
  "id": "p-dimsum-ayam",
  "name": "Dimsum Ayam",
  "price": 28000,
  "unit": "/ 10 pcs",
  "category": "Siap Kukus",
  "stock": "Tersedia",
  "badges": ["Terlaris"],
  "description": "Dimsum ayam rumahan dengan kulit lembut…",
  "image": ""
}
```

### Post object shape
```json
{
  "id": "post-1",
  "title": "Cara Menggoreng Dimsum agar Kulit Tetap Lembut",
  "date": "2026-11-28",
  "category": "Tips Masak",
  "excerpt": "Banyak yang mengeluhkan…",
  "content": "Dimsum rumahan yang dibekukan…",
  "image": ""
}
```

> `image` can be an empty string (placeholder used), a remote URL, or a Base64
> data URI produced by the file uploader (capped at ~1.5 MB to stay within
> `localStorage` quotas).

---

## 🔐 Admin Access

1. Open `admin.html` (or click "Admin" in the footer of the public page).
2. Log in with **`admin` / `admin123`** (or click "Isi otomatis").
3. Use the sidebar to switch between Overview, Kelola Produk, and Kelola Artikel/Blog.
4. Add / edit / delete records — changes save instantly to `localStorage`.
5. Click "Lihat Toko" to open the public page and verify your changes.

> ⚠️ **This is a demo only.** There is no real authentication, no server, and no
> password hashing. Anyone with access to the browser can log in and edit. Do
> **not** deploy this admin panel as-is for a real production store.

---

## ☁️ Deployment

The site is 100% static — deploy the entire folder to any static host.

### Vercel
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, **New Project → Import** the repo.
3. Framework preset: **Other**. Build command: _(empty)_. Output directory: `.` (root).
4. `vercel.json` already configures clean URLs, security headers, and asset caching.
5. Deploy. Your site is live at `https://<project>.vercel.app`.

Or via CLI:
```bash
npm i -g vercel
cd dapur-praktis
vercel            # preview
vercel --prod     # production
```

### Netlify
1. Push to a Git repo, then **New site from Git** in Netlify.
2. Build command: _(empty)_. Publish directory: `.` (root).
3. `netlify.toml` already configures headers and redirects.
4. Deploy.

Or drag-and-drop the folder onto <https://app.netlify.com/drop>.

### GitHub Pages
1. Push the folder to the root of a repository (or to a `docs/` folder).
2. Repo **Settings → Pages → Source**: deploy from branch, select your branch and
   `/root` (or `/docs`).
3. The `.nojekyll` file ensures CSS/JS folders are served as-is without Jekyll
   processing.
4. Your site is live at `https://<user>.github.io/<repo>/`.

---

## 🛠️ Customization

- **WhatsApp number**: edit `WHATSAPP_NUMBER` near the top of `js/app.js`
  (international format, digits only — e.g. `6281234567890`).
- **Currency**: edit `CURRENCY` in both `js/app.js` and `js/admin.js`.
- **Categories**: edit `CATEGORIES`, `STOCK_OPTIONS`, `BADGE_OPTIONS`, and
  `POST_CATEGORIES` near the top of `js/admin.js`.
- **Brand & colors**: edit CSS custom properties in `:root` at the top of
  `css/style.css`.
- **Seed data**: edit `SEED_PRODUCTS` and `SEED_POSTS` in both `js/app.js` and
  `js/admin.js` (they intentionally mirror each other so first-run on either page
  produces the same store). After editing seeds, clear the `dp_seeded_v1` and
  `dp_seeded_admin_v1` keys in localStorage so the new seed runs.

---

## 🌐 Browser Support

- Modern evergreen browsers (Chrome, Edge, Firefox, Safari) — current and previous
  major version.
- WebGL is required for the 3D hero; otherwise the CSS fallback renders automatically.
- `localStorage` is required for cart and admin persistence.

---

## 📜 License

Demo project for Dapur Praktis. Free to adapt for personal or small-business use.
The brand name, tagline, and seed content are illustrative.

---

## 🤝 Notes

- Testimonials are **clearly labeled as demo/illustrative** content.
- The admin panel is for demonstration of CRUD + localStorage binding only — it is
  **not** a production authentication system.
- All product images in the seed are intentionally empty; the UI renders branded
  placeholder thumbnails. Add real images via the Admin dashboard (file upload or URL).
