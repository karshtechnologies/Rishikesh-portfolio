/* -------------------------------------------------------------
   MUGEN DESIGN STUDIO - INTERACTIVE CLIENT SCRIPT
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollReveals();
  initAccordions();
  initPricingToggle();
  initTestimonialsSlider();
  initEmailCopy();
  initStickyHeader();
  initPortfolioFilters();
  initRouter();
});

/* Sticky Glassmorphic Header on Scroll */
function initStickyHeader() {
  const header = document.querySelector('.header-nav');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '0.5rem 0';
      header.style.backgroundColor = 'rgba(5, 5, 5, 0.9)';
    } else {
      header.style.padding = '0';
      header.style.backgroundColor = 'rgba(5, 5, 5, 0.75)';
    }
  });
}

/* Mobile Responsive Drawer Navigation */
function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const body = document.body;

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    body.classList.toggle('mobile-menu-active');
  });

  // Close menu on nav link clicks
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      body.classList.remove('mobile-menu-active');
    });
  });
}

/* Intersection Observer Scroll Reveal for Premium Motion */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep scrolling fast
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is in viewport
  });

  revealElements.forEach(el => observer.observe(el));
}

/* Interactive FAQ & Process Accordion Handlers */
function initAccordions() {
  // Process items (Homepage)
  const processItems = document.querySelectorAll('.process-item');
  processItems.forEach(item => {
    const trigger = item.querySelector('.process-trigger');
    const content = item.querySelector('.process-content');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other process items
      processItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.process-content');
          if (otherContent) otherContent.style.maxHeight = '0';
        }
      });

      // Toggle current
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // FAQ items (Accordion)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Toggle current FAQ
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/* Interactive Retainer pricing Toggle (Monthly vs. Quarterly Discount) */
function initPricingToggle() {
  const toggleBtnMonthly = document.querySelector('.toggle-btn-monthly');
  const toggleBtnQuarterly = document.querySelector('.toggle-btn-quarterly');
  const priceValues = document.querySelectorAll('[data-pricing-value]');
  const pricePeriods = document.querySelectorAll('[data-pricing-period]');

  if (!toggleBtnMonthly || !toggleBtnQuarterly) return;

  toggleBtnMonthly.addEventListener('click', () => {
    toggleBtnMonthly.classList.add('active');
    toggleBtnQuarterly.classList.remove('active');
    updatePricing(false);
  });

  toggleBtnQuarterly.addEventListener('click', () => {
    toggleBtnQuarterly.classList.add('active');
    toggleBtnMonthly.classList.remove('active');
    updatePricing(true);
  });

  function updatePricing(isQuarterly) {
    priceValues.forEach(val => {
      const monthlyPrice = parseInt(val.getAttribute('data-price-monthly'), 10);
      const quarterlyPrice = parseInt(val.getAttribute('data-price-quarterly'), 10);
      
      let finalPrice = isQuarterly ? quarterlyPrice : monthlyPrice;
      
      // Formatting price with thousand separators
      val.textContent = finalPrice.toLocaleString('en-US');
    });

    pricePeriods.forEach(period => {
      period.textContent = isQuarterly ? '/ month (billed quarterly)' : '/ month';
    });
  }
}

/* Testimonials Slider Component */
function initTestimonialsSlider() {
  const wrapper = document.querySelector('.slides-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const btnPrev = document.querySelector('.slider-btn-prev');
  const btnNext = document.querySelector('.slider-btn-next');

  if (!wrapper || slides.length === 0 || !btnPrev || !btnNext) return;

  let currentIndex = 0;

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    
    const offset = -currentIndex * 100;
    wrapper.style.transform = `translateX(${offset}%)`;
  }

  btnPrev.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
  });

  btnNext.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
  });

  // Optional: Auto-rotation every 10 seconds
  let autoSlide = setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 10000);

  // Clear interval on manual click to avoid jumpiness
  const resetAutoSlide = () => {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 10000);
  };

  btnPrev.addEventListener('click', resetAutoSlide);
  btnNext.addEventListener('click', resetAutoSlide);
}

/* Email Clipboard Copy Button */
function initEmailCopy() {
  const copyBtns = document.querySelectorAll('.copy-btn');
  
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email') || 'hello@rishikeshjha.dev';
      
      navigator.clipboard.writeText(email).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Email Copied!';
        btn.style.borderColor = '#22c55e';
        btn.style.color = '#22c55e';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  });
}

/* Portfolio & Article Grid Filtering */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  const articleCards = document.querySelectorAll('.article-card');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Filter work cards
      workCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });

      // Filter article cards
      articleCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* Client-Side SPA Hash Router */
function initRouter() {
  const views = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleRoute() {
    const hash = window.location.hash || '#/';
    
    // Hide all views & remove active state
    views.forEach(v => {
      v.classList.remove('active');
      v.style.display = 'none';
    });

    // Scroll to top instantly on navigate
    window.scrollTo({ top: 0, behavior: 'instant' });

    let targetView = document.getElementById('view-home');
    let activeLinkPath = '#/';

    if (hash === '#/' || hash === '#/home' || hash === '') {
      targetView = document.getElementById('view-home');
      activeLinkPath = '#/';
    } else if (hash === '#/studio') {
      targetView = document.getElementById('view-studio');
      activeLinkPath = '#/studio';
    } else if (hash === '#/work') {
      targetView = document.getElementById('view-work');
      activeLinkPath = '#/work';
    } else if (hash === '#/articles') {
      targetView = document.getElementById('view-articles');
      activeLinkPath = '#/articles';
    } else if (hash === '#/contact') {
      targetView = document.getElementById('view-contact');
      activeLinkPath = '#/contact';
    } else if (hash.startsWith('#/project/')) {
      const projectId = hash.replace('#/project/', '');
      targetView = document.getElementById(`view-project-${projectId}`) || document.getElementById('view-home');
      activeLinkPath = '#/work';
    } else if (hash.startsWith('#/article/')) {
      const articleId = hash.replace('#/article/', '');
      targetView = document.getElementById(`view-article-${articleId}`) || document.getElementById('view-articles');
      activeLinkPath = '#/articles';
    }

    // Display target view with transition
    if (targetView) {
      targetView.style.display = 'block';
      setTimeout(() => {
        targetView.classList.add('active');
        // Re-run scroll reveal triggers on newly shown items
        initScrollReveals();
      }, 50);
    }

    // Update active class on header nav links
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === activeLinkPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('hashchange', handleRoute);
  // Initial load routing
  handleRoute();
}


