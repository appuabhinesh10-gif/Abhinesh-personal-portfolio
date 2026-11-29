/* ============================================================================
   ABHINESH.C— VIDEO EDITOR PORTFOLIO
   Vanilla JavaScript Interactions, Project Data & Modal Video Engine
   ============================================================================ */

"use strict";

/* --------------------------------------------------------------------------
   1. PORTFOLIO PROJECTS DATA
   HOW TO REPLACE WITH YOUR OWN VIDEOS & THUMBNAILS:
   - Put your thumbnail images in an `assets/` folder (e.g., "assets/thumb-1.jpg")
     and set `thumbnail: "assets/thumb-1.jpg"`.
   - Put your MP4/WebM files in `assets/` (e.g., "assets/reel-1.mp4") and set
     `videoSrc: "assets/reel-1.mp4"`.
   - When `videoSrc` is empty (""), the modal plays an interactive animated
     cinematic preview canvas so your site still looks complete out of the box!
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "ac-cuts-intro",
    title: "AC CUTS — Brand Intro",
    category: "Motion Graphics",
    client: "AC Cuts",
    duration: "Brand Intro",
    role: "Editor & Motion Designer",
    tools: "After Effects • Premiere Pro",
    description:
      "A short brand introduction showcasing the AC Cuts visual identity and motion design.",
    thumbnail: "assets/ac-cuts-logo.png",
    videoSrc: "assets/abhinesh-motion-reel.mp4",
    palette: ["#e10600", "#f5f3ef", "#080808"]
  },
   {
    id: "Cinematic-reel",
    title: "CINEMATIC REEL — Creator Launch Reel",
    category: "Reels",
    client: "Independent Short",
    duration: "1:01",
    role: "Short-Form Editor & Sound Designer",
    tools: "CapCut • After Effects",
    description:
      "Vertical 16:9 launch reel driven by cinematic cuts, whip-pan match cuts, and kinetic typography engineered for 78% average watch-through.",
    thumbnail: "assets/date.jpg",
    videoSrc: "assets/cinematic-reel.mp4",
    palette: ["#f97316", "#ec4899", "#120a14"]
  },
   {
    id: "Storyboard-reel",
    title: "STORYBOARD REEL — Animated UI Motion Film",
    category: "Documentary Edits",
    client: "creative agency",
    duration: "0:30",
    role: "Motion Designer",
    tools: "After Effects • Premiere Pro",
    description:
      "Sleek 2D-tracked interface reveals, vector morphing transitions, and tactile micro-UI choreography explaining a next-gen AI workspace in 75 seconds.",
    thumbnail: "assets/story.jpg",
    videoSrc: "assets/storytelling.mp4",
    palette: ["#38bdf8", "#8b5cf6", "#07101f"]
  },
  {
    id: "Wedding-fast-cut",
    title: "WEDDING FAST CUT — Cinematic Reel",
    category: "Cinematic Edits",
    client: "Independent Short",
    duration: "wedding",
    role: "Lead Editor & Colorist",
    tools: "Premiere Pro • DaVinci Resolve",
    description:
      "A high-octane nocturnal automotive spec film cut to custom sub-bass sound design, anamorphic flares, and film-emulated teal-and-amber grading.",
    thumbnail: "assets/weddinggirl.png", 
    videoSrc: "assets/wedding-fast-cut.mp4",
    palette: ["#8b5cf6", "#3b82f6", "#0b0d18"]
  },
 
];

/* --------------------------------------------------------------------------
   2. HELPER: CINEMATIC SVG PLACEHOLDER THUMBNAIL GENERATOR
   Creates a crisp, bespoke poster graphic when `project.thumbnail` is empty.
   -------------------------------------------------------------------------- */
function buildPlaceholderPoster(project) {
  const [c1, c2, bg] = project.palette;
  const safeTitle = project.title.split("—")[0].trim();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="${c2}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
        </linearGradient>
        <radialGradient id="orb" cx="72%" cy="32%" r="48%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="600" fill="${bg}"/>
      <rect width="960" height="600" fill="url(#g1)" opacity="0.55"/>
      <circle cx="690" cy="190" r="260" fill="url(#orb)"/>
      <path d="M0 440 Q 260 320 520 420 T 960 360 L 960 600 L 0 600 Z" fill="${c2}" opacity="0.16"/>
      <g stroke="rgba(255,255,255,0.12)" stroke-width="1">
        <line x1="60" y1="0" x2="60" y2="600"/>
        <line x1="900" y1="0" x2="900" y2="600"/>
        <line x1="0" y1="80" x2="960" y2="80"/>
        <line x1="0" y1="520" x2="960" y2="520"/>
      </g>
      <text x="64" y="486" fill="rgba(255,255,255,0.14)" font-family="Arial Black, sans-serif" font-size="88" font-weight="900" letter-spacing="4">${safeTitle}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* --------------------------------------------------------------------------
   3. DOM INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initFooterYear();
  initHeaderAndNav();
  initScrollProgress();
  initLiveTimecode(prefersReducedMotion);
  initRoleRotator(prefersReducedMotion);
  initParallax(prefersReducedMotion);
  initCustomCursor(prefersReducedMotion);
  initPortfolio();
  initScrollReveals(prefersReducedMotion);
  initSkillCounters(prefersReducedMotion);
  initModals(prefersReducedMotion);
  initContactInteractions();
});

