// ============================================
// GITHUB COPILOT DEV DAYS - JAVASCRIPT
// ============================================

// DOM Elements
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const registerBtn = document.getElementById("registerBtn");
const learnMoreBtn = document.getElementById("learnMoreBtn");
const registerForm = document.getElementById("registerForm");

// ============================================
// HAMBURGER MENU FUNCTIONALITY
// ============================================
hamburger?.addEventListener("click", () => {
  navMenu?.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Close menu when a nav link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu?.classList.remove("active");
    hamburger?.classList.remove("active");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-container")) {
    navMenu?.classList.remove("active");
    hamburger?.classList.remove("active");
  }
});

// ============================================
// BUTTON INTERACTIONS
// ============================================
registerBtn?.addEventListener("click", () => {
  const registerSection = document.getElementById("register");
  registerSection?.scrollIntoView({ behavior: "smooth" });
});

learnMoreBtn?.addEventListener("click", () => {
  const aboutSection = document.getElementById("about");
  aboutSection?.scrollIntoView({ behavior: "smooth" });
});

// ============================================
// FORM SUBMISSION
// ============================================
registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(registerForm);
  const name =
    formData.get("name") ||
    registerForm.querySelector('input[type="text"]')?.value;
  const email =
    formData.get("email") ||
    registerForm.querySelector('input[type="email"]')?.value;
  const level = registerForm.querySelector("select")?.value;

  if (name && email && level) {
    // Success message
    showSuccessMessage(
      "Successfully registered! Check your email for event details.",
    );
    registerForm.reset();

    // Log the data (in a real app, this would be sent to a server)
    console.log({
      name,
      email,
      experienceLevel: level,
      registeredAt: new Date().toLocaleString(),
    });
  }
});

// ============================================
// SUCCESS MESSAGE NOTIFICATION
// ============================================
function showSuccessMessage(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #06D6A0 0%, #00B4D8 100%);
        color: #0D1B2A;
        padding: 1.5rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(6, 214, 160, 0.3);
        z-index: 2000;
        font-weight: 600;
        font-size: 1rem;
        animation: slideIn 0.5s ease;
        max-width: 300px;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.5s ease";
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeIn 0.6s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all about items and feature cards
document.querySelectorAll(".about-item, .feature-card").forEach((element) => {
  observer.observe(element);
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });

  // Add active state styling
  navLinks.forEach((link) => {
    if (link.classList.contains("active")) {
      link.style.color = "#00B4D8";
    } else {
      link.style.color = "#E8F4F8";
    }
  });
});

// ============================================
// FLOATING CARD INTERACTIONS
// ============================================
const floatingCards = document.querySelectorAll(".floating-card");
floatingCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1) rotate(5deg)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) rotate(0deg)";
  });
});

// ============================================
// FORM INPUT ENHANCEMENTS
// ============================================
const formInputs = document.querySelectorAll(
  ".register-form input, .register-form select",
);
formInputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.style.transform = "translateY(-2px)";
  });

  input.addEventListener("blur", function () {
    this.parentElement.style.transform = "translateY(0)";
  });
});

// ============================================
// PAGE LOAD ANIMATION
// ============================================
window.addEventListener("load", () => {
  document.body.style.animation = "fadeIn 0.8s ease";
});

// ============================================
// RESPONSIVE MENU CLOSE ON RESIZE
// ============================================
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navMenu?.classList.remove("active");
    hamburger?.classList.remove("active");
  }
});

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================
document.addEventListener("keydown", (e) => {
  // Close menu on Escape key
  if (e.key === "Escape") {
    navMenu?.classList.remove("active");
    hamburger?.classList.remove("active");
  }
});

// ============================================
// GALLERY FUNCTIONALITY
// ============================================
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");
let currentImageIndex = 0;
let visibleImages = [];

// Filter Gallery Items
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    galleryItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });

    updateVisibleImages();
  });
});

function updateVisibleImages() {
  visibleImages = Array.from(galleryItems).filter(
    (item) => !item.classList.contains("hidden"),
  );
}

updateVisibleImages();

// Open Lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentImageIndex = visibleImages.indexOf(item);
    openLightbox(item);
  });
});

function openLightbox(item) {
  const img = item.querySelector("img");
  const overlay = item.querySelector(".gallery-overlay");
  const title = overlay.querySelector("h3").textContent;
  const description = overlay.querySelector("p").textContent;

  lightboxImage.src = img.src;
  lightboxCaption.innerHTML = `<strong>${title}</strong><br>${description}`;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Navigation in Lightbox
lightboxNext.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
  openLightbox(visibleImages[currentImageIndex]);
});

lightboxPrev.addEventListener("click", () => {
  currentImageIndex =
    (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
  openLightbox(visibleImages[currentImageIndex]);
});

// Keyboard navigation in lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") lightboxNext.click();
  if (e.key === "ArrowLeft") lightboxPrev.click();
});

// ============================================
// LOGGER FOR DEVELOPMENT
// ============================================
console.log(
  "%c🚀 GitHub Copilot Dev Days Website Loaded!",
  "color: #00B4D8; font-size: 16px; font-weight: bold;",
);
console.log(
  "%cVersion 1.0 | Dark Blue Theme",
  "color: #90E0EF; font-size: 12px;",
);
