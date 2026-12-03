
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after selecting a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Scroll reveal animation

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

// Scroll progress indicator

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    document.getElementById("scrollProgress")
        .style.width = progress + "%";
});


/* ==============================
   TYPING TEXT ANIMATION
============================== */

const typedText = document.getElementById("typedText");

const words = [
    "Software Developer",
    "Problem Solver",
    "Web Developer",
    "Tech Enthusiast",
    "Creative Thinker"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (typedText) {
    if (reducedMotion) {
        typedText.textContent = words[0];
    } else {
        function typeEffect() {
            const currentWord = words[wordIndex];

            if (!deleting) {
                typedText.textContent =
                    currentWord.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentWord.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1400);
                    return;
                }
            } else {
                typedText.textContent =
                    currentWord.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 90);
        }

        typeEffect();
    }
}