/* --------------------------------------------------------------------------
   4. FOOTER YEAR & HEADER / MOBILE NAV
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initHeaderAndNav() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 28);

    // Highlight active section in desktop nav
    let currentId = "";
    const triggerY = window.scrollY + window.innerHeight * 0.35;
    sections.forEach((sec) => {
      if (triggerY >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.slice(1);
      link.classList.toggle("is-active", target === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", closeMenu);
    });
  }
}

/* --------------------------------------------------------------------------
   5. SCROLL PROGRESS BAR
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   6. HERO LIVE TIMECODE & ANIMATED ROLE SWITCHER
   -------------------------------------------------------------------------- */
function initLiveTimecode(reducedMotion) {
  const tcEl = document.getElementById("live-timecode");
  if (!tcEl || reducedMotion) return;

  let frames = 24 * 24;
  setInterval(() => {
    frames = (frames + 1) % (24 * 3600);
    const f = frames % 24;
    const totalSec = Math.floor(frames / 24);
    const s = totalSec % 60;
    const m = Math.floor(totalSec / 60) % 60;
    const h = Math.floor(totalSec / 3600);
    const pad = (n) => String(n).padStart(2, "0");
    tcEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  }, 1000 / 12);
}

function initRoleRotator(reducedMotion) {
  const words = Array.from(document.querySelectorAll(".role-word"));
  if (words.length < 2 || reducedMotion) return;

  let index = 0;
  setInterval(() => {
    const current = words[index];
    const nextIndex = (index + 1) % words.length;
    const next = words[nextIndex];

    current.classList.remove("is-active");
    current.classList.add("is-exiting");
    next.classList.remove("is-exiting");
    next.classList.add("is-active");

    setTimeout(() => {
      current.classList.remove("is-exiting");
    }, 550);

    index = nextIndex;
  }, 2600);
}

/* --------------------------------------------------------------------------
   7. SUBTLE PARALLAX & DESKTOP CUSTOM CURSOR
   -------------------------------------------------------------------------- */
function initParallax(reducedMotion) {
  if (reducedMotion) return;
  const elements = document.querySelectorAll("[data-parallax]");
  if (!elements.length) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    elements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0");
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

function initCustomCursor(reducedMotion) {
  if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    if (!visible) {
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    }
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  const interactiveSelector = "a, button, .project-card, input, select, textarea";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.add("is-hovering");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.remove("is-hovering");
    }
  });

  const renderRing = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(renderRing);
  };
  requestAnimationFrame(renderRing);
}

/* --------------------------------------------------------------------------
   8. PORTFOLIO GALLERY & CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initPortfolio() {
  const grid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!grid) return;

  const renderCards = (category = "all") => {
    const filtered =
      category === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === category);

    grid.innerHTML = "";

    filtered.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Preview ${project.title} (${project.category})`);

      const posterUrl = project.thumbnail || buildPlaceholderPoster(project);

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <img
            class="project-thumb"
            src="${posterUrl}"
            alt="${project.title} thumbnail"
            loading="lazy"
          />
          <div class="project-thumb-overlay">
            <div class="project-top-bar">
              <span class="project-category-pill">${project.category}</span>
              <span class="project-duration">${project.duration}</span>
            </div>
            <span class="project-play-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </span>
          </div>
        </div>
        <div class="project-body">
          <div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-meta-line">${project.client} &bull; ${project.tools}</p>
          </div>
          <span class="project-open-chip">Preview</span>
        </div>
      `;

      const triggerOpen = () => window.openVideoModal(project);
      card.addEventListener("click", triggerOpen);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen();
        }
      });

      grid.appendChild(card);

      // Staggered reveal animation
      setTimeout(() => {
        card.classList.add("is-visible");
      }, idx * 85);
    });
  };

  renderCards("all");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderCards(btn.dataset.filter || "all");
    });
  });
}

/* --------------------------------------------------------------------------
   9. SCROLL REVEAL & SKILL BAR ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveals(reducedMotion) {
  const targets = document.querySelectorAll(".reveal-up");
  if (!targets.length) return;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initSkillCounters(reducedMotion) {
  const cards = document.querySelectorAll("[data-skill-card]");
  if (!cards.length) return;

  const animateCard = (card) => {
    const fill = card.querySelector(".skill-bar-fill");
    const percentEl = card.querySelector(".skill-percent");
    const targetVal = parseInt(percentEl?.dataset.target || "0", 10);

    if (fill) {
      fill.style.width = fill.dataset.width || "0%";
    }

    if (!percentEl) return;
    if (reducedMotion) {
      percentEl.textContent = `${targetVal}%`;
      return;
    }

    const duration = 1000;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      percentEl.textContent = `${Math.round(targetVal * eased)}%`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (reducedMotion || !("IntersectionObserver" in window)) {
    cards.forEach(animateCard);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCard(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* --------------------------------------------------------------------------
   10. MODALS (VIDEO PREVIEW MODAL + HIRE ME MODAL)
   -------------------------------------------------------------------------- */
