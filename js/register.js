/* ==========================================
   ZENTOJA Register Page
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById("registerForm");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const togglePassword = document.getElementById("togglePassword");
    const toggleConfirm = document.getElementById("toggleConfirmPassword");

    const googleBtn = document.getElementById("googleBtn");

    // ==========================
    // Toggle Password
    // ==========================

    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {

            password.type = "text";
            togglePassword.classList.replace("fa-eye", "fa-eye-slash");

        } else {

            password.type = "password";
            togglePassword.classList.replace("fa-eye-slash", "fa-eye");

        }

    });

    // ==========================
    // Toggle Confirm Password
    // ==========================

    toggleConfirm.addEventListener("click", () => {

        if (confirmPassword.type === "password") {

            confirmPassword.type = "text";
            toggleConfirm.classList.replace("fa-eye", "fa-eye-slash");

        } else {

            confirmPassword.type = "password";
            toggleConfirm.classList.replace("fa-eye-slash", "fa-eye");

        }

    });

    // ==========================
    // Register Form
    // ==========================

    registerForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const fullName = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const terms = document.getElementById("terms");

        if (fullName === "" || email === "" || phone === "" || password.value === "" || confirmPassword.value === "") {

            alert("Please fill in all fields.");
            return;

        }

        if (!validateEmail(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        if (password.value.length < 6) {

            alert("Password must be at least 6 characters.");
            return;

        }

        if (password.value !== confirmPassword.value) {

            alert("Passwords do not match.");
            return;

        }

        if (!terms.checked) {

            alert("Please accept the Terms & Conditions.");
            return;

        }

        // Firebase registration will be added later

        alert("Account created successfully!");

        window.location.href = "dashboard.html";

    });

    // ==========================
    // Google Signup
    // ==========================

    googleBtn.addEventListener("click", () => {

        alert("Google Sign Up will be connected after Firebase integration.");

    });

});

// ==========================
// Email Validation
// ==========================

function validateEmail(email) {

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}