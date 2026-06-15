"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* ============================================================
       1. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
       ============================================================ */
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-fade");

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            // Add the class to trigger CSS animation
            entry.target.classList.add("is-revealed");
            // Unobserve after animating so it only happens once
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* ============================================================
       2. SMOOTH SCROLLING FOR INTERNAL LINKS
       ============================================================ */
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            const targetId = this.getAttribute("href");
            
            // Ignore if it's just "#"
            if (targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    /* ============================================================
       3. VANILLA BEM FAQ ACCORDION
       ============================================================ */
    const faqBtns = document.querySelectorAll('.pms-faq__btn');
    
    // Initialize open state for first item
    faqBtns.forEach((btn, index) => {
        const content = btn.nextElementSibling;
        if (btn.getAttribute('aria-expanded') === 'true') {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
        
        btn.addEventListener('click', () => {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            
            // Close all
            faqBtns.forEach(b => {
                b.setAttribute('aria-expanded', 'false');
                b.nextElementSibling.style.maxHeight = '0px';
            });
            
            // Open clicked if it wasn't expanded
            if (!isExpanded) {
                btn.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

});