function initModals(reducedMotion) {
  const videoModal = document.getElementById("video-modal");
  const videoCloseBtn = document.getElementById("video-modal-close");
  const videoPlayer = document.getElementById("modal-video-player");
  const simWrapper = document.getElementById("preview-simulator");
  const simCanvas = document.getElementById("preview-canvas");
  const simPlayBtn = document.getElementById("sim-play-btn");
  const simPlayLabel = document.getElementById("sim-play-label");
  const simFill = document.getElementById("sim-progress-fill");
  const simTimecode = document.getElementById("preview-timecode");
  const bookSimilarBtn = document.getElementById("modal-book-similar");

  const hireModal = document.getElementById("hire-modal");
  const hireCloseBtn = document.getElementById("hire-modal-close");
  const hireOpenBtns = document.querySelectorAll("[data-open-hire]");

  let lastFocused = null;
  let simRaf = null;
  let simPlaying = true;
  let simElapsed = 0;
  let activeProject = null;

  const stopSimulator = () => {
    if (simRaf) {
      cancelAnimationFrame(simRaf);
      simRaf = null;
    }
  };

  const drawSimulatorFrame = (project, t) => {
    if (!simCanvas) return;
    const ctx = simCanvas.getContext("2d");
    const { width: w, height: h } = simCanvas;
    const [c1, c2, bg] = project.palette;

    // Cinematic animated background gradient
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const orbX = w * (0.5 + 0.24 * Math.cos(t * 0.9));
    const orbY = h * (0.48 + 0.2 * Math.sin(t * 1.1));
    const grad = ctx.createRadialGradient(orbX, orbY, 20, orbX, orbY, 420);
    grad.addColorStop(0, c1);
    grad.addColorStop(0.5, `${c2}55`);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Anamorphic light sweep
    const sweepX = ((t * 220) % (w + 400)) - 200;
    const sweepGrad = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, h);
    sweepGrad.addColorStop(0, "transparent");
    sweepGrad.addColorStop(0.5, "rgba(255,255,255,0.09)");
    sweepGrad.addColorStop(1, "transparent");
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(0, 0, w, h);

    // Kinetic letterbox bars
    ctx.fillStyle = "#040406";
    ctx.fillRect(0, 0, w, 44);
    ctx.fillRect(0, h - 44, w, 44);

    // Subtle motion waveform
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    for (let i = 0; i < 36; i++) {
      const barH = 12 + Math.abs(Math.sin(t * 4 + i * 0.45)) * 42;
      ctx.fillRect(w * 0.14 + i * 19, h * 0.72 - barH / 2, 7, barH);
    }

    // Center editorial typography
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.fillText(`${project.category.toUpperCase()} // ${project.client.toUpperCase()}`, w / 2, h * 0.36);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 44px 'Syne', sans-serif";
    ctx.fillText(project.title.split("—")[0].trim(), w / 2, h * 0.47);
  };

  const runSimulatorLoop = (project) => {
    stopSimulator();
    let prev = performance.now();

    const step = (now) => {
      const dt = (now - prev) / 1000;
      prev = now;
      if (simPlaying && !reducedMotion) {
        simElapsed = (simElapsed + dt) % 12;
      }
      drawSimulatorFrame(project, simElapsed);

      if (simFill) {
        simFill.style.width = `${(simElapsed / 12) * 100}%`;
      }
      if (simTimecode) {
        const secs = Math.floor(simElapsed);
        const frames = Math.floor((simElapsed % 1) * 24);
        simTimecode.textContent = `00:00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
      }

      simRaf = requestAnimationFrame(step);
    };

    simRaf = requestAnimationFrame(step);
  };

  window.openVideoModal = (project) => {
    if (!videoModal) return;
    activeProject = project;
    lastFocused = document.activeElement;

    document.getElementById("modal-project-category").textContent = project.category;
    document.getElementById("modal-project-duration").textContent = project.duration;
    document.getElementById("modal-project-title").textContent = project.title;
    document.getElementById("modal-project-desc").textContent = project.description;
    document.getElementById("modal-project-client").textContent = project.client;
    document.getElementById("modal-project-role").textContent = project.role;
    document.getElementById("modal-project-tools").textContent = project.tools;

    if (project.videoSrc) {
      simWrapper.hidden = true;
      stopSimulator();
      videoPlayer.hidden = false;
      videoPlayer.src = project.videoSrc;
      videoPlayer.play().catch(() => {});
    } else {
      videoPlayer.hidden = true;
      videoPlayer.pause();
      videoPlayer.removeAttribute("src");
      simWrapper.hidden = false;
      simPlaying = true;
      simElapsed = 0;
      if (simPlayLabel) simPlayLabel.textContent = "Pause Reel";
      runSimulatorLoop(project);
    }

    videoModal.hidden = false;
    document.body.classList.add("modal-open");
    videoCloseBtn?.focus();
  };

  const closeVideoModal = () => {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    document.body.classList.remove("modal-open");
    stopSimulator();
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute("src");
    }
    lastFocused?.focus();
  };

  simPlayBtn?.addEventListener("click", () => {
    simPlaying = !simPlaying;
    if (simPlayLabel) {
      simPlayLabel.textContent = simPlaying ? "Pause Reel" : "Play Reel";
    }
  });

  videoCloseBtn?.addEventListener("click", closeVideoModal);
  videoModal?.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  // Hire Me Modal
  const openHireModal = (preselectCategory = "") => {
    if (!hireModal) return;
    lastFocused = document.activeElement;
    if (preselectCategory) {
      const select = document.getElementById("project-type");
      if (select) {
        const match = Array.from(select.options).find((opt) =>
          opt.value.toLowerCase().includes(preselectCategory.toLowerCase().split(" ")[0])
        );
        if (match) select.value = match.value;
      }
    }
    hireModal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("client-name")?.focus();
  };

  const closeHireModal = () => {
    if (!hireModal || hireModal.hidden) return;
    hireModal.hidden = true;
    document.body.classList.remove("modal-open");
    lastFocused?.focus();
  };

  hireOpenBtns.forEach((btn) => {
    btn.addEventListener("click", () => openHireModal());
  });

  bookSimilarBtn?.addEventListener("click", () => {
    const cat = activeProject?.category || "";
    closeVideoModal();
    openHireModal(cat);
  });

  hireCloseBtn?.addEventListener("click", closeHireModal);
  hireModal?.addEventListener("click", (e) => {
    if (e.target === hireModal) closeHireModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoModal();
      closeHireModal();
    }
  });
}

/* --------------------------------------------------------------------------
   11. CONTACT ACTIONS, FORM SUBMISSION & TOAST FEEDBACK
   -------------------------------------------------------------------------- */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function initContactInteractions() {
  const copyBtn = document.getElementById("copy-email-btn");
  const hireForm = document.getElementById("hire-form");
  const whatsappSendBtn = document.getElementById("send-whatsapp-btn");

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "YOUR_EMAIL@example.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard!`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  const readFormValues = () => {
    const name = document.getElementById("client-name")?.value.trim() || "";
    const email = document.getElementById("client-email")?.value.trim() || "";
    const type = document.getElementById("project-type")?.value || "Video Editing";
    const brief = document.getElementById("project-brief")?.value.trim() || "";
    return { name, email, type, brief };
  };

  hireForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, type, brief } = readFormValues();
    if (!name || !email || !brief) {
      showToast("Please complete your name, email, and project details.");
      return;
    }

    const subject = encodeURIComponent(`[Project Brief] ${type} — ${name}`);
    const body = encodeURIComponent(
      `Hi Alex,\n\nName: ${name}\nReply Email: ${email}\nProject Type: ${type}\n\nProject Brief:\n${brief}`
    );

    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client with your project brief...");
  });

  whatsappSendBtn?.addEventListener("click", () => {
    const { name, type, brief } = readFormValues();
    if (!name || !brief) {
      showToast("Please enter your name and project details first.");
      return;
    }

    const text = encodeURIComponent(
      `Hi Abhinesh! I'm ${name}. I'd like to book a ${type} project.\n\nDetails: ${brief}`
    );
    window.open(`https://wa.me/YOUR_WHATSAPP_NUMBER?text=${text}`, "_blank", "noopener,noreferrer");
    showToast("Launching WhatsApp chat...");
  });
}
