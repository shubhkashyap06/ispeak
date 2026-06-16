/* ==========================================================================
   iSpeak Counselling & Psychology Service - Interactions script
   Handles mobile menus, tabbed testimonial switcher, and active states
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 0. Premium scroll states and entrance reveals
  const header = document.getElementById('main-header');
  const revealTargets = document.querySelectorAll([
    '.hero-text-block',
    '.hero-visual-block',
    '.about-visual',
    '.about-content',
    '.section-header',
    '.service-card',
    '.testimonial-intro',
    '.testimonial-content',
    '.gallery-item',
    '.insights-content',
    '.insights-visual',
    '.cta-col',
    '.contact-info-block',
    '.contact-form-block',
    '.footer-brand',
    '.footer-col'
  ].join(','));

  const setHeaderState = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 16);
    }
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((target, index) => {
      target.setAttribute('data-reveal', '');
      target.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 80}ms`);
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -12% 0px',
      threshold: 0.12
    });

    revealTargets.forEach(target => revealObserver.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add('is-visible'));
  }

  // 1. Mobile Menu Toggling
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-item');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Testimonial Tabbed Switcher (Accessible keyboard & aria mapping)
  const tabs = document.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');

  if (tabs.length && panels.length) {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        switchTab(index);
      });

      // Keyboard support for accessibility (Arrow keys to navigate tabs)
      tab.addEventListener('keydown', (e) => {
        let targetIndex = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          targetIndex = (index + 1) % tabs.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          targetIndex = (index - 1 + tabs.length) % tabs.length;
        }

        if (targetIndex !== null) {
          e.preventDefault();
          tabs[targetIndex].focus();
          switchTab(targetIndex);
        }
      });
    });

    function switchTab(index) {
      tabs.forEach((tab, i) => {
        const isSelected = i === index;
        tab.setAttribute('aria-selected', isSelected);
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        tab.classList.toggle('active', isSelected);
      });

      panels.forEach((panel, i) => {
        const isSelected = i === index;
        if (isSelected) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
        panel.classList.toggle('active', isSelected);
      });
    }
  }

  // 3. Highlight Active Navigation Section on Scroll
  const sections = document.querySelectorAll('section, header');
  const navItems = document.querySelectorAll('.nav-item');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          const href = item.getAttribute('href').substring(1);
          if (href === id || (id === 'hero' && href === '')) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    if (section.getAttribute('id')) {
      observer.observe(section);
    }
  });

});
