const roles = [
  "MERN Stack Developer",
  "Full-Stack Developer",
  "C++ Tutor",
  "Freelancer",
];

const PROJECT_DETAILS = {
  ecommerce: {
    category: "Commerce • Full-Stack",
    title: "Full-Stack E-Commerce Platform",
    image: "./assets/ecommerce.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    live: "https://major-project-1-1-wpcw.onrender.com/",
    source: "https://github.com/priyanka857/Major-Project-1.git",
    problem:
      "Small retail businesses need a responsive storefront backed by real server-side product, cart, and order handling rather than static brochure pages.",
    architecture: [
      "Component-driven React UI designed for smooth mobile and desktop shopping flows.",
      "Node.js and Express.js REST APIs handling catalog reads and server-side logic.",
      "MongoDB schemas providing persistent product and cart data management.",
    ],
    outcome:
      "Shipped live on Render with open-source code on GitHub, demonstrating complete end-to-end MERN integration.",
  },
  social: {
    category: "Social App • Full-Stack",
    title: "Social Media Platform",
    image: "./assets/Socialmedia.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    live: "https://socialmedia-frontend-jkwq.onrender.com/",
    source: "https://github.com/priyanka857/Major-Project-2",
    problem:
      "Interactive social applications demand seamless coordination across authentication, profiles, dynamic content feeds, and persistent data storage.",
    architecture: [
      "React frontend structured around user profiles, content feeds, and interactive views.",
      "Node.js and Express.js REST APIs managing authenticated user requests.",
      "MongoDB collections modeling user identity and feed relationships.",
    ],
    outcome:
      "Deployed live on Render with clean frontend-to-backend integration and full source code available on GitHub.",
  },
  ddos: {
    category: "AI Security • Published Research",
    title: "DDoS Attack Detection App",
    image: "./assets/Ddos.png",
    tags: ["Python", "CNN", "LSTM", "Streamlit"],
    live: "https://ddos-project-9ssg.onrender.com",
    source: "https://github.com/priyanka857/DDos-Project",
    problem:
      "IoT networks face distributed denial-of-service floods that exhaust constrained endpoints and require intelligent, automated deep-learning detection.",
    architecture: [
      "Deep ensemble pipeline combining CNN spatial extraction with LSTM sequential modeling.",
      "Interactive Streamlit web interface enabling transparent visual inspection and inference.",
      "Backed by published IoT security research carrying ISBN 978-93-90084-81-4.",
    ],
    outcome:
      "Published as Deep Ensemble IoT Security Research (ISBN: 978-93-90084-81-4) and deployed live on Render.",
  },
  gotrip: {
    category: "Booking Platform • MERN",
    title: "GoTrip / Car Booking System",
    image: "./assets/Car.png",
    tags: ["MERN Stack", "Authentication", "REST API"],
    live: "https://carfsd1.onrender.com/",
    source: "https://github.com/priyanka857/CarFSD.git",
    problem:
      "Manual car bookings lead to fragmented scheduling, poor fleet visibility, and slow workflows across customers and administrators.",
    architecture: [
      "Full-stack MERN separation linking a responsive React client with Express/Node.js APIs.",
      "Authentication-protected routes separating customer bookings from admin controls.",
      "Structured MongoDB persistence backing vehicle inventory and reservation records.",
    ],
    outcome:
      "Shipped as a live MERN booking application streamlining authentication, fleet management, and reservation workflows.",
  },
};

const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

/* =============================
   Role Typer
============================= */
const typer = document.getElementById("typer");
let roleIndex = 0;
let charIndex = 1;
let deleting = false;

function typeRole() {
  if (!typer) return;
  const current = roles[roleIndex % roles.length];
  typer.textContent = current.slice(0, charIndex) || "\u00A0";

  if (!deleting && charIndex <= current.length) {
    charIndex += 1;
    setTimeout(typeRole, 88);
    return;
  }
  if (!deleting && charIndex > current.length) {
    deleting = true;
    charIndex = current.length;
    setTimeout(typeRole, 1250);
    return;
  }
  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeRole, 44);
    return;
  }
  deleting = false;
  roleIndex += 1;
  setTimeout(typeRole, 340);
}

