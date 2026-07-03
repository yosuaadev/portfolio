/**
 * Portfolio Website - Main JavaScript
 * Pure vanilla JS, no dependencies
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Initialize all modules
  initNavigation();
  initSmoothScroll();
  initScrollAnimations();
  initParallax();
  initContactForm();
  initBackToTop();
});

/* ===== Navigation ===== */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");

  // Scroll behavior for nav
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    // Add scrolled class
    if (currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  navToggle?.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    document.body.style.overflow = mobileMenu.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close mobile menu on link click
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      mobileMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ===== Smooth Scroll ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 96; // nav height + padding
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Add stagger delay based on element index within parent
          const siblings = Array.from(
            entry.target.parentElement?.children || [],
          );
          const siblingIndex = siblings.indexOf(entry.target);
          const delay = siblingIndex * 100;

          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ===== Parallax Effect ===== */
function initParallax() {
  const heroImage = document.querySelector(".hero-image");
  if (!heroImage) return;

  // Skip parallax on mobile
  if (window.innerWidth < 768) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImage.style.transform = `translateY(${rate}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });
}

/* ===== Contact Form ===== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", handleFormSubmit);

  // Real-time validation menggunakan atribut name yang baru
  const inputs = form.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => clearError(input));
  });
}

function validateField(field) {
  const value = field.value.trim();
  // Mencari error element berdasarkan atribut name + "Error"
  const errorEl = document.getElementById(`${field.name}Error`);
  let error = "";

  switch (field.name) {
    case "nama_lengkap":
      if (!value) error = "Nama wajib diisi";
      else if (value.length < 2) error = "Nama minimal 2 karakter";
      break;
    case "email_pengirim":
      if (!value) error = "Email wajib diisi";
      else if (!isValidEmail(value)) error = "Format email tidak valid";
      break;
    case "pesan":
      if (!value) error = "Pesan wajib diisi";
      else if (value.length < 10) error = "Pesan minimal 10 karakter";
      break;
  }

  if (error && errorEl) {
    errorEl.textContent = error;
    errorEl.classList.add("show");
    field.style.borderColor = "#ef4444";
    return false;
  }

  return true;
}

function clearError(field) {
  const errorEl = document.getElementById(`${field.name}Error`);
  if (errorEl) {
    errorEl.classList.remove("show");
  }
  field.style.borderColor = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");
  const successMsg = document.getElementById("formSuccess");
  const errorMsg = document.getElementById("formError");

  // Sembunyikan notifikasi sebelumnya
  successMsg.classList.remove("show");
  errorMsg.classList.remove("show");

  // Validasi semua field required
  const inputs = form.querySelectorAll(
    "input[required], textarea[required]",
  );
  let isValid = true;
  inputs.forEach((input) => {
    if (!validateField(input)) isValid = false;
  });

  if (!isValid) return;

  // Aktifkan status loading pada tombol
  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnLoading.style.display = "flex";

  try {
    const serviceID = "service_7z0963n";
    const templateID = "template_9y5e6dc"; //

    // Mengirim data langsung lewat SDK EmailJS
    await emailjs.sendForm(serviceID, templateID, form);

    // Jika berhasil mengirim
    successMsg.classList.add("show");
    form.reset();

    // Re-initialize Lucide icons supaya ikon centang sukses muncul
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  } catch (error) {
    console.error("Form submission error:", error);
    errorMsg.classList.add("show");
  } finally {
    // Kembalikan tombol ke kondisi semula
    submitBtn.disabled = false;
    btnText.style.display = "";
    btnLoading.style.display = "none";
  }
}

function initBackToTop() {
  const backToTop = document.getElementById("backToTop");
  if (!backToTop) return;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* ===== Toast Notification ===== */
function showComingSoon(e) {
  e.preventDefault();
  showToast("Coming soon!");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.querySelector("span").textContent = message;
  toast.classList.remove("hide");
  toast.classList.add("show");

  // Re-initialize Lucide icons for toast
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  setTimeout(() => {
    toast.classList.remove("show");
    toast.classList.add("hide");
  }, 3000);
}
