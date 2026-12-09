<script>
  import { tools } from './tools/registry.js';

  // Router sederhana berbasis hash: #/json-viewer
  let route = $state(location.hash.replace(/^#\/?/, ''));
  $effect(() => {
    const onChange = () => (route = location.hash.replace(/^#\/?/, ''));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  });

  const current = $derived(tools.find((t) => t.id === route));
  const Tool = $derived(current?.component);
</script>

<header>
  <a class="brand" href="#/">Tools</a>
  <nav>
    {#each tools as t}
      <a href="#/{t.id}" class:active={t.id === route}>{t.name}</a>
    {/each}
  </nav>
</header>

<main>
  {#if Tool}
    <Tool />
  {:else}
    <h1>Tools</h1>
    <div class="grid">
      {#each tools as t}
        <a class="card" href="#/{t.id}">
          <strong>{t.name}</strong>
          <span>{t.description}</span>
        </a>
      {/each}
    </div>
  {/if}
</main>
