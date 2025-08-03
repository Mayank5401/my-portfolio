// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Check if dark mode was previously enabled
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});

// Contact Form Submission (basic)
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset(); // Reset form after submission
});
