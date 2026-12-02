# Deploy ke Cloudflare Pages

Situs ini adalah static export Next.js (`output: "export"` di `next.config.ts`).
`npm run build` menghasilkan folder `out/` yang bisa langsung di-host.

## Opsi A: Connect GitHub (disarankan, auto-deploy)

1. Login ke https://dash.cloudflare.com (daftar gratis kalau belum punya).
2. Menu **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
3. Pilih repo `okta0marcelino-sketch/personal-website` (izinkan akses GitHub kalau diminta).
4. Isi pengaturan build:
   - **Production branch:** `main`
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable:** `NODE_VERSION` = `22` (Next.js 16 butuh Node 20.9+)
5. Klik **Save and Deploy**. Situs aktif di `https://<nama-project>.pages.dev`.

Setelah itu setiap push ke `main` otomatis deploy, dan setiap PR mendapat preview URL sendiri.

## Opsi B: Deploy manual dengan Wrangler (tanpa Git)

```bash
npm install
npx wrangler login                      # sekali saja, buka browser untuk login
npm run deploy:cloudflare               # build + upload folder out/
```

Deploy pertama akan menanyakan untuk membuat project baru bernama `personal-website`.

## Custom domain (opsional)

Di project Pages: **Custom domains** → **Set up a custom domain**, lalu ikuti instruksi DNS.
Kalau pakai domain sendiri, URL di CV tidak perlu berubah kalau pindah hosting lagi.

## Setelah pindah dari Vercel

- Ganti URL situs di `src/app/layout.tsx` (field `url` di JSON-LD, sekarang `https://oktamarcel.vercel.app`).
- Update link portofolio di CV.

## Catatan

- Static export tidak mendukung fitur server (API routes, middleware, ISR, `next/image` default loader).
  Situs saat ini tidak memakai satupun.
- Cek lokal sebelum deploy: `npm run build && npx serve out`.
