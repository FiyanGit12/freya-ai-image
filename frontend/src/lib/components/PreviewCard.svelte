<script>
  export let originalUrl = "";
  export let enhancedUrl = "";
  export let metadata = null;

  let sliderX = 50;
  let container;
  let dragging = false;

  function getX(clientX) {
    if (!container) return;
    const rect = container.getBoundingClientRect();
    sliderX = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 2), 98);
  }

  function handleMouseDown() { dragging = true; }
  function handleMouseUp()   { dragging = false; }
  function handleMouseMove(e) { if (dragging) getX(e.clientX); }
  function handleTouchMove(e) { e.preventDefault(); getX(e.touches[0].clientX); }
</script>

<svelte:window on:mouseup={handleMouseUp} on:mousemove={handleMouseMove} />

<div class="animate-fadeUp" style="display:flex;flex-direction:column;gap:10px;">

  <!-- Header row -->
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="font-family:'Noto Sans JP',sans-serif;font-size:11px;letter-spacing:0.15em;color:#e8000d;">プレビュー</span>
      <span style="font-family:'Impact','Arial Black',sans-serif;font-size:10px;letter-spacing:0.2em;color:#888;">PREVIEW</span>
    </div>
    {#if metadata}
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="font-family:'JetBrains Mono','Courier New',monospace;font-size:10px;color:#888;">
          {metadata.width}×{metadata.height}
        </span>
        <span
          style="font-family:'Impact','Arial Black',sans-serif;font-size:9px;font-weight:900;
                 letter-spacing:0.18em;color:#fff;padding:3px 10px;background:#e8000d;
                 clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);"
        >
          {metadata.mode?.toUpperCase()}
        </span>
      </div>
    {/if}
  </div>

  <!-- Slider comparison -->
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div
    bind:this={container}
    style="position:relative;overflow:hidden;background:#0a0a0a;
           border:1px solid #2a2a2a;aspect-ratio:16/9;cursor:col-resize;user-select:none;
           clip-path:polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%);"
    on:mousedown={handleMouseDown}
    on:touchmove|preventDefault={handleTouchMove}
    on:touchstart={() => (dragging = true)}
    on:touchend={() => (dragging = false)}
  >
    <!-- Original -->
    <img src={originalUrl} alt="Original" draggable="false"
      style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;" />

    <!-- Enhanced (clipped) -->
    <img src={enhancedUrl} alt="Enhanced" draggable="false"
      style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;
             clip-path:inset(0 {100 - sliderX}% 0 0);" />

    <!-- Divider line -->
    <div style="position:absolute;top:0;bottom:0;width:2px;z-index:10;pointer-events:none;
                left:{sliderX}%;transform:translateX(-50%);
                background:#e8000d;box-shadow:0 0 14px rgba(232,0,13,0.8);">
      <!-- Handle -->
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
                  width:36px;height:36px;background:#e8000d;
                  display:flex;align-items:center;justify-content:center;
                  cursor:col-resize;pointer-events:all;
                  clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);
                  box-shadow:0 0 18px rgba(232,0,13,0.7);">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
          <path d="M8 6L2 12l6 6M16 6l6 6-6 6"/>
        </svg>
      </div>
    </div>

    <!-- Labels -->
    <span style="position:absolute;bottom:8px;left:8px;z-index:10;pointer-events:none;
                 font-family:'Impact','Arial Black',sans-serif;font-size:9px;font-weight:900;
                 letter-spacing:0.18em;color:#fff;padding:3px 10px;background:#e8000d;
                 clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);">
      強化 · ENHANCED
    </span>
    <span style="position:absolute;bottom:8px;right:8px;z-index:10;pointer-events:none;
                 font-family:'Impact','Arial Black',sans-serif;font-size:9px;font-weight:900;
                 letter-spacing:0.18em;color:#ccc;padding:3px 10px;background:rgba(0,0,0,0.75);
                 clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);">
      元 · ORIGINAL
    </span>
  </div>

</div>
