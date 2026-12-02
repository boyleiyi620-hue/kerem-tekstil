/* Kerem Tekstil — interactions */
(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Sticky header state
  ------------------------------------------------------------------ */
  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  /* ------------------------------------------------------------------
     Mobile menu
  ------------------------------------------------------------------ */
  const menuToggle = document.querySelector("#menuToggle");
  const mobileMenu = document.querySelector("#mobileMenu");

  const closeMenu = () => {
    if (!mobileMenu.classList.contains("is-open")) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
    document.body.style.overflow = "";
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
      return;
    }
    mobileMenu.hidden = false;
    mobileMenu.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Menüyü kapat");
    document.body.style.overflow = "hidden";
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  /* ------------------------------------------------------------------
     Scroll spy
  ------------------------------------------------------------------ */
  const navLinks = [...document.querySelectorAll(".nav a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${entry.target.id}`) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
  ------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------
     Gallery slider
  ------------------------------------------------------------------ */
  const track = document.querySelector("#galleryTrack");
  const prevButton = document.querySelector("#prev");
  const nextButton = document.querySelector("#next");
  const galleryItems = [...document.querySelectorAll(".gallery-item")];

  const stepSize = () => {
    const item = galleryItems[0];
    if (!item) return track.clientWidth * 0.8;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return item.getBoundingClientRect().width + gap;
  };

  const updateGalleryButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevButton.disabled = track.scrollLeft <= 2;
    nextButton.disabled = track.scrollLeft >= maxScroll - 2;
  };

  prevButton.addEventListener("click", () => {
    track.scrollBy({ left: -stepSize(), behavior: reduceMotion ? "auto" : "smooth" });
  });

  nextButton.addEventListener("click", () => {
    track.scrollBy({ left: stepSize(), behavior: reduceMotion ? "auto" : "smooth" });
  });

  let scrollTick;
  track.addEventListener(
    "scroll",
    () => {
      window.clearTimeout(scrollTick);
      scrollTick = window.setTimeout(updateGalleryButtons, 80);
    },
    { passive: true }
  );
  window.addEventListener("resize", updateGalleryButtons);
  updateGalleryButtons();

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextButton.click();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevButton.click();
    }
  });

  /* ------------------------------------------------------------------
     Lightbox
  ------------------------------------------------------------------ */
  const lightbox = document.querySelector("#lightbox");
  const lightboxImg = document.querySelector("#lightboxImg");
  const lightboxCaption = document.querySelector("#lightboxCaption");
  const lightboxClose = document.querySelector("#lightboxClose");
  const lightboxPrev = document.querySelector("#lightboxPrev");
  const lightboxNext = document.querySelector("#lightboxNext");
  const openers = [...document.querySelectorAll(".gallery-open")];
  let currentIndex = 0;

  const showSlide = (index) => {
    currentIndex = (index + openers.length) % openers.length;
    const opener = openers[currentIndex];
    const img = opener.querySelector("img");
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = `${String(currentIndex + 1).padStart(2, "0")} — ${opener.dataset.caption}`;
  };

  const openLightbox = (index) => {
    showSlide(index);
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (typeof lightbox.close === "function") {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
    document.body.style.overflow = "";
    document.body.classList.remove("lightbox-open");
  };

  openers.forEach((opener, index) => {
    opener.addEventListener("click", () => openLightbox(index));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showSlide(currentIndex - 1));
  lightboxNext.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") showSlide(currentIndex + 1);
    if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
  });

  lightbox.addEventListener("cancel", () => {
    document.body.style.overflow = "";
    document.body.classList.remove("lightbox-open");
  });

  lightbox.addEventListener("close", () => {
    document.body.style.overflow = "";
    document.body.classList.remove("lightbox-open");
  });

  /* ------------------------------------------------------------------
     Escape closes the mobile menu
  ------------------------------------------------------------------ */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
})();
