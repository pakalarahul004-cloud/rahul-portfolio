const roles = ["Software Developer", "Python Developer", "Cloud Enthusiast"];
let roleIndex = 0;
const typedText = document.getElementById("typedText");
function rotateRole() {
  if (!typedText) return;
  typedText.style.opacity = "0";
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    typedText.textContent = roles[roleIndex];
    typedText.style.opacity = "1";
  }, 250);
}
if (typedText) {
  typedText.style.transition = "opacity .25s ease";
  setInterval(rotateRole, 2600);
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => observer.observe(item));

document.getElementById("year").textContent = new Date().getFullYear();
