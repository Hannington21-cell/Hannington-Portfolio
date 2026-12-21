
/* =========================================
   PORTFOLIO INTERACTIONS
========================================= */

/* Active navigation */

const navigationLinks = document.querySelectorAll('.nav-link');
const pageSections = document.querySelectorAll('main section[id]');

function updateActiveNavigation() {
  const activationPoint = window.innerHeight * 0.4;

  let currentSection = pageSections[0];

  pageSections.forEach((section) => {
    const bounds = section.getBoundingClientRect();

    if (bounds.top <= activationPoint) {
      currentSection = section;
    }
  });

  // Keep the final section active at the bottom of the page.
  const atPageBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;

  if (atPageBottom) {
    currentSection = pageSections[pageSections.length - 1];
  }

  navigationLinks.forEach((link) => {
    const isActive =
      link.getAttribute('href') === `#${currentSection.id}`;

    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if (pageSections.length && navigationLinks.length) {
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      updateActiveNavigation,
      {
        rootMargin: '-15% 0px -70% 0px',
        threshold: 0
      }
    );

    pageSections.forEach((section) => {
      sectionObserver.observe(section);
    });
  } else {
    window.addEventListener('scroll', updateActiveNavigation, {
      passive: true
    });

    window.addEventListener('resize', updateActiveNavigation);
  }

  updateActiveNavigation();
}
/* =========================================
   CURSOR SPOTLIGHT
========================================= */

const supportsFinePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
);

const supportsReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

if (supportsFinePointer.matches && !supportsReducedMotion.matches) {
  const spotlight = document.createElement('div');

  spotlight.className = 'cursor-spotlight';
  spotlight.setAttribute('aria-hidden', 'true');

  document.body.appendChild(spotlight);

  document.addEventListener('pointermove', (event) => {
    spotlight.style.setProperty('--pointer-x', `${event.clientX}px`);
    spotlight.style.setProperty('--pointer-y', `${event.clientY}px`);
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    spotlight.style.setProperty('--pointer-x', '-1000px');
    spotlight.style.setProperty('--pointer-y', '-1000px');
  });
}

/* =========================================
   BACK-TO-TOP CONTROL
========================================= */

const backToTopButton = document.querySelector('#back-to-top');
const heroSection = document.querySelector('#home');

if (backToTopButton && heroSection) {
  function updateBackToTopVisibility() {
    const heroBottom = heroSection.getBoundingClientRect().bottom;

    backToTopButton.hidden = heroBottom > 0;
  }

  window.addEventListener('scroll', updateBackToTopVisibility, {
    passive: true
  });

  updateBackToTopVisibility();

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: supportsReducedMotion.matches ? 'auto' : 'smooth'
    });
  });
}

/* =========================================
   SECTION ENTRANCE REVEALS
========================================= */

if (
  'IntersectionObserver' in window &&
  !supportsReducedMotion.matches
) {
  const revealSections = document.querySelectorAll(
    'main > section:not(.hero)'
  );

  if (revealSections.length) {
    document.body.classList.add('has-section-reveals');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealSections.forEach((section) => {
      revealObserver.observe(section);
    });
  }
}
