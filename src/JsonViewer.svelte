<script>
  import TreeNode from './TreeNode.svelte';

  let text = $state('');
  let query = $state('');
  let picked = $state('');
  let copied = $state(false);
  let hidden = $state([]); // field yang disembunyikan; kosong = tampilkan semua
  let fieldSearch = $state('');

  // Kumpulkan semua key dari object (dibatasi agar tetap ringan di file besar)
  const allKeys = $derived.by(() => {
    const keys = new Set();
    let budget = 20000;
    const walk = (v) => {
      if (v === null || typeof v !== 'object' || budget-- <= 0) return;
      if (Array.isArray(v)) v.forEach(walk);
      else for (const k in v) { keys.add(k); walk(v[k]); }
    };
    if (result.data !== undefined) walk(result.data);
    return [...keys];
  });

  const visibleKeys = $derived(
    allKeys.filter((k) => k.toLowerCase().includes(fieldSearch.trim().toLowerCase()))
  );

  // JSON hasil setelah field yang dipilih dibuang (di semua level, sama seperti tampilan tree)
  function strip(v) {
    if (Array.isArray(v)) return v.map(strip);
    if (v !== null && typeof v === 'object') {
      const out = {};
      for (const k in v) if (!hidden.includes(k)) out[k] = strip(v[k]);
      return out;
    }
    return v;
  }
  const resultJson = $derived(result.data !== undefined ? JSON.stringify(strip(result.data), null, 2) : '');

  let copiedJson = $state(false);
  async function copyResult() {
    try {
      await navigator.clipboard.writeText(resultJson);
      copiedJson = true;
      setTimeout(() => (copiedJson = false), 1500);
    } catch {}
  }

  function applyResult() {
    text = resultJson;
    hidden = [];
  }

  function toggleField(k) {
    hidden = hidden.includes(k) ? hidden.filter((f) => f !== k) : [...hidden, k];
  }

  // Parse + pesan error (dengan baris/kolom bila tersedia)
  const result = $derived.by(() => {
    if (!text.trim()) return { empty: true };
    try {
      return { data: JSON.parse(text) };
    } catch (e) {
      const m = /position (\d+)/.exec(e.message);
      let where = '';
      if (m) {
        const before = text.slice(0, Number(m[1]));
        const line = before.split('\n').length;
        const col = before.length - before.lastIndexOf('\n');
        where = ` (baris ${line}, kolom ${col})`;
      }
      return { error: e.message + where };
    }
  });

  let treeKey = $state(0); // paksa render ulang untuk expand/collapse semua

  function format(indent) {
    if (result.data !== undefined) text = JSON.stringify(result.data, null, indent);
  }

  async function onFile(e) {
    const file = e.currentTarget.files?.[0];
    if (file) text = await file.text();
    e.currentTarget.value = '';
  }

  async function onDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) text = await file.text();
  }

  async function copyPath(path) {
    picked = path;
    try {
      await navigator.clipboard.writeText(path);
      copied = true;
      setTimeout(() => (copied = false), 1200);
    } catch {}
  }
</script>

<h1>JSON Viewer</h1>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div ondragover={(e) => e.preventDefault()} ondrop={onDrop}>
  <textarea bind:value={text} placeholder="Tempel JSON di sini, atau drag & drop file .json" spellcheck="false"></textarea>
</div>

<div class="bar">
  <label class="file">
    <input type="file" accept=".json,application/json,text/plain" onchange={onFile} hidden />
    <span class="btn">Upload file</span>
  </label>
  <button onclick={() => format(2)} disabled={result.data === undefined}>Format</button>
  <button onclick={() => format(0)} disabled={result.data === undefined}>Minify</button>
  <button onclick={() => (text = '')} disabled={!text}>Clear</button>
  <input type="search" placeholder="Cari key / value…" bind:value={query} />
</div>

{#if result.error}
  <p class="error">Invalid JSON: {result.error}</p>
{:else if result.data !== undefined}
  <div class="bar">
    <button onclick={() => treeKey++}>Reset tree</button>
    {#if picked}
      <code class="path">{picked}</code>
      <span class="muted">{copied ? 'tersalin ✓' : 'klik node untuk copy path'}</span>
    {:else}
      <span class="muted">Klik node untuk copy path</span>
    {/if}
  </div>
  {#if allKeys.length}
    <details class="fields" open>
      <summary>
        Sembunyikan field
        <span class="muted">{hidden.length ? `${hidden.length} disembunyikan` : 'semua tampil'}</span>
      </summary>
      <div class="bar">
        <input type="search" placeholder="Cari field…" bind:value={fieldSearch} />
        <button onclick={() => (hidden = [])} disabled={!hidden.length}>Tampilkan semua</button>
        <button onclick={copyResult}>{copiedJson ? 'Tersalin ✓' : 'Copy hasil JSON'}</button>
        <button onclick={applyResult} disabled={!hidden.length} title="Ganti isi input dengan JSON hasil">Terapkan ke input</button>
      </div>
      <div class="chips">
        {#each visibleKeys as k (k)}
          <button class="chip" class:on={hidden.includes(k)} onclick={() => toggleField(k)}>{k}</button>
        {/each}
      </div>
    </details>
  {/if}
  <div class="tree">
    {#key treeKey}
      <TreeNode value={result.data} query={query.trim().toLowerCase()} {hidden} onpick={copyPath} />
    {/key}
  </div>
{/if}

<style>
  .bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 12px 0; }
  .btn {
    font: inherit; background: var(--surface); border: 1px solid var(--border);
    border-radius: 6px; padding: 6px 12px; cursor: pointer; display: inline-block;
  }
  button:disabled { opacity: 0.5; cursor: not-allowed; }
  .error { color: var(--c-error); font-family: ui-monospace, Consolas, monospace; }
  .muted { color: var(--muted); font-size: 13px; }
  .path { background: var(--surface); padding: 2px 8px; border-radius: 4px; }
  .fields { margin: 12px 0; }
  .fields summary { cursor: pointer; font-weight: 600; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; max-height: 160px; overflow: auto; }
  .chip { font-size: 12px; padding: 2px 10px; border-radius: 999px; font-family: ui-monospace, Consolas, monospace; }
  .chip.on { text-decoration: line-through; color: var(--muted); border-style: dashed; opacity: 0.7; }
  .tree {
    font: 13px/1.6 ui-monospace, Consolas, monospace;
    border: 1px solid var(--border); border-radius: 6px; padding: 12px; overflow: auto;
  }
</style>
