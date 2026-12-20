# Saffron & Smoke — Interactive Restaurant Menu with Admin Panel

A responsive digital restaurant menu with search, category filtering, a cart/order flow, and a PIN-protected admin panel for managing products, prices and photos — built with HTML, CSS and vanilla JavaScript, with all data persisted in `localStorage`.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-2ea44f?style=flat&logo=github)](https://bgp0.github.io/restaurant-menu-admin/)

![Saffron & Smoke menu screenshot](screenshot.png)

## Overview

Small restaurants often need a menu they can update themselves — a price change or a new special shouldn't require a developer or a redeploy. **Saffron & Smoke** is a complete, front-end-only answer to that workflow, built around a fictional wood-fire restaurant:

- **Customers** browse a visual menu across six categories, search by dish or ingredient, open a dish for details, and build an order with quantities and a running total.
- **The owner** signs in to an admin panel and adds, edits or deletes products, changes prices, toggles spicy/vegetarian badges, and uploads product photos from their device. Every change saves to the browser and appears on the customer menu instantly.

It is designed as a realistic portfolio/demo project: no backend, no build step, no external dependencies — open `index.html` and it works.

## Features

### Customer menu
- 22 fictional dishes across **Starters, Mains, Grills, Pizza & Pasta, Desserts and Drinks**
- Category filter tabs plus live **search** by dish name, ingredient or category, with a results count and an empty state
- Each dish card shows a visual (uploaded photo, or a rich CSS-gradient + inline-SVG illustrated placeholder per category), name, ingredients/description, price, and badges for **calories, spicy 🌶 and vegetarian 🌿**
- **Item detail modal** with a large visual, full description, badges and price
- **Cart / order drawer**: add from card or modal, quantity +/− controls, remove items, per-line and grand totals, clear order, and a demo checkout confirmation message
- Cart persists across page reloads

### Admin panel
- **Admin login modal** with a demo PIN (see [Usage](#usage-guide)); wrong-PIN error handling and a visible demo hint
- **Add products** with name, ingredients/description, price, calories, category, and spicy/vegetarian toggles
- **Edit** any existing product (form pre-fills, including its current image) and **delete** products with confirmation
- **Upload a product photo from the device** (FileReader → data URL) or **paste an image URL**, with live preview and a remove-image option
- All changes persist in `localStorage` and reflect **instantly** in the customer menu — no reload, no redeploy
- **Reset to default menu** button restores the original 22 dishes
- Toast notifications for every admin and cart action; log out / back-to-menu navigation

### General
- Fully responsive (desktop grid → single column on mobile), sticky top bar, hero section, story and footer
- Zero external dependencies and no hotlinked images — all visuals are CSS gradients, inline SVG, or photos the admin uploads
- Keyboard support: focusable dish cards (Enter opens details), Escape closes modals/drawer, visible focus rings

## Demo

**Live demo:** https://bgp0.github.io/restaurant-menu-admin/

Try it: search for "saffron", filter to *Grills*, add two dishes to your order, then click **Admin**, sign in with the demo PIN, change a price or upload a photo, and watch the menu update.

## Tech Stack & How It Was Built

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 (`index.html`) — header, hero, menu, story, footer, admin panel, cart drawer, modals |
| Styling | Hand-written CSS3 (`css/style.css`) — custom properties, CSS grid/flexbox, gradients, media queries, `prefers-reduced-motion` support |
| Logic | Vanilla JavaScript (`js/main.js`) — no frameworks, no libraries |
| Storage | Browser `localStorage` (menu + cart) |
| Hosting | GitHub Pages (static, main branch root) |

### Architecture
The app is a small single-page application with three views in one document: the **customer view**, the **admin panel**, and overlay layers (cart drawer, item modal, login modal, toast). JavaScript renders the menu, category bar, cart and admin list from a single in-memory `menu` array, so the customer menu and admin list can never drift apart — every mutation re-renders both.

### State & localStorage schema
Two keys are used:

- `saffron-smoke-menu-v1` — a JSON array of product objects:
  ```json
  {
    "id": "d9",
    "name": "Charcoal Lamb Chops",
    "desc": "Smoked aubergine, mint chimichurri, flatbread",
    "price": 29.50,
    "calories": 840,
    "category": "grills",
    "spicy": false,
    "veg": false,
    "image": ""
  }
  ```
  `image` is either empty (illustrated placeholder is shown), an `https://` URL, or a **base64 data URL** produced by FileReader when the admin uploads a photo. Storing the data URL is what lets uploaded photos survive reloads with no server — with the trade-off that very large photos can exceed the browser's ~5 MB `localStorage` quota, which the app catches and reports with a toast.
- `saffron-smoke-cart-v1` — a JSON object mapping product id → quantity, e.g. `{"d9": 2, "d20": 1}`.

On first load (or after a reset) the menu is seeded from a `DEFAULT_MENU` constant of 22 dishes; after that, `localStorage` is the source of truth.

### Key functions
- `loadMenu()` / `saveMenu()` / `loadCart()` / `saveCart()` — persistence with `try/catch` quota handling
- `renderMenu()` + `filtered()` — category + search filtering and card rendering
- `visualHTML(item)` — photo if present, otherwise the per-category SVG glyph on a gradient
- `renderCart()`, `cartTotal()`, `addToCart(id)` — order state and totals
- `renderAdmin()`, `editProduct(id)`, `resetForm()`, `setPreview(src)` — admin list, form pre-fill and image preview
- `tryLogin()`, `showAdmin()` / `showMenu()` — PIN gate and view switching
- Event delegation on the grid, cart and admin list (one listener each) instead of per-button handlers, so re-rendering never loses bindings
- `esc()` HTML-escapes all admin-entered text before rendering, so product names/descriptions can't inject markup

### Design decisions
- **Illustrated placeholders instead of stock photos:** each category has its own gradient palette and hand-drawn inline-SVG dish glyph (flame for grills, pizza slice, cupcake, drink…). The menu looks complete with zero external requests, and real photos slot in the moment the admin uploads them.
- **Warm "ember" theme:** charcoal-brown surfaces, saffron orange and gold accents, Georgia serif display type with system sans for UI — a restaurant feel without web fonts.
- **Demo PIN, honestly labelled:** the admin PIN (`1234`) is shown as a hint on the login modal and in this README. It is a **demo gate only, not real security** — anyone with the code can read it, and all data lives in the visitor's own browser. A production version would need a real backend with authentication.
- **Instant reflection:** because both views render from the same array, an admin price change is visible on the menu immediately; there is no publish step to forget.

### Responsive & accessibility
- Menu grid uses `repeat(auto-fill, minmax(265px, 1fr))`; hero, story and admin layout collapse to one column under 900px; top navigation hides on small screens while Admin/Order stay reachable
- Semantic landmarks, `aria-label`s on icon buttons and quantity controls, `role="tablist"` category bar, `role="status"` toast and checkout message, alt text on product photos
- Visible `:focus-visible` rings, Escape-to-close, and a `prefers-reduced-motion` rule that stops the hero plate animation

## Project Structure

```
restaurant-menu-admin/
├── index.html        # Page structure: menu, admin panel, cart drawer, modals
├── css/
│   └── style.css     # All styling (theme, layout, dish visuals, responsive rules)
├── js/
│   └── main.js       # Menu data, rendering, cart, admin CRUD, image upload, auth gate
├── screenshot.png    # Menu screenshot used in this README
└── README.md
```

## Getting Started

No build step or dependencies. Either:

```bash
git clone https://github.com/bgp0/restaurant-menu-admin.git
cd restaurant-menu-admin
# open index.html in your browser, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

Or just use the [live demo](https://bgp0.github.io/restaurant-menu-admin/).

## Usage Guide

### As a customer
1. Browse the menu, or use the **category tabs** and **search box** (try an ingredient like "tahini").
2. Click a dish card for the **detail view**, or **Add to order** directly from the card.
3. Open **Order** (top right) to adjust quantities, remove items, see the total, and **Place demo order** for a confirmation message. No real order is sent.

### As the admin
1. Click **Admin** (top right) and enter the demo PIN: **`1234`** (also shown as a hint on the login modal).
2. **Add a product** with the form on the left: name, ingredients, price, calories, category, spicy/vegetarian toggles.
3. Add a photo by **uploading from your device** or **pasting an image URL** — a preview appears before you save; **Remove image** clears it back to the illustrated placeholder.
4. **Edit** or **Delete** any product in the list on the right. Changes save automatically and appear on the customer menu instantly — use **View menu** to check.
5. **Reset to default menu** restores the original 22 dishes and removes uploaded photos. **Log out** returns to the customer view.

> Note: menu changes are stored in *your* browser's `localStorage`, so they are visible on that device/browser only — exactly like other front-end demo admin panels.

## Roadmap

- Table number / order notes and a printable order summary
- Drag-to-reorder products and "sold out" / chef's-special flags in the admin panel
- Image downscaling on upload to save `localStorage` space
- Multi-language menu (EN/AR) with RTL layout
- Optional real backend (REST API + authenticated admin) so menu changes sync across devices

## License

MIT — free to use, modify and share.

---

*Saffron & Smoke is a fictional restaurant. All dishes, prices and details are demo data; no real orders are taken. The admin PIN is a demo gate, not real security.*
