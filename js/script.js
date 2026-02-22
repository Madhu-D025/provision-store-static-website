/**
 * FreshMart Provision Store – script.js
 * Vanilla JS: Navbar scroll, Back-to-top, Testimonial Slider,
 * Category Filter, Form Validation, WhatsApp widget, Newsletter
 */

"use strict";

/* ============================================================
   1. DOM Ready Helper
============================================================ */
function ready(fn) {
  if (document.readyState !== "loading") fn();
  else document.addEventListener("DOMContentLoaded", fn);
}

ready(() => {

  /* ============================================================
     2. STICKY NAVBAR ON SCROLL
  ============================================================ */
  const mainNav = document.getElementById("mainNav");

  if (mainNav) {
    const onScroll = () => {
      if (window.scrollY > 60) {
        mainNav.classList.add("scrolled");
      } else {
        mainNav.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Run on load
  }


  /* ============================================================
     3. MOBILE NAVBAR – close on link click
  ============================================================ */
  const navbarCollapse = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");

  if (navbarCollapse) {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }


  /* ============================================================
     4. SMOOTH SCROLLING (anchor links)
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = mainNav ? mainNav.offsetHeight + 16 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });


  /* ============================================================
     5. BACK TO TOP BUTTON
  ============================================================ */
  const backToTopBtn = document.getElementById("backToTop");

  if (backToTopBtn) {
    const toggleBtn = () => {
      backToTopBtn.classList.toggle("visible", window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleBtn, { passive: true });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }


  /* ============================================================
     6. TESTIMONIALS SLIDER (no external library)
  ============================================================ */
  const slider     = document.getElementById("testimonialSlider");
  const slides     = slider ? slider.querySelectorAll(".testimonial-slide") : [];
  const dots       = document.querySelectorAll(".slider-dot");
  const prevBtn    = document.getElementById("sliderPrev");
  const nextBtn    = document.getElementById("sliderNext");
  let   current    = 0;
  let   autoTimer  = null;

  function showSlide(index) {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");
  }

  function startAuto() {
    autoTimer = setInterval(() => showSlide(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  if (slides.length) {
    if (prevBtn) prevBtn.addEventListener("click", () => { showSlide(current - 1); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { showSlide(current + 1); resetAuto(); });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(parseInt(dot.dataset.index, 10));
        resetAuto();
      });
    });

    // Pause on hover
    if (slider) {
      slider.addEventListener("mouseenter", () => clearInterval(autoTimer));
      slider.addEventListener("mouseleave", startAuto);
    }

    startAuto();
  }


  /* ============================================================
     7. CATEGORY FILTER (Products Page)
  ============================================================ */
  const filterItems   = document.querySelectorAll(".filter-item[data-cat]");
  const productCards  = document.querySelectorAll(".product-item[data-cat]");
  const resultCount   = document.getElementById("resultCount");
  const noResults     = document.getElementById("noResults");

  function filterProducts(cat) {
    let count = 0;
    productCards.forEach((card) => {
      const match = cat === "all" || card.dataset.cat === cat;
      card.closest(".product-col")
        ? (card.closest(".product-col").style.display = match ? "" : "none")
        : (card.style.display = match ? "" : "none");
      if (match) count++;
    });

    if (resultCount) resultCount.textContent = count;
    if (noResults) noResults.style.display = count === 0 ? "block" : "none";
  }

  if (filterItems.length) {
    filterItems.forEach((item) => {
      item.addEventListener("click", () => {
        filterItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
        filterProducts(item.dataset.cat);
      });
    });

    // Auto-apply category from URL ?category=...
    const urlCat = new URLSearchParams(window.location.search).get("category");
    if (urlCat) {
      const target = document.querySelector(`.filter-item[data-cat="${urlCat}"]`);
      if (target) { target.classList.add("active"); filterProducts(urlCat); }
    }
  }


  /* ============================================================
     8. SIDEBAR COLLAPSE TOGGLE (mobile filter sidebar)
  ============================================================ */
  const sidebarHeaders = document.querySelectorAll(".sidebar-card-header[data-bs-toggle='collapse']");
  sidebarHeaders.forEach((hdr) => {
    hdr.addEventListener("click", () => hdr.classList.toggle("collapsed"));
  });


  /* ============================================================
     9. CONTACT FORM VALIDATION
  ============================================================ */
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      // Success feedback
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const originalHTML = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending…';

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Sent Successfully!';
        submitBtn.classList.add("btn-success-state");

        setTimeout(() => {
          contactForm.reset();
          contactForm.classList.remove("was-validated");
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
          submitBtn.classList.remove("btn-success-state");
        }, 3000);
      }, 1800);
    });
  }


  /* ============================================================
     10. NEWSLETTER FORM
  ============================================================ */
  const newsletterForm = document.querySelector(".newsletter-form");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input[type='email']");
      const btn   = newsletterForm.querySelector("button[type='submit']");

      if (!input.value || !input.checkValidity()) {
        input.classList.add("is-invalid");
        setTimeout(() => input.classList.remove("is-invalid"), 2500);
        return;
      }

      const orig = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-check-lg"></i> Subscribed!';

      setTimeout(() => {
        btn.disabled  = false;
        btn.innerHTML = orig;
        input.value   = "";
      }, 3000);
    });
  }


  /* ============================================================
     11. ADD TO CART – visual feedback
  ============================================================ */
  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const icon = btn.querySelector("i");
      icon.className = "bi bi-check-lg";
      btn.style.background = "var(--amber)";
      setTimeout(() => {
        icon.className = "bi bi-cart-plus";
        btn.style.background = "";
      }, 1500);
    });
  });


  /* ============================================================
     12. CURRENT YEAR IN FOOTER
  ============================================================ */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ============================================================
     13. INTERSECTION OBSERVER – reveal on scroll
  ============================================================ */
  const revealTargets = document.querySelectorAll(
    ".category-card, .product-card, .why-card, .contact-info-card, .offer-card, .team-card"
  );

  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity  = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el, i) => {
      el.style.opacity   = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = `opacity .5s ease ${(i % 4) * 0.1}s, transform .5s ease ${(i % 4) * 0.1}s`;
      observer.observe(el);
    });
  }

}); // END ready()