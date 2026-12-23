// Tabs: each section has its own address (#experience, #education, ...),
// so links and the browser's back button work. The "tab-" prefix on the section
// ids stops the browser from scrolling past the header.
const sections = [...document.querySelectorAll('main > section')];
const links = [...document.querySelectorAll('nav a')];

function showSection(moveFocus) {
  const id = 'tab-' + location.hash.slice(1);
  const current = sections.find((s) => s.id === id) || sections[0];
  sections.forEach((s) => { s.hidden = s !== current; });
  links.forEach((a) => {
    if ('tab-' + a.hash.slice(1) === current.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (moveFocus) current.querySelector('h1').focus({ preventScroll: true });
}
window.addEventListener('hashchange', () => showSection(true));
showSection(false);

// Expandable jobs (one open at a time) and skill groups (any number open).
function setOpen(button, open) {
  button.setAttribute('aria-expanded', open);
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}
const jobs = [...document.querySelectorAll('.job-head')];
const skills = [...document.querySelectorAll('.skill-head')];
[...jobs, ...skills].forEach((button) => {
  setOpen(button, false);
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    if (jobs.includes(button)) jobs.forEach((j) => setOpen(j, false));
    setOpen(button, open);
  });
});

// Photo carousel: captions and dot labels come from each image's data attributes.
const slides = [...document.querySelectorAll('.stage img')];
const dots = document.querySelector('.dots');
const caption = document.querySelector('.caption');
let slide = 0;

slides.forEach((img, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show photo ' + (i + 1) + ': ' + img.dataset.label);
  const tip = document.createElement('span');
  tip.className = 'tip';
  tip.textContent = img.dataset.label;
  dot.append(tip);
  dot.addEventListener('click', () => showSlide(i));
  dots.append(dot);

  const text = document.createElement('span');
  text.textContent = img.dataset.caption;
  caption.append(text);
});

function showSlide(i) {
  slide = (i + slides.length) % slides.length;
  slides.forEach((img, n) => img.classList.toggle('on', n === slide));
  [...dots.children].forEach((dot, n) => {
    if (n === slide) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  [...caption.children].forEach((text, n) => text.classList.toggle('on', n === slide));
}
document.querySelector('.prev').addEventListener('click', () => showSlide(slide - 1));
document.querySelector('.next').addEventListener('click', () => showSlide(slide + 1));
showSlide(0);
