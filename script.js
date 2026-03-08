(function () {
  'use strict';

  // Mobile menu
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    });
  }

  // Testimonial slider
  var track = document.querySelector('.slider-track');
  var testimonials = track ? track.querySelectorAll('.testimonial') : [];
  var dots = document.querySelectorAll('.slider-dots .dot');
  var current = 0;
  var interval;

  function showTestimonial(index) {
    if (index < 0) index = testimonials.length - 1;
    if (index >= testimonials.length) index = 0;
    current = index;
    testimonials.forEach(function (el, i) {
      el.classList.toggle('active', i === current);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : null);
    });
  }

  function next() {
    showTestimonial(current + 1);
  }

  if (dots.length) {
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        showTestimonial(i);
        resetInterval();
      });
    });
  }

  function resetInterval() {
    if (interval) clearInterval(interval);
    interval = setInterval(next, 4500);
  }

  if (testimonials.length) {
    showTestimonial(0);
    resetInterval();
  }
})();
