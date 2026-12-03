// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle with localStorage persistence
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Simple form submission handler (since GitHub Pages is static)
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email-input");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (email) {
    formMessage.textContent = `Thanks! We've noted ${email}.`;
    emailInput.value = "";
  }
});
