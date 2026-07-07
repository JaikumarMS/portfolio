/* ===========================================================
   JAIKUMAR M — PORTFOLIO SCRIPT
   Vanilla JS: theme persistence, scroll progress, reveal-on-scroll,
   animated skill bars & counters, typing animation, cursor glow,
   mobile menu, scroll-to-top, UI-only contact form.
   =========================================================== */

(function () {
  "use strict";

  /* ---------- Loader ---------- */
  window.addEventListener("load", function () {
    var loader = document.getElementById("loader");
    setTimeout(function () {
      loader.classList.add("hide");
    }, 500);
  });

  /* ---------- Theme (dark/light) with localStorage ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var savedTheme = localStorage.getItem("jk-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var initialTheme = savedTheme || (prefersDark ? "dark" : "dark"); // default dark for this brand
  root.setAttribute("data-theme", initialTheme);

  themeToggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("jk-theme", next);
  });

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById("hamburger");
  var mobileMenu = document.getElementById("mobileMenu");
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("open");
  });
  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      mobileMenu.classList.remove("open");
    });
  });

  /* ---------- Scroll progress bar ---------- */
  var scrollProgress = document.getElementById("scrollProgress");
  function updateScrollProgress() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + "%";
  }

  /* ---------- Scroll-to-top button ---------- */
  var scrollTopBtn = document.getElementById("scrollTop");
  function updateScrollTopBtn() {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }
  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", function () {
    updateScrollProgress();
    updateScrollTopBtn();
  });
  updateScrollProgress();
  updateScrollTopBtn();

  /* ---------- Cursor glow (desktop only) ---------- */
  var cursorGlow = document.getElementById("cursorGlow");
  var isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (!isTouch) {
    document.addEventListener("mousemove", function (e) {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
    document.addEventListener("mouseleave", function () {
      cursorGlow.style.opacity = "0";
    });
  }

  /* ---------- Typing animation (hero role line) ---------- */
  var roles = [
    "Software Development Engineer",
    "Java Developer",
    "Automation Test Engineer"
  ];
  var typedEl = document.getElementById("typedRole");
  var roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    var current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  var revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- Animated skill bars ---------- */
  var skillsGrid = document.getElementById("skillsGrid");
  var barsAnimated = false;
  function animateSkillBars() {
    if (barsAnimated) return;
    barsAnimated = true;
    document.querySelectorAll(".skill-bar-fill").forEach(function (bar) {
      var width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    });
    document.querySelectorAll(".skill-item-top span[data-val]").forEach(function (label) {
      var target = parseInt(label.getAttribute("data-val"), 10);
      var current = 0;
      var step = Math.max(1, Math.round(target / 40));
      var timer = setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        label.textContent = current + "%";
      }, 20);
    });
  }
  if (skillsGrid) {
    var skillObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateSkillBars();
            skillObserver.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    skillObserver.observe(skillsGrid);
  }

  /* ---------- Animated counters (project metrics) ---------- */
  var counters = document.querySelectorAll("[data-counter]");
  var countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-counter"), 10);
      var current = 0;
      var step = Math.max(1, Math.round(target / 40));
      var timer = setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current;
      }, 25);
    });
  }
  if (counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    counterObserver.observe(counters[0].closest(".pc-metrics"));
  }

  /* ---------- Contact form (UI only) ---------- */
  var contactForm = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formNote.textContent = "Thanks! This demo form doesn't send yet — please email jaikumar99008@gmail.com directly.";
    formNote.style.color = "var(--pass)";
    contactForm.reset();
  });

  /* ---------- Active nav link highlighting ---------- */
  var sections = document.querySelectorAll("section, header.hero");
  var navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");
  var navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.getAttribute("id");
        if (!id) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.style.color = "";
            if (link.getAttribute("href") === "#" + id) {
              link.style.color = "var(--accent)";
            }
          });
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach(function (s) {
    navObserver.observe(s);
  });
})();
