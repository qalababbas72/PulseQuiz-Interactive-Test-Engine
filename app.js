// PulseQuiz - Module 1
// Basic website functionality

// Select HTML elements
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

// Mobile navigation menu
if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", function () {

        // Add or remove the open class
        const isOpen = primaryNav.classList.toggle("open");

        // Update accessibility attributes
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close menu after clicking a navigation link
    primaryNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            primaryNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}

// Automatically update copyright year
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}