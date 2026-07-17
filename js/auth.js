/* ==========================================
   ZENTOJA Login Page
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Password Show / Hide
    // ==========================

    const password = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    if (togglePassword && password) {

        togglePassword.addEventListener("click", () => {

            if (password.type === "password") {

                password.type = "text";
                togglePassword.classList.remove("fa-eye");
                togglePassword.classList.add("fa-eye-slash");

            } else {

                password.type = "password";
                togglePassword.classList.remove("fa-eye-slash");
                togglePassword.classList.add("fa-eye");

            }

        });

    }

    // ==========================
    // Login Form
    // ==========================

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const pass = password.value.trim();

        if (email === "" || pass === "") {

            alert("Please fill in all fields.");
            return;

        }

        if (!validateEmail(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        // Temporary login (Firebase later)

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    });

    // ==========================
    // Google Button
    // ==========================

    const googleBtn = document.getElementById("googleBtn");

    googleBtn.addEventListener("click", () => {

        alert("Google Login will be connected after Firebase integration.");

    });

});

// ==========================
// Email Validation
// ==========================

function validateEmail(email) {

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}