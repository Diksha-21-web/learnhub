/* =========================================================
   LearnHub – JavaScript
   ========================================================= */
"use strict";

/* ---------- Course data ---------- */
const COURSES = [
  {
    id: 1,
    title: "HTML & CSS Fundamentals",
    category: "Programming",
    icon: "🌐",
    thumb: "thumb-programming",
    level: "Beginner",
    duration: "6 weeks",
    lessons: 24,
    description: "Build modern, responsive web pages from scratch using semantic HTML5 and CSS3, Flexbox and Grid."
  },
  {
    id: 2,
    title: "JavaScript for Beginners",
    category: "Programming",
    icon: "⚡",
    thumb: "thumb-programming",
    level: "Beginner",
    duration: "8 weeks",
    lessons: 32,
    description: "Learn variables, functions, DOM manipulation and events to bring your websites to life."
  },
  {
    id: 3,
    title: "UI/UX Design Essentials",
    category: "Design",
    icon: "🎨",
    thumb: "thumb-design",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 20,
    description: "Master user research, wireframing, prototyping and visual design principles for great products."
  },
  {
    id: 4,
    title: "Graphic Design with Canva & Figma",
    category: "Design",
    icon: "🖌️",
    thumb: "thumb-design",
    level: "Intermediate",
    duration: "4 weeks",
    lessons: 16,
    description: "Create stunning logos, posters and social media graphics using free, industry-popular tools."
  },
  {
    id: 5,
    title: "Python for Data Science",
    category: "Data Science",
    icon: "🐍",
    thumb: "thumb-data",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 40,
    description: "Analyse and visualise data with Python, Pandas and Matplotlib through real-world projects."
  },
  {
    id: 6,
    title: "Introduction to Machine Learning",
    category: "Data Science",
    icon: "🤖",
    thumb: "thumb-data",
    level: "Advanced",
    duration: "12 weeks",
    lessons: 44,
    description: "Understand core ML concepts, train your first models and evaluate their performance."
  },
  {
    id: 7,
    title: "Digital Marketing Basics",
    category: "Business",
    icon: "📈",
    thumb: "thumb-business",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 18,
    description: "Learn SEO, social media, email marketing and analytics to grow any brand online."
  },
  {
    id: 8,
    title: "Entrepreneurship & Startups",
    category: "Business",
    icon: "💡",
    thumb: "thumb-business",
    level: "Intermediate",
    duration: "6 weeks",
    lessons: 22,
    description: "Turn ideas into businesses: validation, business models, funding and launching your startup."
  }
];

/* ---------- DOM references ---------- */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const header = $("#header");
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");
const navLinks = $$(".nav-link");
const courseGrid = $("#courseGrid");
const searchInput = $("#searchInput");
const filterButtons = $$(".filter-btn");
const resultsCount = $("#resultsCount");
const noResults = $("#noResults");
const resetBtn = $("#resetFilters");
const backToTop = $("#backToTop");

/* ---------- State ---------- */
let activeCategory = "all";
let searchTerm = "";

/* ---------- Helpers ---------- */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* =========================================================
   COURSES: render, search, filter
   ========================================================= */
function createCourseCard(course, index) {
  return `
    <article class="course-card" style="animation-delay:${index * 70}ms">
      <div class="card-thumb ${course.thumb}" aria-hidden="true">${course.icon}</div>
      <div class="card-body">
        <span class="card-category">${escapeHTML(course.category)}</span>
        <h3>${escapeHTML(course.title)}</h3>
        <p>${escapeHTML(course.description)}</p>
        <div class="card-meta">
          <span>⏱ ${escapeHTML(course.duration)}</span>
          <span>📖 ${course.lessons} lessons</span>
        </div>
        <div class="card-footer">
          <span class="level">${escapeHTML(course.level)}</span>
          <button class="card-btn" type="button" data-course="${course.id}">Enroll →</button>
        </div>
      </div>
    </article>`;
}

function getFilteredCourses() {
  const term = searchTerm.trim().toLowerCase();
  return COURSES.filter((course) => {
    const matchesCategory = activeCategory === "all" || course.category === activeCategory;
    const haystack = `${course.title} ${course.description} ${course.category} ${course.level}`.toLowerCase();
    const matchesSearch = !term || haystack.includes(term);
    return matchesCategory && matchesSearch;
  });
}

