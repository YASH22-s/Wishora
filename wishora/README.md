# Wishora
npm install && npm run dev  |  npm run build (static output in dist/, deploy anywhere)
Env (optional): VITE_CONTACT_EMAIL, VITE_ADSENSE_CLIENT (ads stay off until set), VITE_SITE_URL.
Sharing: card data is encoded in the URL hash; no backend. Photos are not included in links.
Add an occasion: append a row to OCCASIONS in src/data.ts, add templates with that slug.

Hosting: Cloudflare Pages / Netlify / Vercel (SPA fallback included). Set VITE_SITE_URL to your domain before building for sitemap.xml.
Built by Yash.

Admin + analytics (Cloudflare Pages): see schema.sql (create a D1 database, bind it as DB). Set secrets ADMIN_EMAIL, ADMIN_PASSWORD (and optional SESSION_SECRET) in Cloudflare. Login page: /admin. Credentials are never stored in the code.
