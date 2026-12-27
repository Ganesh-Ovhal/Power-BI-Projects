// ===========================
// app.js — Petpooja Fine Dine POS
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollAnimations();
  initCounterAnimations();
  initMockupInteraction();
});

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load
}

// ===== HAMBURGER MENU =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const bars = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    bars[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    bars[1].style.opacity = isOpen ? '0' : '1';
    bars[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const bars = hamburger.querySelectorAll('span');
      bars[0].style.transform = '';
      bars[1].style.opacity = '1';
      bars[2].style.transform = '';
    });
  });
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || '0');
        setTimeout(() => {
          el.classList.add('animate');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  // Observe feature cards
  document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
  });

  // Observe steps
  document.querySelectorAll('.step').forEach(step => {
    observer.observe(step);
  });
}

// ===== COUNTER ANIMATIONS =====
function initCounterAnimations() {
  const statNums = document.querySelectorAll('.stat-num[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));
}

function animateCounter(el, target) {
  const duration = 1800;
  const start = performance.now();

  const tick = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quad
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    if (target >= 1000) {
      el.textContent = current.toLocaleString('en-IN') + '+';
    } else {
      el.textContent = current + '+';
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      if (target >= 1000) {
        el.textContent = target.toLocaleString('en-IN') + '+';
      } else {
        el.textContent = target + '+';
      }
    }
  };

  requestAnimationFrame(tick);
}

// ===== MOCKUP INTERACTIVE TABLE CLICKS =====
function initMockupInteraction() {
  const tables = document.querySelectorAll('.mock-table');
  const orderItems = document.querySelectorAll('.mock-order-item');

  const demoOrders = [
    [
      { name: 'Butter Chicken', price: '₹340' },
      { name: 'Garlic Naan ×2', price: '₹80' },
      { name: 'Raita', price: '₹60' },
    ],
    [
      { name: 'Paneer Tikka', price: '₹280' },
      { name: 'Dal Makhani', price: '₹220' },
      { name: 'Butter Naan ×3', price: '₹90' },
    ],
    [
      { name: 'Mutton Biryani', price: '₹420' },
      { name: 'Mango Lassi', price: '₹120' },
      { name: 'Rasgulla', price: '₹80' },
    ],
    [
      { name: 'Veg Thali', price: '₹250' },
      { name: 'Masala Chai ×2', price: '₹60' },
      { name: 'Gulab Jamun', price: '₹90' },
    ],
  ];

  tables.forEach((table, i) => {
    table.style.cursor = 'pointer';
    table.addEventListener('click', () => {
      // Highlight selected table
      tables.forEach(t => t.style.outline = 'none');
      table.style.outline = '2px solid #fff';

      // Update order list
      const orders = demoOrders[i % demoOrders.length];
      const allItems = document.querySelectorAll('.mock-order-item');
      allItems.forEach((item, idx) => {
        if (orders[idx]) {
          const spans = item.querySelectorAll('span');
          if (spans.length >= 2) {
            spans[0].textContent = orders[idx].name;
            spans[1].textContent = orders[idx].price;
          }
        }
      });

      // Animate total
      const total = document.querySelector('.mock-order-total');
      if (total) {
        const totalPrice = orders.reduce((sum, o) => {
          return sum + parseInt(o.price.replace('₹', '').replace(/×\d+/, '').trim() || '0');
        }, 0);
        const spans = total.querySelectorAll('span');
        if (spans.length >= 2) {
          spans[1].textContent = '₹' + totalPrice;
        }
      }
    });
  });

  // Mockup button click
  const mockBtn = document.querySelector('.mock-btn');
  if (mockBtn) {
    mockBtn.addEventListener('click', () => {
      const original = mockBtn.textContent;
      mockBtn.textContent = '✓ Bill Printed!';
      mockBtn.style.background = '#10B981';
      setTimeout(() => {
        mockBtn.textContent = original;
        mockBtn.style.background = '';
      }, 1500);
    });
  }
}

// ===== SMOOTH CTA BUTTON HOVER RIPPLE =====
document.querySelectorAll('.btn-primary, .btn-demo').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      background: rgba(255,255,255,0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.5s linear;
      pointer-events: none;
    `;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function highlightNavOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--primary)';
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

highlightNavOnScroll();

// ===== INTEGRATION LOGO MARQUEE EFFECT =====
(function initMarquee() {
  const logos = document.querySelector('.integrations-logos');
  if (!logos) return;

  logos.style.cssText += `
    animation: marquee 20s linear infinite;
    white-space: nowrap;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .integrations-logos:hover { animation-play-state: paused; }
  `;
  document.head.appendChild(style);

  // Duplicate children for seamless loop
  const items = logos.querySelectorAll('.integ-logo');
  items.forEach(item => {
    const clone = item.cloneNode(true);
    logos.appendChild(clone);
  });
})();

// ===== FEATURE CARD TILT ON HOVER =====
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
  });
});

console.log('%cPetpooja Fine Dine POS 🍽️', 'color:#FF6B35;font-size:20px;font-weight:bold;');
console.log('%cBuilt with ❤️ in India', 'color:#6C63FF;font-size:13px;');
