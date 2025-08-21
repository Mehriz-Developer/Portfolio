// Typed.js animation
var typed = new Typed("#typed", {
  strings: ["Web Developer", "JavaScript Enthusiast", "Creative Designer"],
  typeSpeed: 70,
  backSpeed: 50,
  loop: true
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});
