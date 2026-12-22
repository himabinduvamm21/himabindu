
// =========================================
// 01. THEME MANAGEMENT
// =========================================

const themeToggle = document.getElementById("theme-toggle");

const root = document.documentElement;

function updateThemeButton(theme) {

    const label = theme === "dark"
        ? "Light mode"
        : "Dark mode";

    themeToggle.querySelector(".theme-label").textContent = label;

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
    );

    themeToggle.querySelector(".theme-symbol").textContent =
        theme === "dark" ? "☀" : "◐";
}

let currentTheme = root.dataset.theme || "light";

updateThemeButton(currentTheme);

themeToggle.addEventListener("click", () => {

    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    root.dataset.theme = currentTheme;

    try {
        localStorage.setItem("portfolio-theme", currentTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    updateThemeButton(currentTheme);

});


// =========================================
// 02. MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close mobile navigation after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});


// Close menu with Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.focus();

    }

});


// =========================================
// 03. SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (prefersReducedMotion.matches) {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

} else if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// =========================================
// 04. SMOOTH NAVIGATION
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion.matches
                ? "auto"
                : "smooth",
            block: "start"
        });

        if (targetId === "#home") {
            history.replaceState(null, "", location.pathname);
        } else {
            history.replaceState(null, "", targetId);
        }

    });

});


// =========================================
// 05. INITIALIZE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Himabindu's portfolio is ready.");

});
