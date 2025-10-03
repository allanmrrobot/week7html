const form = document.getElementById("signupForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // stop page refresh

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Basic validation rules
  if (username.length < 3) {
    message.textContent = "❌ Username must be at least 3 characters.";
    message.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "❌ Please enter a valid email address.";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.textContent = "❌ Password must be at least 6 characters.";
    message.style.color = "red";
    return;
  }

  // If all checks pass
  message.textContent = "✅ Form submitted successfully!";
  message.style.color = "green";
});

// ===========================
// Interactive Feature 1: Counter
// ===========================
let count = 0;
const counterBtn = document.getElementById("counterBtn");
const countDisplay = document.getElementById("count");

counterBtn.addEventListener("click", function() {
  count++;
  countDisplay.textContent = count;
});

// ===========================
// Interactive Feature 2: Theme Switcher
// ===========================
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-theme");
});

