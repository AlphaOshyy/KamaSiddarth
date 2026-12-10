(function () {
  "use strict";
  root.classList.add("js");
  const root = document.documentElement;
  const progress = document.querySelector(".scroll-progress span");
  const menuButton = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("open");
    mobileNav.inert = true;
  }

  menuButton.addEventListener("click", function () {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("open", open);
    mobileNav.inert = !open;
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      const modal = document.getElementById("video-modal");
      if (modal.open) modal.close();
    }
  });

  let scrollQueued = false;
  function updateScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(function () {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
      scrollQueued = false;
    });
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    document.querySelectorAll(".reveal").forEach(function (element) {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  const modal = document.getElementById("video-modal");
  const frame = modal.querySelector("iframe");
  const fallback = modal.querySelector(".modal-fallback");
  let lastTrigger = null;

  document.querySelectorAll("[data-video]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (!modal.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastTrigger = link;
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(link.dataset.video) + "?autoplay=1&rel=0";
      fallback.href = link.href;
      modal.showModal();
    });
  });

  document.getElementById("close-modal").addEventListener("click", function () {
    modal.close();
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) modal.close();
  });

  modal.addEventListener("close", function () {
    frame.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  });

  if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const visual = document.querySelector("[data-parallax]");
    visual.addEventListener("pointermove", function (event) {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = "perspective(1100px) rotateY(" + (x * 2.2) + "deg) rotateX(" + (y * -2.2) + "deg)";
    });
    visual.addEventListener("pointerleave", function () {
      visual.style.transform = "";
    });
  }
})();