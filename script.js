const intro = document.getElementById('intro');
window.addEventListener('load', () => {
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 250 : 1900;
  setTimeout(() => intro.classList.add('done'), delay);
});

const hotspotCard = document.getElementById('hotspotCard');
const hotspotTitle = document.getElementById('hotspotTitle');
const hotspotCopy = document.getElementById('hotspotCopy');
document.querySelectorAll('.hotspot').forEach(button => {
  button.addEventListener('click', () => {
    hotspotTitle.textContent = button.dataset.title;
    hotspotCopy.textContent = button.dataset.copy;
    hotspotCard.classList.add('open');
  });
});
document.getElementById('hotspotClose').addEventListener('click', () => hotspotCard.classList.remove('open'));

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.section-heading, .mode-card, .engineering-list article, .application-card, .timeline-item, .person-card, .guides > div').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
