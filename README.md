# JSON Viewer

Tool untuk melihat JSON sebagai tree, menyembunyikan field yang tidak diperlukan, lalu menyalin hasilnya.
Berjalan 100% di browser (tanpa backend). Bagian dari [Toolbox](https://howenantonio.github.io/Toolbox/).

Stack: Vite + Svelte 5.

## Fitur

- Paste, upload, atau drag & drop JSON.
- Tree yang bisa di-collapse, klik node untuk copy path.
- Cari key/value, Format, Minify.
- Sembunyikan field di semua object, lalu copy hasil JSON atau terapkan ke input.

## Development

```bash
npm install
npm run dev
npm run build
```

## Deploy

Push ke `main` -> GitHub Actions build dan deploy ke GitHub Pages.
Situs: https://howenantonio.github.io/JSON-Viewer/
