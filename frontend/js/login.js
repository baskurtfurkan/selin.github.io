// Admin Login System
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorMessage = document.getElementById("errorMessage");
  const errorText = document.getElementById("errorText");

  // Default admin credentials (in real app, this would be server-side)
  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123",
  };

  // Check if already logged in
  if (localStorage.getItem("adminLoggedIn") === "true") {
    window.location.href = "index.html";
    return;
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simple validation
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      // Login successful
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem("adminUsername", username);

      // Redirect to admin panel
      window.location.href = "index.html";
    } else {
      // Login failed
      errorText.textContent = "Hatalı kullanıcı adı veya şifre!";
      errorMessage.classList.remove("hidden");

      // Hide error after 3 seconds
      setTimeout(() => {
        errorMessage.classList.add("hidden");
      }, 3000);
    }
  });
});
