const birthDate = new Date(2008, 1, 3);
const html = document.documentElement;
const savedTheme = localStorage.getItem('siavash-theme');
html.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

function calculateAge(dateOfBirth) {
  const today = new Date();
  let age = today.getFullYear() - dateOfBirth.getFullYear();
  const birthday = new Date(today.getFullYear(), dateOfBirth.getMonth(), dateOfBirth.getDate());
  if (today < birthday) age--;
  return age;
}

const age = document.getElementById('age');
const year = document.getElementById('year');
if (age) age.textContent = calculateAge(birthDate);
if (year) year.textContent = new Date().getFullYear();

const clock = document.getElementById('clockTime');
const date = document.getElementById('clockDate');
function updateClock(){
  const now = new Date();
  const time = new Intl.DateTimeFormat('fa-IR',{hour:'2-digit',minute:'2-digit'}).format(now);
  const day = new Intl.DateTimeFormat('fa-IR',{year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  if(clock) clock.textContent = time;
  if(date) date.textContent = day;
}
updateClock();
setInterval(updateClock, 30000);

const socials = {
  telegram:{icon:'✈️',title:'تلگرام',text:'شناسه را بردار و با یک لمس وارد صفحه شو.',handle:'@Siavashzj',url:'https://t.me/Siavashzj'},
  instagram:{icon:'◎',title:'اینستاگرام',text:'شناسه آماده است؛ کپی کن یا مستقیم وارد پروفایل شو.',handle:'@siavash._.jb',url:'https://instagram.com/siavash._.jb'},
  discord:{icon:'◉',title:'دیسکورد',text:'شناسه‌ام همین‌جاست؛ می‌توانی آن را کپی کنی.',handle:'happybud',url:'https://discord.com/users/happybud'}
};

const modal = document.getElementById('socialModal');
let selectedSocial = null;
if(modal){
  const icon = document.getElementById('modalIcon');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');
  const handle = document.getElementById('modalHandle');
  const copy = document.getElementById('copyHandle');
  const visit = document.getElementById('visitHandle');

  document.querySelectorAll('.social').forEach(btn=>btn.addEventListener('click',()=>{
    selectedSocial = socials[btn.dataset.social];
    icon.textContent = selectedSocial.icon;
    title.textContent = selectedSocial.title;
    text.textContent = selectedSocial.text;
    handle.textContent = selectedSocial.handle;
    copy.textContent = 'کپی شناسه';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
  }));
  const close = ()=>{ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); };
  document.getElementById('modalClose').onclick = close;
  modal.addEventListener('click',e=>{if(e.target===modal) close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape') close();});
  copy.onclick = async ()=>{
    if(!selectedSocial) return;
    try{await navigator.clipboard.writeText(selectedSocial.handle);copy.textContent='کپی شد ✓';}
    catch{copy.textContent='کپی نشد';}
    setTimeout(()=>copy.textContent='کپی شناسه',1400);
  };
  visit.onclick = ()=>{ if(selectedSocial) window.open(selectedSocial.url,'_blank','noopener,noreferrer'); };
}

function setTheme(theme){
  html.dataset.theme = theme;
  localStorage.setItem('siavash-theme',theme);
  document.querySelectorAll('.theme-option').forEach(x=>x.classList.toggle('active',x.dataset.theme===theme));
}

const themeSheet = document.getElementById('themeSheet');
const menuButton = document.getElementById('menuButton');
const closeTheme = ()=>{themeSheet?.classList.remove('open');menuButton?.classList.remove('open');themeSheet?.setAttribute('aria-hidden','true');};
if(menuButton && themeSheet){
  menuButton.addEventListener('click',()=>{
    const open = !themeSheet.classList.contains('open');
    themeSheet.classList.toggle('open',open);
    menuButton.classList.toggle('open',open);
    themeSheet.setAttribute('aria-hidden',open?'false':'true');
  });
  themeSheet.addEventListener('click',e=>{if(e.target===themeSheet) closeTheme();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape') closeTheme();});
  document.querySelectorAll('.theme-option').forEach(option=>option.addEventListener('click',()=>{setTheme(option.dataset.theme);closeTheme();}));
  setTheme(html.dataset.theme);
}

function interactive(el){
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',`${((e.clientX-r.left)/r.width)*100}%`);
    el.style.setProperty('--my',`${((e.clientY-r.top)/r.height)*100}%`);
  });
}
document.querySelectorAll('.link,.glass,.menu-button,.action-pill,.theme-option').forEach(interactive);
