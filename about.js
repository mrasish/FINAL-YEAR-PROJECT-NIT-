const btn = document.getElementById("watchBtn");
const video = document.getElementById("videoContainer");

btn.addEventListener("click", () => {
  video.classList.toggle("hidden");
  btn.style.display = "none";
});

const cards = document.querySelectorAll(".review-card");

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);

/* run once on load */
showOnScroll();
const sections = document.querySelectorAll(
  ".title, .story, .mission, .container, .reviews-section, .video-section, .footer",
);

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

/* run once on page load */
revealOnScroll();
function goToLogin() {
  window.location.href = "login.html";
}
const menuToggle = document.getElementById("menuToggle");
const navWrapper = document.getElementById("navWrapper");

menuToggle.addEventListener("click", () => {
  navWrapper.classList.toggle("active");
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

// Story text (left → right)
document.querySelectorAll(".story .text p").forEach((el) => {
  el.classList.add("fade-left");
  observer.observe(el);
});

// Review cards (top → bottom)
document.querySelectorAll(".review-card").forEach((el) => {
  el.classList.add("fade-down");
  observer.observe(el);
});
document.querySelectorAll(".story .text p").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.2}s`;
});

document.querySelectorAll(".review-card").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.2}s`;
});
