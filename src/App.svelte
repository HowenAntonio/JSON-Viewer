<script>
  import JsonViewer from './JsonViewer.svelte';

  const PORTAL_URL = 'https://howenantonio.github.io/Toolbox/';
</script>

<header>
  <a class="portal" href={PORTAL_URL}>← Semua tools</a>
  <span class="brand">JSON Viewer</span>
</header>

<main>
  <JsonViewer />
</main>