if (motionAllowed) {
  typeRole();
} else if (typer) {
  typer.textContent = roles[0];
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* =============================
   Navbar, Scroll Progress & Active Dot
============================= */
const navbarEl = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("mainNavbar");
const progressFill = document.getElementById("scrollProgress");
const sections = [...document.querySelectorAll("main section[id]")];

function closeMobileMenu() {
  if (navbarCollapse?.classList.contains("show") && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
  }
}

navLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

document.addEventListener("click", (event) => {
  const isOpen = navbarCollapse?.classList.contains("show");
  if (isOpen && !event.target.closest(".navbar")) {
    closeMobileMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 992) closeMobileMenu();
  updateScrollUI();
});

function updateScrollUI(scrollY = window.scrollY) {
  if (navbarEl) {
    navbarEl.classList.toggle("is-scrolled", scrollY > 12);
  }
  if (progressFill) {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const ratio = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    progressFill.style.transform = `scaleX(${ratio})`;
  }
  const current = sections.find((sec) => {
    const rect = sec.getBoundingClientRect();
    return rect.top <= 140 && rect.bottom >= 140;
  });
  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      Boolean(current && link.getAttribute("href") === `#${current.id}`)
    );
  });
}

/* =============================
   Lenis Smooth Scroll
============================= */
let lenis = null;

if (window.Lenis && motionAllowed) {
  lenis = new window.Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  document.documentElement.classList.add("lenis-active");

  lenis.on("scroll", (e) => {
    updateScrollUI(e.scroll);
    if (window.ScrollTrigger) window.ScrollTrigger.update();
  });

  if (window.gsap) {
    window.gsap.ticker.add((time) => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const loop = (t) => {
      lenis.raf(t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      closeMobileMenu();
      lenis.scrollTo(target, { offset: href === "#home" ? 0 : -80 });
    });
  });
} else {
  window.addEventListener("scroll", () => updateScrollUI(), { passive: true });
}

updateScrollUI();

/* =============================
   Section-by-Section GSAP Choreography
============================= */
if (motionAllowed && window.gsap && window.ScrollTrigger) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Navbar slide down on load
  gsap.from(".navbar", {
    y: -30,
    opacity: 0,
    duration: 0.72,
    ease: "power3.out",
    clearProps: "transform",
  });

  // Hero left text lines stagger upward (y: 40 -> 0, 0.1s gap)
  gsap.from(".hero-stagger", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.1,
    clearProps: "transform",
  });

  // Hero right portrait slides in from right (x: 40 -> 0, scale: 0.95 -> 1)
  gsap.from(".profile-stage", {
    x: 40,
    scale: 0.95,
    opacity: 0,
    duration: 0.92,
    ease: "power3.out",
    delay: 0.22,
    clearProps: "transform",
  });

  // 3 Hero stat count-up animations (10+, 01, 8.5)
  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = parseFloat(el.dataset.target || "0");
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const pad = parseInt(el.dataset.pad || "0", 10);
    const state = { val: 0 };

    gsap.to(state, {
      val: target,
      duration: 1.45,
      delay: 0.4,
      ease: "power2.out",
      onUpdate: () => {
        let formatted =
          decimals > 0 ? state.val.toFixed(decimals) : String(Math.round(state.val));
        if (pad > 0) formatted = formatted.padStart(pad, "0");
        el.textContent = `${formatted}${suffix}`;
      },
    });
  });

  // About photo from left & story from right
  gsap.from("#about .about-photo-col", {
    x: -50,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#about", start: "top 82%", once: true },
  });
  gsap.from("#about .about-text", {
    x: 50,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#about", start: "top 82%", once: true },
  });

  // 2-Column Experience & Education timeline staggering upward
  gsap.from(".timeline-col", {
    y: 35,
    opacity: 0,
    duration: 0.78,
    stagger: 0.14,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: ".timeline-block", start: "top 84%", once: true },
  });

  // Skills cards + proficiency bars
  gsap.from(".skill-card", {
    y: 30,
    opacity: 0,
    duration: 0.62,
    stagger: 0.06,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: ".skill-grid",
      start: "top 84%",
      once: true,
      onEnter: () => {
        document.querySelectorAll(".skill-card").forEach((c) => c.classList.add("revealed"));
      },
    },
  });

  // Services stagger
  gsap.from(".service-card", {
    y: 32,
    opacity: 0,
    duration: 0.68,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#services .row", start: "top 84%", once: true },
  });

  // Selected Projects bottom-to-top stagger wave (y: 45 -> 0)
  gsap.from(".project-card", {
    y: 45,
    opacity: 0,
    duration: 0.78,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: ".project-grid", start: "top 84%", once: true },
  });

  // Proof of Work Research Spotlight
  gsap.from(".research-border-wrap", {
    y: 36,
    opacity: 0,
    duration: 0.82,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#certifications", start: "top 82%", once: true },
  });

  // Left-to-right domino stagger (0.1s, 0.2s, 0.3s) for Credentials
  document.querySelectorAll(".cert-domino-card").forEach((card, index) => {
    gsap.from(card, {
      y: 34,
      opacity: 0,
      duration: 0.7,
      delay: (index + 1) * 0.1,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: ".cert-domino-row", start: "top 85%", once: true },
    });
  });

  // Contact left from left, right form from right
  gsap.from(".contact-left-col", {
    x: -35,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#contact", start: "top 84%", once: true },
  });
  gsap.from(".contact-right-col", {
    x: 35,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: "#contact", start: "top 84%", once: true },
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
} else {
  document.querySelectorAll(".skill-card").forEach((c) => c.classList.add("revealed"));
}

