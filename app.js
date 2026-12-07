/* ============================================================
   HXP / MONO — interface
   Content lives in data.js. No dependencies.
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const mobileQuery = window.matchMedia("(max-width: 980px)");

  const state = {
    lang: "zh",
    filter: "all",
    viewerIndex: DATA?.honors?.zh?.[0]?.items?.[0]?.img ?? 0,
    modal: null,
    menuOpen: false
  };

  try {
    if (localStorage.getItem("hxp-lang") === "en") state.lang = "en";
  } catch (e) {}

  const t = (key) => {
    const dict = I18N[state.lang] || I18N.zh;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.zh[key] ?? key);
  };
  const pick = (obj) => obj[state.lang] || obj.zh || obj.en || "";

  const el = {
    pre: $("#preloader"),
    preCount: $("#preloadCount"),
    head: $("#siteHead"),
    navLinks: $$(".nav-link"),
    sideDock: $(".side-dock"),
    sideLinks: $$(".side-link"),
    langBtn: $("#langBtn"),
    menuBtn: $("#menuBtn"),
    menu: $("#mobileMenu"),
    menuClose: $("#menuClose"),
    cursor: $("#cursor"),
    cursorLabel: $("#cursorLabel"),
    scrollBar: $("#scrollBar"),
    edu: $("#eduList"),
    exp: $("#expList"),
    projects: $("#projectList"),
    works: $("#workGrid"),
    filters: $("#filters"),
    honors: $("#honorList"),
    viewerImg: $("#viewerImg"),
    viewerCap: $("#viewerCap"),
    viewerSub: $("#viewerSub"),
    viewerCount: $("#viewerCount"),
    viewerOpen: $("#viewerOpen"),
    skills: $("#skillsGrid"),
    modal: $("#modal"),
    modalMedia: $("#modalMedia"),
    modalCap: $("#modalCap"),
    modalSub: $("#modalSub"),
    modalCount: $("#modalCount"),
    modalClose: $("#modalClose"),
    modalPrev: $("#modalPrev"),
    modalNext: $("#modalNext"),
    toast: $("#toast"),
    clock: $("#clock"),
    contactClock: $("#contactClock"),
    copy: $("#copyEmail"),
    toTop: $("#toTop")
  };

  /* ---------------- rendering ---------------- */

  function timelineHTML(list) {
    return list.map((item) => {
      const points = item.pts && item.pts.length
        ? `<ul>${item.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
        : "";
      return `<article class="entry">
        <p class="entry-date">${esc(item.date)}</p>
        <div class="entry-body">
          <h4>${esc(item.title)}</h4>
          ${item.sub ? `<p class="entry-sub">${esc(item.sub)}</p>` : ""}
          ${points}
        </div>
      </article>`;
    }).join("");
  }

  function workIndex(id) {
    return DATA.works.findIndex((w) => w.id === id);
  }

  function shotHTML(w, index) {
    if (!w) return "";
    const alt = esc(pick(w));
    const tag = esc(state.lang === "zh" ? (w.tagZh || w.tagEn || "") : (w.tagEn || w.tagZh || ""));
    const body = w.video
      ? `<video muted loop playsinline preload="metadata" poster="${w.poster || ""}"><source src="${w.video}" type="video/mp4"></video><span class="shot-tag">${tag}</span><span class="shot-open" aria-hidden="true">↗</span>`
      : `<img src="${w.src}" alt="${alt}" loading="lazy"><span class="shot-tag">${tag}</span><span class="shot-open" aria-hidden="true">↗</span>`;
    return `<button class="shot${w.video ? " video" : ""}" type="button" data-work="${index}" aria-label="${alt}">${body}</button>`;
  }

  function renderProjects() {
    const projects = DATA.proj[state.lang] || DATA.proj.zh;
    el.projects.innerHTML = projects.map((p, i) => {
      const shots = (p.media || []).map((id) => {
        const idx = workIndex(id);
        return idx >= 0 ? shotHTML(DATA.works[idx], idx) : "";
      }).join("");
      return `<article class="project">
        <div class="project-head">
          <span class="project-num">P.${pad2(i + 1)}</span>
          <div>
            <p class="micro project-kicker">${esc(p.tag)}</p>
            <h3>${esc(p.title)}</h3>
            <p class="project-desc">${esc(p.desc)}</p>
          </div>
        </div>
        <div class="project-stage">${shots}</div>
        <div class="project-body">
          <span class="project-num">INDEX / ${pad2(i + 1)}</span>
          <ul class="project-points">${p.pts.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
        </div>
      </article>`;
    }).join("");
  }

  function renderWorks() {
    el.works.innerHTML = DATA.works.map((w, i) => {
      const alt = esc(pick(w));
      const cat = esc(w.cat || "extra");
      const wide = w.wide ? " wide" : "";
      const tag = esc(state.lang === "zh" ? (w.tagZh || "") : (w.tagEn || ""));
      const media = w.video
        ? `<video muted loop playsinline preload="metadata" poster="${w.poster || ""}"><source src="${w.video}" type="video/mp4"></video>`
        : `<img src="${w.src}" alt="${alt}" loading="lazy">`;
      return `<article class="sheet-item${wide}" data-cat="${cat}" data-work="${i}" tabindex="0" role="button" aria-label="${alt}">
        <div class="sheet-media">
          ${media}
          <span class="sheet-index">${pad2(i + 1)}</span>
          ${w.video ? `<span class="video-badge">VIDEO</span>` : ""}
          <span class="sheet-view"><span>VIEW / 查看</span></span>
        </div>
        <div class="sheet-cap">
          <div><h4>${esc(pick(w))}</h4><p>${tag}</p></div>
          <span class="sheet-arr" aria-hidden="true">↗</span>
        </div>
      </article>`;
    }).join("");
  }

  function renderHonors() {
    const groups = DATA.honors[state.lang] || DATA.honors.zh;
    el.honors.innerHTML = groups.map((group) => {
      const items = group.items.map((item, ii) => {
        const index = Number(item.img);
        return `<button class="honor-item" type="button" data-index="${index}" aria-label="${esc(item.t)}">
          <span class="h-num">${pad2(ii + 1)}</span><span>${esc(item.t)}</span>
        </button>`;
      }).join("");
      return `<section class="honor-group">
        <div class="honor-group-head"><h3>${esc(group.group)}</h3><span>${pad2(group.items.length)}</span></div>
        ${items}
      </section>`;
    }).join("");
  }

  function renderSkills() {
    const groups = DATA.skills[state.lang] || DATA.skills.zh;
    el.skills.innerHTML = groups.map((group, i) => `<section class="skill-group">
      <p class="micro">${pad2(i + 1)} / MODULE</p>
      <h3>${esc(group.h)}</h3>
      <ul>${group.items.map((item, j) => `<li><span>${pad2(j + 1)}</span>${esc(item)}</li>`).join("")}</ul>
    </section>`).join("");
  }

  function galleryItems() {
    return DATA.gallery;
  }

  function setViewer(index, silent = false) {
    const gallery = galleryItems();
    if (!gallery.length) return;
    const total = gallery.length;
    state.viewerIndex = ((index % total) + total) % total;
    const item = gallery[state.viewerIndex];
    if (!item) return;
    el.viewerImg.classList.add("is-switching");
    el.viewerImg.src = item.src;
    el.viewerImg.alt = pick(item);
    const fitFrame = () => {
      el.viewerImg.closest(".viewer-frame")?.setAttribute(
        "data-ratio",
        el.viewerImg.naturalHeight > el.viewerImg.naturalWidth ? "portrait" : "landscape"
      );
    };
    const finishViewerSwap = () => {
      fitFrame();
      requestAnimationFrame(() => el.viewerImg.classList.remove("is-switching"));
    };
    el.viewerImg.onload = finishViewerSwap;
    if (el.viewerImg.complete) finishViewerSwap();
    el.viewerCap.textContent = pick(item);
    el.viewerSub.textContent = `CERTIFICATE / ${pad2(state.viewerIndex + 1)}`;
    el.viewerCount.textContent = `${pad2(state.viewerIndex + 1)} / ${pad2(total)}`;
    $$(".honor-item", el.honors).forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.index) === state.viewerIndex);
    });
    if (!silent && !mobileQuery.matches) {
      // Desktop keeps the document in view; mobile opens the full-size viewer.
    }
  }

  function renderAll() {
    el.edu.innerHTML = timelineHTML(DATA.edu[state.lang] || DATA.edu.zh);
    el.exp.innerHTML = timelineHTML(DATA.exp[state.lang] || DATA.exp.zh);
    renderProjects();
    renderWorks();
    renderHonors();
    renderSkills();
    applyFilter(state.filter);
    setViewer(state.viewerIndex, true);
  }

  /* ---------------- language ---------------- */

  function applyLanguage() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = state.lang === "zh"
      ? "黄小鹏 · Huang Xiaopeng — 机械设计 / Portfolio 2026"
      : "Huang Xiaopeng — Mechanical Design / Portfolio 2026";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", state.lang === "zh"
        ? "黄小鹏 — 机械设计制造及其自动化。结构设计、CAE 仿真、增材制造与样机验证。"
        : "Huang Xiaopeng — mechanical design, CAE simulation, additive manufacturing and prototype validation.");
    }
    el.langBtn.classList.toggle("is-en", state.lang === "en");
    el.langBtn.classList.toggle("is-zh", state.lang === "zh");
    el.langBtn.setAttribute("aria-label", state.lang === "zh" ? "Switch to English" : "切换至中文");

    $$("[data-i18n]").forEach((node) => {
      const value = I18N[state.lang][node.dataset.i18n];
      if (typeof value === "string") node.textContent = value;
    });

    renderAll();
  }

  el.langBtn.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("hxp-lang", state.lang); } catch (e) {}
    applyLanguage();
  });

  /* ---------------- filters ---------------- */

  function applyFilter(cat) {
    state.filter = cat;
    $$(".filter", el.filters).forEach((btn) => {
      const active = btn.dataset.filter === cat;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    $$(".sheet-item", el.works).forEach((item) => {
      const show = cat === "all" || item.dataset.cat === cat;
      item.classList.toggle("is-hidden", !show);
      item.setAttribute("aria-hidden", String(!show));
    });
  }

  el.filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    applyFilter(btn.dataset.filter);
  });

  /* ---------------- modal ---------------- */

  let lastFocus = null;

  function openModal(items, index, type = "work") {
    if (!items || !items.length) return;
    lastFocus = document.activeElement;
    state.modal = { items, index, type };
    el.modal.classList.add("open");
    el.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    renderModal();
    el.modalClose.focus();
  }

  function renderModal() {
    if (!state.modal) return;
    const { items, index, type } = state.modal;
    const item = items[index];
    if (!item) return;
    el.modalMedia.innerHTML = "";
    if (item.video) {
      const video = document.createElement("video");
      video.src = item.video;
      video.poster = item.poster || "";
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("aria-label", pick(item));
      el.modalMedia.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = pick(item);
      el.modalMedia.appendChild(img);
    }
    el.modalCap.textContent = pick(item);
    el.modalSub.textContent = `${type === "honor" ? "CERTIFICATE" : "WORK"} / ${pad2(index + 1)}`;
    el.modalCount.textContent = `${pad2(index + 1)} / ${pad2(items.length)}`;
  }

  function closeModal() {
    if (!state.modal) return;
    const video = el.modalMedia.querySelector("video");
    if (video) { video.pause(); video.removeAttribute("src"); video.load(); }
    el.modalMedia.innerHTML = "";
    state.modal = null;
    el.modal.classList.remove("open");
    el.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function stepModal(dir) {
    if (!state.modal) return;
    const len = state.modal.items.length;
    state.modal.index = (state.modal.index + dir + len) % len;
    renderModal();
  }

  el.modalClose.addEventListener("click", closeModal);
  $(".modal-backdrop", el.modal).addEventListener("click", closeModal);
  el.modalPrev.addEventListener("click", () => stepModal(-1));
  el.modalNext.addEventListener("click", () => stepModal(1));

  el.projects.addEventListener("click", (e) => {
    const shot = e.target.closest(".shot");
    if (!shot) return;
    openModal(DATA.works, Number(shot.dataset.work), "work");
  });

  el.works.addEventListener("click", (e) => {
    const item = e.target.closest(".sheet-item");
    if (!item) return;
    openModal(DATA.works, Number(item.dataset.work), "work");
  });

  el.works.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const item = e.target.closest(".sheet-item");
    if (!item) return;
    e.preventDefault();
    openModal(DATA.works, Number(item.dataset.work), "work");
  });

  el.honors.addEventListener("click", (e) => {
    const btn = e.target.closest(".honor-item");
    if (!btn) return;
    const index = Number(btn.dataset.index);
    if (Number.isNaN(index)) return;
    setViewer(index);
    if (mobileQuery.matches) openModal(galleryItems(), index, "honor");
  });

  function previewHonor(btn) {
    if (!btn) return;
    const index = Number(btn.dataset.index);
    if (Number.isNaN(index) || index === state.viewerIndex) return;
    setViewer(index, true);
  }

  el.honors.addEventListener("pointerover", (e) => {
    const btn = e.target.closest(".honor-item");
    if (!btn) return;
    if (e.relatedTarget && btn.contains(e.relatedTarget)) return;
    previewHonor(btn);
  });

  el.honors.addEventListener("focusin", (e) => {
    previewHonor(e.target.closest(".honor-item"));
  });

  el.viewerOpen.addEventListener("click", () => openModal(galleryItems(), state.viewerIndex, "honor"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.modal) { closeModal(); return; }
      if (state.menuOpen) { closeMenu(); return; }
    }
    if (!state.modal) return;
    if (e.key === "ArrowRight") { e.preventDefault(); stepModal(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); stepModal(-1); }
    if (e.key === "Tab") {
      const focusables = $$("button, a[href], video[controls], [tabindex]:not([tabindex='-1'])", el.modal)
        .filter((node) => node.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------- video previews / viewer ---------------- */

  el.projects.addEventListener("pointerover", (e) => {
    const shot = e.target.closest(".shot");
    if (!shot || (e.relatedTarget && shot.contains(e.relatedTarget))) return;
    const video = shot.querySelector("video");
    if (video) video.play().catch(() => {});
  });
  el.projects.addEventListener("pointerout", (e) => {
    const shot = e.target.closest(".shot");
    if (!shot || shot.contains(e.relatedTarget)) return;
    const video = shot.querySelector("video");
    if (video) { video.pause(); try { video.currentTime = 0; } catch (err) {} }
  });

  el.works.addEventListener("pointerover", (e) => {
    const item = e.target.closest(".sheet-item");
    if (!item || (e.relatedTarget && item.contains(e.relatedTarget))) return;
    const video = item.querySelector("video");
    if (video) video.play().catch(() => {});
  });
  el.works.addEventListener("pointerout", (e) => {
    const item = e.target.closest(".sheet-item");
    if (!item || item.contains(e.relatedTarget)) return;
    const video = item.querySelector("video");
    if (video) { video.pause(); try { video.currentTime = 0; } catch (err) {} }
  });

  /* ---------------- menu ---------------- */

  function openMenu() {
    if (state.menuOpen) return;
    state.menuOpen = true;
    document.body.classList.add("menu-open");
    el.menu.setAttribute("aria-hidden", "false");
    el.menuBtn.setAttribute("aria-expanded", "true");
    el.menuClose.focus();
  }

  function closeMenu(restore = true) {
    if (!state.menuOpen) return;
    state.menuOpen = false;
    document.body.classList.remove("menu-open");
    el.menu.setAttribute("aria-hidden", "true");
    el.menuBtn.setAttribute("aria-expanded", "false");
    if (restore) el.menuBtn.focus();
  }

  el.menuBtn.addEventListener("click", openMenu);
  el.menuClose.addEventListener("click", () => closeMenu());
  $$(".mobile-nav a", el.menu).forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });
  mobileQuery.addEventListener("change", (e) => { if (!e.matches) closeMenu(false); });

  /* ---------------- modal open class / scroll lock ---------------- */
  // CSS: body.modal-open / body.menu-open

  /* ---------------- reveals ---------------- */

  const revealSelector = [
    ".sec-head", ".manifesto", ".about-copy", ".record", ".focus-line",
    ".cv-side", ".cv-main", ".archive-head", ".honor-list", ".viewer",
    ".skills-grid", ".process", ".contact-title", ".contact-grid", ".site-foot",
    ".project-stage", ".project-body", ".resume-preview-intro", ".resume-sheet"
  ].join(",");

  function initReveals() {
    const nodes = $$(revealSelector);
    nodes.forEach((node) => node.classList.add("reveal"));
    if (reduced) {
      nodes.forEach((node) => node.classList.add("in"));
      $$(".hero .reveal").forEach((node) => node.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    nodes.forEach((node) => io.observe(node));
    $$(".hero .reveal").forEach((node) => io.observe(node));
  }

  /* ---------------- counters ---------------- */

  function animateCounter(node) {
    const target = Number(node.dataset.count || 0);
    if (reduced) { node.textContent = String(target); return; }
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const value = Math.round(target * (1 - Math.pow(1 - p, 3)));
      node.textContent = String(value);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = $$(".record-num[data-count]");
    counters.forEach((node) => { node.textContent = reduced ? node.dataset.count : "0"; });
    if (reduced) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach((node) => io.observe(node));
  }

  /* ---------------- scroll / nav ---------------- */

  let ticking = false;

  function updateScroll() {
    ticking = false;
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    el.scrollBar.style.width = max > 0 ? `${Math.min(100, (top / max) * 100)}%` : "0%";
    const hero = document.getElementById("home");
    if (hero && !reduced) {
      const hp = Math.min(1, Math.max(0, top / Math.max(1, hero.offsetHeight)));
      const small = window.innerWidth <= 620;
      hero.style.setProperty("--hero-copy-lift", `${(hp * (small ? 10 : 22)).toFixed(2)}px`);
      hero.style.setProperty("--hero-portrait-lift", `${(-hp * (small ? 8 : 22)).toFixed(2)}px`);
    }
    const sections = $$("main section[id]");
    const probe = top + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 72) + 96;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.offsetTop <= probe) current = section;
    });
    if (max > 0 && top >= max - 4) current = sections[sections.length - 1];
    if (!current) return;
    const href = `#${current.id}`;
    el.navLinks.forEach((link) => {
      const active = link.getAttribute("href") === href;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    el.sideLinks.forEach((link) => {
      const active = link.getAttribute("href") === href;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    const sideIndex = el.sideLinks.findIndex((link) => link.classList.contains("active"));
    if (el.sideDock && sideIndex >= 0) {
      const spread = 148;
      const angle = -spread / 2 + (sideIndex / (el.sideLinks.length - 1)) * spread;
      el.sideDock.style.setProperty("--side-angle", `${angle.toFixed(1)}deg`);
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScroll);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------- clock ---------------- */

  function tickClock() {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const value = `HKT ${fmt.format(new Date())}`;
    if (el.clock) el.clock.textContent = value;
    if (el.contactClock) el.contactClock.textContent = value;
  }

  /* ---------------- copy / toast ---------------- */

  let toastTimer = 0;

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
  }

  function copyEmail() {
    const email = "huangxiaopeng2027@163.com";
    const done = () => showToast(t("copied"));
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try { document.execCommand("copy"); done(); } catch (e) { showToast(email); }
      document.body.removeChild(input);
    }
  }

  el.copy.addEventListener("click", copyEmail);

  /* ---------------- cursor / magnetic ---------------- */

  function initCursor() {
    if (!finePointer || reduced) return;
    document.documentElement.classList.add("has-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      el.cursor.style.left = `${x}px`;
      el.cursor.style.top = `${y}px`;
      el.cursor.classList.remove("is-hidden");
      const view = e.target.closest(".shot, .sheet-item, .viewer-frame");
      const link = e.target.closest("a, button, .honor-item");
      el.cursor.classList.toggle("is-view", Boolean(view));
      el.cursor.classList.toggle("is-link", Boolean(link) && !view);
    }, { passive: true });
    document.addEventListener("pointerleave", () => el.cursor.classList.add("is-hidden"));
    document.addEventListener("pointerenter", () => el.cursor.classList.remove("is-hidden"));
    if (el.cursorLabel) el.cursorLabel.textContent = "VIEW";
  }

  function initMagnetic() {
    if (!finePointer || reduced) return;
    $$(".magnetic").forEach((node) => {
      node.addEventListener("pointermove", (e) => {
        const r = node.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        node.style.transform = `translate(${dx * 7}px, ${dy * 6}px)`;
      });
      node.addEventListener("pointerleave", () => { node.style.transform = ""; });
    });
  }

  function initTilt() {
    if (!finePointer || reduced) return;
    $$(".shot, .viewer-frame").forEach((node) => {
      const limit = node.classList.contains("viewer-frame") ? 1.1 : 2.4;
      node.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = node.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        node.style.transition = "transform .12s linear";
        node.style.transform = `perspective(900px) rotateX(${(-py * limit).toFixed(2)}deg) rotateY(${(px * limit).toFixed(2)}deg)`;
      });
      node.addEventListener("pointerleave", () => {
        node.style.transition = "transform .45s var(--ease)";
        node.style.transform = "";
      });
    });
  }

  function initPortraitParallax() {
    if (!finePointer || reduced) return;
    const hero = $("#home");
    const portrait = $(".portrait");
    if (!hero || !portrait) return;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      portrait.style.transform = `translate(${x * 7}px, ${y * 7}px) rotate(${x * 0.5}deg)`;
    });
    hero.addEventListener("pointerleave", () => { portrait.style.transform = ""; });
  }

  /* ---------------- preloader ---------------- */

  let loaded = false;

  function finishLoading() {
    if (loaded) return;
    loaded = true;
    document.documentElement.classList.add("ready");
    if (el.pre) {
      el.pre.classList.add("is-done");
      $$(".hero .reveal").forEach((node) => node.classList.add("in"));
      window.setTimeout(() => { if (el.pre && el.pre.parentNode) el.pre.remove(); }, 1200);
    }
  }

  function startPreloader() {
    if (reduced) { finishLoading(); return; }
    let n = 0;
    const timer = setInterval(() => {
      n += Math.ceil((100 - n) / 7) + 1;
      if (n >= 100) {
        n = 100;
        if (el.preCount) el.preCount.textContent = "100";
        clearInterval(timer);
        setTimeout(finishLoading, 280);
      } else if (el.preCount) {
        el.preCount.textContent = pad2(n);
      }
    }, 52);
    setTimeout(() => { if (!loaded) { if (el.preCount) el.preCount.textContent = "100"; finishLoading(); } }, 4200);
  }

  /* ---------------- boot ---------------- */

  function boot() {
    applyLanguage();
    tickClock();
    setInterval(tickClock, 1000);
    initReveals();
    initCounters();
    initCursor();
    initMagnetic();
    initTilt();
    initPortraitParallax();
    updateScroll();
    startPreloader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
