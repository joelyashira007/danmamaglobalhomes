/* ================================================================
   AMAMA GLOBAL HOMES - Main JavaScript
   Vanilla JavaScript for interactive features
   ================================================================ */

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  initializeNav();
  updateYear();
  attachFormListener();
  setActiveNavLink();
});

/* ================================================================
   NAVIGATION - Mobile Toggle
   ================================================================ */

function initializeNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      mainNav.classList.toggle('active');
      navToggle.setAttribute(
        'aria-expanded',
        mainNav.classList.contains('active')
      );
    });

    // Close menu when a link is clicked
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach((link) => {
      link.addEventListener('click', function () {
        mainNav.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ================================================================
   SET ACTIVE NAV LINK
   ================================================================ */

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.main-nav a');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

/* ================================================================
   UPDATE YEAR IN FOOTER
   ================================================================ */

function updateYear() {
  const currentYear = new Date().getFullYear();

  // Multiple footer year elements for different pages
  const yearElements = [
    document.getElementById('year'),
    document.getElementById('year-services'),
    document.getElementById('year-about'),
    document.getElementById('year-contact'),
  ];

  yearElements.forEach((el) => {
    if (el) {
      el.textContent = currentYear;
    }
  });
}

/* ================================================================
   CONTACT FORM SUBMISSION
   ================================================================ */

function attachFormListener() {
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Validate
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }

      // Log to console (for now; later will connect to backend)
      console.log('Form Submission:', {
        name: name,
        email: email,
        message: message,
        timestamp: new Date(),
      });

      // Show success message
      alert('Thank you for your message! We will get back to you shortly.');

      // Clear form
      contactForm.reset();

      // TODO: Later, connect to Django backend API endpoint
      // Example:
      // fetch('/api/contact/', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name, email, message })
      // })
      // .then(response => response.json())
      // .then(data => console.log('Success:', data))
      // .catch(error => console.error('Error:', error));
    });
  }
}

/* ================================================================
   UTILITY FUNCTIONS
   ================================================================ */

// Smooth scroll for anchor links (enhanced UX)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

// Log app info
console.log(
  '%cAmama Global Homes - Frontend',
  'color: #0066cc; font-size: 14px; font-weight: bold;'
);
console.log('Ready for Django backend integration.');
