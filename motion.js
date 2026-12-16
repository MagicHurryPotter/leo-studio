const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduceMotion.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reduceMotion.matches) continue;
      entry.target.animate(
        [{ opacity: 0.65, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 560, easing: 'cubic-bezier(.2,.75,.25,1)' }
      );
    }
  }, { threshold: 0.18 });

  for (const element of document.querySelectorAll('.discipline, .work, .about-inner')) {
    observer.observe(element);
  }
}
