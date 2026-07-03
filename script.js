const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
const revealEls = document.querySelectorAll('.reveal');
const skills = document.querySelectorAll('.skill');
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

// Current year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile navigation
navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

// Lightweight reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('skill-panel')) {
        skills.forEach((skill) => skill.classList.add('animated'));
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => {
  const delay = el.dataset.delay;
  if (delay) el.style.setProperty('--delay', `${delay}ms`);
  observer.observe(el);
});

// Portfolio filter
filterBtns.forEach((button) => {
  button.addEventListener('click', () => {
    filterBtns.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    workCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hide', !shouldShow);
    });
  });
});

// Active nav state
const sections = [...document.querySelectorAll('main section[id]')];
const setActiveNav = () => {
  const y = window.scrollY + 120;
  let current = '';

  sections.forEach((section) => {
    if (section.offsetTop <= y) current = section.id;
  });

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

// Testimonials slider
const testimonials = [
  {
    text: '“A smooth Shopify redesign with clean execution, better mobile flow, and strong attention to detail.”',
    name: 'eCommerce Founder',
    role: 'Shopify Redesign Project'
  },
  {
    text: '“The store became easier to manage, faster to browse, and much clearer for customers.”',
    name: 'DTC Brand Owner',
    role: 'Theme Customization'
  },
  {
    text: '“Reliable Shopify support with practical suggestions, clean code, and quick turnaround.”',
    name: 'Online Store Manager',
    role: 'Ongoing Shopify Support'
  }
];

let testimonialIndex = 0;
const textEl = document.getElementById('testimonialText');
const nameEl = document.getElementById('testimonialName');
const roleEl = document.getElementById('testimonialRole');

function updateTestimonial() {
  const current = testimonials[testimonialIndex];
  if (!textEl || !nameEl || !roleEl) return;
  textEl.textContent = current.text;
  nameEl.textContent = current.name;
  roleEl.textContent = current.role;
}

document.querySelectorAll('.slide-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dir = btn.dataset.dir;
    testimonialIndex = dir === 'next'
      ? (testimonialIndex + 1) % testimonials.length
      : (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
  });
});
