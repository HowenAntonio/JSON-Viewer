// Daftar semua tool. Untuk menambah tool baru:
// 1. buat folder src/tools/<nama-tool>/ berisi komponen Svelte
// 2. daftarkan di sini (id dipakai sebagai URL: #/<id>)
import JsonViewer from './json-viewer/JsonViewer.svelte';

export const tools = [
  {
    id: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Tempel atau upload JSON, lihat sebagai tree yang bisa di-collapse.',
    component: JsonViewer,
  },
];
