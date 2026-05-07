<script>
  import { createEventDispatcher } from "svelte";
  const dispatch = createEventDispatcher();

  let dragging = false;
  let fileInput;

  function handleDrop(e) {
    e.preventDefault();
    dragging = false;
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) dispatch("file", file);
  }

  function handleFileInput(e) {
    const file = e.target.files[0];
    if (file) dispatch("file", file);
  }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div
  style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;
         gap:20px;min-height:230px;padding:36px 24px;cursor:pointer;overflow:hidden;
         border:2px dashed {dragging ? 'rgba(232,0,13,0.8)' : 'rgba(232,0,13,0.3)'};
         background:{dragging ? 'rgba(232,0,13,0.06)' : '#0a0a0a'};
         clip-path:polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%);
         transition:all 0.2s ease;"
  on:dragover|preventDefault={() => (dragging = true)}
  on:dragleave={() => (dragging = false)}
  on:drop={handleDrop}
  on:click={() => fileInput.click()}
  on:mouseenter={(e) => { if (!dragging) e.currentTarget.style.borderColor='rgba(232,0,13,0.55)'; }}
  on:mouseleave={(e) => { if (!dragging) e.currentTarget.style.borderColor='rgba(232,0,13,0.3)'; }}
>
  <!-- Corner accents -->
  <div style="position:absolute;top:10px;left:10px;width:16px;height:16px;border-top:2px solid #e8000d;border-left:2px solid #e8000d;"></div>
  <div style="position:absolute;top:10px;right:10px;width:16px;height:16px;border-top:2px solid #e8000d;border-right:2px solid #e8000d;"></div>
  <div style="position:absolute;bottom:10px;left:10px;width:16px;height:16px;border-bottom:2px solid #e8000d;border-left:2px solid #e8000d;"></div>
  <div style="position:absolute;bottom:10px;right:10px;width:16px;height:16px;border-bottom:2px solid #e8000d;border-right:2px solid #e8000d;"></div>

  <!-- Spinning mask ring -->
  <div style="position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center;perspective:200px;">
    <!-- Outer ring -->
    <div class="animate-ringCW" style="position:absolute;inset:0;border-radius:50%;
         border:2px dashed rgba(232,0,13,{dragging ? '0.9' : '0.45'});
         transition:border-color 0.2s;"></div>
    <!-- Inner ring -->
    <div class="animate-ringCCW" style="position:absolute;inset:12px;border-radius:50%;
         border:1px dashed rgba(232,0,13,{dragging ? '0.6' : '0.25'});
         transition:border-color 0.2s;"></div>
    <!-- Mask icon with 3D swing -->
    <img
      src="https://res.cloudinary.com/dwyimz0g3/image/upload/v1778007617/ChatGPT_Image_May_6_2026_01_54_58_AM_q3k3a8.png"
      alt="mask icon"
      class="animate-maskSpin"
      style="width:62px;height:62px;object-fit:contain;z-index:1;
             transform-style:preserve-3d;
             filter:drop-shadow(0 0 12px rgba(232,0,13,0.6));"
    />
  </div>

  <!-- Text -->
  <div style="text-align:center;z-index:1;">
    <p style="font-family:'Impact','Arial Black',sans-serif;font-size:22px;font-weight:900;
              letter-spacing:0.12em;margin:0 0 6px;
              color:{dragging ? '#e8000d' : '#fff'};
              text-shadow:2px 2px 0 rgba(232,0,13,0.4);
              transition:color 0.15s;">
      {dragging ? "アップロード！" : "UPLOAD IMAGE"}
    </p>
    <p style="font-family:'Noto Sans JP',sans-serif;font-size:11px;letter-spacing:0.2em;
              color:#e8000d;margin:0 0 10px;">
      {dragging ? "DROP IT NOW" : "ドロップまたはクリック"}
    </p>
    <p style="font-family:'JetBrains Mono','Courier New',monospace;font-size:10px;
              letter-spacing:0.18em;color:#666;margin:0;">
      JPG · PNG · WEBP · MAX 50MB
    </p>
  </div>

  <input
    bind:this={fileInput}
    type="file"
    accept="image/jpeg,image/png,image/webp"
    style="display:none;"
    on:change={handleFileInput}
  />
</div>
