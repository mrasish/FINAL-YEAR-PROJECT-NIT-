function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const toggle = document.querySelector(".menu-toggle");

  nav.classList.toggle("active");

  // Change icon
  if (nav.classList.contains("active")) {
    toggle.innerHTML = "✖"; // close icon
  } else {
    toggle.innerHTML = "☰"; // hamburger
  }
}
// function toggleMenu() {
//   const nav = document.getElementById('navMenu');
//   nav.classList.toggle('active');
// }
function goToBooking() {
  window.location.href = "booking.html"; // 👈 your booking page file name
}

const images = [
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678", // event crowd
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30", // exhibition hall
  "https://images.unsplash.com/photo-1511578314322-379afb476865", // fair stalls
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1", // business expo
  "https://images.unsplash.com/photo-1503428593586-e225b39bddfe", // trade fair
];

let index = 0;
const hero = document.querySelector(".hero");

function changeBackground() {
  hero.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

setInterval(changeBackground, 4000);
changeBackground();

// Select all elements you want to animate
const elements = document.querySelectorAll(
  "section, .card, .why-card, .stat, .footer-box",
);

// Create observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2, // trigger when 20% visible
  },
);

// Apply observer to all elements
elements.forEach((el) => observer.observe(el));

function goToLogin() {
  window.location.href = "login.html";
}

const nav = document.getElementById("navMenu");
const toggle = document.querySelector(".menu-toggle");

// toggle menu
function toggleMenu() {
  nav.classList.toggle("active");

  if (nav.classList.contains("active")) {
    toggle.innerHTML = "✖";
  } else {
    toggle.innerHTML = "☰";
  }
}

// close menu on click outside
document.addEventListener("click", function (e) {
  if (!nav.contains(e.target) && !toggle.contains(e.target)) {
    nav.classList.remove("active");
    toggle.innerHTML = "☰";
  }
});

// prevent menu toggle click from triggering document click
toggle.addEventListener("click", function (e) {
  e.stopPropagation(); // important fix
});
nav.addEventListener("click", function (e) {
  e.stopPropagation(); // optional, so clicking inside menu doesn’t close it
});
