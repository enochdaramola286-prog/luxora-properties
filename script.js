// PROPERTY CARDS SCROLL REVEAL

const propertyCards = document.querySelectorAll(".property-card");

const propertyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.15
});

propertyCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
    propertyObserver.observe(card);
});
// LUXORA — APARTMENT STAGGERED REVEAL

const apartmentCards = document.querySelectorAll(".apartment-card");

const apartmentObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const index = [...apartmentCards].indexOf(entry.target);

            setTimeout(() => {
                entry.target.classList.add("apartment-show");
            }, index * 250);

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

apartmentCards.forEach((card) => {
    apartmentObserver.observe(card);
});
// LUXORA — ABOUT IMAGE REVEAL

const aboutImage = document.querySelector(".about-image");

const aboutObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("about-image-show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.25
});

if (aboutImage) {
    aboutObserver.observe(aboutImage);
}
// LUXORA — ABOUT TEXT REVEAL

const aboutContent = document.querySelector(".about-content");

const aboutTextObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("about-content-show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

if (aboutContent) {
    aboutTextObserver.observe(aboutContent);
}
// LUXORA — LOCATION IMAGE REVEAL

const locationCards = document.querySelectorAll(".location-card");

const locationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("location-show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

locationCards.forEach((card) => {
    locationObserver.observe(card);
});
// LUXORA — CONTACT CONTENT REVEAL

const contactSection = document.querySelector(".contact");

const contactObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("contact-show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

if (contactSection) {
    contactObserver.observe(contactSection);
}