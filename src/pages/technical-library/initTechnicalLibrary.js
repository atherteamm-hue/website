// @ts-nocheck
export function initTechnicalLibrary(root, resolveAsset) {
  "use strict";

  const doc = root.ownerDocument;
  const win = doc.defaultView || window;
  const ac = new AbortController();
  const sig = { signal: ac.signal };

  // --- ATHAR Technical Library Courses (C++, Python, Linux, Mechanical Design) ---
  const VOLUMES = [
    {
      id: "cpp-programming",
      group: "coding",
      groupLabel: "Coding & Software",
      title: "C++ Programming",
      subtitle: "Systems programming, STL, and performance fundamentals",
      stack: "C++ · STL · CMake · Linux · GDB",
      cover: "technical-library/cpp-programming-cover.webp",
      spine: "technical-library/cpp-programming-spine.webp",
      synopsis:
        "Practical C++ for engineering software: memory layout, STL data structures, CMake build workflows, and debugging for reliable robotics and embedded systems.",
      modules: [
        { name: "Core C++ & Memory", desc: "Pointers, RAII, STL containers, and safe resource handling." },
        { name: "Build & Debug Workflow", desc: "CMake projects, compiler warnings, and GDB-based debugging." },
        { name: "Applied Programming", desc: "Problem solving patterns for robotics and embedded tooling." }
      ]
    },
    {
      id: "python-programming",
      group: "coding",
      groupLabel: "Coding & Software",
      title: "Python Programming",
      subtitle: "Automation scripts, data handling, and prototyping",
      stack: "Python · NumPy · OpenCV · Automation · APIs",
      cover: "technical-library/python-programming-cover.webp",
      spine: "technical-library/python-programming-spine.webp",
      synopsis:
        "Python for engineers: fast prototyping, automation, data processing, computer vision pipelines, and practical scripts that support technical workflows.",
      modules: [
        { name: "Python Fundamentals", desc: "Syntax, functions, modules, and clean scripting habits." },
        { name: "Data & Automation", desc: "Files, APIs, parsing, and task automation for daily engineering work." },
        { name: "Engineering Prototypes", desc: "Rapid tools and vision/data experiments connected to real hardware." }
      ]
    },
    {
      id: "linux",
      group: "coding",
      groupLabel: "Coding & Software",
      title: "Linux",
      subtitle: "Command line, shell scripting, and system administration",
      stack: "Bash · Filesystem · Processes · systemd · Networking",
      cover: "technical-library/linux-cover.webp",
      spine: "technical-library/linux-spine.webp",
      synopsis:
        "Practical Linux for engineers: navigating the shell, scripting routine tasks, managing processes and services, and working confidently on remote systems.",
      modules: [
        { name: "Shell & Filesystem", desc: "Navigation, permissions, pipes, and everyday command-line tools." },
        { name: "Scripting & Automation", desc: "Bash scripts, variables, loops, and repeatable maintenance tasks." },
        { name: "System Administration", desc: "Processes, services, packages, logs, and basic remote access." }
      ]
    },
    {
      id: "mechanical-design",
      group: "cad",
      groupLabel: "CAD & Mechanics",
      title: "Mechanical Design",
      subtitle: "CAD modeling, assemblies, and manufacturable parts",
      stack: "SolidWorks · Assemblies · GD&T · DFM · Prototyping",
      cover: "technical-library/mechanical-design-cover.webp",
      spine: "technical-library/mechanical-design-spine.webp",
      synopsis:
        "Mechanical design foundations for building real parts: parametric modeling, assemblies, engineering tolerances, and design choices that can be manufactured.",
      modules: [
        { name: "Parametric CAD", desc: "Sketches, constraints, and editable master-model parts." },
        { name: "Assemblies & Fit", desc: "Mates, clearances, bearing fits, and practical tolerance decisions." },
        { name: "Design for Making", desc: "Preparing parts for 3D printing, CNC machining, and assembly." }
      ]
    }
  ];

  const N = VOLUMES.length; // 4
  const GROUP_START = {
    coding: 0,
    cad: 3
  };

  function asset(path) {
    if (typeof resolveAsset === "function") return resolveAsset(path);
    return "/" + String(path).replace(/^\/+/, "");
  }

  function escXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildCoverInner(vol) {
    const src = escXml(asset(vol.cover));
    return `<image href="${src}" xlink:href="${src}" x="0" y="0" width="648" height="900" preserveAspectRatio="none" />`;
  }

  function buildCoverFace(vol) {
    const src = escXml(asset(vol.cover));
    return `<img src="${src}" alt="" draggable="false" decoding="async" />`;
  }

  function buildSpineFace(vol) {
    const src = escXml(asset(vol.spine));
    return `<img src="${src}" alt="" draggable="false" decoding="async" />`;
  }

  // DOM references (scoped to root)
  const hProbe = root.querySelector("#hProbe");
  const shelfEl = root.querySelector("#shelf");
  const stageEl = root.querySelector("#stage");
  const playBtn = root.querySelector("#playBtn");
  const prevBtn = root.querySelector("#prevBtn");
  const nextBtn = root.querySelector("#nextBtn");
  const tabsRow = root.querySelector("#tabsRow");
  const tabInd = root.querySelector("#tabInd");
  const tabBtns = Array.from(root.querySelectorAll(".tab"));
  const capTitle = root.querySelector("#capTitle");
  const capSub = root.querySelector("#capSub");
  const capMeta = root.querySelector("#capMeta");
  const detailEl = root.querySelector("#detail");
  const closeBtn = root.querySelector("#closeBtn");
  const dKicker = root.querySelector("#dKicker");
  const dTitle = root.querySelector("#dTitle");
  const dStack = root.querySelector("#dStack");
  const dSyn = root.querySelector("#dSyn");
  const dMeta = root.querySelector("#dMeta");
  const posterArt = root.querySelector("#posterArt");
  const dLines = Array.from(root.querySelectorAll(".d-line"));
  const dContents = root.querySelector("#dContents");
  const conPillar = root.querySelector("#conPillar");
  const conCode = root.querySelector("#conCode");
  const conList = root.querySelector("#conList");
  const conRev = root.querySelector("#conRev");
  const inspectBtn = root.querySelector("#inspectBtn");
  const dNextBtn = root.querySelector("#dNextBtn");
  const cursorEl = root.querySelector("#cursor");

  // Reset DOM cleanly before mounting (critical for React StrictMode double-invoke)
  stageEl.innerHTML = "";
  capTitle.innerHTML = "";
  capSub.innerHTML = "";
  capMeta.innerHTML = "";
  detailEl.style.visibility = "hidden";
  detailEl.style.pointerEvents = "none";

  // Motion preference
  const reducedMq = win.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMq.matches;
  reducedMq.addEventListener("change", (e) => {
    reducedMotion = e.matches;
  }, sig);

  // Geometry (0.72 book cover ratio, 0.168 spine thickness)
  let W = root.clientWidth || win.innerWidth;
  let VH = root.clientHeight || win.innerHeight;
  let H = 400;
  let ws = 67;
  let d = 288;
  let gap = 12;

  function measure() {
    W = root.clientWidth || win.innerWidth;
    VH = root.clientHeight || win.innerHeight;
    H = hProbe.getBoundingClientRect().height || Math.min(VH * 0.39, W * 0.26);
    ws = H * 0.168;
    d = H * 0.72;
    gap = H * 0.03;
    stageEl.style.setProperty("--ws", ws.toFixed(3) + "px");
    stageEl.style.setProperty("--d", d.toFixed(3) + "px");
    playBtn.style.left = (W / 2 - 0.5 * d - 6).toFixed(2) + "px";
    playBtn.style.top = (VH / 2 + 0.36 * H).toFixed(2) + "px";
    updateTabIndicator(active, true);
  }

  // Cache detail cover inner SVGs
  const coverInnerCache = VOLUMES.map((v) => buildCoverInner(v));

  // Build the unique 3D book elements (C++, Python, Linux, Mechanical Design)
  const books = [];
  const lifts = new Float32Array(N);

  for (let i = 0; i < N; i++) {
    const vol = VOLUMES[i];
    const el = doc.createElement("div");
    el.className = "book";
    el.dataset.v = String(i);
    el.dataset.id = vol.id;

    const sp = doc.createElement("div");
    sp.className = "face sp";
    sp.innerHTML = buildSpineFace(vol);

    const cv = doc.createElement("div");
    cv.className = "face cv";
    cv.innerHTML = buildCoverFace(vol);

    el.appendChild(sp);
    el.appendChild(cv);
    stageEl.appendChild(el);

    el.addEventListener("pointerenter", () => {
      hover = i;
      ensureRunning();
    }, sig);
    el.addEventListener("pointerleave", () => {
      if (hover === i) hover = -1;
      ensureRunning();
    }, sig);
    el.addEventListener("click", () => {
      if (suppressClick || isOpen) return;
      const r = i - s;
      if (Math.abs(r) < 0.5) {
        openDetail();
      } else {
        lastDir = i > s ? 1 : -1;
        T = i;
        ensureRunning();
      }
    }, sig);

    books.push({ v: i, i, el, sp, cv });
  }

  // Engine state (starts centered on index 1: Python Programming, with C++ on left and Linux on right)
  let s = 1;
  let T = 1;
  let hover = -1;
  let active = 1;
  let lastDir = 1;

  let mx = W / 2;
  let my = VH / 2;
  let cx = -120;
  let cy = -120;
  let hasPointer = false;
  let overBtn = false;
  let overNav = false;

  let tiltX = 0;
  let tiltY = 0;
  let onCover = false;
  let isOpen = false;
  let isClosing = false;
  let contentsOpen = false;

  // Helpers
  function smoothstep(x) {
    return x * x * (3 - 2 * x);
  }

  function clampIdx(val) {
    return Math.max(0, Math.min(N - 1, val));
  }

  function stepB(r) {
    if (Math.abs(r) < 1) {
      return (r + Math.sin(Math.PI * r) / Math.PI) * 0.5;
    }
    return r > 0 ? 0.5 : -0.5;
  }

  // Sliding category indicator (scrolls only .tabs-nav horizontally, never the page)
  function updateTabIndicator(volIdx, immediate) {
    const grp = VOLUMES[volIdx].group;
    let activeBtn = null;
    for (const btn of tabBtns) {
      const match = btn.dataset.group === grp;
      btn.classList.toggle("active", match);
      if (match) activeBtn = btn;
    }
    if (!activeBtn) return;
    if (immediate || reducedMotion) {
      tabInd.classList.add("no-anim");
    } else {
      tabInd.classList.remove("no-anim");
    }
    tabInd.style.width = activeBtn.offsetWidth + "px";
    tabInd.style.transform = `translateX(${activeBtn.offsetLeft}px)`;

    const nav = tabsRow && tabsRow.parentElement;
    if (nav && nav.scrollWidth > nav.clientWidth + 1) {
      const targetLeft = activeBtn.offsetLeft - (nav.clientWidth - activeBtn.offsetWidth) / 2;
      nav.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: immediate || reducedMotion ? "auto" : "smooth"
      });
    }

    if (immediate && !reducedMotion) {
      void tabInd.offsetWidth;
      tabInd.classList.remove("no-anim");
    }
  }

  // Caption swap (pure mask slide, zero opacity fades)
  function swapLine(container, text, dir, immediate) {
    if (immediate || reducedMotion) {
      container.innerHTML = "";
      const span = doc.createElement("span");
      span.textContent = text;
      container.appendChild(span);
      return;
    }

    const existing = Array.from(container.children);
    for (const old of existing) {
      if (old.dataset.leaving) continue;
      old.dataset.leaving = "1";
      const cs = win.getComputedStyle(old).transform;
      const fromTransform = cs && cs !== "none" ? cs : "translateY(0%)";
      old.getAnimations().forEach((a) => a.cancel());
      const anim = old.animate(
        [
          { transform: fromTransform },
          { transform: `translateY(${-dir * 105}%)` }
        ],
        {
          duration: 650,
          easing: "cubic-bezier(.2,.8,.2,1)",
          fill: "both"
        }
      );
      anim.onfinish = () => old.remove();
    }

    const next = doc.createElement("span");
    next.textContent = text;
    container.appendChild(next);
    next.animate(
      [
        { transform: `translateY(${dir * 105}%)` },
        { transform: "translateY(0%)" }
      ],
      {
        duration: 650,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "both"
      }
    );
  }

  function setActive(idx, dir, immediate) {
    active = idx;
    const v = VOLUMES[idx];
    swapLine(capTitle, v.title, dir, immediate);
    swapLine(capSub, v.subtitle, dir, immediate);
    swapLine(capMeta, v.groupLabel, dir, immediate);
    updateTabIndicator(idx, immediate);
  }

  function setContents(on) {
    contentsOpen = on;
    dContents.classList.toggle("open", on);
    dContents.setAttribute("aria-hidden", String(!on));
    inspectBtn.classList.toggle("active", on);
    inspectBtn.textContent = on ? "Show Cover" : "Inspect Modules";
  }

  inspectBtn.addEventListener("click", () => setContents(!contentsOpen), sig);

  function populateDetail(v, idx) {
    dKicker.textContent = `ATHAR RESOURCES ∙ ${v.groupLabel.toUpperCase()}`;
    dTitle.textContent = v.title;
    dStack.textContent = v.stack;
    dSyn.textContent = v.synopsis;
    dMeta.textContent = `${v.groupLabel.toUpperCase()} ∙ TECHNICAL LIBRARY`;
    posterArt.innerHTML = coverInnerCache[idx];

    conPillar.textContent = v.groupLabel.toUpperCase();
    conCode.textContent = "MODULES";
    conRev.textContent = v.title.toUpperCase();
    conList.innerHTML = v.modules
      .map(
        (m) =>
          `<li class="d-con-item"><span class="d-con-name">${escXml(m.name)}</span><span class="d-con-desc">${escXml(m.desc)}</span></li>`
      )
      .join("");
    setContents(false);
  }

  function getActiveCoverRect() {
    const activeV = clampIdx(Math.round(s));
    return books[activeV].cv.getBoundingClientRect();
  }

  // Open detail sheet
  function openDetail() {
    if (isOpen || isClosing) return;
    ensureRunning();
    T = clampIdx(Math.round(T));
    s = T;
    const idx = clampIdx(Math.round(s));
    if (idx !== active) {
      setActive(idx, lastDir, false);
    }

    renderBooks(0.016);
    populateDetail(VOLUMES[active], active);

    const vw = win.innerWidth;
    const vh = win.innerHeight;
    const rect = getActiveCoverRect();
    const top = Math.max(0, rect.top);
    const right = Math.max(0, vw - rect.right);
    const bottom = Math.max(0, vh - rect.bottom);
    const left = Math.max(0, rect.left);
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    isOpen = true;
    detailEl.getAnimations().forEach((a) => a.cancel());
    dLines.forEach((line) => line.getAnimations().forEach((a) => a.cancel()));

    detailEl.style.visibility = "visible";
    detailEl.style.pointerEvents = "auto";
    detailEl.scrollTop = 0;
    detailEl.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;

    detailEl.animate(
      [
        {
          clipPath: `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round 3px)`,
          transform: "rotate(-4.5deg)"
        },
        {
          clipPath: "inset(0px 0px 0px 0px round 0px)",
          transform: "rotate(0deg)"
        }
      ],
      {
        duration: reducedMotion ? 1 : 1050,
        easing: "cubic-bezier(.76,0,.18,1)",
        fill: "both"
      }
    );

    dLines.forEach((line, index) => {
      line.animate(
        [
          { transform: "translateY(110%)" },
          { transform: "translateY(0%)" }
        ],
        {
          duration: reducedMotion ? 1 : 900,
          delay: reducedMotion ? 0 : 620 + index * 75,
          easing: "cubic-bezier(.2,.8,.2,1)",
          fill: "both"
        }
      );
    });

    closeBtn.focus({ preventScroll: true });
  }

  // Close detail sheet
  function closeDetail() {
    if (!isOpen || isClosing) return;
    ensureRunning();
    isClosing = true;
    setContents(false);
    detailEl.style.pointerEvents = "none";

    const vw = win.innerWidth;
    const vh = win.innerHeight;
    const rect = getActiveCoverRect();
    const top = Math.max(0, rect.top);
    const right = Math.max(0, vw - rect.right);
    const bottom = Math.max(0, vh - rect.bottom);
    const left = Math.max(0, rect.left);
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    detailEl.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;

    const anim = detailEl.animate(
      [
        {
          clipPath: "inset(0px 0px 0px 0px round 0px)",
          transform: "rotate(0deg)"
        },
        {
          clipPath: `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round 3px)`,
          transform: "rotate(-4.5deg)"
        }
      ],
      {
        duration: reducedMotion ? 1 : 850,
        easing: "cubic-bezier(.76,0,.18,1)",
        fill: "both"
      }
    );

    anim.onfinish = () => {
      isOpen = false;
      isClosing = false;
      detailEl.style.visibility = "hidden";
      detailEl.getAnimations().forEach((a) => a.cancel());
      dLines.forEach((line) => line.getAnimations().forEach((a) => a.cancel()));
      ensureRunning();
    };
  }

  // Next course inside Detail Sheet
  dNextBtn.addEventListener("click", () => {
    if (!isOpen || isClosing) return;
    lastDir = 1;
    const nextIdx = (clampIdx(Math.round(T)) + 1) % N;
    T = nextIdx;
    s = nextIdx;
    ensureRunning();
    setActive(nextIdx, 1, true);
    renderBooks(0.016);
    populateDetail(VOLUMES[active], active);

    dLines.forEach((line, index) => {
      line.getAnimations().forEach((a) => a.cancel());
      line.animate(
        [
          { transform: "translateY(110%)" },
          { transform: "translateY(0%)" }
        ],
        {
          duration: reducedMotion ? 1 : 650,
          delay: reducedMotion ? 0 : index * 55,
          easing: "cubic-bezier(.2,.8,.2,1)",
          fill: "both"
        }
      );
    });

  }, sig);

  // Controls
  playBtn.addEventListener("click", openDetail, sig);
  closeBtn.addEventListener("click", closeDetail, sig);

  function stepCourse(dir) {
    const cur = clampIdx(Math.round(T));
    const next = (cur + dir + N) % N;
    lastDir = dir;
    T = next;
    ensureRunning();
  }

  prevBtn.addEventListener("click", () => {
    if (isOpen) return;
    stepCourse(-1);
  }, sig);

  nextBtn.addEventListener("click", () => {
    if (isOpen) return;
    stepCourse(1);
  }, sig);

  function jumpToVol(targetIdx) {
    const clamped = clampIdx(targetIdx);
    const cur = clampIdx(Math.round(T));
    if (clamped !== cur) {
      lastDir = clamped > cur ? 1 : -1;
      T = clamped;
      ensureRunning();
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isOpen) return;
      const grp = btn.dataset.group;
      if (grp in GROUP_START) {
        jumpToVol(GROUP_START[grp]);
      }
    }, sig);
  });

  // Keyboard
  win.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isOpen) {
        e.preventDefault();
        closeDetail();
      }
      return;
    }
    if (isOpen) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCourse(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCourse(1);
    } else if (
      e.key === "Enter" &&
      (doc.activeElement === doc.body ||
        doc.activeElement === root ||
        (doc.activeElement &&
          doc.activeElement.classList &&
          doc.activeElement.classList.contains("shelf-title")))
    ) {
      e.preventDefault();
      openDetail();
    }
  }, sig);

  // Wheel
  let wheelTimer = 0;
  root.addEventListener(
    "wheel",
    (e) => {
      if (isOpen) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta !== 0) {
        lastDir = delta > 0 ? 1 : -1;
        T = Math.max(-0.35, Math.min(N - 1 + 0.35, T + (delta / (ws + gap)) * 0.5));
        ensureRunning();
        clearTimeout(wheelTimer);
        wheelTimer = win.setTimeout(() => {
          T = clampIdx(Math.round(T));
          ensureRunning();
        }, 160);
      }
    },
    { passive: false, signal: ac.signal }
  );

  // Active cover hit test (shared by OPEN cursor state and click-to-open)
  function isPointOnActiveCover(x, y) {
    const rect = root.getBoundingClientRect();
    const cxCenter = rect.left + rect.width / 2;
    const cyCenter = rect.top + rect.height / 2;
    return (
      !isOpen &&
      !overNav &&
      Math.abs(T - s) < 0.3 &&
      Math.abs(x - cxCenter) < 0.52 * d &&
      Math.abs(y - cyCenter) < 0.52 * H
    );
  }

  // Pointer drag & click-to-open on shelf
  let pointerDown = false;
  let dragging = false;
  let suppressClick = false;
  let startX = 0;
  let startY = 0;
  let downOnCover = false;
  let T0 = T;

  shelfEl.addEventListener("pointerdown", (e) => {
    if (isOpen) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target;
    if (target && target.closest && target.closest("button, a")) return;
    pointerDown = true;
    dragging = false;
    suppressClick = false;
    startX = e.clientX;
    startY = e.clientY;
    downOnCover = isPointOnActiveCover(e.clientX, e.clientY);
    T0 = T;
    ensureRunning();
  }, sig);

  function updateCursorState() {
    if (!hasPointer) return;
    cursorEl.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
    const overSpine = !isOpen && !overNav && !dragging && hover !== -1 && Math.abs(hover - s) > 0.5;
    cursorEl.classList.toggle("off", overNav);
    cursorEl.classList.toggle("btn", !overNav && overBtn);
    cursorEl.classList.toggle("open", !overNav && !overBtn && onCover);
    cursorEl.classList.toggle("spine", !overNav && !overBtn && !onCover && overSpine);
  }

  win.addEventListener("pointermove", (e) => {
    const target = e.target;
    overNav = !!(
      !isOpen &&
      target &&
      target.closest &&
      target.closest("header, #mobile-navigation")
    );
    overBtn = !!(target && target.closest && target.closest("button, a"));

    const prevOnCover = onCover;
    const prevHover = hover;
    mx = e.clientX;
    my = e.clientY;
    if (!hasPointer) {
      hasPointer = true;
      cx = mx;
      cy = my;
    }

    // keep hover/cover state fresh for cursor + click, but avoid full renders on every move
    if (!isOpen) {
      const rootRect = root.getBoundingClientRect();
      const cxCenter = rootRect.left + rootRect.width / 2;
      const cyCenter = rootRect.top + rootRect.height / 2;
      const nearShelf = Math.abs(my - cyCenter) < H * 0.75 && Math.abs(mx - cxCenter) < (W / 2 + d);
      if (nearShelf) {
        let h = -1;
        for (let idx = 0; idx < N; idx++) {
          const r = wrapRel(idx - s);
          if (Math.abs(r) < 0.5) continue;
          const bx = r * (ws + gap) + (d - ws + 1.6 * gap) * stepB(r);
          if (Math.abs(mx - (cxCenter + bx)) < ws / 2 && Math.abs(my - cyCenter) < H / 2) {
            h = idx;
            break;
          }
        }
        hover = h;
      } else {
        hover = -1;
      }
      onCover = !dragging && isPointOnActiveCover(mx, my);
    } else {
      hover = -1;
      onCover = false;
    }

    cx = mx; cy = my;
    updateCursorState();
    if (dragging || onCover || prevOnCover || hover !== prevHover) ensureRunning();

    if (!pointerDown || isOpen) return;
    const dx = e.clientX - startX;
    if (!dragging && Math.abs(dx) > 6) {
      dragging = true;
      suppressClick = true;
    }
    if (dragging) {
      const nextT = Math.max(-0.35, Math.min(N - 1 + 0.35, T0 - dx / (ws + gap)));
      if (nextT !== T) {
        lastDir = nextT > T ? 1 : -1;
      }
      T = nextT;
      ensureRunning();
    }
  }, sig);

  function endDrag(e) {
    if (!pointerDown) return;
    pointerDown = false;
    if (dragging) {
      dragging = false;
      downOnCover = false;
      T = clampIdx(Math.round(T));
      ensureRunning();
      win.setTimeout(() => {
        suppressClick = false;
      }, 60);
      return;
    }

    const wasOnCover = downOnCover;
    downOnCover = false;

    if (e && e.type === "pointerup" && !isOpen) {
      const target = e.target;
      const hitBtn = !!(target && target.closest && target.closest("button, a"));
      if (!hitBtn && (wasOnCover || isPointOnActiveCover(e.clientX, e.clientY))) {
        const moved = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (moved <= 8) {
          suppressClick = true;
          openDetail();
          win.setTimeout(() => {
            suppressClick = false;
          }, 60);
        }
      }
    }
  }

  win.addEventListener("pointerup", endDrag, sig);
  win.addEventListener("pointercancel", endDrag, sig);

  doc.documentElement.addEventListener("pointerleave", () => {
    hover = -1;
    overBtn = false;
    overNav = true;
    ensureRunning();
  }, sig);

  // Render 3D turning books
  function renderBooks(dt) {
    const liftAlpha = reducedMotion ? 1 : 1 - Math.exp(-12 * dt);
    let anyLiftMoving = false;

    for (let idx = 0; idx < N; idx++) {
      const book = books[idx];
      const r = idx - s;
      const x = r * (ws + gap) + (d - ws + 1.6 * gap) * stepB(r);

      book.el.style.visibility = "visible";

      const u = Math.max(0, 1 - Math.abs(r));
      const o = smoothstep(u);

      const liftTarget =
        hover === idx && Math.abs(r) > 0.5 && !isOpen && !dragging ? 1 : 0;
      lifts[idx] += (liftTarget - lifts[idx]) * liftAlpha;
      if (Math.abs(lifts[idx] - liftTarget) < 1e-4) {
        lifts[idx] = liftTarget;
      } else {
        anyLiftMoving = true;
      }

      const rotY = -90 * o + tiltY * o;
      const rotX = tiltX * o;
      const rotZ = -4.5 * o;
      const tz = o * 0.2 * H;
      const ty = -o * 0.025 * H - lifts[idx] * 0.045 * H;

      book.el.style.transform =
        `translate3d(${x.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) ` +
        `rotateZ(${rotZ.toFixed(3)}deg) rotateX(${rotX.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg)`;
      book.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));

      book.sp.style.setProperty("--shade", (o * 0.5).toFixed(3));
      book.cv.style.setProperty("--shade", ((1 - o) * 0.42).toFixed(3));
    }

    return anyLiftMoving;
  }

  // Single main requestAnimationFrame loop (pauses cleanly when idle / hidden)
  let lastTime = win.performance.now();
  let rafId = 0;
  let running = false;

  function ensureRunning() {
    if (running || ac.signal.aborted) return;
    running = true;
    lastTime = win.performance.now();
    rafId = win.requestAnimationFrame(frame);
  }

  function frame(now) {
    if (!running || ac.signal.aborted) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // 1. Scroll spring
    if (reducedMotion) {
      s = T;
    } else {
      const k = dragging ? 18 : 5.2;
      s += (T - s) * (1 - Math.exp(-k * dt));
      if (Math.abs(T - s) < 1e-4) s = T;
    }

    // 2. Active volume caption trigger
    const curIdx = clampIdx(Math.round(s));
    if (curIdx !== active) {
      const delta = T - s;
      const dir = Math.abs(delta) > 1e-5 ? (delta > 0 ? 1 : -1) : lastDir;
      lastDir = dir;
      setActive(curIdx, dir, false);
    }

    // 3. Cover tilt & hit test
    const rootRect = root.getBoundingClientRect();
    const cxCenter = rootRect.left + rootRect.width / 2;
    const cyCenter = rootRect.top + rootRect.height / 2;
    onCover = !dragging && hasPointer && isPointOnActiveCover(mx, my);

    const targetTiltY = onCover
      ? ((mx - cxCenter) / (0.52 * d)) * 9
      : ((mx - cxCenter) / W) * 5;
    const targetTiltX = onCover
      ? -((my - cyCenter) / (H / 2)) * 6
      : 0;

    const tiltAlpha = reducedMotion ? 1 : 1 - Math.exp(-7 * dt);
    tiltY += (targetTiltY - tiltY) * tiltAlpha;
    tiltX += (targetTiltX - tiltX) * tiltAlpha;

    // 4. Render 3D shelf
    const anyLiftMoving = renderBooks(dt);

    // 5. Open ring scale
    const pu = isOpen ? 0 : Math.max(0, 1 - Math.abs(T - s) * 3);
    const ps = smoothstep(pu);
    playBtn.style.transform = `translate(-50%, -50%) scale(${ps.toFixed(4)})`;
    playBtn.style.pointerEvents = ps > 0.2 ? "auto" : "none";

    // 6. Custom cursor state
    updateCursorState();

    const tiltSettled = Math.abs(targetTiltX - tiltX) < 0.02 && Math.abs(targetTiltY - tiltY) < 0.02;
    const moving =
      dragging ||
      isOpen ||
      isClosing ||
      anyLiftMoving ||
      Math.abs(T - s) > 0.002 ||
      !tiltSettled;

    if (moving) {
      rafId = win.requestAnimationFrame(frame);
    } else {
      running = false;
      rafId = 0;
    }
  }

  // Initial setup + post-paint layout sync
  measure();
  setActive(active, 1, true);
  renderBooks(0.016);

  const initRaf = win.requestAnimationFrame(() => {
    if (ac.signal.aborted) return;
    measure();
    renderBooks(0.016);
    ensureRunning();
  });

  const ro =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
          measure();
          ensureRunning();
        })
      : null;
  if (ro) {
    ro.observe(root);
    if (tabsRow) ro.observe(tabsRow);
  }

  win.addEventListener("resize", () => {
    measure();
    ensureRunning();
  }, sig);

  if (doc.fonts && doc.fonts.ready) {
    doc.fonts.ready.then(() => {
      if (ac.signal.aborted) return;
      updateTabIndicator(active, true);
      ensureRunning();
    });
  }

  doc.addEventListener("visibilitychange", () => {
    if (doc.hidden) {
      running = false;
      if (rafId) {
        try {
          win.cancelAnimationFrame(rafId);
        } catch {}
        rafId = 0;
      }
    } else {
      ensureRunning();
    }
  }, sig);

  ensureRunning();

  return () => {
    running = false;
    ac.abort();
    if (ro) ro.disconnect();
    try {
      win.cancelAnimationFrame(initRaf);
    } catch {}
    if (rafId) {
      try {
        win.cancelAnimationFrame(rafId);
      } catch {}
      rafId = 0;
    }
    clearTimeout(wheelTimer);
    stageEl.innerHTML = "";
    capTitle.innerHTML = "";
    capSub.innerHTML = "";
    capMeta.innerHTML = "";
    detailEl.style.visibility = "hidden";
    detailEl.style.pointerEvents = "none";
  };
}
