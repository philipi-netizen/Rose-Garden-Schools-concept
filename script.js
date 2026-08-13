// =========================================================
// ROSE GARDEN PRIVATE SCHOOLS
// Main JavaScript
// =========================================================


// =========================
// 1. MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}


// Close mobile menu when clicking a normal navigation link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar?.classList.remove("active");

    menuToggle?.setAttribute("aria-expanded", "false");
  });
});


// =========================
// 2. SUBJECT TABS
// =========================

const subjectTabs = document.querySelectorAll(".subject-tab");

const primarySubjects = document.querySelector(".primary-subjects");
const secondarySubjects = document.querySelector(".secondary-subjects");

subjectTabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    subjectTabs.forEach((item) => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    const level = tab.dataset.level;

    if (level === "primary") {

      primarySubjects?.classList.remove("hidden");
      secondarySubjects?.classList.add("hidden");

    }

    if (level === "secondary") {

      secondarySubjects?.classList.remove("hidden");
      primarySubjects?.classList.add("hidden");

    }

  });

});


// =========================
// 3. RESULTS YEAR FILTER
// =========================

const yearButtons = document.querySelectorAll(".year");

const resultData = {

  2026: {
    candidates: "—",
    passes: "—",
    passRate: "—",
    achievements: "—"
  },

  2025: {
    candidates: "—",
    passes: "—",
    passRate: "—",
    achievements: "—"
  },

  2024: {
    candidates: "64",
    passes: "49",
    passRate: "76.56%",
    achievements: "—"
  },

  2023: {
    candidates: "—",
    passes: "—",
    passRate: "—",
    achievements: "—"
  }

};


const statElements = document.querySelectorAll(".stat strong");


function updateResults(year) {

  const data = resultData[year];

  if (!data) return;

  if (statElements[0]) {
    statElements[0].textContent = data.candidates;
  }

  if (statElements[1]) {
    statElements[1].textContent = data.passes;
  }

  if (statElements[2]) {
    statElements[2].textContent = data.passRate;
  }

  if (statElements[3]) {
    statElements[3].textContent = data.achievements;
  }

}


yearButtons.forEach((button) => {

  button.addEventListener("click", () => {

    yearButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedYear = button.textContent.trim();

    updateResults(selectedYear);

  });

});


// Load default year

updateResults("2026");


// =========================
// 4. HEADER SCROLL EFFECT
// =========================

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {

  if (!header) return;

  if (window.scrollY > 50) {

    header.classList.add("scrolled");

  } else {

    header.classList.remove("scrolled");

  }

});


// =========================
// 5. DROPDOWN MOBILE CONTROL
// =========================

const dropdown = document.querySelector(".dropdown");
const dropdownLink = dropdown?.querySelector(":scope > a");

if (dropdown && dropdownLink) {

  dropdownLink.addEventListener("click", (event) => {

    if (window.innerWidth <= 768) {

      event.preventDefault();

      dropdown.classList.toggle("open");

    }

  });

}


// =========================
// 6. CLOSE MENU ON RESIZE
// =========================

window.addEventListener("resize", () => {

  if (window.innerWidth > 768) {

    navbar?.classList.remove("active");

    menuToggle?.setAttribute("aria-expanded", "false");

    dropdown?.classList.remove("open");

  }

});


// =========================
// 7. SMOOTH INTERNAL LINKS
// =========================

const internalLinks = document.querySelectorAll(
  'a[href^="#"]'
);

internalLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    const headerHeight = header?.offsetHeight || 0;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });

  });

});


// =========================
// 8. SIMPLE SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
  ".section-heading, .value-card, .academic-card, " +
  ".subject-card, .result-card, .feature-card, " +
  ".news-card, .latest-result-card, .info-card, " +
  ".life-grid article, .timeline-item"
);


const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealElements.forEach((element) => {

  element.classList.add("reveal");

  revealObserver.observe(element);

});


// =========================
// 9. WHATSAPP BUTTONS
// =========================

const whatsappButtons = document.querySelectorAll(
  ".btn-whatsapp"
);


// Replace this number with the verified school number

const schoolWhatsApp = "265999283345";


whatsappButtons.forEach((button) => {

  button.addEventListener("click", (event) => {

    event.preventDefault();

    const message =
      "Hello Rose Garden Private Schools, I would like to make an enquiry.";

    const whatsappURL =
      `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

  });

});


// =========================
// 10. CURRENT YEAR
// =========================

const footerYear = document.querySelector(
  ".footer-bottom p"
);

if (footerYear) {

  const currentYear = new Date().getFullYear();

  footerYear.innerHTML =
    `© ${currentYear} Rose Garden Private Schools. ` +
    `All rights reserved.`;

}


// =========================
// 11. PAGE LOADED
// =========================

document.addEventListener("DOMContentLoaded", () => {

  console.log(
    "Rose Garden Private Schools website loaded successfully."
  );

});