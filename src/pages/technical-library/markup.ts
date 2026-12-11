export const technicalLibraryMarkup = `
<div class="h-probe" id="hProbe" aria-hidden="true"></div>

<!-- 1. Courses Title & Category Filter Tabs -->
<div class="shelf-head">
  <h1 class="shelf-title">COURSES</h1>
  <nav class="tabs-nav" aria-label="Course categories">
    <div class="tabs-row" id="tabsRow">
      <div class="tab-ind no-anim" id="tabInd" aria-hidden="true"></div>
      <button type="button" class="tab" data-group="coding">Coding &amp; Software</button>
      <button type="button" class="tab" data-group="cad">CAD &amp; Mechanics</button>
    </div>
  </nav>
</div>

<!-- 2. The 3D Technical Shelf -->
<section class="shelf" id="shelf" aria-label="ATHAR Technical Library shelf">
  <div class="stage" id="stage"></div>
</section>

<!-- 3. Open ring -->
<button type="button" class="play-ring" id="playBtn" aria-label="Open course">
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M2.5 3.5h4.2a2 2 0 0 1 1.3.5v8.5a2 2 0 0 0-1.3-.5H2.5V3.5zM13.5 3.5H9.3a2 2 0 0 0-1.3.5v8.5a2 2 0 0 1 1.3-.5h4.2V3.5z" />
  </svg>
</button>

<!-- 4. Masked Caption -->
<div class="caption" aria-live="polite">
  <div class="mask-line cap-title" id="capTitle"></div>
  <div class="mask-line cap-sub" id="capSub"></div>
  <div class="mask-line cap-meta" id="capMeta"></div>
</div>

<!-- 5. Arrows -->
<button type="button" class="arrow prev" id="prevBtn" aria-label="Previous course">
  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
    <path d="M5 1 L1 5 L5 9 M1 5 L17 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
  </svg>
</button>
<button type="button" class="arrow next" id="nextBtn" aria-label="Next course">
  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
    <path d="M13 1 L17 5 L13 9 M17 5 L1 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
  </svg>
</button>

<!-- 6. Detail Sheet -->
<div class="detail" id="detail" role="dialog" aria-modal="true" aria-labelledby="dTitle">
  <div class="detail-grid-bg" aria-hidden="true"></div>
  <button type="button" class="d-close" id="closeBtn">Close</button>
  <div class="d-logo-band" aria-hidden="true">
    <img src="/logo.svg" data-athar-logo="1" alt="" />
  </div>
  <div class="d-grid">
    <div class="d-copy">
      <div class="d-mask"><div class="d-line d-kicker" id="dKicker"></div></div>
      <div class="d-mask"><h2 class="d-line d-title" id="dTitle"></h2></div>
      <div class="d-mask"><div class="d-line d-stack" id="dStack"></div></div>
      <div class="d-mask"><p class="d-line d-syn" id="dSyn"></p></div>
      <div class="d-mask"><div class="d-line d-meta" id="dMeta"></div></div>
      <div class="d-mask">
        <div class="d-line d-actions">
          <button type="button" class="d-cta-primary" id="inspectBtn">Inspect Modules</button>
          <a href="https://github.com/atherteamm-hue" target="_blank" rel="noopener noreferrer" class="d-cta-secondary">
            GitHub Org
            <span aria-hidden="true">↗</span>
          </a>
          <button type="button" class="d-cta-secondary" id="dNextBtn">Next →</button>
        </div>
      </div>
    </div>
    <div class="d-poster-wrap">
      <div class="d-poster">
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 648 900" aria-hidden="true">
          <defs>
            <clipPath id="posterClip">
              <rect x="0" y="0" width="648" height="900" rx="3" ry="3" />
            </clipPath>
            <filter id="inkFilter" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1048" height="1300" color-interpolation-filters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <mask id="inkMask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1048" height="1300">
              <g filter="url(#inkFilter)" fill="#ffffff">
                <circle class="ink-blob" cx="200" cy="330" r="0" data-delay="0" />
                <circle class="ink-blob" cx="460" cy="600" r="0" data-delay="120" />
                <circle class="ink-blob" cx="330" cy="120" r="0" data-delay="220" />
                <circle class="ink-blob" cx="120" cy="760" r="0" data-delay="300" />
                <circle class="ink-blob" cx="540" cy="250" r="0" data-delay="360" />
                <circle class="ink-blob" cx="340" cy="860" r="0" data-delay="420" />
                <circle class="ink-blob" cx="315" cy="470" r="0" data-delay="180" />
              </g>
            </mask>
          </defs>
          <g mask="url(#inkMask)">
            <g clip-path="url(#posterClip)" id="posterArt"></g>
          </g>
        </svg>
        <div class="d-contents" id="dContents" aria-hidden="true">
          <div class="d-con-head">
            <span id="conPillar">CODING &amp; SOFTWARE</span>
            <span id="conCode">MODULES</span>
          </div>
          <ul class="d-con-list" id="conList"></ul>
          <div class="d-con-foot">
            <span>ATHAR TECHNICAL LIBRARY</span>
            <span id="conRev">TECHNICAL LIBRARY</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 7. Custom cursor -->
<div class="cursor" id="cursor" aria-hidden="true">
  <div class="c-ring"></div>
  <div class="c-dot"></div>
  <div class="c-label"><span>OPEN</span></div>
</div>
`;
