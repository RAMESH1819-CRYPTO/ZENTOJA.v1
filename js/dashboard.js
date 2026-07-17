/* ==========================================
   ZENTOJA Dashboard
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Elements
    // ==========================

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    const notificationBtn = document.querySelector(".header-right .icon-btn:first-child");
    const profileBtn = document.querySelector(".header-right .icon-btn:last-child");

    // ==========================
    // Mobile Sidebar
    // ==========================

    menuBtn.addEventListener("click", () => {

        sidebar.classList.toggle("show");

    });

    // Close sidebar when clicking outside

    document.addEventListener("click", (e) => {

        if (
            window.innerWidth <= 900 &&
            !sidebar.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            sidebar.classList.remove("show");
        }

    });

    // ==========================
    // Logout
    // ==========================

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            // Firebase Sign Out will be added later

            alert("Logged out successfully.");

            window.location.href = "index.html";

        }

    });

    // ==========================
    // Notifications
    // ==========================

    notificationBtn.addEventListener("click", () => {

        alert("No new notifications.");

    });

    // ==========================
    // Profile
    // ==========================

    profileBtn.addEventListener("click", () => {

        window.location.href = "profile.html";

    });

    // ==========================
    // Active Navigation
    // ==========================

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".sidebar nav a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

        }

    });

});