// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // floating CTA
  document.getElementById('floatingCta').classList.toggle('visible', window.scrollY > 400);
});

// ── MOBILE NAV ──
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── TESTIMONIAL SLIDER ──
const track = document.getElementById('testiTrack');
const dotsContainer = document.getElementById('testiDots');
const cards = track.querySelectorAll('.testi-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let visibleCount = getVisibleCount();

function getVisibleCount() {
  return window.innerWidth <= 768 ? 1 : window.innerWidth <= 900 ? 2 : 3;
}

const totalSlides = Math.ceil(cards.length / getVisibleCount());

// Build dots
function buildDots() {
  dotsContainer.innerHTML = '';
  const count = Math.ceil(cards.length / visibleCount);
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === currentIndex ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }
}

function updateDots() {
  dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

function goTo(index) {
  const maxIndex = Math.ceil(cards.length / visibleCount) - 1;
  currentIndex = Math.max(0, Math.min(index, maxIndex));
  const cardWidth = cards[0].offsetWidth + 24; // gap
  track.style.transform = `translateX(-${currentIndex * visibleCount * cardWidth}px)`;
  updateDots();
}

prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

// Auto-play
let autoplay = setInterval(() => {
  const maxIndex = Math.ceil(cards.length / visibleCount) - 1;
  goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
}, 5000);

track.addEventListener('mouseenter', () => clearInterval(autoplay));
track.addEventListener('mouseleave', () => {
  autoplay = setInterval(() => {
    const maxIndex = Math.ceil(cards.length / visibleCount) - 1;
    goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }, 5000);
});

window.addEventListener('resize', () => {
  visibleCount = getVisibleCount();
  currentIndex = 0;
  buildDots();
  goTo(0);
});

buildDots();

// ── BOOKING FORM ──
const form = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('[type="submit"]');
  const btnText = document.getElementById('btnText');

  // Simulate submission
  btnText.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  setTimeout(() => {
    form.style.display = 'none';
    formSuccess.classList.add('show');
  }, 1500);
});

// ── SMOOTH ACTIVE NAV HIGHLIGHTING ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--gold2)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
