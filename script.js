/**
 * M M Qamar Official Website — Core Interactivity & UX
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Hamburger Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      siteNav.classList.toggle('nav-active');
      const isExpanded = siteNav.classList.contains('nav-active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('nav-active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Smooth Scroll Reveal Effect for Glass Panels
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedPanels = document.querySelectorAll('.glass-panel, .article-card');
  animatedPanels.forEach(panel => {
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(24px)';
    panel.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(panel);
  });

  // 3. Native Video Handling (Volume ON by default)
  const videoElements = document.querySelectorAll('video');
  videoElements.forEach(video => {
    video.volume = 1.0;
    video.muted = false;
  });
});