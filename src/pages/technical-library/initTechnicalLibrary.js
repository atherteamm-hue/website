
// @ts-nocheck
export function initTechnicalLibrary(root) {
        "use strict";
        const doc = root.ownerDocument;
        const win = doc.defaultView || window;
        const menuOpen = false;

        // --- ATHAR Technical Library Courses ---
        const VOLUMES = [
          {
            id: "cpp-programming",
            code: "CS · 01",
            pillar: "01 / Coding & Software",
            group: "coding",
            groupLabel: "Coding & Software",
            title: "C++ Programming",
            subtitle: "Systems programming, STL, and performance fundamentals",
            stack: "C++ · STL · CMake · Linux · GDB",
            rev: "COURSE 01 · SOFTWARE",
            dark: false,
            cover: "technical-library/cpp-programming-cover.png",
            spine: "technical-library/cpp-programming-spine.png",
            synopsis: "Practical C++ for engineering software: memory, data structures, build workflows, and debugging for reliable systems work.",
            modules: [
              { name: "Core C++ & Memory", desc: "Pointers, RAII, STL containers, and safe resource handling." },
              { name: "Build & Debug Workflow", desc: "CMake projects, compiler warnings, and GDB-based debugging." },
              { name: "Applied Programming", desc: "Problem solving patterns for robotics and embedded tooling." }
            ]
          },
          {
            id: "python-programming",
            code: "CS · 02",
            pillar: "01 / Coding & Software",
            group: "coding",
            groupLabel: "Coding & Software",
            title: "Python Programming",
            subtitle: "Automation scripts, data handling, and prototyping",
            stack: "Python · NumPy · Automation · APIs · Scripts",
            rev: "COURSE 02 · SOFTWARE",
            dark: true,
            cover: "technical-library/python-programming-cover.png",
            spine: "technical-library/python-programming-spine.png",
            synopsis: "Python for engineers: fast prototyping, automation, data processing, and practical scripts that support technical workflows.",
            modules: [
              { name: "Python Fundamentals", desc: "Syntax, functions, modules, and clean scripting habits." },
              { name: "Data & Automation", desc: "Files, APIs, parsing, and task automation for daily engineering work." },
              { name: "Engineering Prototypes", desc: "Rapid tools and experiments that connect to larger systems." }
            ]
          },
          {
            id: "mechanical-design",
            code: "CAD · 03",
            pillar: "02 / CAD & Mechanics",
            group: "cad",
            groupLabel: "CAD & Mechanics",
            title: "Mechanical Design",
            subtitle: "CAD modeling, assemblies, and manufacturable parts",
            stack: "CAD · Assemblies · GD&T · DFM · Prototyping",
            rev: "COURSE 03 · MECHANICS",
            dark: false,
            cover: "technical-library/mechanical-design-cover.png",
            spine: "technical-library/mechanical-design-spine.png",
            synopsis: "Mechanical design foundations for building real parts: parametric modeling, assemblies, tolerances, and design choices that can be manufactured.",
            modules: [
              { name: "Parametric CAD", desc: "Sketches, constraints, and editable part models." },
              { name: "Assemblies & Fit", desc: "Mates, clearances, and practical tolerance decisions." },
              { name: "Design for Making", desc: "Preparing parts for 3D printing, machining, and assembly." }
            ]
          }
        ];

        const N = VOLUMES.length; // 12
        const COPIES = 3;
        const TOTAL = N * COPIES; // 36
        const GROUP_START = {
          coding: 0,
          cad: 2,
          power: 4,
          robotics: 6,
          embedded: 8,
          control: 10
        };

        // --- Bespoke architectural engineering schematics (648 x 900 coordinate space) ---
        function getSchematicMarkup(id, stroke) {
          switch (id) {
            case "ros2-nav":
              return `
                <g fill="none" stroke="${stroke}">
                  <circle cx="324" cy="520" r="190" stroke-opacity="0.22" stroke-width="1.2" />
                  <circle cx="324" cy="520" r="134" stroke-opacity="0.34" stroke-dasharray="7 6" stroke-width="1.2" />
                  <circle cx="324" cy="520" r="76" stroke-opacity="0.48" stroke-width="1.2" />
                  <path d="M148 660 C 208 584, 244 558, 324 514 C 402 470, 428 418, 480 356" stroke-width="2.4" />
                  <path d="M148 660 C 208 584, 244 558, 324 514 C 402 470, 428 418, 480 356" stroke-width="22" stroke-opacity="0.08" />
                  <polygon points="324,492 341,532 324,522 307,532" fill="${stroke}" />
                  <circle cx="148" cy="660" r="6" fill="${stroke}" />
                  <circle cx="480" cy="356" r="8" stroke-width="1.8" />
                  <rect x="192" y="406" width="52" height="46" stroke-opacity="0.4" />
                  <rect x="412" y="556" width="58" height="44" stroke-opacity="0.4" />
                </g>
              `;
            case "stm32-foc":
              return `
                <g fill="none" stroke="${stroke}">
                  <circle cx="324" cy="488" r="144" stroke-width="1.6" />
                  <circle cx="324" cy="488" r="106" stroke-opacity="0.38" stroke-dasharray="8 6" />
                  <circle cx="324" cy="488" r="46" stroke-width="1.5" />
                  <circle cx="324" cy="488" r="11" fill="${stroke}" />
                  <path d="M324 344 V442 M324 534 V632 M199 416 L284 465 M364 511 L449 560 M199 560 L284 511 M364 465 L449 416" stroke-width="1.3" stroke-opacity="0.6" />
                  <path d="M110 688 Q 164 642, 218 688 T 326 688 T 434 688 T 542 688" stroke-width="1.8" stroke-opacity="0.7" />
                </g>
              `;
            case "edge-cv":
              return `
                <g fill="none" stroke="${stroke}">
                  <rect x="128" y="388" width="392" height="256" stroke-opacity="0.28" stroke-width="1.2" />
                  <path d="M128 434 V388 H174 M474 388 H520 V434 M128 598 V644 H174 M474 644 H520 V598" stroke-width="2.2" />
                  <circle cx="324" cy="516" r="88" stroke-width="1.5" />
                  <circle cx="324" cy="516" r="42" stroke-dasharray="5 5" stroke-opacity="0.6" />
                  <path d="M324 366 V666 M106 516 H542" stroke-opacity="0.24" stroke-width="1.2" />
                  <rect x="266" y="468" width="116" height="96" stroke-width="1.4" stroke-opacity="0.85" />
                  <circle cx="324" cy="516" r="5" fill="${stroke}" />
                </g>
              `;
            case "esp32-tel":
              return `
                <g fill="none" stroke="${stroke}">
                  <circle cx="324" cy="512" r="28" stroke-width="1.6" />
                  <circle cx="324" cy="512" r="78" stroke-width="1.2" stroke-opacity="0.6" />
                  <circle cx="324" cy="512" r="130" stroke-width="1.1" stroke-dasharray="6 5" stroke-opacity="0.45" />
                  <circle cx="324" cy="512" r="184" stroke-width="1" stroke-opacity="0.25" />
                  <path d="M324 328 V696 M140 512 H508" stroke-opacity="0.2" />
                  <circle cx="324" cy="512" r="7" fill="${stroke}" />
                  <circle cx="212" cy="434" r="6" fill="${stroke}" />
                  <circle cx="446" cy="448" r="6" fill="${stroke}" />
                  <circle cx="406" cy="614" r="6" fill="${stroke}" />
                  <circle cx="204" cy="594" r="5" fill="${stroke}" />
                  <path d="M212 434 L324 512 L446 448 M324 512 L406 614 M324 512 L204 594" stroke-width="1.3" stroke-opacity="0.65" />
                </g>
              `;
            case "pwr-dist":
              return `
                <g fill="none" stroke="${stroke}" stroke-width="1.4">
                  <path d="M112 400 H224 L276 452 V578 L218 636 H112" />
                  <path d="M112 438 H206 L248 480 V562 L198 612 H112" stroke-opacity="0.48" />
                  <path d="M536 408 H426 L372 462 V588 L430 646 H536" />
                  <path d="M536 446 H444 L400 490 V574 L452 626 H536" stroke-opacity="0.48" />
                  <path d="M324 358 V684" stroke-dasharray="5 6" stroke-opacity="0.4" />
                  <circle cx="112" cy="400" r="8" /><circle cx="112" cy="438" r="6" />
                  <circle cx="536" cy="408" r="8" /><circle cx="536" cy="446" r="6" />
                  <circle cx="276" cy="518" r="12" /><circle cx="372" cy="518" r="12" />
                  <rect x="298" y="492" width="52" height="52" stroke-opacity="0.45" />
                </g>
              `;
            case "bldc-drv":
              return `
                <g fill="none" stroke="${stroke}" stroke-width="1.4">
                  <path d="M132 390 H516 M132 640 H516" stroke-width="2" />
                  <path d="M204 390 V466 M204 564 V640 M324 390 V466 M324 564 V640 M444 390 V466 M444 564 V640" />
                  <rect x="174" y="466" width="60" height="98" rx="3" />
                  <rect x="294" y="466" width="60" height="98" rx="3" />
                  <rect x="414" y="466" width="60" height="98" rx="3" />
                  <path d="M204 515 H294 M324 515 H414" stroke-dasharray="4 4" stroke-opacity="0.5" />
                  <circle cx="204" cy="515" r="7" fill="${stroke}" />
                  <circle cx="324" cy="515" r="7" fill="${stroke}" />
                  <circle cx="444" cy="515" r="7" fill="${stroke}" />
                </g>
              `;
            case "stm32-car":
              return `
                <g fill="none" stroke="${stroke}">
                  <rect x="234" y="424" width="180" height="180" rx="6" stroke-width="1.8" />
                  <rect x="270" y="460" width="108" height="108" rx="2" stroke-opacity="0.45" stroke-width="1.2" />
                  <circle cx="288" cy="478" r="5" fill="${stroke}" />
                  <g stroke-width="1.3" stroke-opacity="0.72">
                    <path d="M262 424v-52M293 424v-72M324 424v-52M355 424v-72M386 424v-52" />
                    <path d="M262 604v52M293 604v72M324 604v52M355 604v72M386 604v52" />
                    <path d="M234 452h-58M234 483h-82M234 514h-58M234 545h-82M234 576h-58" />
                    <path d="M414 452h58M414 483h82M414 514h58M414 545h82M414 576h58" />
                  </g>
                </g>
              `;
            case "plc-io":
              return `
                <g fill="none" stroke="${stroke}" stroke-width="1.5">
                  <path d="M134 384 V656 M514 384 V656" stroke-width="2.2" />
                  <path d="M134 438 H234 M262 438 H386 M424 438 H514" />
                  <path d="M234 418 V458 M262 418 V458" />
                  <circle cx="405" cy="438" r="19" />
                  <path d="M134 520 H208 M236 520 H314 M342 520 H386 M424 520 H514" />
                  <path d="M208 500 V540 M236 500 V540 M314 500 V540 M342 500 V540 M316 536 L340 504" />
                  <circle cx="405" cy="520" r="19" />
                  <path d="M134 602 H270 M312 602 H514" />
                  <rect x="270" y="582" width="42" height="40" />
                </g>
              `;
            case "pid-doc":
              return `
                <g fill="none" stroke="${stroke}">
                  <path d="M112 634 H536 M112 378 V634" stroke-width="1.6" />
                  <path d="M112 486 H536" stroke-dasharray="6 6" stroke-opacity="0.52" stroke-width="1.3" />
                  <path d="M112 634 C 156 634, 178 400, 232 426 C 274 446, 286 528, 336 498 C 378 474, 396 492, 448 486 L 536 486" stroke-width="2.4" />
                  <path d="M112 634 C 194 628, 250 492, 352 488 L 536 486" stroke-opacity="0.36" stroke-width="1.3" />
                  <circle cx="232" cy="426" r="6" fill="${stroke}" />
                  <circle cx="336" cy="498" r="5" fill="${stroke}" />
                  <path d="M232 426 V486" stroke-opacity="0.48" stroke-dasharray="3 3" />
                </g>
              `;
            case "dfm-doc":
              return `
                <g fill="none" stroke="${stroke}">
                  <rect x="148" y="380" width="352" height="270" rx="4" stroke-width="1.6" />
                  <path d="M148 434 H500 M148 596 H500 M236 380 V650 M412 380 V650" stroke-opacity="0.3" stroke-width="1.1" />
                  <circle cx="192" cy="407" r="9" /><circle cx="456" cy="407" r="9" />
                  <circle cx="192" cy="623" r="9" /><circle cx="456" cy="623" r="9" />
                  <rect x="266" y="466" width="116" height="98" stroke-width="1.5" />
                  <path d="M174 515 H266 M382 515 H474 M324 416 V466 M324 564 V614" stroke-width="1.4" />
                </g>
              `;
            case "cad-doc":
              return `
                <g fill="none" stroke="${stroke}">
                  <circle cx="288" cy="524" r="112" stroke-width="1.7" />
                  <circle cx="288" cy="524" r="78" stroke-dasharray="7 6" stroke-opacity="0.5" />
                  <circle cx="288" cy="524" r="30" stroke-width="1.5" />
                  <circle cx="436" cy="424" r="66" stroke-width="1.6" />
                  <circle cx="436" cy="424" r="24" stroke-width="1.3" />
                  <path d="M176 524 H400 M288 412 V636 M370 424 H502 M436 358 V490" stroke-opacity="0.28" />
                  <path d="M288 524 L436 424" stroke-width="1.8" stroke-opacity="0.85" />
                  <rect x="268" y="394" width="40" height="18" />
                  <rect x="268" y="636" width="40" height="18" />
                  <rect x="158" y="504" width="18" height="40" />
                </g>
              `;
            default:
              return `
                <g fill="none" stroke="${stroke}">
                  <rect x="122" y="388" width="404" height="252" rx="4" stroke-width="1.5" />
                  <path d="M122 451 H526 M122 514 H526 M122 577 H526 M223 388 V640 M324 388 V640 M425 388 V640" stroke-opacity="0.22" />
                  <path d="M122 514 H172 V442 H242 V566 H312 V442 H382 V566 H452 V514 H526" stroke-width="2.2" />
                  <path d="M122 586 Q 172 544, 223 586 T 324 586 T 425 586 T 526 586" stroke-opacity="0.55" stroke-width="1.4" />
                </g>
              `;
          }
        }

        // Wrap cover title cleanly across max 2 lines inside 648px width
        function splitCoverTitle(title) {
          const words = title.split(" ");
          if (words.length <= 2) return [title, ""];
          const mid = Math.ceil(words.length / 2);
          return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
        }

        function escXml(str) {
          return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        }

        function asset(path) {
          return (win.__ATHAR_ASSET__ ? win.__ATHAR_ASSET__(path) : path);
        }
        function buildCoverInner(vol) {
          const src = asset(vol.cover);
          return `<svg class="face-svg" viewBox="0 0 648 900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="${src}" x="0" y="0" width="648" height="900" preserveAspectRatio="none" /></svg>`;
        }
        function buildCoverSVG(vol) { return buildCoverInner(vol); }
        function buildSpineSVG(vol) {
          const src = asset(vol.spine);
          return `<svg class="face-svg" viewBox="0 0 151 900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="${src}" x="0" y="0" width="151" height="900" preserveAspectRatio="none" /></svg>`;
        }

        // DOM references
        const hProbe = root.querySelector("#hProbe");
        const shelfEl = root.querySelector("#shelf");
        const stageEl = root.querySelector("#stage");
        const playBtn = root.querySelector("#playBtn");
        const prevBtn = root.querySelector("#prevBtn");
        const nextBtn = root.querySelector("#nextBtn");
        // Motion preference
        const reducedMq = win.matchMedia("(prefers-reduced-motion: reduce)");
        let reducedMotion = reducedMq.matches;
        reducedMq.addEventListener("change", (e) => {
          reducedMotion = e.matches;
        });

        // Geometry (0.72 book cover ratio, 0.168 spine thickness)
        let W = win.innerWidth;
        let VH = win.innerHeight;
        let H = 400;
        let ws = 67;
        let d = 288;
        let gap = 12;

        function measure() {
          W = win.innerWidth;
          VH = win.innerHeight;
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

        // Cache detail cover SVGs
        const coverInnerCache = VOLUMES.map((v) => buildCoverInner(v));

        // Build 36 3D book elements (3 copies of 12 technical volumes)
        const books = [];
        const lifts = new Float32Array(TOTAL);

        for (let copy = 0; copy < COPIES; copy++) {
          for (let i = 0; i < N; i++) {
            const v = copy * N + i;
            const vol = VOLUMES[i];
            const el = doc.createElement("div");
            el.className = "book";
            el.dataset.v = String(v);
            el.dataset.id = vol.id;

            const sp = doc.createElement("div");
            sp.className = "face sp";
            sp.innerHTML = buildSpineSVG(vol, v);

            const cv = doc.createElement("div");
            cv.className = "face cv";
            cv.innerHTML = buildCoverSVG(vol, v);

            el.appendChild(sp);
            el.appendChild(cv);
            stageEl.appendChild(el);

            el.addEventListener("pointerenter", () => {
              hover = v;
            });
            el.addEventListener("pointerleave", () => {
              if (hover === v) hover = -1;
            });
            el.addEventListener("click", () => {
              if (suppressClick || isOpen || menuOpen) return;
              const r = wrapRel(v - s);
              if (Math.abs(r) < 0.5) {
                openDetail();
              } else {
                T = Math.round(s + r);
              }
            });

            books.push({ v, i, el, sp, cv });
          }
        }

        // Engine state (opens on index 6: ROS2 Autonomous Navigation in middle copy => s = 18)
        let s = 0 + N;
        let T = 0 + N;
        let hover = -1;
        let active = 0;
        let lastDir = 1;

        let mx = W / 2;
        let my = VH / 2;
        let cx = -120;
        let cy = -120;
        let hasPointer = false;
        let overBtn = false;

        let tiltX = 0;
        let tiltY = 0;
        let onCover = false;
        let isOpen = false;
        let isClosing = false;
        let inkStart = -1;
        let inkRunning = false;
        let contentsOpen = false;

        // Helpers
        function smoothstep(x) {
          return x * x * (3 - 2 * x);
        }

        function wrapRel(diff) {
          return (((diff % TOTAL) + TOTAL + TOTAL / 2) % TOTAL) - TOTAL / 2;
        }

        function stepB(r) {
          if (Math.abs(r) < 1) {
            return (r + Math.sin(Math.PI * r) / Math.PI) * 0.5;
          }
          return r > 0 ? 0.5 : -0.5;
        }

        // Sliding category indicator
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
          if (activeBtn.scrollIntoView) {
            activeBtn.scrollIntoView({
              behavior: immediate || reducedMotion ? "auto" : "smooth",
              block: "nearest",
              inline: "center"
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
            const cs = getComputedStyle(old).transform;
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
          swapLine(capMeta, `${v.code} ∙ ${v.groupLabel} ∙ ${v.rev}`, dir, immediate);
          updateTabIndicator(idx, immediate);
        }

        function setContents(on) {
          contentsOpen = on;
          dContents.classList.toggle("open", on);
          dContents.setAttribute("aria-hidden", String(!on));
          inspectBtn.classList.toggle("active", on);
          inspectBtn.textContent = on ? "Show Cover" : "Inspect Modules";
        }

        inspectBtn.addEventListener("click", () => setContents(!contentsOpen));

        function populateDetail(v, idx) {
          dKicker.textContent = `ATHAR RESOURCES ∙ ${v.groupLabel.toUpperCase()}`;
          dTitle.textContent = v.title;
          dStack.textContent = v.stack;
          dSyn.textContent = v.synopsis;
          dMeta.textContent = `${v.code} ∙ ${v.pillar.toUpperCase()} ∙ ${v.rev}`;
          posterArt.innerHTML = coverInnerCache[idx];

          conPillar.textContent = v.pillar.toUpperCase();
          conCode.textContent = v.code;
          conRev.textContent = v.rev;
          conList.innerHTML = v.modules
            .map(
              (m, mi) =>
                `<li class="d-con-item"><span class="d-con-idx">Module 0${mi + 1}</span><span class="d-con-name">${m.name}</span><span class="d-con-desc">${m.desc}</span></li>`
            )
            .join("");
          setContents(false);
        }

        function getActiveCoverRect() {
          const activeV = ((Math.round(s) % TOTAL) + TOTAL) % TOTAL;
          return books[activeV].cv.getBoundingClientRect();
        }

        // Open detail sheet
        function openDetail() {
          ensureRunning();
          if (isOpen || isClosing) return;
          T = Math.round(T);
          s = T;
          const idx = ((Math.round(s) % N) + N) % N;
          if (idx !== active) {
            setActive(idx, lastDir, false);
          }

          renderBooks(0.016);
          populateDetail(VOLUMES[active], active);

          for (const blob of inkBlobs) {
            blob.setAttribute("r", "0");
          }

          const rect = getActiveCoverRect();
          const top = Math.max(0, rect.top);
          const right = Math.max(0, W - rect.right);
          const bottom = Math.max(0, VH - rect.bottom);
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

          inkStart = win.performance.now() + (reducedMotion ? -5000 : 520);
          inkRunning = true;
          if (reducedMotion) {
            for (const blob of inkBlobs) {
              blob.setAttribute("r", "760");
            }
            inkRunning = false;
          }
          closeBtn.focus({ preventScroll: true });
        }

        // Close detail sheet
        function closeDetail() {
          ensureRunning();
          if (!isOpen || isClosing) return;
          isClosing = true;
          inkRunning = false;
          setContents(false);
          detailEl.style.pointerEvents = "none";

          const rect = getActiveCoverRect();
          const top = Math.max(0, rect.top);
          const right = Math.max(0, W - rect.right);
          const bottom = Math.max(0, VH - rect.bottom);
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
            for (const blob of inkBlobs) {
              blob.setAttribute("r", "0");
            }
          };
        }

        // Next volume inside Detail Sheet
        dNextBtn.addEventListener("click", () => {
          if (!isOpen || isClosing) return;
          lastDir = 1;
          T = Math.round(T) + 1;
          ensureRunning();
          s = T;
          const idx = ((Math.round(s) % N) + N) % N;
          setActive(idx, 1, true);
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

          for (const blob of inkBlobs) {
            blob.setAttribute("r", reducedMotion ? "760" : "0");
          }
          if (!reducedMotion) {
            inkStart = win.performance.now() + 60;
            inkRunning = true;
          }
        });

        // Controls
        playBtn.addEventListener("click", openDetail);
        closeBtn.addEventListener("click", closeDetail);

        prevBtn.addEventListener("click", () => {
          if (isOpen) return;
          lastDir = -1;
          T = Math.round(T) - 1;
          ensureRunning();
        });

        nextBtn.addEventListener("click", () => {
          if (isOpen) return;
          lastDir = 1;
          T = Math.round(T) + 1;
        });


        function jumpToVol(targetIdx) {
          const cur = Math.round(T);
          const curIdx = ((cur % N) + N) % N;
          let diff = targetIdx - curIdx;
          if (diff > N / 2) diff -= N;
          if (diff < -N / 2) diff += N;
          if (diff !== 0) {
            lastDir = diff > 0 ? 1 : -1;
            T = cur + diff;
          }
        }

        tabBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            if (isOpen) return;
            const grp = btn.dataset.group;
            if (grp in GROUP_START) {
              jumpToVol(GROUP_START[grp]);
            }
          });
        });

        // Keyboard
        const onKeyDown = (e) => {
          ensureRunning();
          if (e.key === "Escape") {
            if (isOpen) {
              e.preventDefault();
              closeDetail();
            }
            return;
          }
          if (isOpen || menuOpen) return;
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            lastDir = -1;
            T = Math.round(T) - 1;
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            lastDir = 1;
            T = Math.round(T) + 1;
           } else if (e.key === "Enter" && (doc.activeElement === doc.body || doc.activeElement === root)) {
            e.preventDefault();
            openDetail();
          }
        };

        // Wheel
        let wheelTimer = 0;
        const onWheel = (e) => {
          ensureRunning();
          if (isOpen || menuOpen) return;
          e.preventDefault();
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (delta !== 0) {
            lastDir = delta > 0 ? 1 : -1;
            T += (delta / (ws + gap)) * 0.5;
            clearTimeout(wheelTimer);
            wheelTimer = win.setTimeout(() => {
              T = Math.round(T);
            }, 160);
          }
        };

        // Active cover hit test (shared by OPEN cursor state and click-to-open)
        function isPointOnActiveCover(x, y) {
          return (
            !isOpen &&
            !menuOpen &&
            Math.abs(T - s) < 0.3 &&
            Math.abs(x - W / 2) < 0.52 * d &&
            Math.abs(y - VH / 2) < 0.52 * H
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
          ensureRunning();
          if (isOpen || menuOpen) return;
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
        });

        const onPointerMove = (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!hasPointer) {
            hasPointer = true;
            cx = mx;
            cy = my;
          }
          scrubBgVideo(e.clientX);
          const target = e.target;
          overBtn = !!(target && target.closest && target.closest("button, a"));

          if (!pointerDown || isOpen || menuOpen) return;
          const dx = e.clientX - startX;
          if (!dragging && Math.abs(dx) > 6) {
            dragging = true;
            suppressClick = true;
          }
          if (dragging) {
            const nextT = T0 - dx / (ws + gap);
            if (nextT !== T) {
              lastDir = nextT > T ? 1 : -1;
            }
            T = nextT;
          }
        };

        function endDrag(e) {
          if (!pointerDown) return;
          pointerDown = false;
          if (dragging) {
            dragging = false;
            downOnCover = false;
            T = Math.round(T);
            win.setTimeout(() => {
              suppressClick = false;
            }, 60);
            return;
          }

          const wasOnCover = downOnCover;
          downOnCover = false;

          if (e && e.type === "pointerup" && !isOpen && !menuOpen) {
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

        const onPointerLeave = () => {
          hasPointer = false;
          hover = -1;
          onCover = false;
          overBtn = false;
        };

        win.addEventListener("pointerup", endDrag);
        win.addEventListener("pointercancel", endDrag);
        win.addEventListener("keydown", onKeyDown);
        root.addEventListener("wheel", onWheel, { passive: false });
        root.addEventListener("pointermove", onPointerMove);
        root.addEventListener("pointerleave", onPointerLeave);
        // Render 3D turning books
        function renderBooks(dt) {
          const liftAlpha = reducedMotion ? 1 : 1 - Math.exp(-12 * dt);
          const cullDist = W / 2 + 1.5 * d;

          for (let idx = 0; idx < TOTAL; idx++) {
            const book = books[idx];
            const r = wrapRel(book.v - s);
            const x = r * (ws + gap) + (d - ws + 1.6 * gap) * stepB(r);

            if (Math.abs(x) > cullDist) {
              book.el.style.visibility = "hidden";
              continue;
            }
            book.el.style.visibility = "visible";

            const u = Math.max(0, 1 - Math.abs(r));
            const o = smoothstep(u);

            const liftTarget =
              hover === book.v && Math.abs(r) > 0.5 && !isOpen && !dragging && !menuOpen ? 1 : 0;
            lifts[idx] += (liftTarget - lifts[idx]) * liftAlpha;
            if (Math.abs(lifts[idx] - liftTarget) < 1e-4) lifts[idx] = liftTarget;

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
        }

        // Single main requestAnimationFrame loop
        let lastTime = win.performance.now();
        let rafId = 0;
        let running = false;

        function ensureRunning() {
          if (running) return;
          running = true;
          lastTime = win.performance.now();
          rafId = win.requestAnimationFrame(frame);
        }

        function frame(now) {
          if (!running) return;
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

          if (Math.abs(s) > 48) {
            const shift = Math.trunc(s / TOTAL) * TOTAL;
            s -= shift;
            T -= shift;
            T0 -= shift;
          }

          // 2. Active volume caption trigger
          const curIdx = ((Math.round(s) % N) + N) % N;
          if (curIdx !== active) {
            const delta = T - s;
            const dir = Math.abs(delta) > 1e-5 ? (delta > 0 ? 1 : -1) : lastDir;
            lastDir = dir;
            setActive(curIdx, dir, false);
          }

          // 3. Cover tilt & hit test
          const cyShelf = VH / 2;
          onCover = !dragging && hasPointer && isPointOnActiveCover(mx, my);

          const targetTiltY = onCover
            ? ((mx - W / 2) / (0.52 * d)) * 9
            : ((mx - W / 2) / W) * 5;
          const targetTiltX = onCover
            ? -((my - cyShelf) / (H / 2)) * 6
            : 0;

          const tiltAlpha = reducedMotion ? 1 : 1 - Math.exp(-7 * dt);
          tiltY += (targetTiltY - tiltY) * tiltAlpha;
          tiltX += (targetTiltX - tiltX) * tiltAlpha;

          // 4. Render 3D shelf
          renderBooks(dt);

          // 5. Open ring scale
          const pu = isOpen || menuOpen ? 0 : Math.max(0, 1 - Math.abs(T - s) * 3);
          const ps = smoothstep(pu);
          playBtn.style.transform = `translate(-50%, -50%) scale(${ps.toFixed(4)})`;
          playBtn.style.pointerEvents = ps > 0.2 ? "auto" : "none";

          // 6. Custom cursor smoothing & state
          if (hasPointer) {
            const curAlpha = 1 - Math.exp(-16 * dt);
            cx += (mx - cx) * curAlpha;
            cy += (my - cy) * curAlpha;
            cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;

            const overSpine =
              !isOpen &&
              !menuOpen &&
              !dragging &&
              hover !== -1 &&
              Math.abs(wrapRel(hover - s)) > 0.5;

            cursorEl.classList.toggle("btn", overBtn);
            cursorEl.classList.toggle("open", !overBtn && onCover);
            cursorEl.classList.toggle("spine", !overBtn && !onCover && overSpine);
          }

          // 7. Ink blot cover reveal
          if (inkRunning) {
            const elapsed = now - inkStart;
            for (const blob of inkBlobs) {
              const delay = Number(blob.dataset.delay) || 0;
              const p = Math.max(0, Math.min(1, (elapsed - delay) / 1250));
              const eased = 1 - Math.pow(1 - p, 3);
              blob.setAttribute("r", (eased * 760).toFixed(1));
            }
            if (elapsed >= 2400) {
              inkRunning = false;
            }
          }

          const moving = dragging || isOpen || inkRunning || Math.abs(T - s) > 0.002 || Math.abs(tiltX) > 0.01 || Math.abs(tiltY) > 0.01 || hasPointer;
          if (moving) {
            rafId = win.requestAnimationFrame(frame);
          } else {
            running = false;
            rafId = 0;
          }
        }

        // Initial setup
        measure();
        setActive(active, 1, true);
        renderBooks(0.016);

        const onResize = () => { measure(); ensureRunning(); };
        win.addEventListener("resize", onResize);
        if (doc.fonts && doc.fonts.ready) {
          doc.fonts.ready.then(() => { updateTabIndicator(active, true); ensureRunning(); });
        }

        const onVisibility = () => {
          if (doc.hidden) {
            running = false;
            if (rafId) { try { win.cancelAnimationFrame(rafId); } catch {} rafId = 0; }
          } else {
            ensureRunning();
          }
        };
        doc.addEventListener('visibilitychange', onVisibility);

        ensureRunning();

        return () => {
          running = false;
          if (rafId) { try { win.cancelAnimationFrame(rafId); } catch {} }
          win.removeEventListener("resize", onResize);
          win.removeEventListener("keydown", onKeyDown);
          root.removeEventListener("wheel", onWheel);
          root.removeEventListener("pointermove", onPointerMove);
          win.removeEventListener("pointerup", endDrag);
          win.removeEventListener("pointercancel", endDrag);
          root.removeEventListener("pointerleave", onPointerLeave);
          doc.removeEventListener('visibilitychange', onVisibility);
        };
}
    
