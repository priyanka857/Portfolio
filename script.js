const roles = [
  "MERN Stack Developer",
  "Full-Stack Developer",
  "C++ Tutor",
  "Freelancer",
];

const typer = document.getElementById("typer");
let roleIndex = 0;
let charIndex = 1;
let deleting = false;

function typeRole() {
  if (!typer) return;

  const currentRole = roles[roleIndex % roles.length];
  typer.textContent = currentRole.slice(0, charIndex) || "\u00A0";

  if (!deleting && charIndex <= currentRole.length) {
    charIndex += 1;
    setTimeout(typeRole, 95);
    return;
  }

  if (!deleting && charIndex > currentRole.length) {
    deleting = true;
    charIndex = currentRole.length;
    setTimeout(typeRole, 1250);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeRole, 45);
    return;
  }

  deleting = false;
  roleIndex += 1;
  setTimeout(typeRole, 360);
}

const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (motionAllowed) {
  typeRole();
} else if (typer) {
  typer.textContent = roles[0];
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Keep AOS safely initialized only when GSAP ScrollTrigger is unavailable
const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);
if (window.AOS && !hasGSAP) {
  AOS.init({
    duration: motionAllowed ? 650 : 0,
    once: true,
    easing: "ease-out-cubic",
    offset: 80,
    disable: !motionAllowed,
  });
} else if (hasGSAP) {
  // Neutralize AOS initial hidden states so GSAP owns scroll reveals cleanly
  document.querySelectorAll("[data-aos]").forEach((el) => {
    el.removeAttribute("data-aos");
    el.removeAttribute("data-aos-delay");
  });
}

const navbarEl = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("mainNavbar");
const progressFillEl = document.getElementById("scrollProgress");

function closeMobileMenu() {
  if (navbarCollapse?.classList.contains("show") && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Close the mobile menu on outside click/tap
document.addEventListener("click", (event) => {
  const isOpen = navbarCollapse?.classList.contains("show");
  const clickedInsideNavbar = event.target.closest(".navbar");
  if (isOpen && !clickedInsideNavbar) {
    closeMobileMenu();
  }
});

// Compact + shadow navbar once the page is scrolled
function updateNavbarScrollState(scrollY = window.scrollY) {
  if (!navbarEl) return;
  navbarEl.classList.toggle("is-scrolled", scrollY > 12);

  if (progressFillEl) {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const ratio = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    progressFillEl.style.transform = `scaleX(${ratio})`;
  }
}

// Reset a stuck-open mobile menu when resizing back to desktop width
window.addEventListener("resize", () => {
  if (window.innerWidth >= 992) {
    closeMobileMenu();
  }
  updateNavbarScrollState();
});

const sections = [...document.querySelectorAll("main section[id]")];

function setActiveNavLink() {
  const current = sections.find((section) => {
    const box = section.getBoundingClientRect();
    return box.top <= 130 && box.bottom >= 130;
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      Boolean(current && link.getAttribute("href") === `#${current.id}`)
    );
  });
}

/* =============================
   Lenis Smooth Scrolling
============================= */
let lenis = null;

if (window.Lenis && motionAllowed) {
  lenis = new window.Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  document.documentElement.classList.add("lenis-active");

  lenis.on("scroll", (e) => {
    updateNavbarScrollState(e.scroll);
    setActiveNavLink();
    if (window.ScrollTrigger) {
      window.ScrollTrigger.update();
    }
  });

  if (window.gsap) {
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    };
    window.requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      closeMobileMenu();
      lenis.scrollTo(target, { offset: href === "#home" ? 0 : -82 });
    });
  });
} else {
  window.addEventListener(
    "scroll",
    () => {
      updateNavbarScrollState();
      setActiveNavLink();
    },
    { passive: true }
  );
}

updateNavbarScrollState();
setActiveNavLink();

/* =============================
   Minimal Dot Cursor
============================= */
if (finePointer && motionAllowed) {
  const cursorDot = document.createElement("span");
  cursorDot.className = "cursor-dot";

  document.body.append(cursorDot);
  document.body.classList.add("custom-cursor-enabled");

  window.addEventListener(
    "pointermove",
    (event) => {
      cursorDot.style.left = `${event.clientX}px`;
      cursorDot.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );

  const interactiveElements = document.querySelectorAll(
    "a, button, input, textarea, select, .project-card, .skill-card, .service-card, .journey-card, .info-panel, .btn"
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("pointerenter", () => {
      document.body.classList.add("cursor-hover");
    });

    element.addEventListener("pointerleave", () => {
      document.body.classList.remove("cursor-hover");
    });
  });

  window.addEventListener("pointerdown", () => {
    document.body.classList.add("cursor-click");
  });

  window.addEventListener("pointerup", () => {
    document.body.classList.remove("cursor-click");
  });

  window.addEventListener("blur", () => {
    document.body.classList.remove("cursor-hover", "cursor-click");
  });
}

