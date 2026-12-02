# Deploy ke Cloudflare (Workers Static Assets)

Situs ini adalah static export Next.js (`output: "export"` di `next.config.ts`).
`npm run build` menghasilkan folder `out/` yang bisa langsung di-host.

Konfigurasi ada di `wrangler.jsonc` (nama Worker `oktamarcel-portfolio`, aset dari folder `out/`).
Karena file ini ada, Cloudflare tidak lagi menebak dan membuat build OpenNext sendiri.

## Opsi A: Connect GitHub (auto-deploy)

1. Dashboard Cloudflare → **Workers & Pages** → pilih project `oktamarcel-portfolio` → **Settings → Build**.
2. Isi:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** kosongkan
   - **Production branch:** `main`
3. Simpan, lalu **Retry build** / push commit baru.

Kalau membuat project baru: **Create → Import a repository**, pilih repo ini, lalu isi pengaturan yang sama.
Nama project harus sama dengan `name` di `wrangler.jsonc` (`oktamarcel-portfolio`).

## Opsi B: Deploy manual dengan Wrangler

```bash
npm install
npx wrangler login      # sekali saja
npm run deploy:cloudflare
```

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
