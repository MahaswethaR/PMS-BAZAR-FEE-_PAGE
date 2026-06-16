"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* ============================================================
       1. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
       ============================================================ */
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-fade");

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    console.log("PMS Calculator Engine Initialized");
});
