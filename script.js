const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth'});
    }
  });
});

const form = document.getElementById('orderForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const message = [
    'Здравствуйте! Хочу оставить заявку в CARAMELEN.',
    'Имя: ' + (data.get('name') || ''),
    'Запрос: ' + (data.get('type') || ''),
    'Пожелания: ' + (data.get('message') || 'Не указаны')
  ].join('\n');
  const url = 'https://wa.me/79517771515?text=' + encodeURIComponent(message);
  window.open(url, '_blank', 'noopener');
});
