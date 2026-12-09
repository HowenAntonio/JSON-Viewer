# Tools

Kumpulan tool kecil yang berjalan 100% di browser (tanpa backend). Stack: Vite + Svelte 5.

## Development

```bash
npm install
npm run dev      # dev server
npm run build    # build ke dist/
```

## Menambah tool baru

1. Buat folder `src/tools/<nama-tool>/` berisi komponen Svelte.
2. Daftarkan di `src/tools/registry.js`. Tool otomatis muncul di menu dan bisa diakses lewat `#/<id>`.

## Deploy

Push ke `main` -> GitHub Actions build dan deploy ke GitHub Pages.
Aktifkan sekali: repo **Settings -> Pages -> Source: GitHub Actions**.
