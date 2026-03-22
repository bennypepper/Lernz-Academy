/**
 * app.js — Main Application Entry Point
 * 
 * Initializes all modules, sets up global event listeners,
 * and starts the application.
 */

import { initAuth } from './auth.js';
import { initModalListeners } from './modals.js';
import { filterAndRender, initTutorListeners } from './tutors.js';
import { initForms } from './forms.js';

/**
 * Initializes the application once the DOM is ready.
 */
function init() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });

    // Initialize Swiper carousel
    new Swiper('.swiper-container', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        }
    });

    // Initialize all modules
    initAuth();
    initModalListeners();
    initTutorListeners();
    initForms();

    // Render initial tutor grid
    filterAndRender();

    // Mobile hamburger menu toggle
    initMobileMenu();
}

/**
 * Sets up the mobile hamburger menu toggle.
 */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });

        // Close mobile menu when a nav link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });
    }
}

// Start the application
init();
