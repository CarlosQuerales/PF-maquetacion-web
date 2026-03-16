/**
 * ================================================================
 * CARLOS QUERALES · PORTFOLIO
 * main.js — vanilla JavaScript (ES6+)
 * ================================================================
 * Features implemented:
 * 1. Sticky / scrolled navbar
 * 2. Mobile hamburger menu
 * 3. Smooth scrolling for all anchor links
 * 4. Scroll-reveal animations (IntersectionObserver)
 * 5. Staggered reveal delays for grouped elements
 * 6. Typing effect in hero title
 * 7. Contact form interaction (frontend-only validation)
 * 8. Dynamic footer year
 * 9. Active nav link highlighting on scroll
 * ================================================================
 */

'use strict';

/* ----------------------------------------------------------------
   1. DOM READY GUARD
   All logic waits for the DOM to be fully parsed.
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  initNavbar();
  initHamburger();
  initSmoothScroll();
  initScrollReveal();
  initTypingEffect();
  initContactForm();
  initFooterYear();
  initActiveNavLinks();

});


/* ----------------------------------------------------------------
   2. STICKY NAVBAR
   Adds `.scrolled` class once the user scrolls past the hero.
   CSS transitions handle the visual change (blur, background).
---------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 60;

  const handleScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Use passive listener for better scroll performance
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Run once on load in case the page is already scrolled (e.g. back-nav)
  handleScroll();
}


/* ----------------------------------------------------------------
   3. MOBILE HAMBURGER MENU
   Toggles `.open` on both the button and the mobile-menu overlay.
   Closes when a nav link is clicked or when clicking outside.
---------------------------------------------------------------- */
function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const toggle = (force) => {
    const isOpen = force !== undefined ? force : !hamburger.classList.contains('open');
    hamburger.classList.toggle('open', isOpen);
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggle());

  // Close when a mobile link is tapped
  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => toggle(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggle(false);
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}


/* ----------------------------------------------------------------
   4. SMOOTH SCROLLING
   Intercepts all hash-link clicks and scrolls to the target
   element, accounting for the fixed navbar height.
---------------------------------------------------------------- */
function initSmoothScroll() {
  const NAV_OFFSET = 70; // matches --nav-height in CSS

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return; // plain "#" links – ignore

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}


/* ----------------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS
   Uses IntersectionObserver to add `.visible` to `.reveal`
   elements as they enter the viewport.
   Adds staggered delay to sibling groups (skill cards, project
   cards, cert cards, timeline items).
---------------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  // Apply staggered delays to children inside grouped containers
  const staggerSelectors = [
    '.skill-cards',
    '.projects-grid',
    '.certs-grid',
    '.hero-actions',
    '.hero-tech-strip',
    '.timeline-impact',
    '.about-stats',
    '.contact-links',
  ];

  staggerSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(container => {
      [...container.children].forEach((child, i) => {
        // Cap at 5 delay levels
        const delay = Math.min(i + 1, 5);
        child.classList.add(`reveal-delay-${delay}`);
      });
    });
  });

  // Stagger timeline items
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    const delay = Math.min(i + 1, 5);
    item.classList.add(`reveal-delay-${delay}`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal so we don't re-trigger
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,       // trigger when 12 % of element is visible
      rootMargin: '0px 0px -50px 0px', // slight offset from bottom edge
    }
  );

  revealEls.forEach(el => observer.observe(el));
}


/* ----------------------------------------------------------------
   6. TYPING EFFECT
   Cycles through an array of title strings, typing and
   then erasing each one.
---------------------------------------------------------------- */
function initTypingEffect() {
  const target = document.getElementById('typing-target');
  if (!target) return;

  const titles = [
    'Customer Success Engineer',
    'SaaS Project Manager',
    'WordPress Developer',
    'Full Stack Developer',
  ];

  let titleIndex = 0;
  let charIndex  = 0;
  let isDeleting = false;

  // Timing constants (ms)
  const TYPE_SPEED   = 70;
  const DELETE_SPEED = 40;
  const PAUSE_END    = 1800; // pause when fully typed
  const PAUSE_START  = 400;  // pause before typing next

  function tick() {
    const current = titles[titleIndex];

    if (!isDeleting) {
      // Type next character
      target.textContent = current.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        // Finished typing → pause then delete
        isDeleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      // Erase one character
      target.textContent = current.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Finished erasing → move to next title
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Small initial delay so the page loads first
  setTimeout(tick, 800);
}


/* ----------------------------------------------------------------
   7. CONTACT FORM (frontend-only)
   Validates the fields and shows a success / error message.
   The form does NOT submit to a server — hook up your preferred
   service (e.g., Formspree, EmailJS) here.
---------------------------------------------------------------- */
function initContactForm() {
  const submitBtn  = document.getElementById('form-submit');
  const feedback   = document.getElementById('form-feedback');
  const nameInput  = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const msgInput   = document.getElementById('contact-message');

  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    // Clear previous feedback
    feedback.textContent = '';
    feedback.className = 'form-note';

    const name    = nameInput.value.trim();
    const email   = emailInput.value.trim();
    const message = msgInput.value.trim();

    // Simple validation
    if (!name) {
      showFeedback('Please enter your name.', 'error');
      nameInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      emailInput.focus();
      return;
    }

    if (message.length < 10) {
      showFeedback('Your message is too short. Please tell me more!', 'error');
      msgInput.focus();
      return;
    }

    // Simulate sending (replace with actual API call)
    submitBtn.disabled   = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      // Simulate network delay
      showFeedback('✓ Message sent! I\'ll get back to you soon.', 'success');
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;
      // Clear fields on success
      nameInput.value  = '';
      emailInput.value = '';
      msgInput.value   = '';
    }, 1200);
  });

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.add(type);
  }

  function isValidEmail(email) {
    // RFC-5321 simplified regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}


/* ----------------------------------------------------------------
   8. DYNAMIC FOOTER YEAR
   Keeps the copyright year always current.
---------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}


/* ----------------------------------------------------------------
   9. ACTIVE NAV LINK HIGHLIGHTING
   Uses IntersectionObserver to detect which section is most
   visible and highlight the corresponding nav link.
---------------------------------------------------------------- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const id = entry.target.getAttribute('id');

        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          const isActive = href === `#${id}`;
          link.classList.toggle('nav-link--active', isActive);
        });
      });
    },
    {
      threshold: 0.35, // section must be 35 % visible
      rootMargin: '-70px 0px 0px 0px', // offset for sticky nav
    }
  );

  sections.forEach(section => sectionObserver.observe(section));
}
