const menu = document.getElementById('menu');
document.getElementById('menuBtn').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
document.querySelectorAll('.zoom img').forEach(img => img.addEventListener('click', () => {
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lightbox.classList.add('open');
}));
lightbox.addEventListener('click', e => { if (e.target !== lbImg) lightbox.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
