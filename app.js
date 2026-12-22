/**
 * Jounathan Hany Aziz — Interactive Portfolio Controller
 * Connects projects.js data (bio, studio credits, 14 real video links)
 * to the Program Monitor, About section, Track Grids, NLE Timeline Dock,
 * Screening Room modal, optional SFX, and Brief Builder.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // ================= STATE =================
  let sfxEnabled = false;
  let audioCtx = null;
  let heroPlaying = true;
  let heroChapter = 0; // 0: ADS, 1: DOCS, 2: AI FLOW
  let heroFrame = 0;
  let adFilter = "all"; // all | main | reel
  let aiFilter = "all"; // all | flow | full-ai
  const briefState = {
    audience: "Company / Agency",
    track: "Advertisement",
    pace: "ASAP"
  };

  const CHAPTERS = [
    { label: "TRACK 01 · ADS", subtitle: "Brand Campaigns · Trendy Reels · Color", color: "#fb4b6e", bg1: "#1c0b16", bg2: "#581c3a" },
    { label: "TRACK 02 · DOCS", subtitle: "Historical Movie · Vox Style · Credits", color: "#f59e0b", bg1: "#1b1207", bg2: "#451a03" },
    { label: "TRACK 03 · AI FLOW", subtitle: "Google Flow Motion · Hybrid Cuts", color: "#10d9a3", bg1: "#061918", bg2: "#0f3d3e" }
  ];

  // ================= SAFE SFX (OFF BY DEFAULT) =================
  function playClick(freq) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq || 520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.055);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.065);
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isSafeHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      const parsed = new URL(url.trim(), window.location.href);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  // ================= DOM HYDRATION: PROFILE & ABOUT =================
  const brandEl = document.getElementById("brand-name");
  const heroNameEl = document.getElementById("hero-name");
  const heroRoleEl = document.getElementById("hero-role");
  const heroTagEl = document.getElementById("hero-tagline");
  const yearEl = document.getElementById("year-now");

  if (brandEl) brandEl.textContent = data.profile.brand;
  if (heroNameEl) heroNameEl.textContent = data.profile.name;
  if (heroRoleEl) heroRoleEl.textContent = data.profile.role;
  if (heroTagEl) heroTagEl.textContent = data.profile.tagline;
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (data.about) {
    const aboutHead = document.getElementById("about-headline");
    const aboutBio = document.getElementById("about-bio");
    const creditTitle = document.getElementById("credit-title");
    const creditSub = document.getElementById("credit-subtitle");
    const creditName = document.getElementById("credit-name");
    const creditRole = document.getElementById("credit-role");
    const milestonesEl = document.getElementById("about-milestones");
    const pipelineEl = document.getElementById("pipeline-badges");

    if (aboutHead) aboutHead.textContent = data.about.headline;
    if (aboutBio) {
      aboutBio.replaceChildren();
      data.about.paragraphs.forEach(function (para) {
        aboutBio.appendChild(el("p", "", para));
      });
    }
    if (creditTitle) creditTitle.textContent = data.about.creditTitle;
    if (creditSub) creditSub.textContent = data.about.creditSubtitle;
    if (creditName) creditName.textContent = data.about.creditName;
    if (creditRole) creditRole.textContent = data.about.creditRole;

    if (milestonesEl) {
      milestonesEl.replaceChildren();
      data.about.milestones.forEach(function (m) {
        const card = el("div", "milestone-card");
        card.appendChild(el("span", "milestone-period", m.period));
        card.appendChild(el("h3", "", m.title));
        card.appendChild(el("p", "", m.detail));
        milestonesEl.appendChild(card);
      });
    }

    if (pipelineEl) {
      pipelineEl.replaceChildren();
      data.about.pipelineBadges.forEach(function (badge) {
        pipelineEl.appendChild(el("span", "pipeline-chip", badge));
      });
    }
  }

  // ================= PROJECT CARD FACTORY =================
  function createProjectCard(project) {
    const card = el("article", "project-card");
    card.dataset.accent = project.accent;
    card.dataset.id = project.id;

    const stage = el("div", "card-stage");
    stage.setAttribute("role", "button");
    stage.setAttribute("tabindex", "0");
    stage.setAttribute("aria-label", "Watch " + project.title);

    const frame = el("div", "stage-frame");
    const posterClass = project.posterClass || ("poster-" + project.id);
    const posterArt = el("div", "poster-art " + posterClass);
    const gridOverlay = el("div", "poster-grid");

    frame.appendChild(posterArt);
    frame.appendChild(gridOverlay);

    if (project.cover) {
      function attachCoverEvents(imgEl, targetToHide) {
        imgEl.referrerPolicy = "no-referrer";
        imgEl.addEventListener("error", function () {
          if (project.coverFallback && !imgEl.dataset.fallbackTried) {
            imgEl.dataset.fallbackTried = "1";
            imgEl.src = project.coverFallback;
            return;
          }
          targetToHide.style.display = "none";
        });
      }

      const isPortrait = project.aspect === "9:16" || project.aspect === "3:4";
      if (isPortrait) {
        const bgImg = document.createElement("img");
        bgImg.className = "poster-backdrop";
        bgImg.src = project.cover;
        bgImg.alt = "";
        bgImg.loading = "lazy";
        bgImg.decoding = "async";
        attachCoverEvents(bgImg, bgImg);

        const pFrame = el(
          "div",
          project.aspect === "3:4" ? "portrait-frame portrait-frame-3x4" : "portrait-frame portrait-frame-9x16"
        );
        const fgImg = document.createElement("img");
        fgImg.className = "poster-cover";
        fgImg.src = project.cover;
        fgImg.alt = project.title + " cover";
        fgImg.loading = "lazy";
        fgImg.decoding = "async";
        attachCoverEvents(fgImg, pFrame);

        pFrame.appendChild(fgImg);
        frame.appendChild(bgImg);
        frame.appendChild(pFrame);
      } else {
        const img = document.createElement("img");
        img.className = "poster-cover";
        img.src = project.cover;
        img.alt = project.title + " cover";
        img.loading = "lazy";
        img.decoding = "async";
        attachCoverEvents(img, img);
        frame.appendChild(img);
      }
      frame.appendChild(el("div", "poster-scrim"));
    }

    const topBadges = el("div", "stage-top-badges");
    const isFeatured = project.subTrack === "main";
    const leftLabel = project.badge || project.aspect;
    const leftBadge = el("span", isFeatured ? "stage-pill stage-pill-featured" : "stage-pill", leftLabel);
    const rightBadge = el("span", "stage-pill", project.aspect);
    topBadges.appendChild(leftBadge);
    topBadges.appendChild(rightBadge);

    const playBtn = el("span", "poster-play", "▶");
    playBtn.setAttribute("aria-hidden", "true");

    frame.appendChild(topBadges);
    frame.appendChild(playBtn);
    stage.appendChild(frame);

    const openHandler = function () {
      playClick(640);
      openModal(project);
    };
    stage.addEventListener("click", openHandler);
    stage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    const body = el("div", "card-body");
    const titleRow = el("div", "card-title-row");
    const titleWrap = el("div");
    titleWrap.appendChild(el("h3", "card-title", project.title));
    titleWrap.appendChild(el("p", "card-client", project.client));
    titleRow.appendChild(titleWrap);

    if (project.videoUrl && project.videoUrl.trim()) {
      titleRow.appendChild(el("span", "mono-badge badge-live", "WATCH"));
    }

    const summary = el("p", "card-summary", project.summary);

    const tagsRow = el("div", "tag-row");
    project.tags.forEach(function (t) {
      tagsRow.appendChild(el("span", "tag-chip", t));
    });

    body.appendChild(titleRow);
    body.appendChild(summary);
    body.appendChild(tagsRow);

    card.appendChild(stage);
    card.appendChild(body);
    return card;
  }

  function renderGrids() {
    const adGrid = document.getElementById("advertisement-grid");
    const docGrid = document.getElementById("documentary-grid");
    const aiGrid = document.getElementById("ai-grid");
    const docCount = document.getElementById("doc-count");

    const ads = data.projects.filter(function (p) {
      return p.category === "advertisement" && (adFilter === "all" || p.subTrack === adFilter);
    });
    const docs = data.projects.filter(function (p) { return p.category === "documentary"; });
    const ais = data.projects.filter(function (p) {
      return p.category === "ai" && (aiFilter === "all" || p.subTrack === aiFilter);
    });

    if (docCount) docCount.textContent = docs.length + " Cuts";

    if (adGrid) {
      adGrid.replaceChildren();
      ads.forEach(function (p) { adGrid.appendChild(createProjectCard(p)); });
    }
    if (docGrid) {
      docGrid.replaceChildren();
      docs.forEach(function (p) { docGrid.appendChild(createProjectCard(p)); });
    }
    if (aiGrid) {
      aiGrid.replaceChildren();
      ais.forEach(function (p) { aiGrid.appendChild(createProjectCard(p)); });
    }
  }

  function renderToolkit() {
    const toolsGrid = document.getElementById("tools-grid");
    const socialRow = document.getElementById("social-row");

    if (toolsGrid) {
      toolsGrid.replaceChildren();
      data.tools.forEach(function (tool) {
        const card = el("div", "tool-card");
        const top = el("div", "tool-card-top");
        top.appendChild(el("h3", "", tool.name));
        top.appendChild(el("span", "tool-chip chip-" + tool.accent, tool.tag));
        card.appendChild(top);
        card.appendChild(el("p", "", tool.description));
        toolsGrid.appendChild(card);
      });
    }

    if (socialRow) {
      socialRow.replaceChildren();
      data.profile.socials.forEach(function (s) {
        const link = el("a", "social-link", s.label + " ↗");
        link.href = s.url;
        if (s.url && s.url !== "#") {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        socialRow.appendChild(link);
      });
    }
  }

  renderGrids();
  renderToolkit();

  // ================= FILTER BUTTONS =================
  document.querySelectorAll("[data-ad-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      adFilter = btn.dataset.adFilter;
      playClick(540);
      document.querySelectorAll("[data-ad-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderGrids();
    });
  });

  document.querySelectorAll("[data-ai-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      aiFilter = btn.dataset.aiFilter;
      playClick(560);
      document.querySelectorAll("[data-ai-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderGrids();
    });
  });

  // ================= HERO PROGRAM MONITOR CANVAS =================
  const heroCanvas = document.getElementById("hero-canvas");
  const heroCtx = heroCanvas ? heroCanvas.getContext("2d") : null;
  const tcEl = document.getElementById("hero-timecode");
  const chapterBadgeEl = document.getElementById("chapter-badge");
  const playToggleBtn = document.getElementById("hero-play-btn");

  function formatTimecode(frame) {
    const totalSec = Math.floor(frame / 24);
    const ff = String(frame % 24).padStart(2, "0");
    const ss = String(totalSec % 60).padStart(2, "0");
    const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");
    return "00:" + mm + ":" + ss + ":" + ff;
  }

  function drawHeroFrame() {
    if (!heroCtx || !heroCanvas) return;
    const w = heroCanvas.width;
    const h = heroCanvas.height;
    const ch = CHAPTERS[heroChapter];
    const t = heroFrame / 24;

    const grad = heroCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, ch.bg1);
    grad.addColorStop(1, ch.bg2);
    heroCtx.fillStyle = grad;
    heroCtx.fillRect(0, 0, w, h);

    heroCtx.save();
    if (heroChapter === 0) {
      // ADS: kinetic diagonal bars & pulsing ring
      for (let i = -2; i < 10; i++) {
        const bx = ((i * 140 + t * 180) % (w + 260)) - 140;
        heroCtx.fillStyle = i % 2 === 0 ? "rgba(251, 75, 110, 0.22)" : "rgba(255, 255, 255, 0.07)";
        heroCtx.beginPath();
        heroCtx.moveTo(bx, 0);
        heroCtx.lineTo(bx + 68, 0);
        heroCtx.lineTo(bx - 42, h);
        heroCtx.lineTo(bx - 110, h);
        heroCtx.closePath();
        heroCtx.fill();
      }
      const pulseR = 90 + Math.abs(Math.sin(t * 3.8)) * 48;
      heroCtx.strokeStyle = "rgba(251, 75, 110, 0.85)";
      heroCtx.lineWidth = 5;
      heroCtx.beginPath();
      heroCtx.arc(w / 2, h / 2 - 14, pulseR, 0, Math.PI * 2);
      heroCtx.stroke();
    } else if (heroChapter === 1) {
      // DOCS: warm filmic arcs + frame guide
      for (let i = 0; i < 4; i++) {
        heroCtx.beginPath();
        heroCtx.strokeStyle = "rgba(245, 158, 11, " + (0.18 + i * 0.14) + ")";
        heroCtx.lineWidth = 3;
        for (let x = 0; x <= w; x += 24) {
          const y = h * 0.56 + Math.sin(x * 0.008 + t * (1.2 + i * 0.25) + i) * (42 + i * 16);
          if (x === 0) heroCtx.moveTo(x, y);
          else heroCtx.lineTo(x, y);
        }
        heroCtx.stroke();
      }
      heroCtx.strokeStyle = "rgba(255,255,255,0.14)";
      heroCtx.lineWidth = 2;
      heroCtx.strokeRect(44, 44, w - 88, h - 88);
    } else {
      // AI FLOW: perspective grid + drifting nodes
      heroCtx.strokeStyle = "rgba(16, 217, 163, 0.24)";
      heroCtx.lineWidth = 1.5;
      for (let x = 0; x <= w; x += 64) {
        heroCtx.beginPath();
        heroCtx.moveTo(w / 2 + (x - w / 2) * 0.28, h * 0.45);
        heroCtx.lineTo(x, h);
        heroCtx.stroke();
      }
      for (let r = 0; r < 6; r++) {
        const y = h * 0.48 + ((r * 52 + t * 65) % (h * 0.56));
        heroCtx.beginPath();
        heroCtx.moveTo(0, y);
        heroCtx.lineTo(w, y);
        heroCtx.stroke();
      }
      for (let n = 0; n < 7; n++) {
        const nx = w * 0.2 + ((n * 115 + Math.sin(t + n) * 40) % (w * 0.65));
        const ny = h * 0.24 + Math.cos(t * 1.4 + n * 1.3) * 46;
        heroCtx.fillStyle = "rgba(16, 217, 163, 0.8)";
        heroCtx.beginPath();
        heroCtx.arc(nx, ny, 6 + (n % 3) * 2, 0, Math.PI * 2);
        heroCtx.fill();
      }
    }
    heroCtx.restore();

    const bars = 28;
    const barW = 10;
    const gap = 8;
    const startX = (w - (bars * barW + (bars - 1) * gap)) / 2;
    for (let i = 0; i < bars; i++) {
      const amp = 12 + Math.abs(Math.sin(t * 4.2 + i * 0.45 + heroChapter)) * 44;
      heroCtx.fillStyle = ch.color;
      heroCtx.globalAlpha = 0.72;
      heroCtx.fillRect(startX + i * (barW + gap), h - 98 - amp / 2, barW, amp);
    }
    heroCtx.globalAlpha = 1;

    heroCtx.textAlign = "center";
    heroCtx.fillStyle = "#ffffff";
    heroCtx.font = "800 44px ui-sans-serif, system-ui, sans-serif";
    heroCtx.fillText(
      heroChapter === 0 ? "STOP THE SCROLL" : heroChapter === 1 ? "CUT WITH HEART" : "DIRECT WITH AI",
      w / 2,
      h / 2 - 20
    );
    heroCtx.fillStyle = "rgba(255,255,255,0.78)";
    heroCtx.font = "600 21px ui-monospace, SFMono-Regular, monospace";
    heroCtx.fillText(ch.subtitle, w / 2, h / 2 + 24);

    if (tcEl) tcEl.textContent = formatTimecode(heroFrame);
  }

  function setChapter(idx) {
    heroChapter = idx;
    const ch = CHAPTERS[idx];
    if (chapterBadgeEl) chapterBadgeEl.textContent = ch.label;
    document.querySelectorAll(".chapter-btn").forEach(function (btn, i) {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    drawHeroFrame();
  }

  document.querySelectorAll(".chapter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      playClick(480 + Number(btn.dataset.chapter) * 80);
      setChapter(Number(btn.dataset.chapter));
    });
  });

  if (playToggleBtn) {
    playToggleBtn.addEventListener("click", function () {
      heroPlaying = !heroPlaying;
      playToggleBtn.textContent = heroPlaying ? "Pause" : "Play";
      playToggleBtn.setAttribute("aria-pressed", String(heroPlaying));
      playClick(heroPlaying ? 600 : 340);
    });
  }

  let lastTick = 0;
  function tickHero(now) {
    if (heroPlaying && now - lastTick >= 41) {
      heroFrame += 1;
      lastTick = now;
      if (heroFrame % 240 === 0) {
        setChapter((heroChapter + 1) % CHAPTERS.length);
      } else {
        drawHeroFrame();
      }
    }
    requestAnimationFrame(tickHero);
  }
  drawHeroFrame();
  requestAnimationFrame(tickHero);

  // ================= NLE TIMELINE SCROLL SYNC =================
  const playheadEl = document.getElementById("nle-playhead");
  const navIds = ["hero", "about", "advertisement", "documentary", "ai-work", "contact"];
  const navLinks = document.querySelectorAll(".nle-clip");

  function updateTimelinePlayhead() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    if (playheadEl) playheadEl.style.left = (progress * 98.5).toFixed(2) + "%";

    let activeId = "hero";
    navIds.forEach(function (id) {
      const sec = document.getElementById(id);
      if (sec) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) activeId = id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });
  }

  window.addEventListener("scroll", updateTimelinePlayhead, { passive: true });
  window.addEventListener("resize", updateTimelinePlayhead);
  updateTimelinePlayhead();

  // ================= SCREENING ROOM MODAL =================
  const modal = document.getElementById("video-modal");
  const modalPlayer = document.getElementById("modal-player");
  const modalTitle = document.getElementById("modal-title");
  const modalCat = document.getElementById("modal-category");
  const modalClient = document.getElementById("modal-client");
  const modalDuration = document.getElementById("modal-duration");
  const modalRole = document.getElementById("modal-role");
  const modalSummary = document.getElementById("modal-summary");
  const modalStoryNote = document.getElementById("modal-story-note");
  const modalTools = document.getElementById("modal-tools");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOpenLink = document.getElementById("modal-open-link");

  function openModal(item) {
    if (!modal || !modalPlayer) return;
    modalTitle.textContent = item.title;
    modalCat.textContent = (item.badge || item.category).toUpperCase();
    modalClient.textContent = item.client || "Portfolio Feature";
    modalDuration.textContent = item.aspect ? item.aspect + " · " + (item.duration || "") : (item.duration || "—");
    modalRole.textContent = item.role || "Editor & Colorist";
    modalSummary.textContent = item.summary || "";
    modalStoryNote.textContent = item.storyNote || "";

    if (modalOpenLink) {
      if (isSafeHttpUrl(item.videoUrl)) {
        modalOpenLink.href = item.videoUrl.trim();
        modalOpenLink.hidden = false;
      } else {
        modalOpenLink.href = "#";
        modalOpenLink.hidden = true;
      }
    }

    modalTools.replaceChildren();
    (item.tools || []).forEach(function (toolName) {
      modalTools.appendChild(el("span", "mono-badge", toolName));
    });

    modalPlayer.replaceChildren();
    const embed = window.parseVideoEmbed(item.videoUrl);
    if (embed.type === "iframe") {
      const iframe = document.createElement("iframe");
      iframe.src = embed.src;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.title = item.title;
      modalPlayer.appendChild(iframe);
    } else if (embed.type === "video") {
      const video = document.createElement("video");
      video.src = embed.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      modalPlayer.appendChild(video);
    } else if (embed.type === "external") {
      const card = el("div", "external-watch-box");
      if (item.cover) {
        card.style.backgroundImage = 'url("' + item.cover.split('"').join("") + '")';
      }
      card.appendChild(el("span", "mono-badge", "HOSTED ON FACEBOOK"));
      card.appendChild(
        el(
          "p",
          "",
          "Facebook videos restrict inline embedding in some browsers. Click below to watch \"" +
            item.title +
            "\" directly on Facebook."
        )
      );
      const watchLink = el("a", "btn btn-primary", "Watch on Facebook ↗");
      watchLink.href = embed.src;
      watchLink.target = "_blank";
      watchLink.rel = "noopener noreferrer";
      card.appendChild(watchLink);
      modalPlayer.appendChild(card);
    } else {
      const box = el("div", "placeholder-box");
      box.appendChild(el("span", "mono-badge", "READY FOR VIDEO LINK"));
      box.appendChild(
        el(
          "p",
          "",
          "Paste your YouTube, Vimeo, Google Drive, or MP4 link into projects.js for \"" +
            item.title +
            "\" to play it right here."
        )
      );
      modalPlayer.appendChild(box);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || !modalPlayer) return;
    modal.hidden = true;
    modalPlayer.replaceChildren();
    document.body.style.overflow = "";
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  const showreelBtn = document.getElementById("watch-showreel-btn");
  if (showreelBtn) {
    showreelBtn.addEventListener("click", function () {
      playClick(660);
      openModal({
        title: data.profile.showreelTitle,
        category: "FEATURED CUT",
        badge: "MAIN · LATEST",
        client: data.profile.name,
        duration: data.profile.showreelDuration,
        aspect: "16:9",
        role: "Editor & Colorist",
        summary: "My lead recent advertisement cut showcasing sharp brand pacing, rhythm, and DaVinci Resolve color finishing.",
        storyNote: "Swap showreelUrl inside projects.js anytime if you cut a dedicated montage showreel later.",
        tools: ["Premiere Pro", "DaVinci Resolve"],
        videoUrl: data.profile.showreelUrl
      });
    });
  }

  // ================= BRIEF BUILDER =================
  const briefOutput = document.getElementById("brief-output");
  const copyBtn = document.getElementById("copy-brief-btn");
  const emailBtn = document.getElementById("email-brief-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  function updateBrief() {
    const msg =
      "Hey Jounathan! I'm reaching out as a " +
      briefState.audience +
      " looking for help with a " +
      briefState.track +
      " project. Our ideal timeline is " +
      briefState.pace +
      ". Would love to share footage references and discuss rates & availability!";

    if (briefOutput) briefOutput.value = msg;
    if (emailBtn) {
      const subject = encodeURIComponent(briefState.track + " Edit Inquiry — " + briefState.audience);
      const body = encodeURIComponent(msg);
      emailBtn.href = "mailto:" + data.profile.email + "?subject=" + subject + "&body=" + body;
    }
  }

  document.querySelectorAll(".pill-group").forEach(function (group) {
    const field = group.dataset.briefField;
    group.querySelectorAll(".pill-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        briefState[field] = btn.dataset.value;
        playClick(500);
        group.querySelectorAll(".pill-opt").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        updateBrief();
      });
    });
  });

  if (copyBtn && briefOutput) {
    copyBtn.addEventListener("click", function () {
      playClick(700);
      const text = briefOutput.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            if (copyFeedback) copyFeedback.textContent = "Copied! Ready to paste in an email or DM.";
          },
          function () {
            briefOutput.select();
            if (copyFeedback) copyFeedback.textContent = "Selected — press Ctrl+C / Cmd+C to copy.";
          }
        );
      } else {
        briefOutput.select();
        if (copyFeedback) copyFeedback.textContent = "Selected — press Ctrl+C / Cmd+C to copy.";
      }
    });
  }

  updateBrief();

  // ================= SFX & THEME TOGGLES =================
  const sfxBtn = document.getElementById("sfx-toggle");
  const sfxLabel = document.getElementById("sfx-label");
  if (sfxBtn && sfxLabel) {
    sfxBtn.addEventListener("click", function () {
      sfxEnabled = !sfxEnabled;
      sfxBtn.setAttribute("aria-pressed", String(sfxEnabled));
      sfxLabel.textContent = sfxEnabled ? "SFX On" : "SFX Off";
      if (sfxEnabled) playClick(620);
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  if (themeBtn && themeLabel) {
    themeBtn.addEventListener("click", function () {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      themeLabel.textContent = next === "light" ? "Dark" : "Light";
      playClick(460);
    });
  }
})();
