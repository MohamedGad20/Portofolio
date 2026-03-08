/* ==============================
   General Setup
   ============================== */

// Preloader
window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  preloader.style.display = "none";
});

// Particles.js
particlesJS.load("particles-js", "assets/particles.json", function () {
  console.log("_particles.js تم تحميل ");
});

// Scroll To Top Button
const scrollToTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});

scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Scroll Progress Bar
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const progressBar = document.querySelector(".progress-bar");
  const progress = (scrollTop / scrollHeight) * 100;
  progressBar.style.width = `${progress}%`;
});

/* ==============================
   Dark Mode & Multilingual Support
   ============================== */

// Dark Mode
const toggleDarkModeButton = document.getElementById("toggle-dark-mode");
const body = document.body;

if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark-mode");
  toggleDarkModeButton.textContent = "☀️ Light Mode";
}

toggleDarkModeButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  if (body.classList.contains("dark-mode")) {
    toggleDarkModeButton.textContent = "☀️ Light Mode";
    localStorage.setItem("darkMode", "enabled");
  } else {
    toggleDarkModeButton.textContent = "🌙 Dark Mode";
    localStorage.setItem("darkMode", "disabled");
  }
});

// Multilingual Support
const translations = {
  ar: {},
  en: {},
};

fetch("./assests/lang/ar.json")
  .then((response) => response.json())
  .then((data) => (translations.ar = data));

fetch("./assests/lang/en.json")
  .then((response) => response.json())
  .then((data) => (translations.en = data));

document.getElementById("lang-en").addEventListener("click", () => {
  changeLanguage("en");
  updateLanguageSwitcherPosition("en"); // تحديث موقع الأزرار للغة الإنجليزية
  populateFeedbackOptions("en"); // تحديث خيارات التقييم للغة الإنجليزية
});

document.getElementById("lang-ar").addEventListener("click", () => {
  changeLanguage("ar");
  updateLanguageSwitcherPosition("ar"); // تحديث موقع الأزرار للغة العربية
  populateFeedbackOptions("ar"); // تحديث خيارات التقييم للغة العربية
});

function changeLanguage(lang) {
  const elements = document.querySelectorAll("[id]");
  elements.forEach((element) => {
    if (translations[lang][element.id]) {
      element.textContent = translations[lang][element.id];
    }
  });

  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; // تغيير اتجاه النص
  document.documentElement.lang = lang; // تحديث لغة الصفحة
}

// تحديث موقع أزرار اللغة بناءً على اللغة
function updateLanguageSwitcherPosition(lang) {
  const languageSwitcher = document.querySelector(".language-switcher");
  if (lang === "ar") {
    languageSwitcher.style.left = "1rem"; // وضع الزر على اليسار للغة العربية
    languageSwitcher.style.right = "auto";
  } else {
    languageSwitcher.style.right = "1rem"; // وضع الزر على اليمين للغة الإنجليزية
    languageSwitcher.style.left = "auto";
  }
}

/* ==============================
   Animations & Effects
   ============================== */

// Typed.js (Typing Effect)
const typedTextElement = document.getElementById("typed-text");
const phrases = [
  "Frontend Developer",
  "Graphic Designer",
  "Building Stunning UIs",
];
let phraseIndex = 0;
let charIndex = 0;

function typeWriter() {
  if (charIndex < phrases[phraseIndex].length) {
    typedTextElement.textContent += phrases[phraseIndex][charIndex];
    charIndex++;
    setTimeout(typeWriter, 50);
  } else {
    setTimeout(eraseText, 1000);
  }
}

function eraseText() {
  if (charIndex > 0) {
    typedTextElement.textContent = phrases[phraseIndex].substring(
      0,
      charIndex - 1
    );
    charIndex--;
    setTimeout(eraseText, 50);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeWriter, 500);
  }
}

typeWriter();

// Initialize Swiper
const swiper = new Swiper(".swiper-container", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// Initialize AOS
AOS.init({
  duration: 800,
  easing: "ease-in-out",
});

/* ==============================
   Form Handling & Validation
   ============================== */

// Feedback Form Submission
document.getElementById("feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const rating = document.getElementById("rating").value;
  alert(`Thank you for your feedback! You rated us: ${rating}/5`);
  document.getElementById("feedback-form").reset();
});

// إظهار رسالة نجاح أو خطأ
function showMessage(message, isSuccess = true) {
  const messageContainer = document.createElement("div");
  messageContainer.textContent = message;
  messageContainer.classList.add("message");
  messageContainer.classList.add(
    isSuccess ? "success-message" : "error-message"
  );

  document.body.prepend(messageContainer);

  // اختفاء الرسالة بعد 3 ثواني
  setTimeout(() => {
    messageContainer.remove();
  }, 3000);
}

// Form Validation
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  if (!name || !email || !message) {
    showMessage("Please fill in all fields.", false);
    return;
  }
  if (!validateEmail(email)) {
    showMessage("Please enter a valid email address.", false);
    return;
  }
  // إذا كل حاجة صح، نرسل البيانات
  showMessage("Message sent successfully!", true);
  document.getElementById("contact-form").reset();
});

// دالة للتحقق من صحة الإيميل
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// إظهار إشعار Toastr عند إرسال الفورم
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  if (!name || !email || !message) {
    toastr.error("Please fill in all fields.");
    return;
  }
  if (!validateEmail(email)) {
    toastr.error("Please enter a valid email address.");
    return;
  }
  // إذا كل حاجة صح، نرسل البيانات
  toastr.success("Message sent successfully!");
  document.getElementById("contact-form").reset();
});

/* ==============================
   Utility Functions
   ============================== */

// Function to populate feedback options dynamically
function populateFeedbackOptions(lang) {
  const ratingSelect = document.getElementById("rating");
  ratingSelect.innerHTML = ""; // Clear existing options

  const options = translations[lang]["feedback-options"];
  for (const [value, text] of Object.entries(options)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    ratingSelect.appendChild(option);
  }
}

// Initial population based on default language
populateFeedbackOptions("en"); // Default to English

// Navigation Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Service Worker for PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((error) =>
      console.log("Service Worker Registration Failed:", error)
    );
}
