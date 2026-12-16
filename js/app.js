/* ==========================================================================
   DCPC Studio Portfolio — Interactive Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const data = window.DCPC_DATA;
  if (!data) return;

  const toFaDigits = (value) =>
    String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

  const formatToman = (num) =>
    toFaDigits(Number(num).toLocaleString("en-US")) + " تومان";

  const setAura = (auraColor) => {
    document.documentElement.style.setProperty(
      "--active-aura",
      auraColor || "rgba(166, 43, 69, 0.22)"
    );
  };

  /* ---------- 1. Hero Live Directory Strip ---------- */
  function renderHeroDirectory() {
    const container = document.getElementById("hero-live-pills");
    if (!container) return;

    const allFive = [data.flagship, ...data.projects];
    container.innerHTML = allFive
      .map((item, idx) => {
        const badge = idx === 0 ? "پروژه شاخص" : item.categoryLabel;
        return `
          <a class="live-pill" href="${item.url}" target="_blank" rel="noopener noreferrer" data-aura="${item.palette.aura}">
            <div class="live-pill__info">
              <span class="live-dot" aria-hidden="true"></span>
              <div style="min-width:0">
                <div class="live-pill__title">${item.title}</div>
                <div class="live-pill__domain mono">${item.domainDisplay}</div>
              </div>
            </div>
            <span class="live-pill__tag">${badge} ↗</span>
          </a>
        `;
      })
      .join("");

    container.querySelectorAll(".live-pill").forEach((el) => {
      el.addEventListener("mouseenter", () => setAura(el.dataset.aura));
      el.addEventListener("focus", () => setAura(el.dataset.aura));
    });
  }

  /* ---------- 2. Flagship Nobel Kids Content & Simulator ---------- */
  function initNobelKidsShowcase() {
    const nk = data.flagship;
    const highlightsEl = document.getElementById("nk-highlights");
    const stackEl = document.getElementById("nk-stack");
    const swatchesEl = document.getElementById("nk-swatches");

    if (highlightsEl) {
      highlightsEl.innerHTML = nk.highlights.map((h) => `<li>${h}</li>`).join("");
    }
    if (stackEl) {
      stackEl.innerHTML = nk.stack
        .map((t) => `<span class="tech-tag">${t}</span>`)
        .join("");
    }

    // Tabs
    const tabs = document.querySelectorAll(".nk-tab");
    const panels = document.querySelectorAll(".nk-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.nkTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          p.classList.toggle("is-active", p.dataset.nkPanel === target);
        });
      });
    });

    // Color swatches
    const thumb = document.getElementById("nk-arch-thumb");
    const prodName = document.getElementById("nk-product-name");
    const colorName = document.getElementById("nk-color-name");

    if (swatchesEl) {
      swatchesEl.innerHTML = nk.simulatorColors
        .map(
          (c, i) => `
          <button
            type="button"
            class="nk-swatch ${i === 0 ? "is-selected" : ""}"
            style="background-color: ${c.hex}"
            aria-label="انتخاب رنگ ${c.name}"
            data-color-id="${c.id}"
          ></button>
        `
        )
        .join("");

      swatchesEl.querySelectorAll(".nk-swatch").forEach((btn) => {
        btn.addEventListener("click", () => {
          const color = nk.simulatorColors.find((c) => c.id === btn.dataset.colorId);
          if (!color) return;
          swatchesEl
            .querySelectorAll(".nk-swatch")
            .forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          if (thumb) thumb.style.backgroundColor = color.hex;
          if (prodName) prodName.textContent = color.product;
          if (colorName) colorName.textContent = `رنگ انتخابی: ${color.name}`;
        });
      });
    }

    // Wholesale tiered discount stepper
    let packCount = 3;
    const decBtn = document.getElementById("nk-pack-dec");
    const incBtn = document.getElementById("nk-pack-inc");
    const packOut = document.getElementById("nk-pack-count");
    const discountBadge = document.getElementById("nk-discount-badge");
    const finalTotal = document.getElementById("nk-final-total");
    const tierEls = document.querySelectorAll("[data-tier-min]");

    const updateSimulator = () => {
      let discountPct = 0;
      if (packCount >= 10) discountPct = 10;
      else if (packCount >= 5) discountPct = 5;

      const gross = packCount * nk.packUnitPriceToman;
      const net = Math.round(gross * (1 - discountPct / 100));

      if (packOut) packOut.textContent = `${toFaDigits(packCount)} پک (${toFaDigits(packCount * 5)} عدد)`;
      if (discountBadge) {
        discountBadge.textContent =
          discountPct > 0
            ? `${toFaDigits(discountPct)}٪ تخفیف عمده فعال شد`
            : "۵ پک = ۵٪ تخفیف | ۱۰ پک = ۱۰٪ تخفیف";
      }
      if (finalTotal) finalTotal.textContent = formatToman(net);

      tierEls.forEach((el) => {
        const min = Number(el.dataset.tierMin);
        const max = Number(el.dataset.tierMax || 999);
        el.classList.toggle("is-hit", packCount >= min && packCount <= max);
      });
    };

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        if (packCount > 1) {
          packCount -= 1;
          updateSimulator();
        }
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", () => {
        if (packCount < 25) {
          packCount += 1;
          updateSimulator();
        }
      });
    }
    updateSimulator();
  }

  /* ---------- 3. Bespoke Miniature Browser Previews ---------- */
  function renderPreviewArt(project) {
    if (project.id === "nobel-kids") {
      return `
        <div class="mini-stage stage-nobel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="color:#7A1E32;font-size:0.9rem;">NOBEL kids · بازار بزرگ تهران</strong>
            <span style="font-size:0.7rem;background:#7A1E32;color:#FAF6F0;padding:2px 8px;border-radius:999px;">پک ۵ عددی</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
            <div style="background:#fff;border:1px solid rgba(122,30,50,0.16);border-radius:10px;padding:0.55rem;font-size:0.74rem;">
              <b style="color:#7A1E32;">تخفیف پلکانی ۵٪ و ۱۰٪</b>
              <div style="color:#6b4b45;">پیش‌فاکتور خودکار + OTP</div>
            </div>
            <div style="background:#fff;border:1px solid rgba(122,30,50,0.16);border-radius:10px;padding:0.55rem;font-size:0.74rem;">
              <b style="color:#7A1E32;">Next.js + PHP 8</b>
              <div style="color:#6b4b45;">سریع روی هاست اقتصادی</div>
            </div>
          </div>
        </div>
      `;
    }

    switch (project.previewType) {
      case "hockey":
        return `
          <div class="mini-stage stage-hockey">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.95rem;">پیشرو باش — ببرهای پیست 🐯</strong>
              <span class="mono" style="font-size:0.68rem;color:#38BDF8;">EST. 2014 · ON ICE</span>
            </div>
            <div class="hockey-bento">
              <div class="hockey-tile"><span>01</span>چرا پیشرو؟</div>
              <div class="hockey-tile"><span>04</span>تیم‌ها و بازیکنان</div>
              <div class="hockey-tile"><span>06</span>فهرست رسمی</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.72rem;color:#cbd5e1;">
              <span>اسکیت · اینلاین هاکی · هاکی روی یخ</span>
              <span style="background:#FF6B2B;color:#0B1220;font-weight:800;padding:2px 8px;border-radius:6px;">مشاوره رایگان ↗</span>
            </div>
          </div>
        `;
      case "festival":
        return `
          <div class="mini-stage stage-festival">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:#f3d274;font-size:0.94rem;">جشنواره نمایشنامه‌خوانی هنگام جادویی</strong>
              <span style="font-size:0.68rem;border:1px solid rgba(212,175,55,0.45);padding:2px 8px;border-radius:999px;">سئوشده در گوگل</span>
            </div>
            <div class="festival-cards">
              <div class="festival-play"><b>دورهٔ دوم</b>چهار صندوق · خون پارس</div>
              <div class="festival-play"><b>جست‌وجوی آنی</b>عوامل و نمایش‌ها</div>
              <div class="festival-play"><b>گالری و برگزیدگان</b>آرشیو کامل</div>
            </div>
            <div style="font-size:0.72rem;color:#d6d0c0;display:flex;justify-content:space-between;">
              <span>فهرست · جست‌وجو</span>
              <span style="color:#f3d274;">جایی که متن، صدا می‌شود</span>
            </div>
          </div>
        `;
      case "lokanta":
        return `
          <div class="mini-stage stage-lokanta">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:#1A5E63;font-size:0.95rem;">لوکانتا · طعم اصیل ترکی</strong>
              <span style="font-size:0.68rem;background:#e6f4ea;color:#166534;padding:2px 8px;border-radius:999px;font-weight:700;">سرویس ۱۶:۳۰ تا ۲۳:۵۹</span>
            </div>
            <div class="lokanta-tabs">
              <span class="active">همه</span>
              <span>سنتی زنجان</span>
              <span>بلّه (لقمه)</span>
              <span>خوراک و کباب</span>
            </div>
            <div class="lokanta-items">
              <div class="lokanta-item"><b style="color:#1A5E63;">جست‌وجوی آنی منو</b><div>+ ۱۴ آیتم با حالت سرو</div></div>
              <div class="lokanta-item"><b style="color:#C67A4B;">Zero-Build & PWA</b><div>فوق‌سریع + سفارش واتساپ</div></div>
            </div>
          </div>
        `;
      case "kabab":
      default:
        return `
          <div class="mini-stage stage-kabab">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:#E5A93B;font-size:0.94rem;">مزه کباب · کباب ایرانی قزوین</strong>
              <span style="font-size:0.68rem;color:#d6cec2;">ملاصدرا، اندیشه ۱۳</span>
            </div>
            <div class="kabab-banner">
              <div style="font-weight:800;font-size:0.95rem;color:#F7F2E7;">طعمِ اصیلِ <span style="color:#E5A93B;">کبابِ ایرانی</span></div>
              <div style="font-size:0.74rem;color:#cbd5e1;margin-top:2px;">«هیچ کبابی مزه کباب نمی‌شود» · سفارش گروهی مجالس</div>
              <div class="kabab-cta-row">
                <span class="gold">رزرو میز</span>
                <span class="ghost">مشاهده منو</span>
              </div>
            </div>
            <div style="font-size:0.7rem;color:#a89f91;display:flex;justify-content:space-between;">
              <span>مخزن رسمی سازمان DCPC</span>
              <span class="mono">@mazeh__kabab</span>
            </div>
          </div>
        `;
    }
  }

  /* ---------- 4. Works Grid & Category Filter ---------- */
  let activeCategory = "all";

  function renderWorksGrid() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      activeCategory === "all"
        ? data.projects
        : activeCategory === "ecommerce"
          ? [data.flagship]
          : data.projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = list
      .map((p) => {
        const swatches = [p.palette.bg, p.palette.accent, p.palette.accent2]
          .map((c) => `<span style="background-color:${c}" title="${c}"></span>`)
          .join("");
        const stackTags = p.stack
          .slice(0, 4)
          .map((s) => `<span class="tech-tag">${s}</span>`)
          .join("");

        return `
          <article class="project-card" data-aura="${p.palette.aura}" data-project-id="${p.id}">
            <div class="mini-browser">
              <div class="mini-browser__top">
                <div class="win-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="mini-browser__url mono">
                  <span class="live-dot" aria-hidden="true" style="width:6px;height:6px;box-shadow:none;"></span>
                  <span>${p.domainDisplay}</span>
                </div>
              </div>
              ${renderPreviewArt(p)}
            </div>
            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-cat">${p.categoryLabel} · ${p.hostType}</span>
                <div class="palette-dots" aria-label="پالت رنگ اختصاصی">${swatches}</div>
              </div>
              <h3 class="project-card__title">
                <span>${p.title}</span>
                <span class="project-card__index">${p.index}</span>
              </h3>
              <p class="project-card__desc">${p.summary}</p>
              <div class="tech-tags">${stackTags}</div>
              <div class="project-card__actions">
                <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener noreferrer">
                  مشاهده سایت زنده ↗
                </a>
                <button type="button" class="btn btn-outline btn-sm js-open-modal" data-project-id="${p.id}">
                  جزئیات پروژه
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mouseenter", () => setAura(card.dataset.aura));
      card.addEventListener("focusin", () => setAura(card.dataset.aura));
    });

    grid.querySelectorAll(".js-open-modal").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  function renderFilterBar() {
    const bar = document.getElementById("filter-bar");
    if (!bar) return;

    bar.innerHTML = data.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat.id === activeCategory ? "is-active" : ""}"
          data-cat="${cat.id}"
          aria-pressed="${cat.id === activeCategory ? "true" : "false"}"
        >
          ${cat.label}
        </button>
      `
      )
      .join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        bar.querySelectorAll(".filter-pill").forEach((b) => {
          const active = b.dataset.cat === activeCategory;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderWorksGrid();
      });
    });
  }

  /* ---------- 5. Case Study Modal ---------- */
  const modalBackdrop = document.getElementById("project-modal");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId) {
    const item = [data.flagship, ...data.projects].find((p) => p.id === projectId);
    if (!item || !modalBackdrop) return;

    lastFocusedTrigger = document.activeElement;
    document.getElementById("modal-kicker").textContent = `${item.categoryLabel} · ${item.hostType}`;
    document.getElementById("modal-title").textContent = `${item.title} (${item.englishName})`;
    document.getElementById("modal-summary").textContent = item.summary;
    document.getElementById("modal-challenge").textContent =
      item.challenge || item.businessImpact;
    document.getElementById("modal-solution").textContent =
      item.solution || item.businessImpact;
    document.getElementById("modal-highlights").innerHTML = item.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
    document.getElementById("modal-stack").innerHTML = item.stack
      .map((s) => `<span class="tech-tag">${s}</span>`)
      .join("");
    const liveLink = document.getElementById("modal-live-link");
    liveLink.href = item.url;
    liveLink.textContent = `باز کردن ${item.domainDisplay} ↗`;

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.getElementById("modal-close-btn").focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function initModal() {
    if (!modalBackdrop) return;
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    const orderLink = document.getElementById("modal-order-link");
    if (orderLink) orderLink.addEventListener("click", closeProjectModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
        closeProjectModal();
      }
    });
    const flagshipModalBtn = document.getElementById("flagship-modal-btn");
    if (flagshipModalBtn) {
      flagshipModalBtn.addEventListener("click", () => openProjectModal("nobel-kids"));
    }
  }

  /* ---------- 6. Process Steps ---------- */
  function renderProcess() {
    const grid = document.getElementById("process-grid");
    if (!grid) return;
    grid.innerHTML = data.processSteps
      .map(
        (step) => `
        <article class="process-card">
          <div class="process-num">${step.num}</div>
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </article>
      `
      )
      .join("");
  }

  /* ---------- 7. Free Prototype Brief Builder ---------- */
  function initBriefBuilder() {
    const typesEl = document.getElementById("builder-types");
    const featuresEl = document.getElementById("builder-features");
    const handleInput = document.getElementById("builder-handle");
    const previewBox = document.getElementById("brief-preview-text");
    const copyBtn = document.getElementById("brief-copy-btn");
    const copyFeedback = document.getElementById("copy-feedback");
    const emailBtn = document.getElementById("brief-email-btn");

    if (!typesEl || !featuresEl || !previewBox) return;

    let selectedType = data.builderOptions.businessTypes[0].label;
    const selectedFeatures = new Set([
      "سفارش آنلاین و سبد خرید",
      "پنل مدیریت ساده"
    ]);

    const updateBrief = () => {
      const handleVal = handleInput ? handleInput.value.trim() : "";
      const featList =
        selectedFeatures.size > 0
          ? Array.from(selectedFeatures).join("، ")
          : "طراحی اختصاصی متناسب با برند";
      const pageLine = handleVal
        ? `\nآدرس پیج / برند من: ${handleVal}`
        : "";
      const msg =
        `سلام تیم DCPC؛ نمونه‌کارهاتون (مخصوصاً نوبل کیدز) رو دیدم.\n` +
        `برای کسب‌وکارم در حوزه «${selectedType}» درخواست یک نمونه‌کار اولیه رایگان دارم.\n` +
        `امکانات مورد نظر: ${featList}.${pageLine}`;

      previewBox.value = msg;
      if (emailBtn) {
        emailBtn.href = `mailto:${data.brand.email}?subject=${encodeURIComponent(
          "درخواست نمونه‌کار اولیه رایگان - DCPC"
        )}&body=${encodeURIComponent(msg)}`;
      }
    };

    typesEl.innerHTML = data.builderOptions.businessTypes
      .map(
        (t, idx) => `
        <button type="button" class="chip-btn ${idx === 0 ? "is-active" : ""}" data-type="${t.label}">
          ${t.label}
        </button>
      `
      )
      .join("");

    typesEl.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedType = btn.dataset.type;
        typesEl.querySelectorAll(".chip-btn").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        updateBrief();
      });
    });

    featuresEl.innerHTML = data.builderOptions.features
      .map(
        (f) => `
        <button type="button" class="chip-btn ${selectedFeatures.has(f) ? "is-active" : ""}" data-feat="${f}">
          ${f}
        </button>
      `
      )
      .join("");

    featuresEl.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const feat = btn.dataset.feat;
        if (selectedFeatures.has(feat)) {
          selectedFeatures.delete(feat);
          btn.classList.remove("is-active");
        } else {
          selectedFeatures.add(feat);
          btn.classList.add("is-active");
        }
        updateBrief();
      });
    });

    if (handleInput) {
      handleInput.addEventListener("input", updateBrief);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(previewBox.value);
          } else {
            previewBox.select();
            document.execCommand("copy");
          }
          if (copyFeedback) {
            copyFeedback.textContent = "متن درخواست کپی شد! حالا می‌تونید مستقیماً در تلگرام بفرستید.";
          }
        } catch {
          previewBox.select();
          document.execCommand("copy");
          if (copyFeedback) {
            copyFeedback.textContent = "متن انتخاب و کپی شد.";
          }
        }
      });
    }

    updateBrief();
  }

  /* ---------- 8. Header Drawer, Scroll Progress & Cursor Glow ---------- */
  function initChrome() {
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

    const progressBar = document.getElementById("scroll-progress-bar");
    if (progressBar) {
      const onScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const glow = document.getElementById("cursor-glow");
    if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      window.addEventListener(
        "mousemove",
        (e) => {
          glow.style.transform = `translate3d(${e.clientX - 170}px, ${e.clientY - 170}px, 0)`;
        },
        { passive: true }
      );
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroDirectory();
    initNobelKidsShowcase();
    renderFilterBar();
    renderWorksGrid();
    initModal();
    renderProcess();
    initBriefBuilder();
    initChrome();
  });
})();
