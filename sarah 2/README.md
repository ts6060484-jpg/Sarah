# SARAH website

Run: `npm install`, then `npm run dev`. Production build: `npm run build` (upload the `dist` folder).

## Change photos
Open `index.html` (or the single-file website) in a text editor and fill the `SARAH_PHOTOS` list. For this project, put files in `public/photos/`.

## Orders
Manual: the order form opens WhatsApp with the details. Set your number in `index.html` (`SARAH_WHATSAPP`).

## Edit before launch
- `src/data/config.ts`: WhatsApp number, Instagram link, email
- `src/data/content.ts`: prices, plans, FAQ answers, privacy and terms drafts
- `src/data/images.ts` and `src/assets`: photos

Icons are Lucide, via `react-icons/lu`.
