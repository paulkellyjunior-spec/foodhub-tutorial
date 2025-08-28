# Foodhub Tutorial Starter

This bundle includes everything you need to add a **tutorial carousel** (Quick Start + Full Step-by-Step) to a Next.js site.

## What's inside
- `app/page.tsx` — Minimal homepage with a link to the tutorial
- `app/tutorial/page.tsx` — The tutorial page with two carousels, keyboard navigation, and a scrollable thumbnail strip
- `public/images/step1.jpeg` … `step13.jpeg` — Placeholder images (replace with your screenshots)
- *Note:* Tailwind setup is assumed if you chose it during `create-next-app`

## How to use

1) **Create a Next.js app (with Tailwind)**
```bash
npx create-next-app@latest foodhub-site
# Choose: TypeScript = Yes, Tailwind = Yes, App Router = Yes
cd foodhub-site
```

2) **Copy these files into your project**
- Copy the `app` and `public` folders from this bundle into your `foodhub-site` directory.
  - You will merge with your existing `app` and `public` folders.
  - Replace placeholder images with your real screenshots named exactly `step1.jpeg` … `step13.jpeg`.

3) **Optional: Add a helper CSS snippet (thumbnail scrollbar)**
Append to `app/globals.css`:
```css
/* Hide scrollbars for the thumbnail strip (still scrollable) */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
```

4) **Install icons**
```bash
npm i lucide-react
```

5) **Run the site**
```bash
npm run dev
```
Visit http://localhost:3000 and click **Go to Tutorial**.

## Replacing images
- Put your real screenshots into `/public/images/` and name them:
  - `step1.jpeg` to `step13.jpeg`
- The carousels will automatically load them.

## Customization
- Update captions in `app/tutorial/page.tsx` inside the `quickSteps` and `fullSteps` arrays.
- Adjust image height by changing `h-[500px]` in the main image container.
- Change colors by swapping Tailwind classes (e.g., `bg-blue-600`).

---

Need help integrating into an existing repo or deploying to Vercel? Replace the placeholders first, then run `npm run build` and connect your repo to Vercel.