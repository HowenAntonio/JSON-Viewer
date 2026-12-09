<script>
  import TreeNode from './TreeNode.svelte';

  let { name = null, value, path = '$', depth = 0, query = '', hidden = [], onpick } = $props();

  const isObj = (v) => v !== null && typeof v === 'object';
  const isArr = Array.isArray(value);
  const complex = isObj(value);
  const all = complex ? (isArr ? value.map((v, i) => [i, v]) : Object.entries(value)) : [];

  // Field yang dipilih user disembunyikan di semua object
  const entries = $derived(!isArr && complex && hidden.length ? all.filter(([k]) => !hidden.includes(k)) : all);
  const filtered = $derived(entries.length !== all.length);

  let open = $state(depth < 2);

  const type = value === null ? 'null' : typeof value;
  const match = $derived(
    query &&
      ((name !== null && String(name).toLowerCase().includes(query)) ||
        (!complex && String(value).toLowerCase().includes(query)))
  );

  function childPath(k) {
    return isArr ? `${path}[${k}]` : /^[A-Za-z_]\w*$/.test(k) ? `${path}.${k}` : `${path}["${k}"]`;
  }
</script>

<div class="node" class:match>
  {#if complex}
    <button class="toggle" onclick={() => (open = !open)} aria-label="toggle">{open ? '▾' : '▸'}</button>
  {:else}
    <span class="toggle"></span>
  {/if}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <span class="line" onclick={() => onpick?.(path)} title={path}>
    {#if name !== null}<span class="key">{name}</span><span class="sep">: </span>{/if}
    {#if complex}
      <span class="muted">{isArr ? `[${entries.length}]` : filtered ? `{${entries.length}/${all.length}}` : `{${entries.length}}`}</span>
    {:else if type === 'string'}
      <span class="string">"{value}"</span>
    {:else}
      <span class={type === 'number' ? 'number' : type === 'boolean' ? 'bool' : 'null'}>{String(value)}</span>
    {/if}
  </span>
</div>

{#if complex && open}
  <div class="children">
    {#each entries as [k, v] (k)}
      <TreeNode name={k} value={v} path={childPath(k)} depth={depth + 1} {query} {hidden} {onpick} />
    {/each}
  </div>
{/if}

<style>
  .node { display: flex; align-items: baseline; }
  .toggle {
    width: 18px; flex: none; padding: 0; border: 0; background: none;
    color: var(--muted); cursor: pointer; font-size: 12px;
  }
  .line { cursor: pointer; border-radius: 3px; padding: 0 2px; }
  .line:hover { background: var(--surface); }
  .match .line { background: color-mix(in srgb, var(--c-number) 30%, transparent); }
  .children { margin-left: 18px; border-left: 1px dotted var(--border); padding-left: 4px; }
  .key { color: var(--c-key); }
  .string { color: var(--c-string); word-break: break-all; }
  .number { color: var(--c-number); }
  .bool { color: var(--c-bool); }
  .null, .muted { color: var(--c-null); }
</style>
