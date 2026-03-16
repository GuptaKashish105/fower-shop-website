# Flower Shop Website Challenge

## The Brief

Your client is a real flower shop in San Luis Obispo, CA. They need a website that showcases their business, lets customers browse what they offer, and makes it easy to get in touch or place an order.

**You have 6 hours to build this site.**

## About the Business

This is a small, local flower business based in San Luis Obispo. Here's what you need to know:

### Products & Pricing

- **Small bouquets** — $40 + $5 shipping. Includes a mason jar, bouquet, and a handwritten note.
- **Large bouquets** — $60 with delivery, $55 without. Includes a vase and a note.
- **Premium arrangements** — Variable pricing for specialty flowers (ranunculus, peonies, etc.). Custom quotes required.

### Delivery

- Prefers **1 day advance notice** minimum for orders.
- **Same-day delivery** available for an additional $20 surcharge.

### Target Customers

- Individual customers (gifts, home decor)
- Restaurants and hotels
- Coffee shops and wineries
- Country clubs
- Old age homes
- Private parties and events

### Value-Add Concept

The business is exploring bundling flowers with small luxury items to create premium care packages — think chocolates, candy, perfume samples alongside a bouquet.

## Requirements

### Must Have

- **Homepage** with a clear headline, description of the business, and at least one call-to-action
- **Navigation** that works across all pages (at least 2 pages total)
- **Flower/product imagery** — real photos of the client's work are provided in `public/images/`. **You must use these provided images.** Add meaningful `alt` text to all images.
- **Mobile responsive** — the site must look good on both desktop and mobile (375px width)
- **Multiple pages** — at minimum a homepage and one additional page (e.g., About, Shop, Contact)

### Nice to Have

- Contact form or clear contact information
- Unique visual design and branding
- Animations or interactive elements
- Product cards or a gallery section with pricing
- Testimonials or social proof
- Delivery information section

## Technical Setup

This is a **Next.js 14** project with the App Router.

```bash
npm install
npm run dev
```

Your site will be available at `http://localhost:3000`.

### Project Structure

```
src/app/
  layout.js    — Root layout (HTML structure, fonts, metadata)
  page.js      — Homepage
  globals.css  — Global styles
public/images/ — Client-provided flower photos (use these!)
```

Add new pages by creating folders in `src/app/`. For example:

- `src/app/about/page.js` creates the `/about` route
- `src/app/contact/page.js` creates the `/contact` route

### Images

**Use the provided images** in `public/images/`. Reference them as `/images/filename.webp`. The project is configured for unoptimized images.

21 real client photos are included:

**Bouquets:**

- `bouquet1.webp` through `bouquet13.webp` — Various bouquet arrangements showcasing the shop's style and range

**Specialty Items:**

- `coursage.webp` — Corsage arrangement
- `wreath.webp` — Decorative wreath
- `dual_bouquets.webp` — Two bouquets displayed side by side

**Process & Detail Shots:**

- `flower_purchase_pre_boquet.webp` — Raw flowers before arranging into a bouquet
- `flowers_top_shot.webp` — Overhead shot of flowers
- `flowers_side_shot.webp` — Side-angle flower shot
- `flowers_with_card.webp` — Bouquet with a handwritten note card

**Branding Reference:**

- `flyer_image_front.webp` — The client's existing marketing flyer. This shows their preferred design style: **watercolor florals, warm gold typography on a cream background**. Use this as your primary design reference for the site's visual identity.

## Evaluation

Your submission will be evaluated on two axes:

1. **Functionality (automated)** — Does the site load? Does navigation work? Are images rendering? Is it responsive? Are there multiple pages?
2. **Design quality (manual review)** — Visual appeal, layout, typography, color choices, overall polish.

The automated tests check that your site is _functional_. Design quality is judged separately by a human reviewer.

## Tips

- Start with structure and content, then polish the design
- Test on mobile (Chrome DevTools → Toggle Device Toolbar)
- Make sure all links actually navigate to real pages
- Use semantic HTML (`<nav>`, `<main>`, `<footer>`, `<h1>`, etc.)
- Don't forget the page `<title>` — customize it from the default "Create Next App"
- Incorporate the real pricing and delivery info — this is a real business, not a hypothetical
