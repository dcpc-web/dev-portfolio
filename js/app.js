/* ==========================================================================
   DCPC Studio Portfolio — Real Screenshot Galleries, Scroll Flow & Playful UI
   ========================================================================== */

(function () {
  "use strict";

  const data = window.DCPC_DATA;
  if (!data) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Flagship Nobel Kids Real Screenshot Stage ---------- */
  function initFlagshipStage() {
    const nk = data.flagship;
    document.getElementById("nk-badge").textContent = nk.badge;
    document.getElementById("nk-title").textContent = nk.title;
    document.getElementById("nk-english").textContent = nk.englishName;
    document.getElementById("nk-oneliner").textContent = nk.oneLiner;
    document.getElementById("nk-live-link").href = nk.url;
    document.getElementById("nk-tags").innerHTML = nk.tags
      .map((t) => `<span class="tag-pill">${t}</span>`)
      .join("");

    const mainImg = document.getElementById("nk-main-img");
    const thumbsEl = document.getElementById("nk-thumbs");
    const stageWrap = document.getElementById("flagship-stage-wrap");
    let activeIdx = 0;
    let isPaused = false;

    const selectScreen = (idx) => {
      activeIdx = idx % nk.screens.length;
      const s = nk.screens[activeIdx];
      mainImg.style.opacity = "0.4";
      window.setTimeout(() => {
        mainImg.src = s.src;
        mainImg.alt = s.alt;
        mainImg.style.opacity = "1";
      }, 120);

      thumbsEl.querySelectorAll(".thumb-btn").forEach((btn, i) => {
        const active = i === activeIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    };

    thumbsEl.innerHTML = nk.screens
      .map(
        (s, i) => `
        <button type="button" class="thumb-btn ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-idx="${i}">
          <img src="${s.src}" alt="${s.label}" width="72" height="50" decoding="async" />
          <span>${s.label}</span>
          <div class="thumb-progress" aria-hidden="true"></div>
        </button>
      `
      )
      .join("");

    thumbsEl.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        isPaused = true;
        selectScreen(Number(btn.dataset.idx));
      });
    });

    if (!reducedMotion) {
      window.setInterval(() => {
        if (!isPaused) selectScreen(activeIdx + 1);
      }, 5500);
    }

    if (stageWrap) {
      stageWrap.addEventListener("mouseenter", () => { isPaused = true; });
      stageWrap.addEventListener("mouseleave", () => { isPaused = false; });
    }

    const openNkLightbox = () => openLightbox(nk.screens, activeIdx, nk.title, nk.url);
    document.getElementById("nk-zoom-btn").addEventListener("click", openNkLightbox);
    document.getElementById("nk-img-trigger").addEventListener("click", openNkLightbox);
  }

  /* ---------- 2. Alternating Visual Chapters (4+ Real Projects) ---------- */
  let activeFilter = "all";
  let chapterTimers = [];

  function clearChapterTimers() {
    chapterTimers.forEach((entry) => {
      if (entry.type === "timeout") window.clearTimeout(entry.id);
      else window.clearInterval(entry.id);
    });
    chapterTimers = [];
  }

  function renderChapters() {
    const stack = document.getElementById("chapters-stack");
    if (!stack) return;

    clearChapterTimers();

    const list =
      activeFilter === "all"
        ? data.projects
        : activeFilter === "ecommerce"
          ? [data.flagship]
          : data.projects.filter((p) => p.category === activeFilter);

    stack.innerHTML = list
      .map((p, idx) => {
        const reversed = idx % 2 === 1 ? "is-reversed" : "";
        const dots = [p.palette.surface, p.palette.primary, p.palette.accent]
          .map((c) => `<span style="background-color:${c}" title="${c}"></span>`)
          .join("");
        const tags = p.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
        const slideImgs = p.screens
          .map(
            (s, sIdx) => `
            <img
              class="chapter-slide-img ${sIdx === 0 ? "is-active" : ""}"
              src="${s.src}"
              alt="${s.alt}"
              width="1280"
              height="813"
              decoding="async"
              style="object-position: ${s.pos || "top center"};"
            />
          `
          )
          .join("");
        const viewButtons = p.screens
          .map(
            (s, sIdx) => `
            <button type="button" class="view-tab ${sIdx === 0 ? "is-active" : ""}" data-sidx="${sIdx}">
              ${s.label}
              <span class="view-tab-progress" aria-hidden="true"></span>
            </button>
          `
          )
          .join("");

        return `
          <article class="chapter-card ${reversed}" id="project-${p.id}" data-palette-id="${p.id}">
            <div class="chapter-media">
              <div class="browser-stage">
                <div class="browser-bar">
                  <div class="win-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                  <a class="browser-url mono" href="${p.url}" target="_blank" rel="noopener noreferrer">
                    <span class="live-dot" aria-hidden="true"></span>
                    <span>${p.domainDisplay}</span>
                  </a>
                  <button type="button" class="zoom-chip js-zoom-project">بزرگ‌نمایی ⤢</button>
                </div>

                <div class="shot-viewport">
                  ${slideImgs}
                  <button type="button" class="shot-zoom-overlay js-zoom-project" aria-label="بزرگ‌نمایی تصویر ${p.title}">
                    <span>کلیک برای بزرگ‌نمایی ⤢</span>
                  </button>
                </div>

                <div class="chapter-view-tabs" role="group" aria-label="انتخاب نمای ${p.title}">
                  ${viewButtons}
                </div>
              </div>
            </div>

            <div class="chapter-info">
              <div class="chapter-top-meta">
                <span class="chapter-cat">${p.categoryLabel}</span>
                <span class="chapter-index">${p.index}</span>
              </div>
              <h3 class="chapter-title">${p.title}</h3>
              <p class="chapter-oneliner">${p.oneLiner}</p>
              <div class="palette-dots" aria-label="پالت رنگ واقعی سایت">${dots}</div>
              <div class="tag-row">${tags}</div>
              <div style="padding-top:0.35rem;">
                <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener noreferrer">
                  مشاهده سایت زنده ↗
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Wire fixed-size auto-slideshow, manual tabs, lightbox, and hover canvas aura
    stack.querySelectorAll(".chapter-card").forEach((card, cardIdx) => {
      const pid = card.dataset.paletteId;
      const proj = [data.flagship, ...data.projects].find((item) => item.id === pid);
      if (!proj) return;

      let currentScreenIdx = 0;
      let isCardPaused = false;
      const slideEls = card.querySelectorAll(".chapter-slide-img");
      const tabEls = card.querySelectorAll(".view-tab");

      const setSlide = (nextIdx) => {
        currentScreenIdx = ((nextIdx % proj.screens.length) + proj.screens.length) % proj.screens.length;
        slideEls.forEach((im, i) => im.classList.toggle("is-active", i === currentScreenIdx));
        tabEls.forEach((t, i) => {
          const isCurrent = i === currentScreenIdx;
          t.classList.toggle("is-active", isCurrent);
          if (isCurrent) {
            const bar = t.querySelector(".view-tab-progress");
            if (bar) {
              bar.style.animation = "none";
              void bar.offsetWidth;
              bar.style.animation = "";
            }
          }
        });
      };

      let cardInterval = null;
      const startAutoCycle = () => {
        if (reducedMotion || proj.screens.length <= 1) return;
        if (cardInterval) window.clearInterval(cardInterval);
        const intervalId = window.setInterval(() => {
          if (!isCardPaused) setSlide(currentScreenIdx + 1);
        }, 4500);
        cardInterval = intervalId;
        chapterTimers.push({ type: "interval", id: intervalId });
      };

      tabEls.forEach((tab) => {
        tab.addEventListener("click", () => {
          setSlide(Number(tab.dataset.sidx));
          startAutoCycle();
        });
      });

      if (!reducedMotion && proj.screens.length > 1) {
        const delayId = window.setTimeout(() => {
          if (!isCardPaused) setSlide(currentScreenIdx + 1);
          startAutoCycle();
        }, 4500 + cardIdx * 900);
        chapterTimers.push({ type: "timeout", id: delayId });
      }

      card.querySelectorAll(".js-zoom-project").forEach((btn) => {
        btn.addEventListener("click", () =>
          openLightbox(proj.screens, currentScreenIdx, proj.title, proj.url)
        );
      });

      card.addEventListener("mouseenter", () => {
        isCardPaused = true;
        if (window.DCPCCanvas) {
          window.DCPCCanvas.setPalette(proj.canvasRGB.primary, proj.canvasRGB.secondary);
        }
      });
      card.addEventListener("mouseleave", () => { isCardPaused = false; });
      card.addEventListener("focusin", () => { isCardPaused = true; });
      card.addEventListener("focusout", (e) => {
        if (!card.contains(e.relatedTarget)) isCardPaused = false;
      });
    });
  }

  function initFilters() {
    const bar = document.getElementById("filter-bar");
    if (!bar) return;

    bar.innerHTML = data.categories
      .map(
        (c) => `
        <button type="button" class="filter-pill ${c.id === activeFilter ? "is-active" : ""}" data-cat="${c.id}">
          ${c.label}
        </button>
      `
      )
      .join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.cat;
        bar.querySelectorAll(".filter-pill").forEach((b) =>
          b.classList.toggle("is-active", b.dataset.cat === activeFilter)
        );
        renderChapters();
      });
    });
  }

  /* ---------- 3. Lightbox Modal for Real Screenshots ---------- */
  const lightbox = document.getElementById("lightbox");
  let lbScreens = [];
  let lbIndex = 0;

  function renderLightboxFrame() {
    const s = lbScreens[lbIndex];
    if (!s) return;
    const img = document.getElementById("lightbox-img");
    img.src = s.src;
    img.alt = s.alt;
    const cap = document.getElementById("lightbox-caption");
    cap.textContent = `${cap.dataset.title} — ${s.label}`;
  }

  function openLightbox(screens, idx, title, url) {
    if (!lightbox || !screens.length) return;
    lbScreens = screens;
    lbIndex = idx || 0;
    const cap = document.getElementById("lightbox-caption");
    cap.dataset.title = title;
    document.getElementById("lightbox-site-link").href = url;
    renderLightboxFrame();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function initLightbox() {
    if (!lightbox) return;
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => {
      lbIndex = (lbIndex - 1 + lbScreens.length) % lbScreens.length;
      renderLightboxFrame();
    });
    document.getElementById("lightbox-next").addEventListener("click", () => {
      lbIndex = (lbIndex + 1) % lbScreens.length;
      renderLightboxFrame();
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        lbIndex = (lbIndex + 1) % lbScreens.length;
        renderLightboxFrame();
      }
      if (e.key === "ArrowRight") {
        lbIndex = (lbIndex - 1 + lbScreens.length) % lbScreens.length;
        renderLightboxFrame();
      }
    });
  }

  /* ---------- 4. Playful Before/After Slider (#vibe-check) ---------- */
  function initVibeSlider() {
    const stage = document.getElementById("compare-stage");
    const range = document.getElementById("compare-range");
    const dmBtn = document.getElementById("vibe-btn-dm");
    const siteBtn = document.getElementById("vibe-btn-site");
    const countEl = document.getElementById("dm-count");
    if (!stage || !range) return;

    const toFa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

    const applySplit = (val) => {
      const clamped = Math.max(8, Math.min(92, Number(val)));
      stage.style.setProperty("--split", `${clamped}%`);
      range.value = String(clamped);
      if (dmBtn && siteBtn) {
        dmBtn.classList.toggle("is-active", clamped >= 55);
        siteBtn.classList.toggle("is-active", clamped < 55);
      }
    };

    range.addEventListener("input", () => applySplit(range.value));

    if (dmBtn) dmBtn.addEventListener("click", () => applySplit(86));
    if (siteBtn) siteBtn.addEventListener("click", () => applySplit(14));

    if (countEl && !reducedMotion) {
      let count = 482;
      window.setInterval(() => {
        count += 1;
        countEl.textContent = toFa(count);
      }, 2400);
    }
  }

  /* ---------- 5. Minimal CTA & Cheeky Easter Egg ---------- */
  function initCTAAndEasterEgg() {
    const typesEl = document.getElementById("cta-types");
    const tgBtn = document.getElementById("cta-telegram-btn");
    const emailBtn = document.getElementById("cta-email-btn");
    const statusEl = document.getElementById("cta-status");
    let selectedBiz = data.businessTypes[0];

    if (typesEl) {
      typesEl.innerHTML = data.businessTypes
        .map(
          (t, i) => `
          <button type="button" class="chip-btn ${i === 0 ? "is-active" : ""}" data-biz="${t}">${t}</button>
        `
        )
        .join("");

      typesEl.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedBiz = btn.dataset.biz;
          typesEl.querySelectorAll(".chip-btn").forEach((b) =>
            b.classList.toggle("is-active", b === btn)
          );
          updateEmailHref();
        });
      });
    }

    const buildMsg = () =>
      `سلام تیم DCPC! نمونه‌کارهاتون رو دیدم و برای کسب‌وکارم (${selectedBiz}) درخواست ساخت نمونه‌کار اولیه رایگان دارم.`;

    const updateEmailHref = () => {
      if (emailBtn) {
        emailBtn.href = `mailto:${data.brand.email}?subject=${encodeURIComponent(
          `درخواست نمونه‌کار اولیه رایگان (${selectedBiz})`
        )}&body=${encodeURIComponent(buildMsg())}`;
      }
    };
    updateEmailHref();

    if (tgBtn) {
      tgBtn.addEventListener("click", () => {
        const msg = buildMsg();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).catch(() => {});
        }
        if (statusEl) {
          statusEl.textContent = "پیام آماده کپی شد — مستقیم در تلگرام Paste کنید ✓";
        }
      });
    }

    // Cheeky Easter Egg Button
    const eggBtn = document.getElementById("dont-press-btn");
    const eggToast = document.getElementById("egg-toast");
    let eggClicks = 0;

    if (eggBtn && eggToast) {
      eggBtn.addEventListener("click", () => {
        const rect = eggBtn.getBoundingClientRect();
        if (window.DCPCCanvas) {
          window.DCPCCanvas.burstConfetti(rect.left + rect.width * 0.5, rect.top);
        }
        eggBtn.classList.remove("is-wobble");
        void eggBtn.offsetWidth;
        eggBtn.classList.add("is-wobble");

        eggToast.textContent = data.easterEggMessages[eggClicks % data.easterEggMessages.length];
        eggClicks += 1;
      });
    }
  }

  /* ---------- 6. Scroll Choreography, Progress, Journey Dots & Drawer ---------- */
  function initScrollAndChrome() {
    const progressBar = document.getElementById("scroll-progress-bar");
    const heroFan = document.getElementById("hero-fan");
    const flagshipStage = document.getElementById("flagship-stage");
    const dots = document.querySelectorAll(".journey-dot");

    const onScroll = () => {
      const y = window.scrollY || 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;

      if (!reducedMotion) {
        if (heroFan) {
          const spread = Math.min(1, Math.max(0, y / 420));
          heroFan.style.setProperty("--fan-spread", spread.toFixed(3));
        }

        if (flagshipStage) {
          const rect = flagshipStage.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const distFromCenter = Math.abs(rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const norm = Math.min(1, Math.max(0, distFromCenter));
          flagshipStage.style.setProperty("--stage-tilt", `${(norm * 6).toFixed(2)}deg`);
          flagshipStage.style.setProperty("--stage-scale", `${(1 - norm * 0.04).toFixed(3)}`);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Update Living Canvas Palette + Journey Dots based on visible section/project
    if ("IntersectionObserver" in window) {
      const paletteObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;

            // Update Journey Dots
            if (el.id) {
              dots.forEach((d) =>
                d.classList.toggle("is-active", d.dataset.target === el.id)
              );
            }

            // Update Living Canvas Colors
            if (window.DCPCCanvas) {
              const pid = el.dataset.paletteId;
              const pkey = el.dataset.paletteKey;
              if (pid) {
                const proj = [data.flagship, ...data.projects].find((p) => p.id === pid);
                if (proj) {
                  window.DCPCCanvas.setPalette(proj.canvasRGB.primary, proj.canvasRGB.secondary);
                }
              } else if (pkey === "flagship") {
                window.DCPCCanvas.setPalette(
                  data.flagship.canvasRGB.primary,
                  data.flagship.canvasRGB.secondary
                );
              } else if (pkey === "vibe") {
                window.DCPCCanvas.setPalette([34, 197, 94], [229, 169, 59]);
              }
            }
          });
        },
        { threshold: 0.35 }
      );

      document.querySelectorAll("[data-palette-key], [data-palette-id]").forEach((el) => {
        paletteObs.observe(el);
      });
    }

    // Mobile drawer
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFlagshipStage();
    initFilters();
    renderChapters();
    initLightbox();
    initVibeSlider();
    initCTAAndEasterEgg();
    initScrollAndChrome();
  });
})();