/* =============================
   GSAP ScrollTrigger Choreography
============================= */
if (motionAllowed && hasGSAP) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Cinematic Hero entrance
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-section .eyebrow", { y: 18, opacity: 0, duration: 0.65 })
    .from(".hero-section h1", { y: 26, opacity: 0, duration: 0.78 }, "-=0.42")
    .from(".hero-copy", { y: 20, opacity: 0, duration: 0.65 }, "-=0.46")
    .from(".hero-actions .btn", { y: 16, opacity: 0, duration: 0.52, stagger: 0.08 }, "-=0.4")
    .from(".hero-stats div", { y: 18, opacity: 0, duration: 0.55, stagger: 0.09 }, "-=0.35")
    .from(".profile-stage", { scale: 0.94, opacity: 0, duration: 0.85, ease: "power2.out" }, 0.14);

  // Subtle parallax drift on hero floating badges
  gsap.to(".panel-top", {
    yPercent: -28,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });
  gsap.to(".panel-bottom", {
    yPercent: 24,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });

  // About section reveal
  gsap.from("#about .about-photo, #about .about-text", {
    y: 34,
    opacity: 0,
    duration: 0.8,
    stagger: 0.14,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: "#about",
      start: "top 82%",
      once: true,
    },
  });

  // Experience & Education cards stagger
  gsap.from(".journey-card", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.11,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: ".journey-subsection",
      start: "top 85%",
      once: true,
    },
  });

  // Skills stagger + animated proficiency bars
  gsap.from(".skill-card", {
    y: 28,
    opacity: 0,
    duration: 0.62,
    stagger: 0.07,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: ".skill-grid",
      start: "top 84%",
      once: true,
      onEnter: () => {
        document.querySelectorAll(".skill-card").forEach((card) => {
          card.classList.add("revealed");
        });
      },
    },
  });

  gsap.from(".tech-marquee", {
    y: 20,
    opacity: 0,
    duration: 0.68,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".tech-marquee",
      start: "top 90%",
      once: true,
    },
  });

  // Services stagger
  gsap.from(".service-card", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.11,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: "#services .row",
      start: "top 84%",
      once: true,
    },
  });

  // Project cards stagger
  gsap.from(".project-card", {
    y: 36,
    opacity: 0,
    duration: 0.75,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: ".project-grid",
      start: "top 84%",
      once: true,
    },
  });

  gsap.from(".mini-projects .mini-list a", {
    y: 16,
    opacity: 0,
    duration: 0.45,
    stagger: 0.06,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: ".mini-projects",
      start: "top 88%",
      once: true,
    },
  });

  // Proof of work / Research Publication cards stagger
  gsap.from(".info-panel", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.14,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: "#certifications .row",
      start: "top 84%",
      once: true,
    },
  });

  // Contact reveal
  gsap.from("#contact .col-lg-5, #contact .col-lg-7", {
    y: 28,
    opacity: 0,
    duration: 0.75,
    stagger: 0.12,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: "#contact",
      start: "top 84%",
      once: true,
    },
  });

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });
} else {
  // Ensure skill bars fill cleanly when reduced motion or no GSAP
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.classList.add("revealed");
  });
}

/* =============================
   3D Hover-Tilt & Glowing Border Tracking
============================= */
if (motionAllowed && finePointer) {
  const tiltTargets = document.querySelectorAll(
    ".project-card, .skill-card, .service-card, .journey-card, .info-panel"
  );

  tiltTargets.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const maxTilt = card.classList.contains("project-card") ? 8 : 5;
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * maxTilt;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -maxTilt;

      card.style.setProperty("--tilt-x", `${x.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${y.toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--glow-x");
      card.style.removeProperty("--glow-y");
    });
  });

  // Subtle magnetic button hover + ripple click
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.14}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.removeProperty("transform");
    });

    button.addEventListener("click", (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      ripple.style.setProperty("--x", `${event.clientX - rect.left}px`);
      ripple.style.setProperty("--y", `${event.clientY - rect.top}px`);
      button.appendChild(ripple);

      ripple.addEventListener("animationend", () => ripple.remove(), {
        once: true,
      });
    });
  });
}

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

  if (formSubmitBtn) {
    formSubmitBtn.disabled = true;
  }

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
    if (formSubmitBtn) {
      formSubmitBtn.disabled = false;
    }
  }
});
