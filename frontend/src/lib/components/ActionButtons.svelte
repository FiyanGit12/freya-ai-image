<script>
  import { createEventDispatcher } from "svelte";
  export let enhancedUrl = "";
  export let loading = false;
  export let hasResult = false;

  const dispatch = createEventDispatcher();

  async function download() {
    try {
      const res = await fetch(enhancedUrl);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `freya_enhanced_${Date.now()}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch (e) {
      console.error("Download failed:", e);
    }
  }
</script>

<div style="display:flex;gap:8px;">

  <!-- Enhance button -->
  <button
    on:click={() => dispatch("enhance")}
    disabled={loading}
    aria-label="Enhance image"
    style="flex:1;display:flex;align-items:{loading ? 'stretch' : 'center'};justify-content:{loading ? 'flex-start' : 'center'};gap:10px;
           padding:{loading ? '0' : '14px 24px'};
           font-family:'Impact','Arial Black',sans-serif;
           font-size:14px;font-weight:900;letter-spacing:0.2em;color:#fff;
           border:none;cursor:{loading ? 'not-allowed' : 'pointer'};
           clip-path:{loading ? 'none' : 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)'};
           background:{loading ? 'transparent' : '#e8000d'};
           box-shadow:{loading ? 'none' : '0 4px 24px rgba(232,0,13,0.45)'};
           transition:all 0.15s;"
    on:mouseenter={(e) => { if (!loading) e.currentTarget.style.background='#ff1a24'; }}
    on:mouseleave={(e) => { if (!loading) e.currentTarget.style.background='#e8000d'; }}
  >
    {#if loading}
      <!-- P5-style loading: scan bar + blinking text -->
      <div style="position:relative;overflow:hidden;flex:1;display:flex;flex-direction:column;
                  justify-content:center;align-items:flex-start;gap:6px;
                  padding:14px 20px;
                  background:#e8000d;
                  clip-path:polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%);">

        <!-- Diagonal scan sweep -->
        <div style="position:absolute;top:0;bottom:0;width:40%;pointer-events:none;
                    background:linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent);
                    animation:p5scan 1.2s linear infinite;"></div>

        <!-- Label row -->
        <div style="display:flex;align-items:center;gap:8px;position:relative;z-index:1;width:100%;">
          <span style="font-family:'Impact','Arial Black',sans-serif;font-size:13px;letter-spacing:0.22em;color:#fff;
                       animation:p5blink 0.9s ease-in-out infinite;">PROCESSING</span>
          <span style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.15em;
                       color:rgba(255,255,255,0.65);animation:p5blink 0.9s ease-in-out infinite;">処理中</span>
        </div>

        <!-- Progress bar -->
        <div style="position:relative;z-index:1;width:100%;height:3px;background:rgba(0,0,0,0.25);
                    clip-path:polygon(2px 0%,100% 0%,calc(100% - 2px) 100%,0% 100%);">
          <div style="height:100%;background:rgba(255,255,255,0.85);
                      animation:p5bar 3s ease-in-out infinite;"></div>
        </div>
      </div>
    {:else}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" style="flex-shrink:0;">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
      <span>ENHANCE</span>
      <span style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.18em;color:rgba(255,255,255,0.65);">強化する</span>
    {/if}
  </button>

  {#if hasResult}
    <!-- Download button (icon only) -->
    <button
      on:click={download}
      aria-label="Download enhanced image"
      title="Download"
      style="display:flex;align-items:center;justify-content:center;
             padding:14px 16px;
             color:#e8000d;
             background:#0d0d0d;border:1px solid #e8000d;cursor:pointer;
             clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);
             transition:all 0.15s;"
      on:mouseenter={(e) => { e.currentTarget.style.background='rgba(232,0,13,0.12)'; }}
      on:mouseleave={(e) => { e.currentTarget.style.background='#0d0d0d'; }}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
      </svg>
    </button>

    <!-- Reset button -->
    <button
      on:click={() => dispatch("reset")}
      aria-label="Reset"
      style="display:flex;align-items:center;justify-content:center;
             padding:14px 14px;
             background:#0d0d0d;border:1px solid #333;color:#888;cursor:pointer;
             clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);
             transition:all 0.15s;"
      on:mouseenter={(e) => { e.currentTarget.style.borderColor='#666'; e.currentTarget.style.color='#ccc'; }}
      on:mouseleave={(e) => { e.currentTarget.style.borderColor='#333'; e.currentTarget.style.color='#888'; }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M3 12a9 9 0 101.5-5M3 3v5h5"/>
      </svg>
    </button>
  {/if}
</div>
