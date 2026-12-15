(function () {
  "use strict";

  const root = document.documentElement;
  const progress = document.querySelector(".scroll-progress span");
  const menuButton = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const modal = document.getElementById("video-modal");
  const frame = modal ? modal.querySelector("iframe") : null;
  const fallback = modal ? modal.querySelector(".modal-fallback") : null;
  const reducedMotion = Boolean(
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  function closeMenu() {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("open");
    mobileNav.inert = true;
  }

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", function () {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("open", open);
      mobileNav.inert = !open;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeMenu();
    if (modal && modal.open && typeof modal.close === "function") {
      modal.close();
    }
  });

  let scrollQueued = false;
  function updateScroll() {
    if (!progress || scrollQueued) return;
    scrollQueued = true;

    window.requestAnimationFrame(function () {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
      scrollQueued = false;
    });
  }

  if (progress) {
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    updateScroll();
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  let lastTrigger = null;
  if (modal && frame) {
    document.querySelectorAll("[data-video]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (
          typeof modal.showModal !== "function" ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) return;

        event.preventDefault();
        lastTrigger = link;
        frame.src = "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(link.dataset.video) + "?autoplay=1&rel=0";
        if (fallback) fallback.href = link.href;
        modal.showModal();
      });
    });

    const closeButton = document.getElementById("close-modal");
    if (closeButton) {
      closeButton.addEventListener("click", function () {
        if (typeof modal.close === "function") modal.close();
      });
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal && typeof modal.close === "function") {
        modal.close();
      }
    });

    modal.addEventListener("close", function () {
      frame.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  if (
    !reducedMotion &&
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    const visual = document.querySelector("[data-parallax]");
    if (visual) {
      visual.addEventListener("pointermove", function (event) {
        const rect = visual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        visual.style.transform =
          "perspective(1100px) rotateY(" + (x * 2.2) +
          "deg) rotateX(" + (y * -2.2) + "deg)";
      });

      visual.addEventListener("pointerleave", function () {
        visual.style.transform = "";
      });
    }
  }

  // Enable animated reveal styles only after the page scripts initialise.
  // If JavaScript fails, the CSS default keeps all content visible.
  root.classList.add("js");
})();
