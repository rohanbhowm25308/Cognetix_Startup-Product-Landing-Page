
window.addEventListener("load", function () {

    particlesJS("particles-js", {
        particles: {
            number: {
                value: 100,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: "#ffffff"
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: 0.5
            },
            size: {
                value: 3
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 4
            }
        }
    });

});

// ==========================================
// TYPEWRITER EFFECT
// ==========================================

const text = "Transform Your Business With AI";

let i = 0;

function typeWriter() {

    if (i < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 80);
    }
}

typeWriter();

// ==========================================
// HERO FADE-IN ANIMATION
// ==========================================

const heroContent = document.querySelector(".hero-content");

heroContent.style.opacity = "0";
heroContent.style.transform = "translateY(40px)";
heroContent.style.transition = "all 1s ease";

setTimeout(() => {

    heroContent.style.opacity = "1";
    heroContent.style.transform = "translateY(0)";

}, 300);

// ==========================================
// PRICING PLAN BUTTONS
// ==========================================

const pricingButtons = document.querySelectorAll(".price-card button");

pricingButtons.forEach(button => {

    button.addEventListener("click", () => {

        const plan =
            button.parentElement.querySelector("h3").innerText;

        alert(`You selected the ${plan} Plan!`);

    });

});

// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    contactForm.reset();

});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#020617";

    } else {

        navbar.style.background = "rgba(15,23,42,0.95)";
    }

});

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".feature-card, .price-card, .testimonial-card, .stat-box"
);

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all 0.8s ease";

});

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ==========================================
// ANIMATED COUNTERS
// ==========================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
            +counter.getAttribute("data-target");

        const count =
            +counter.innerText;

        const increment =
            Math.ceil(target / 100);

        if (count < target) {

            counter.innerText =
                Math.min(count + increment, target);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;
        }
    };

    updateCounter();

});

// ==========================================
// PRICING CALCULATOR
// ==========================================

const slider = document.getElementById("users");
const price = document.getElementById("price");
const userCount = document.getElementById("userCount");

if (slider) {

    slider.addEventListener("input", () => {

        const users = slider.value;

        userCount.innerText = users;

        price.innerText = users * 10;

    });
}

// ==========================================
// FLOATING AI CHATBOT
// ==========================================

const chatbot = document.querySelector(".chatbot");

if (chatbot) {

    chatbot.addEventListener("click", () => {

        alert(
            "🤖 Hello! Welcome to AI Vision.\n\nOur AI Assistant will be available soon."
        );

    });
}

// ==========================================
// BUTTON HOVER EFFECTS
// ==========================================

const buttons = document.querySelectorAll(
    ".btn, .price-card button, .contact button"
);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";
    });

});

// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});