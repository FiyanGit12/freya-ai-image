<script>
  export let selected = "sharpen";

  const modes = [
    // ── Enhancement modes ──
    {
      id: "sharpen",
      label: "SHARPEN",
      jp: "シャープ",
      group: "enhance",
      icon: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
    },
    {
      id: "denoise",
      label: "DENOISE",
      jp: "ノイズ除去",
      group: "enhance",
      icon: `<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
    },
    {
      id: "upscale",
      label: "UPSCALE",
      jp: "2倍拡大",
      group: "enhance",
      icon: `<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
    },
    {
      id: "vivid",
      label: "VIVID",
      jp: "色彩強化",
      group: "enhance",
      icon: `<path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" stroke="currentColor" stroke-width="1.5" fill="none"/>`,
    },
    {
      id: "bw",
      label: "B&W",
      jp: "モノクロ",
      group: "enhance",
      icon: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M12 2a10 10 0 010 20V2z" fill="currentColor" opacity="0.6"/>`,
    },
    // ── Filter / Preset modes ──
    {
      id: "warm",
      label: "WARM",
      jp: "暖色",
      group: "filter",
      icon: `<circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.8"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
    },
    {
      id: "cool",
      label: "COOL",
      jp: "寒色",
      group: "filter",
      icon: `<path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.7"/>`,
    },
    {
      id: "vintage",
      label: "VINTAGE",
      jp: "レトロ",
      group: "filter",
      icon: `<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" opacity="0.6"/>`,
    },
    {
      id: "fade",
      label: "FADE",
      jp: "フェード",
      group: "filter",
      icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/><path d="M12 6v12M6 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>`,
    },
    {
      id: "drama",
      label: "DRAMA",
      jp: "ドラマ",
      group: "filter",
      icon: `<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    },
  ];

  const enhanceModes = modes.filter((m) => m.group === "enhance");
  const filterModes  = modes.filter((m) => m.group === "filter");
</script>

<div style="display:flex;flex-direction:column;gap:16px;">

  <!-- ── Enhance group ── -->
  <div style="display:flex;flex-direction:column;gap:8px;">
    <div style="display:flex;align-items:center;gap:8px;">
      <div style="width:3px;height:12px;background:#e8000d;clip-path:polygon(0 0,100% 0,70% 100%,0 100%);"></div>
      <span style="font-family:'Noto Sans JP',sans-serif;font-size:10px;letter-spacing:0.15em;color:#e8000d;">強化モード</span>
      <span style="font-family:'Impact','Arial Black',sans-serif;font-size:9px;letter-spacing:0.2em;color:#666;">ENHANCEMENT</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">
      {#each enhanceModes as mode}
        {@const active = selected === mode.id}
        <!-- svelte-ignore a11y-click-events-have-key-events -->
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div
          on:click={() => (selected = mode.id)}
          style="position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;
                 padding:14px 4px 10px;cursor:pointer;overflow:hidden;
                 transition:all 0.15s ease;
                 clip-path:polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%);
                 {active
                   ? 'background:#e8000d;border:1px solid #e8000d;box-shadow:0 4px 16px rgba(232,0,13,0.4);'
                   : 'background:#0d0d0d;border:1px solid #2a2a2a;'}"
          on:mouseenter={(e) => { if (!active) { e.currentTarget.style.borderColor='rgba(232,0,13,0.5)'; e.currentTarget.style.background='rgba(232,0,13,0.06)'; } }}
          on:mouseleave={(e) => { if (!active) { e.currentTarget.style.borderColor='#2a2a2a'; e.currentTarget.style.background='#0d0d0d'; } }}
        >
          {#if active}
            <div style="position:absolute;inset:0;pointer-events:none;
                        background:linear-gradient(135deg,transparent 35%,rgba(255,255,255,0.08) 35%,rgba(255,255,255,0.08) 65%,transparent 65%);"></div>
          {/if}
          <svg width="18" height="18" viewBox="0 0 24 24" style="position:relative;z-index:1;color:{active ? '#fff' : '#aaa'};">
            {@html mode.icon}
          </svg>
          <div style="text-align:center;position:relative;z-index:1;">
            <p style="font-family:'Impact','Arial Black',sans-serif;font-size:9px;letter-spacing:0.08em;margin:0;color:{active ? '#fff' : '#ccc'};">{mode.label}</p>
            <p style="font-family:'Noto Sans JP',sans-serif;font-size:8px;margin:2px 0 0;color:{active ? 'rgba(255,255,255,0.75)' : '#666'};">{mode.jp}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- ── Filter group ── -->
  <div style="display:flex;flex-direction:column;gap:8px;">
    <div style="display:flex;align-items:center;gap:8px;">
      <div style="width:3px;height:12px;background:#ff8800;clip-path:polygon(0 0,100% 0,70% 100%,0 100%);"></div>
      <span style="font-family:'Noto Sans JP',sans-serif;font-size:10px;letter-spacing:0.15em;color:#ff8800;">フィルター</span>
      <span style="font-family:'Impact','Arial Black',sans-serif;font-size:9px;letter-spacing:0.2em;color:#666;">FILTER PRESET</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">
      {#each filterModes as mode}
        {@const active = selected === mode.id}
        <!-- svelte-ignore a11y-click-events-have-key-events -->
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div
          on:click={() => (selected = mode.id)}
          style="position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;
                 padding:14px 4px 10px;cursor:pointer;overflow:hidden;
                 transition:all 0.15s ease;
                 clip-path:polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%);
                 {active
                   ? 'background:#ff8800;border:1px solid #ff8800;box-shadow:0 4px 16px rgba(255,136,0,0.4);'
                   : 'background:#0d0d0d;border:1px solid #2a2a2a;'}"
          on:mouseenter={(e) => { if (!active) { e.currentTarget.style.borderColor='rgba(255,136,0,0.5)'; e.currentTarget.style.background='rgba(255,136,0,0.06)'; } }}
          on:mouseleave={(e) => { if (!active) { e.currentTarget.style.borderColor='#2a2a2a'; e.currentTarget.style.background='#0d0d0d'; } }}
        >
          {#if active}
            <div style="position:absolute;inset:0;pointer-events:none;
                        background:linear-gradient(135deg,transparent 35%,rgba(255,255,255,0.08) 35%,rgba(255,255,255,0.08) 65%,transparent 65%);"></div>
          {/if}
          <svg width="18" height="18" viewBox="0 0 24 24" style="position:relative;z-index:1;color:{active ? '#fff' : '#aaa'};">
            {@html mode.icon}
          </svg>
          <div style="text-align:center;position:relative;z-index:1;">
            <p style="font-family:'Impact','Arial Black',sans-serif;font-size:9px;letter-spacing:0.08em;margin:0;color:{active ? '#fff' : '#ccc'};">{mode.label}</p>
            <p style="font-family:'Noto Sans JP',sans-serif;font-size:8px;margin:2px 0 0;color:{active ? 'rgba(255,255,255,0.75)' : '#666'};">{mode.jp}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>

</div>
