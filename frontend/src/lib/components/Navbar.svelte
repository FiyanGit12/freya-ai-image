<script>
  export let title = "FREYA";
</script>

<nav
  style="position:fixed;top:0;left:0;right:0;z-index:50;
         display:flex;align-items:center;justify-content:space-between;
         padding:0 24px;height:60px;
         background:rgba(10,10,10,0.96);
         border-bottom:3px solid #e8000d;
         backdrop-filter:blur(12px);
         box-shadow:0 2px 32px rgba(232,0,13,0.3),0 1px 0 rgba(255,255,255,0.04);"
>
  <!-- Logo -->
  <div style="display:flex;align-items:center;gap:12px;">
    <div class="animate-hatWiggle" style="filter:drop-shadow(0 0 10px rgba(232,0,13,0.7));">
      <img
        src="https://res.cloudinary.com/dwyimz0g3/image/upload/v1778007617/ChatGPT_Image_May_6_2026_01_53_28_AM_jtbzkw.png"
        alt="FREYA hat"
        style="width:42px;height:42px;object-fit:contain;"
      />
    </div>
    <div style="display:flex;flex-direction:column;line-height:1;">
      <span style="font-family:'Impact','Arial Black',sans-serif;font-size:22px;font-weight:900;color:#fff;letter-spacing:0.12em;
                   text-shadow:2px 2px 0 #e8000d,4px 4px 0 rgba(232,0,13,0.2);">
        {title}
      </span>
      <span style="font-family:'Noto Sans JP',sans-serif;font-size:9px;letter-spacing:0.18em;color:#e8000d;margin-top:1px;">
        イメージ強化システム
      </span>
    </div>
  </div>

  <!-- Status chip -->
  <div
    style="display:flex;align-items:center;gap:8px;padding:6px 14px;
           background:rgba(232,0,13,0.12);border:1px solid rgba(232,0,13,0.4);
           clip-path:polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);"
  >
    <div class="animate-pulse-red" style="width:7px;height:7px;border-radius:50%;background:#e8000d;"></div>
    <span style="font-family:'Impact','Arial Black',sans-serif;font-size:11px;letter-spacing:0.2em;color:#e8000d;">
      ONLINE
    </span>
  </div>
</nav>