/* =============================
   3D Perspective Pointer-Tilt & Aqua Spotlight (max 6deg)
============================= */
if (motionAllowed && finePointer) {
  const bindTilt = (el, maxDeg = 6) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tilt-x", `${(nx * maxDeg * 2).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(-ny * maxDeg * 2).toFixed(2)}deg`);
      el.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
      el.style.removeProperty("--glow-x");
      el.style.removeProperty("--glow-y");
    });
  };

  const heroCard = document.querySelector(".profile-card");
  if (heroCard) bindTilt(heroCard, 5);

  document.querySelectorAll(".project-card").forEach((card) => bindTilt(card, 6));
}

/* =============================
   Architecture Deep-Dive Modal
============================= */
const modal = document.getElementById("archModal");
const modalPanel = modal?.querySelector(".arch-modal-panel");
const modalCloseBtn = document.getElementById("archModalClose");
let lastModalTrigger = null;

function openModal(projectKey, triggerEl) {
  const info = PROJECT_DETAILS[projectKey];
  if (!info || !modal) return;

  lastModalTrigger = triggerEl || document.activeElement;
  document.getElementById("archModalCategory").textContent = info.category;
  document.getElementById("archModalTitle").textContent = info.title;
  const img = document.getElementById("archModalImg");
  img.src = info.image;
  img.alt = `${info.title} screenshot`;

  const tagsEl = document.getElementById("archModalTags");
  tagsEl.innerHTML = info.tags
    .map((t) => `<span class="project-tag">${t}</span>`)
    .join("");

  document.getElementById("archModalProblem").textContent = info.problem;
  document.getElementById("archModalArch").innerHTML = info.architecture
    .map((line) => `<li>${line}</li>`)
    .join("");
  document.getElementById("archModalOutcome").textContent = info.outcome;
  document.getElementById("archModalLive").href = info.live;
  document.getElementById("archModalSource").href = info.source;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  lenis?.stop();

  if (motionAllowed && window.gsap && modalPanel) {
    window.gsap.fromTo(
      modalPanel,
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.34, ease: "power3.out" }
    );
  }
  setTimeout(() => modalCloseBtn?.focus(), 40);
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  lenis?.start();
  lastModalTrigger?.focus?.();
}

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".project-actions a")) return;
    openModal(card.dataset.project, card);
  });
  card.addEventListener("keydown", (event) => {
    if (event.target === card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openModal(card.dataset.project, card);
    }
  });
});

modalCloseBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

/* =============================
   One-Click Copy Email Button
============================= */
const copyBtn = document.getElementById("copyEmailBtn");
const copyState = document.getElementById("copyEmailState");

copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.email || "priyankasuresh857@gmail.com";
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copyBtn.classList.add("is-copied");
    if (copyState) {
      copyState.innerHTML = 'Copied &#10003;';
    }
    setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      if (copyState) {
        copyState.innerHTML = '<i class="bi bi-copy" aria-hidden="true"></i> Copy';
      }
    }, 2400);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* =============================
   Contact Form Handling
============================= */
const contactForm = document.querySelector(".contact-form");
const formStatus = contactForm?.querySelector(".form-status");
const formSubmitBtn = contactForm?.querySelector('button[type="submit"]');

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (formStatus) {
    formStatus.textContent = "";
    formStatus.classList.remove("is-error", "is-success");
  }
  if (formSubmitBtn) formSubmitBtn.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      contactForm.reset();
      if (formStatus) {
        formStatus.textContent =
          "Thanks! Your message has been sent — I'll get back to you soon.";
        formStatus.classList.add("is-success");
      }
    } else {
      throw new Error("Form submission failed");
    }
  } catch {
    if (formStatus) {
      formStatus.textContent =
        "Something went wrong sending that. Please email priyankasuresh857@gmail.com directly.";
      formStatus.classList.add("is-error");
    }
  } finally {
    if (formSubmitBtn) formSubmitBtn.disabled = false;
  }
});
