document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. FIXED HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.getElementById('header');
  const checkHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Initial check


  /* ==========================================================================
     2. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileNav = () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
  };

  const closeMobileNav = () => {
    mobileToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  mobileToggle.addEventListener('click', toggleMobileNav);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });


  /* ==========================================================================
     3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep layout performant
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==========================================================================
     4. STATISTICS COUNTER ANIMATION
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-num');
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-val'), 10);
    const label = element.nextElementSibling.textContent;
    let count = 0;
    const duration = 2000; // 2 seconds
    const intervalTime = 20; // 20ms update frequency
    const step = target / (duration / intervalTime);
    
    const counter = setInterval(() => {
      count += step;
      if (count >= target) {
        clearInterval(counter);
        // Format final value depending on stat category
        if (label.toLowerCase().includes('retention')) {
          element.textContent = `${target}%`;
        } else if (label.toLowerCase().includes('placement')) {
          element.textContent = `${target}+`;
        } else if (label.toLowerCase().includes('voice')) {
          element.textContent = `${target}x`;
        } else {
          element.textContent = target;
        }
      } else {
        element.textContent = Math.floor(count);
      }
    }, intervalTime);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => statsObserver.observe(num));


  /* ==========================================================================
     5. DYNAMIC PROCESS TIMELINE PROGRESS TRACKER
     ========================================================================== */
  const processSteps = document.querySelectorAll('.process-step');
  const processLineActive = document.getElementById('process-line-active');
  const processWrapper = document.querySelector('.process-wrapper');

  const updateProcessTimeline = () => {
    if (!processWrapper) return;
    
    const wrapperRect = processWrapper.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate how far down the process section is scrolled (relative to the screen center)
    const triggerPoint = windowHeight * 0.6;
    const scrollStart = wrapperRect.top - triggerPoint;
    const totalHeight = wrapperRect.height;
    
    let percentScrolled = 0;
    
    if (scrollStart < 0) {
      percentScrolled = Math.min(Math.abs(scrollStart) / (totalHeight - 100), 1) * 100;
    }
    
    // Update the height of the active electric blue line
    processLineActive.style.height = `${percentScrolled}%`;
    
    // Highlight step milestones based on scrolling depth
    processSteps.forEach((step, idx) => {
      const stepRect = step.getBoundingClientRect();
      if (stepRect.top < triggerPoint) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', updateProcessTimeline);
  updateProcessTimeline(); // Initial layout update


  /* ==========================================================================
     6. TESTIMONIAL CAROUSEL SLIDER
     ========================================================================== */
  const testimonialsWrapper = document.getElementById('testimonials-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  
  let currentSlide = 0;
  const slideCount = slides.length;
  let autoplayInterval;

  const updateSlider = () => {
    // Translate slides container
    testimonialsWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update active dot indicator
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slideCount;
    updateSlider();
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateSlider();
  };

  // Dot Navigation Setup
  dotsContainer.innerHTML = ''; // Clear out placeholder dots
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('span');
    dot.classList.add('slider-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentSlide = i;
      updateSlider();
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  }

  // Button Listeners
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  // Autoplay functionality
  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 6000); // cycle every 6s
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  // Pause on hover
  const testimonialsSection = document.getElementById('testimonials');
  if (testimonialsSection) {
    testimonialsSection.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    testimonialsSection.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay(); // Start slider cycle


  /* ==========================================================================
     7. ACCORDION SYSTEM FOR FAQ
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      
      // Close other open FAQ panels (optional - editorial accordion style)
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('open')) {
          otherItem.classList.remove('open');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Toggle current panel
      if (isOpen) {
        item.classList.remove('open');
        content.style.maxHeight = null;
      } else {
        item.classList.add('open');
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });


  /* ==========================================================================
     8. BRIEF FORM HANDLING & SUCCESS OVERLAY
     ========================================================================== */
  const briefForm = document.getElementById('brief-form');
  const formSuccessOverlay = document.getElementById('form-success');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const submitBtn = document.getElementById('submit-btn');

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Validate project selection
      const projectTypeSelect = document.getElementById('project-type');
      if (!projectTypeSelect.value) {
        projectTypeSelect.style.borderColor = 'var(--color-coral)';
        return;
      }

      // Visual feedback - show loading state
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting Brief...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      // Simulate network request duration
      setTimeout(() => {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';

        // Clear input values
        briefForm.reset();
        
        // Show premium success overlay
        formSuccessOverlay.classList.add('active');
      }, 1200);
    });

    // Reset overlay trigger
    resetFormBtn.addEventListener('click', () => {
      formSuccessOverlay.classList.remove('active');
    });
  }


  /* ==========================================================================
     9. ACTIVE NAVBAR LINK HIGHLIGHTING
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  
  const highlightNavigation = () => {
    let scrollY = window.scrollY;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150; // offset header height
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', highlightNavigation);
  highlightNavigation(); // Initial highlight check

});
