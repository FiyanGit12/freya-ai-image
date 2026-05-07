<script>
  import Navbar from "./lib/components/Navbar.svelte";
  import UploadZone from "./lib/components/UploadZone.svelte";
  import ModeSelector from "./lib/components/ModeSelector.svelte";
  import PreviewCard from "./lib/components/PreviewCard.svelte";
  import ActionButtons from "./lib/components/ActionButtons.svelte";
  import { enhanceImage } from "./lib/api/image.js";

  let file = null;
  let originalUrl = "";
  let enhancedUrl = "";
  let metadata = null;
  let mode = "sharpen";
  let loading = false;
  let error = "";

  function handleFile(e) {
    file = e.detail;
    originalUrl = URL.createObjectURL(file);
    enhancedUrl = "";
    metadata = null;
    error = "";
  }

  async function handleEnhance() {
    if (!file) return;
    loading = true;
    error = "";
    try {
      const result = await enhanceImage(file, mode);
      enhancedUrl = result.outputUrl;
      metadata = result.metadata;
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  function handleReset() {
    file = null;
    originalUrl = "";
    enhancedUrl = "";
    metadata = null;
    error = "";
  }
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&display=swap"
    rel="stylesheet"
  />
  <title>FREYA — イメージ強化システム</title>
</svelte:head>

<!-- Root -->
<div class="relative min-h-screen overflow-x-hidden" style="background:#111111;color:#fff;">

  <!-- ── BG diagonal accent columns ── -->
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
    <div class="absolute top-0 bottom-0 w-16" style="left:5%;transform:skewX(-12deg);background:rgba(232,0,13,0.035);"></div>
    <div class="absolute top-0 bottom-0 w-8"  style="left:13%;transform:skewX(-12deg);background:rgba(232,0,13,0.02);"></div>
    <div class="absolute top-0 bottom-0 w-16" style="right:7%;transform:skewX(-12deg);background:rgba(232,0,13,0.035);"></div>
    <div class="absolute top-0 bottom-0 w-8"  style="right:14%;transform:skewX(-12deg);background:rgba(232,0,13,0.02);"></div>
  </div>

  <!-- ── Arsene BG (right side, no animate) ── -->
  <img
    src="https://res.cloudinary.com/dwyimz0g3/image/upload/v1778008974/ChatGPT_Image_May_6_2026_02_22_25_AM_rbqboq.png"
    aria-hidden="true"
    alt=""
    style="position:fixed;right:-40px;bottom:0;height:88vh;max-height:700px;
           pointer-events:none;z-index:1;
           opacity:0.22;
           filter:grayscale(10%) contrast(1.15);
           mask-image:linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 60%, transparent 100%);
           -webkit-mask-image:linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 60%, transparent 100%);"
  />

  <!-- ── Char BG (left side, no animate) ── -->
  <img
    src="https://res.cloudinary.com/dwyimz0g3/image/upload/v1778007617/ChatGPT_Image_May_6_2026_01_56_38_AM_tm3brr.png"
    aria-hidden="true"
    alt=""
    style="position:fixed;left:-20px;bottom:0;height:60vh;max-height:520px;
           pointer-events:none;z-index:1;
           opacity:0.18;
           filter:grayscale(30%) contrast(1.2);
           mask-image:linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, transparent 100%);
           -webkit-mask-image:linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, transparent 100%);"
  />

  <Navbar />

  <!-- ── Main content ── -->
  <main class="relative z-10 max-w-[640px] mx-auto px-5 pt-[86px] pb-20 flex flex-col gap-8">

    <!-- ── Hero block ── -->
    <div class="animate-hero text-center flex flex-col items-center gap-3 pt-4">

      <!-- System badge -->
      <div class="p5-badge">
        <span style="font-family:'Noto Sans JP',sans-serif;font-size:10px;letter-spacing:0.15em;color:#e8000d;">システム起動</span>
        <span style="font-size:9px;letter-spacing:0.22em;color:#aaa;">SYSTEM ACTIVATED</span>
      </div>

      <!-- Title -->
      <h1 style="margin:0;line-height:1;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:12px;">
        <span style="font-family:'Impact','Arial Black',sans-serif;font-size:clamp(40px,8vw,58px);font-weight:900;color:#fff;letter-spacing:-1px;text-shadow:4px 4px 0 rgba(0,0,0,0.6);">IMAGE</span>
        <span style="font-family:'Impact','Arial Black',sans-serif;font-size:clamp(40px,8vw,58px);font-weight:900;color:#e8000d;letter-spacing:-1px;text-shadow:4px 4px 0 rgba(0,0,0,0.6),0 0 30px rgba(232,0,13,0.4);">ENHANCER</span>
      </h1>

      <p style="font-family:'Noto Sans JP',sans-serif;font-size:12px;letter-spacing:0.22em;color:#bbb;margin:0;">
        イメージを強化し、真の姿を引き出せ
      </p>
      <p style="font-family:'JetBrains Mono','Courier New',monospace;font-size:10px;letter-spacing:0.16em;color:#666;margin:0;">
        Enhance your image. Reveal its true form.
      </p>
    </div>

    <!-- ── Main card ── -->
    <div
      class="animate-card"
      style="background:#141414;border:1px solid #2a2a2a;border-top:3px solid #e8000d;
             clip-path:polygon(0 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%);"
    >
      <!-- Card header tab -->
      <div
        style="display:inline-flex;padding:6px 20px;background:#e8000d;
               clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);"
      >
        <span style="font-family:'Impact','Arial Black',sans-serif;font-size:10px;letter-spacing:0.22em;color:#fff;font-weight:900;">
          強化システム · ENHANCEMENT SYSTEM
        </span>
      </div>

      <!-- Card body -->
      <div style="padding:20px;display:flex;flex-direction:column;gap:20px;">

        <!-- Upload zone or file info -->
        {#if !file}
          <UploadZone on:file={handleFile} />
        {:else}
          <div
            class="animate-slideIn"
            style="display:flex;align-items:center;gap:12px;padding:12px;
                   background:#0d0d0d;border:1px solid #2a2a2a;border-left:3px solid #e8000d;
                   clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%);"
          >
            <img
              src={originalUrl}
              alt="thumb"
              style="width:52px;height:52px;object-fit:cover;flex-shrink:0;
                     clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);"
            />
            <div style="flex:1;min-width:0;">
              <p style="font-family:'Impact','Arial Black',sans-serif;font-size:14px;font-weight:900;letter-spacing:0.05em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 0 4px;">
                {file.name}
              </p>
              <p style="font-family:'JetBrains Mono','Courier New',monospace;font-size:10px;color:#888;margin:0;">
                {(file.size / 1024).toFixed(0)} KB · {file.type.split("/")[1].toUpperCase()}
              </p>
            </div>
            <button
              style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;
                     background:transparent;border:1px solid #333;color:#888;cursor:pointer;
                     clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);
                     transition:all 0.15s;"
              on:click={handleReset}
              aria-label="Remove file"
              on:mouseenter={(e) => { e.currentTarget.style.borderColor='#e8000d'; e.currentTarget.style.color='#e8000d'; }}
              on:mouseleave={(e) => { e.currentTarget.style.borderColor='#333'; e.currentTarget.style.color='#888'; }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        {/if}

        <!-- Section divider: mode -->
        <div class="p5-divider" style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.22em;color:#777;white-space:nowrap;">
          モード選択 · ENHANCEMENT MODE
        </div>

        <ModeSelector bind:selected={mode} />

        {#if file}
          <!-- Section divider: action -->
          <div class="p5-divider" style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.22em;color:#777;white-space:nowrap;">
            アクション · ACTION
          </div>

          <ActionButtons
            {enhancedUrl}
            {loading}
            hasResult={!!enhancedUrl}
            on:enhance={handleEnhance}
            on:reset={handleReset}
          />
        {/if}

        <!-- Error -->
        {#if error}
          <div
            class="animate-slideIn"
            style="display:flex;align-items:center;gap:10px;padding:12px 16px;
                   background:rgba(232,0,13,0.08);border:1px solid rgba(232,0,13,0.4);
                   border-left:3px solid #e8000d;"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e8000d" stroke-width="2" style="flex-shrink:0;">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
            </svg>
            <span style="font-family:'JetBrains Mono','Courier New',monospace;font-size:12px;color:#e8000d;letter-spacing:0.08em;">
              ERROR: {error}
            </span>
          </div>
        {/if}

        <!-- Preview comparison -->
        {#if originalUrl && enhancedUrl}
          <div class="p5-divider" style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.22em;color:#777;white-space:nowrap;">
            結果比較 · COMPARISON
          </div>
          <PreviewCard {originalUrl} {enhancedUrl} {metadata} />
        {/if}

      </div>
    </div>

    <!-- ── Footer ── -->
    <div style="text-align:center;display:flex;flex-direction:column;gap:4px;">
      <p style="font-family:'JetBrains Mono','Courier New',monospace;font-size:10px;letter-spacing:0.25em;color:#444;margin:0;">
        FREYA · Svelte · Express · Sharp.js
      </p>
      <p style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.32em;color:#2e2e2e;margin:0;">
        無断転載禁止
      </p>
    </div>

  </main>
</div>
