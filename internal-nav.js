(() => {
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.setAttribute('aria-label','ناوبری سایت');
  nav.innerHTML = `
    <a class="nav-item" href="index.html"><span>⌂</span><span>خانه</span></a>
    <a class="nav-item" href="song.html"><span>♫</span><span>آهنگ</span></a>
    <button class="nav-item" id="refreshSite" type="button"><span>↻</span><span>تازه‌سازی</span></button>`;
  document.body.appendChild(nav);

  const path = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.nav-item').forEach((el) => {
    if ((path === 'song.html' && el.getAttribute('href') === 'song.html') ||
        (path === 'index.html' && el.getAttribute('href') === 'index.html')) el.classList.add('active');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX-r.left)/r.width)*100}%`);
      el.style.setProperty('--my', `${((e.clientY-r.top)/r.height)*100}%`);
    });
  });
  nav.querySelector('#refreshSite').onclick = () => location.reload();
})();
