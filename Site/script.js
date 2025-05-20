// Smooth scroll functionaliteit voor navigatielinks
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Voorkom standaard gedrag van de link
        const targetId = this.getAttribute('href').substring(1); // Haal het doel-ID op
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth', // Soepele scroll-animatie
                block: 'start' // Scroll naar het begin van de sectie
            });
        }
    });
});

// Menu toggle functionaliteit voor mobiel
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("nav ul");

    menuToggle.addEventListener("click", function () {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", !isExpanded);
        navMenu.classList.toggle("hidden"); // Toon of verberg het menu
    });
});