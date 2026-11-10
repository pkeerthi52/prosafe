// src/directives/reveal.js
// Vue 3 custom directive that adds a 'reveal' class when the element enters the viewport.
// Elements should have CSS for .reveal (initial hidden state) and .reveal.active (visible).

export default {
  mounted(el, binding) {
    // Default options
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    // Add the base reveal class; user can add additional classes via binding.value
    el.classList.add('reveal');
    if (binding.value && typeof binding.value === 'string') {
      el.classList.add(binding.value);
    }
    observer.observe(el);
  },
  unmounted(el) {
    // Clean up if needed – the observer will be garbage-collected.
  },
};

