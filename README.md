# Sashwat & Bhagwati Collection (S&B Collection) website

A responsive showcase website for customised goods built with React and Vite. Customers browse handcrafted devotional products and contact the boutique through WhatsApp, Instagram or Facebook. There is no cart or payment flow.

## Adding or changing designs (no code needed)

All cards come from three CSV files in `src/data/`. Edit them in Excel, Google Sheets or any text editor; keep the header row and column order.

| File | Columns | Purpose |
| --- | --- | --- |
| `categories.csv` | `line,id,name,description` | The category cards. `line` is `sashwat` or `bhagwati`. |
| `items.csv` | `category,title,description,image` | The design cards inside a category. `category` must match an `id` above. |
| `gallery.csv` | `image,caption` | Work and workspace photos in "Our journey". |

Phone photo workflow:

1. Copy the photo from your phone into `public/items/` (for work photos, `public/work/`).
2. Add one row to `items.csv` (or `gallery.csv`) with the same file name in the `image` column.
3. Save. The card appears automatically and the grid re-flows.

To remove a design, delete its row. If a photo is missing or the `image` cell is blank, the card shows without a photo and the layout adjusts. Avoid commas in text, or wrap that text in double quotes. A new category needs one new row in `categories.csv`. A new collection line also needs an entry in `lines` in `src/config.js`.

Names, contacts, team size, cities and the "from $10" line are in `src/config.js`. The logo area shows "S&B" until you set `logoImage` there.

## Run in VS Code

1. Install Node.js (LTS) from https://nodejs.org if it is not already installed.
2. Extract this folder and open `sashwat-boutique` in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

To make a production build:

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Before publishing

Edit `src/config.js` and replace (the contacts are now a list of two people):

- `whatsappNumber`: WhatsApp number with country code, digits only (for example, India numbers start with `91`).
- `phoneOne` and `phoneTwo`: the two contact numbers.
- `instagramUrl`: boutique's Instagram profile URL.
- `facebookUrl`: boutique's Facebook page URL.

Replace the included decorative SVG illustrations in `public/` with real product photography when available. Keep the same filenames or update the image paths in `src/App.jsx`.

## Analytics (Google Analytics 4)

1. Create a GA4 property for the boutique and obtain its Measurement ID (starts with `G-`).
2. Copy `.env.example` to `.env` and set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`.
3. Add the same environment variable in the hosting provider's project settings before deploying.

Analytics event helper is in `src/analytics.js`. It tracks page view and contact clicks (WhatsApp, Instagram, Facebook) plus collection item views. GA4 counts clicks, not confirmed messages or sales. Track actual orders separately with a simple enquiry/order register. Add an appropriate privacy notice and obtain consent where legally required before enabling analytics.

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com using GitHub and choose **Add New → Project**.
3. Import the repository.
4. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.
5. Add `VITE_GA_MEASUREMENT_ID` under Environment Variables if analytics is configured.
6. Deploy. Vercel provides a public `*.vercel.app` URL that can be added to Instagram and Facebook profiles.

A custom domain can be connected later in Vercel's project settings. Hosting keeps the site available when your own computer is off; uptime is subject to the hosting provider's service.

## Project files

- `src/App.jsx` — page sections and contact actions
- `src/styles.css` — responsive design and styling
- `src/config.js` — boutique name, owner and contact links
- `src/analytics.js` — GA4 event helper
- `public/` — local decorative SVG artwork
- `index.html` — page metadata and title
