// Set active nav link on click and by hash
function setActiveNav() {
  var hash = window.location.hash || '#home';
  document.querySelectorAll('.nav-link').forEach(function (l) {
    l.classList.remove('active');
    if (l.getAttribute('href') === hash) l.classList.add('active');
  });
}

document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    setActiveNav();
  });
});

window.addEventListener('hashchange', setActiveNav);
window.addEventListener('load', setActiveNav);

// Header scroll effect
var header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });
  header.classList.toggle('scrolled', window.scrollY > 24);
}

// Hero entrance
window.addEventListener('load', function () {
  document.body.classList.add('hero-ready');
});

// Scroll reveal animations
function initReveal() {
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -50px 0px' }
  );

  function observeAll(selector, type, staggerParent) {
    document.querySelectorAll(selector).forEach(function (parent) {
      var items = staggerParent
        ? parent.querySelectorAll(staggerParent)
        : [parent];

      items.forEach(function (el, index) {
        el.classList.add(type);
        el.style.setProperty('--delay', index * 0.08 + 's');
        observer.observe(el);
      });
    });
  }

  observeAll('.section-title', 'reveal');
  observeAll('.section-line, .about-line', 'reveal-line');
  observeAll('.about-content', 'reveal');
  observeAll('.education-grid', 'reveal-scale', '.edu-card');
  observeAll('.skills-heading, .skills-subtitle', 'reveal');
  observeAll('.skills-cards', 'reveal-scale', '.skill-card');
  observeAll('.tools-row', 'reveal-scale', '.tool-card');
  observeAll('.languages-row', 'reveal-scale', '.lang-card');
  observeAll('.timeline', 'reveal', '.timeline-item');
  observeAll('.achievements-grid', 'reveal-scale', '.achievement-card');
  observeAll('.contact-info', 'reveal');
  observeAll('.contact-form', 'reveal-scale');
  observeAll('.footer-brand, .footer-links, .footer-social', 'reveal');
}

initReveal();

// Scroll-to-top button
var scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', function () {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
