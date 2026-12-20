import fs from 'fs'
const site=(process.env.VITE_SITE_URL||'').replace(/\/$/,'')
if(!site){console.log('VITE_SITE_URL not set: skipping sitemap');process.exit(0)}
const slugs=[...fs.readFileSync('src/data.ts','utf8').matchAll(/\['([a-z-]+)','/g)].map(m=>m[1])
const urls=['','/explore','/occasions','/wishes','/create',...['about','contact','privacy','terms','disclaimer','faq'].map(p=>'/page/'+p),...slugs.map(s=>'/occasion/'+s),...slugs.map(s=>'/wishes/'+s)]
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>`<url><loc>${site}${u}</loc></url>`).join('')+'</urlset>')
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
