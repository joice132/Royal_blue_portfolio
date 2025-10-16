function toggleMode(){
  const root = document.documentElement;
  const isLight = root.classList.toggle('light');
  localStorage.setItem('mode', isLight ? 'light' : 'dark');
}
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('mode');
  if (saved === 'light') document.documentElement.classList.add('light');
  const footer = document.getElementById('year'); if (footer) footer.textContent = new Date().getFullYear();
});

// Simple Lightbox
(() => {
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = `
    <div class="lb-frame" role="dialog" aria-modal="true" aria-label="Image viewer">
      <button class="lb-close" aria-label="Close">✕</button>
      <img class="lb-img" alt="">
      <div class="lb-caption"></div>
      <button class="lb-btn lb-prev" aria-label="Previous">‹</button>
      <button class="lb-btn lb-next" aria-label="Next">›</button>
    </div>`;
  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector('.lb-img');
  const capEl = overlay.querySelector('.lb-caption');
  const btnPrev = overlay.querySelector('.lb-prev');
  const btnNext = overlay.querySelector('.lb-next');
  const btnClose = overlay.querySelector('.lb-close');

  let images = []; let index = 0; let touchX = null;

  function show(i){
    index = (i + images.length) % images.length;
    const node = images[index];
    imgEl.src = node.getAttribute('src');
    imgEl.alt = node.getAttribute('alt') || '';
    capEl.textContent = node.getAttribute('alt') || '';
  }
  function open(galleryImgs, start){
    images = Array.from(galleryImgs);
    overlay.classList.add('open'); document.body.style.overflow = 'hidden';
    show(start); imgEl.focus();
  }
  function close(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }

  document.addEventListener('click', (e) => {
    const img = e.target.closest('.gallery img'); if (!img) return;
    e.preventDefault();
    const gallery = img.closest('.gallery');
    const galleryImgs = gallery.querySelectorAll('img');
    const start = Array.from(galleryImgs).indexOf(img);
    open(galleryImgs, start);
  });

  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  btnClose.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (!e.target.closest('.lb-frame') || e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(index + 1); if (e.key === 'ArrowLeft') show(index - 1);
  });
  overlay.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, {passive:true});
  overlay.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { if (dx < 0) show(index + 1); else show(index - 1); }
    touchX = null;
  });
})();

// ===== Contact form: mailto-based send =====
function sendMailto(e){
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const subject = data.get('subject').trim();
  const message = data.get('message').trim();
  if(!name || !email || !subject || !message){
    status.textContent = 'Please fill in all fields.'; return false;
  }
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const mailto = `mailto:joicemmagdalene@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  window.location.href = mailto;
  status.textContent = 'Opening your email app…';
  return false;
}

// ===== Carousel buttons =====
(function(){
  const car = document.querySelector('.carousel');
  if(!car) return;
  const track = car.querySelector('.car-track');
  const prev = car.querySelector('.car-prev');
  const next = car.querySelector('.car-next');

  function scrollBy(amount){
    track.scrollBy({left: amount, behavior: 'smooth'});
  }
  prev.addEventListener('click', ()=> scrollBy(-300));
  next.addEventListener('click', ()=> scrollBy(300));
})();
