# Deploying to `dheeraj.digismartz.in`

This portfolio is pre-configured with `metadataBase`, canonical URLs, `robots.txt`, and `sitemap.xml` targeting **`https://dheeraj.digismartz.in`**.

## Option 1: Vercel (Recommended — 2 minutes, Free SSL)
1. Push `/home/dheeraj-itl/Desktop/Projects/portfolio` to a GitHub repository (e.g., `github.com/dheerajkp77/portfolio`).
2. Import the repo in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**, Node Version: **24.x**).
3. Go to **Project Settings → Domains** and add:
   ```
   dheeraj.digismartz.in
   ```
4. In your `digismartz.in` DNS provider (Cloudflare, GoDaddy, Hostinger, Namecheap, etc.), add a **CNAME** record:
   | Type | Name | Target / Value | TTL |
   | --- | --- | --- | --- |
   | `CNAME` | `dheeraj` | `cname.vercel-dns.com` | Auto |
5. Wait 1–5 minutes for DNS propagation — Vercel automatically provisions HTTPS/SSL.

## Option 2: VPS / Linux Server with Nginx + PM2 + Certbot
1. Build and run with Node 24:
   ```bash
   npm ci
   npm run build
   pm2 start npm --name "dheeraj-portfolio" -- start -- -p 3005
   ```
2. Point an **A** record in `digismartz.in` DNS:
   - Type: `A` | Name: `dheeraj` | Value: `<YOUR_SERVER_IP>`
3. Add Nginx reverse proxy (`/etc/nginx/sites-available/dheeraj.digismartz.in`):
   ```nginx
   server {
       listen 80;
       server_name dheeraj.digismartz.in;

       location / {
           proxy_pass http://127.0.0.1:3005;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
4. Enable SSL with Certbot:
   ```bash
   sudo certbot --nginx -d dheeraj.digismartz.in
   ```
