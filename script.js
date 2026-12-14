/* =========================================================
   TEO KE XUAN — PORTFOLIO JAVASCRIPT
   Navigation, mobile menu, smooth scrolling and footer year.
   Project popup is handled by the inline script in index.html.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  // Automatically update the footer year.
  const yearElement = document.getElementById('year');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation menu.
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (menuToggle && siteNav) {

    menuToggle.addEventListener('click', () => {

      const isOpen = siteNav.classList.toggle('is-open');

      menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
      );

    });

    // Close menu after clicking a navigation link.
    siteNav.querySelectorAll('a').forEach((link) => {

      link.addEventListener('click', () => {

        siteNav.classList.remove('is-open');

        menuToggle.setAttribute(
          'aria-expanded',
          'false'
        );

      });

    });

    // Close menu when pressing Escape.
    document.addEventListener('keydown', (event) => {

      if (event.key === 'Escape') {

        siteNav.classList.remove('is-open');

        menuToggle.setAttribute(
          'aria-expanded',
          'false'
        );

      }

    });

  }

  // Smooth scrolling for section navigation.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener('click', (event) => {

      const targetId = link.getAttribute('href');

      if (!targetId || targetId === '#') {
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        history.replaceState(null, '', targetId);

      }

    });

  });

});
