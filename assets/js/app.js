const menuToggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelectorAll('header a[href^="#"]');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  mobileMenu.classList.toggle('hidden');
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  mobileMenu.classList.add('hidden');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const orderOptions = document.querySelectorAll('[data-order-type]');
const addressForm = document.querySelector('#address-form');
const addressInput = document.querySelector('#address');
const orderFeedback = document.querySelector('#order-feedback');

orderOptions.forEach((option) => option.addEventListener('click', () => {
  orderOptions.forEach((item) => item.classList.remove('selected'));
  option.classList.add('selected');
  addressForm.classList.remove('hidden');
  addressForm.classList.add('grid');
  addressInput.placeholder = option.dataset.orderType === 'domicilio'
    ? 'Escribe tu dirección o barrio'
    : 'Busca una tienda por ciudad o barrio';
  addressInput.focus();
}));

addressForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = addressInput.value.trim();
  orderFeedback.classList.remove('hidden');
  orderFeedback.textContent = query
    ? `Buscando disponibilidad cerca de ${query}...`
    : 'Ingresa una ubicación para continuar.';
});

document.querySelectorAll('.menu-tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.menu-tab').forEach((item) => item.classList.remove('active'));
  tab.classList.add('active');
  document.querySelectorAll('.menu-card').forEach((card) => {
    card.classList.toggle('is-hidden', tab.dataset.filter !== 'all' && card.dataset.category !== tab.dataset.filter);
  });
}));

const bindSearchForm = (formId, inputId, feedbackId, successText) => {
  const form = document.querySelector(formId);
  const input = document.querySelector(inputId);
  const feedback = document.querySelector(feedbackId);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();
    feedback.classList.remove('hidden');
    feedback.textContent = value ? successText(value) : 'Completa este campo para continuar.';
    feedback.className = `${feedback.className.replace(/text-(red|green|slate)-\d+/g, '').trim()} ${value ? 'text-green-700' : 'text-red-700'}`;
  });
};

bindSearchForm('#store-form', '#store-search', '#store-feedback', (value) => `Buscando tiendas cerca de ${value}...`);
bindSearchForm('#tracker-form', '#order-number', '#tracker-feedback', (value) => `Consultando el pedido #${value}...`);

const sections = document.querySelectorAll('main section[id]');
const desktopLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    desktopLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach((section) => observer.observe(section));

lucide.createIcons();
