import { useEffect } from 'react';

export function useScrollReveal(loading) {
  useEffect(() => {
    if (loading) return;

    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve once revealed to keep layout performant and stable
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, // trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px', // offset triggers slightly for better feel
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [loading]);
}
