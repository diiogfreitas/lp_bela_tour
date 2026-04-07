// ============================
// BELA TOUR — PREMIUM INTERACTIONS
// ============================

document.addEventListener('DOMContentLoaded', () => {
  // --- HEADER SCROLL ---
  const header = document.getElementById('header');
  const scrollThreshold = 60;

  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > scrollThreshold);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- MOBILE NAV ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMobile = document.getElementById('navMobile');

  mobileToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    mobileToggle.classList.toggle('active');
    mobileToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // --- HERO SLIDESHOW ---
  const heroSlides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  if (heroSlides.length > 1) {
    setInterval(() => {
      const prevSlide = currentSlide;
      currentSlide = (currentSlide + 1) % heroSlides.length;
      // Add active to next slide FIRST (crossfade — both visible briefly)
      heroSlides[currentSlide].classList.add('active');
      // Then remove from previous after a small delay
      setTimeout(() => {
        heroSlides[prevSlide].classList.remove('active');
      }, 100);
    }, 5000);
  }

  // --- TESTIMONIALS SLIDER (centered carousel) ---
  const track = document.getElementById('testimonialTrack');
  const cards = track ? track.querySelectorAll('.testimonial-card') : [];
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('testimonialDots');
  
  // The "active" card index (the one in the center)
  let activeIndex = 0;

  function getVisibleCount() {
    return 1;
  }

  function updateSlider() {
    if (!track || cards.length === 0) return;
    
    const visible = getVisibleCount();
    const gap = 0;
    const card = cards[0];
    const cardWidth = card.offsetWidth + gap;
    
    // For centered layout: offset so active card is in the middle
    // When visible=3, we want activeIndex to be the center card
    // When visible=1, just show the activeIndex card
    let offset;
    
    if (visible >= 3) {
      // Center the active card: offset = activeIndex * cardWidth - 1 card width (to put it in center)
      offset = activeIndex * cardWidth;
      // Start 1 card before so active is centered
      offset = Math.max(0, (activeIndex - 1) * cardWidth);
      // Don't go past the end
      const maxOffset = (cards.length - visible) * cardWidth;
      offset = Math.min(offset, maxOffset);
      offset = Math.max(0, offset);
    } else if (visible === 2) {
      offset = activeIndex * cardWidth;
      const maxOffset = (cards.length - visible) * cardWidth;
      offset = Math.min(offset, maxOffset);
      offset = Math.max(0, offset);
    } else {
      offset = activeIndex * cardWidth;
    }
    
    track.style.transform = `translateX(-${offset}px)`;

    // Update active card styling
    cards.forEach((c, i) => {
      c.classList.toggle('active', i === activeIndex);
    });

    // Update dots
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < cards.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === activeIndex ? ' active' : '');
      dot.addEventListener('click', () => {
        activeIndex = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      updateSlider();
    });
    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % cards.length;
      updateSlider();
    });
  }

  createDots();
  updateSlider();
  
  window.addEventListener('resize', () => {
    createDots();
    updateSlider();
  });

  // --- FAQ ACCORDION ---
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all items
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // --- CONTACT FORM ---
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = form.querySelector('#nome').value;
      const telefone = form.querySelector('#telefone').value;
      const destino = form.querySelector('#destino').value;
      const mensagem = form.querySelector('#mensagem').value;

      // Build WhatsApp message
      let msg = `Olá! Meu nome é ${nome}.`;
      if (destino) msg += ` Tenho interesse em viajar para ${destino}.`;
      if (mensagem) msg += ` ${mensagem}`;
      msg += ` Meu telefone: ${telefone}. Gostaria de receber uma proposta personalizada!`;

      const whatsappUrl = `https://wa.me/5548999999999?text=${encodeURIComponent(msg)}`;

      // Visual feedback
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Redirecionando para WhatsApp...';
      submitBtn.style.background = '#25D366';

      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        form.reset();
      }, 800);
    });
  }

  // --- SCROLL ANIMATIONS (Intersection Observer) ---
  const animatedElements = document.querySelectorAll('[data-animate]');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger animation for sibling elements
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all
    animatedElements.forEach(el => el.classList.add('visible'));
  }

  // --- SMOOTH SCROLL for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Active nav link highlight ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });
});
