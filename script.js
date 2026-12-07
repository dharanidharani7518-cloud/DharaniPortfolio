// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// Reveal sections when scrolling
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(function (section) {
    section.classList.add("hidden");
    observer.observe(section);
});

// Update footer year automatically
const footerText = document.querySelector("footer p");

footerText.textContent =
    "© " + new Date().getFullYear() +
    " Dharani N. All Rights Reserved.";
    // Contact Form Submission

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const hiddenIframe = document.getElementById("hidden_iframe");

let formSubmitted = false;

if (contactForm && hiddenIframe && formStatus) {

    contactForm.addEventListener("submit", function () {
        formSubmitted = true;

        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#c4a5ff";
    });

    hiddenIframe.addEventListener("load", function () {

        if (formSubmitted) {

            formStatus.textContent =
                "Please check your Google Sheet to confirm submission.";

            formStatus.style.color = "#c4a5ff";

            contactForm.reset();
            formSubmitted = false;
        }
    });
}