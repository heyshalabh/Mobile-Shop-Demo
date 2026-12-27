# MOBIX MOBILE HUB — Landing Page Website

A complete, modern, responsive, mobile-first landing page built with **HTML5, CSS3, and Vanilla JavaScript** (no React or build step required) for a fictional mobile phone showroom in **Raipur, Chhattisgarh, India**.

> **Important Notice:** All business details, phone numbers, WhatsApp number, email, address, owner profile, prices, offers, and customer testimonials included by default are **editable placeholders** and must be replaced with verified store information before publishing live.

---

## Project Structure

```text
mobix-mobile-hub/
├── index.html                    # Semantic HTML5 landing page
├── css/
│   └── styles.css                # Complete responsive design system & animations
├── js/
│   ├── config.js                 # CENTRALIZED CONFIG: edit store info, prices, products, links here
│   └── main.js                   # Dynamic rendering, filters, WhatsApp links, Formspree & animations
├── assets/
│   └── images/
│       ├── favicon.svg           # Custom MOBIX brand favicon
│       ├── owner-placeholder.svg # Replaceable placeholder portrait for founder card
│       └── product-fallback.svg  # Graceful fallback graphic if an external image fails
└── README.md                     # This setup & deployment guide
```

---

## Setup Guide

### 1. Where to Change Shop Details
Open [`js/config.js`](js/config.js) and edit the `MOBIX_CONFIG` object at the top of the file:
- `storeName`, `logoPrimary`, `logoSecondary`, `tagline`
- `city`, `shortLocation`, `address`, `hours`
- `owner.name`, `owner.designation`, `owner.message`, `owner.note`
- `owner.photo` (save a real portrait in `assets/images/owner.jpg` and update the path)
- `phoneDisplay`, `phoneHref`, `email`
- `social.instagram`, `social.facebook`
- `agencyName`, `agencyUrl` (footer **KRE8IQ** credit link)

### 2. How to Configure WhatsApp
In [`js/config.js`](js/config.js):
- Update `whatsappNumber` with digits only, including the country code (e.g., `"919876543210"` — no `+`, no spaces).
- Optionally customize `whatsappDefaultMessage`.
Every WhatsApp button across the header, hero, offer banner, smartphone cards, pre-owned cards, repair section, accessories, contact section, and floating action button updates automatically.

### 3. Where to Replace Product Images
All product image URLs live in [`js/config.js`](js/config.js) inside:
- `MOBIX_CONFIG.heroShowcase` (hero overlapping smartphones)
- `MOBIX_SMARTPHONES` (8 new smartphone cards)
- `MOBIX_PREOWNED` (4 sample second-hand phones)
- `MOBIX_ACCESSORIES` (10 accessory & gadget cards)

You can either paste verified image URLs or save local image files inside `assets/images/` (e.g., `assets/images/iphone-16-pro.png`) and reference them as `"assets/images/iphone-16-pro.png"`. If an external image fails to load, the site automatically displays `assets/images/product-fallback.svg`.

### 4. Where to Change Prices & Availability
In [`js/config.js`](js/config.js), update the `price` and `availability` fields in:
- `MOBIX_SMARTPHONES`
- `MOBIX_PREOWNED`
- `MOBIX_ACCESSORIES`
- Offer labels/descriptions inside `MOBIX_OFFERS`
- Replace sample testimonials inside `MOBIX_REVIEWS` with genuine Google reviews

### 5. How to Add Your Google Maps Location
1. Open [Google Maps](https://maps.google.com) and search for your exact shop location.
2. Click **Share → Embed a map**, copy the `src="..."` URL from the `<iframe>` code, and paste it into `mapsEmbedUrl` in [`js/config.js`](js/config.js).
3. Copy your store's Google Maps directions/share URL and paste it into `mapsDirectionsUrl`.
4. Paste your Google Reviews link into `googleReviewsUrl`.

### 6. How to Connect Formspree (Enquiry Form)
1. Create a free form at [https://formspree.io/](https://formspree.io/).
2. Copy your form endpoint URL (looks like `https://formspree.io/f/abcd1234`).
3. Replace `YOUR_FORM_ID` in `MOBIX_CONFIG.formspreeEndpoint` inside [`js/config.js`](js/config.js).

*(Until a real Formspree endpoint is set, the form honestly notifies visitors that submissions are not stored or sent and suggests contacting via WhatsApp.)*

### 7. How to Deploy Using Netlify
1. Visit [https://app.netlify.com/drop](https://app.netlify.com/drop) (or connect a GitHub repository in Netlify).
2. Drag and drop the entire `mobix-mobile-hub` folder onto the page.
3. No build command or publish directory override is needed — your live HTTPS site will be ready in seconds.
4. Optionally connect a custom domain (e.g., `mobixmobile.in`) under **Site configuration → Domain management**.

---

## Local Preview
Simply double-click `index.html` to open it in any modern browser, or serve it with any static server (e.g., VS Code Live Server or `python -m http.server 8000`).