function renderCourses() {
  const list = getFilteredCourses();
  courseGrid.innerHTML = list.map(createCourseCard).join("");

  const count = list.length;
  resultsCount.textContent = `Showing ${count} course${count === 1 ? "" : "s"}`;
  noResults.hidden = count !== 0;
}

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  renderCourses();
}

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCourses();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setCategory(btn.dataset.category));
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchTerm = "";
  setCategory("all");
});

// "Enroll" demo behaviour (event delegation)
courseGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".card-btn");
  if (!btn) return;
  const course = COURSES.find((c) => c.id === Number(btn.dataset.course));
  if (course) {
    btn.textContent = "✓ Enrolled";
    btn.disabled = true;
    btn.style.background = "#16a34a";
  }
});

// Footer category links jump to the courses section and apply a filter
$$("[data-jump]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.jump));
});

/* =========================================================
   NAVIGATION
   ========================================================= */
function closeMenu() {
  navMenu.classList.remove("open");
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after clicking a link
$$("#navMenu a").forEach((link) => link.addEventListener("click", closeMenu));

// Close on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// Header shadow + back-to-top visibility
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  backToTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Highlight active nav link based on the section in view
const sections = ["home", "courses", "about", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => navObserver.observe(section));
}

/* =========================================================
   SCROLL REVEAL + COUNTERS
   ========================================================= */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString() + (target === 12000 ? "+" : "");
  }
  requestAnimationFrame(tick);
}

$$(".section-head, .about-grid > *, .contact-grid > *, .toolbar").forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));
} else {
  // Fallback for very old browsers
  $$(".reveal").forEach((el) => el.classList.add("visible"));
  $$("[data-count]").forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString()));
}

/* =========================================================
   CONTACT FORM VALIDATION
   ========================================================= */
const contactForm = $("#contactForm");
const formSuccess = $("#formSuccess");
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name(value) {
    if (!value) return "Please enter your name.";
    if (value.length < 2) return "Name must be at least 2 characters.";
    if (!/^[\p{L}\s'.-]+$/u.test(value)) return "Name can only contain letters and spaces.";
    return "";
  },
  email(value) {
    if (!value) return "Please enter your email address.";
    if (!EMAIL_REGEX.test(value)) return "Please enter a valid email (e.g. jane@example.com).";
    return "";
  },
  subject(value) {
    if (!value) return "Please enter a subject.";
    if (value.length < 3) return "Subject must be at least 3 characters.";
    return "";
  },
  message(value) {
    if (!value) return "Please write a message.";
    if (value.length < 10) return `Message must be at least 10 characters (${value.length}/10).`;
    return "";
  }
};

function validateField(field) {
  const value = field.value.trim();
  const error = validators[field.name](value);
  const group = field.closest(".form-group");
  $(`#${field.name}Error`).textContent = error;
  group.classList.toggle("invalid", Boolean(error));
  group.classList.toggle("valid", !error);
  return !error;
}

const formFields = $$("input, textarea", contactForm);

formFields.forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    formSuccess.hidden = true;
    // Re-validate live only after the field has been flagged once
    if (field.closest(".form-group").classList.contains("invalid")) validateField(field);
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = formFields.map(validateField);
  const allValid = results.every(Boolean);

  if (allValid) {
    formSuccess.hidden = false;
    contactForm.reset();
    formFields.forEach((f) => f.closest(".form-group").classList.remove("valid", "invalid"));
  } else {
    formSuccess.hidden = true;
    const firstInvalid = formFields.find((f) => f.closest(".form-group").classList.contains("invalid"));
    if (firstInvalid) firstInvalid.focus();
  }
});

/* =========================================================
   NEWSLETTER (footer)
   ========================================================= */
const newsletterForm = $("#newsletterForm");
const newsletterEmail = $("#newsletterEmail");
const newsletterMsg = $("#newsletterMsg");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = newsletterEmail.value.trim();
  if (!EMAIL_REGEX.test(value)) {
    newsletterMsg.textContent = "Please enter a valid email.";
    newsletterMsg.className = "newsletter-msg err";
    return;
  }
  newsletterMsg.textContent = "Thanks for subscribing! 🎉";
  newsletterMsg.className = "newsletter-msg ok";
  newsletterForm.reset();
});

/* =========================================================
   INIT
   ========================================================= */
$("#year").textContent = new Date().getFullYear();
renderCourses();
