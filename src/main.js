import './style.css';

const cursor = document.querySelector('.cursor');
const finePointer = window.matchMedia('(pointer: fine)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (finePointer && !reducedMotion) {
  let mouseX = innerWidth / 2, mouseY = innerHeight / 2, currentX = mouseX, currentY = mouseY;
  window.addEventListener('mousemove', (event) => { mouseX = event.clientX; mouseY = event.clientY; document.documentElement.style.setProperty('--mx', `${(mouseX / innerWidth - .5) * 2}`); document.documentElement.style.setProperty('--my', `${(mouseY / innerHeight - .5) * 2}`); });
  const tick = () => { currentX += (mouseX - currentX) * .16; currentY += (mouseY - currentY) * .16; cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`; requestAnimationFrame(tick); };
  tick();
  document.querySelectorAll('.magnetic, button').forEach((el) => { el.addEventListener('mouseenter', () => cursor.classList.add('hover')); el.addEventListener('mouseleave', () => cursor.classList.remove('hover')); });
  document.querySelectorAll('.hero-field, .contact-glow').forEach((field) => { field.style.transform = 'translate3d(calc(var(--mx, 0) * -8px), calc(var(--my, 0) * -8px), 0)'; });
}

const revealObserver = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }); }, { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => anchor.addEventListener('click', (event) => { const target = document.querySelector(anchor.getAttribute('href')); if (target) { event.preventDefault(); target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); } }));
