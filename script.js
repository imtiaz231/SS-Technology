
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('form'), status = document.getElementById('status');
form?.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const data = await res.json();
    if (!data.success) throw new Error();
    form.reset();
    status.textContent = 'Request sent. We will contact you to arrange a meeting.';
  } catch {
    status.textContent = 'Your request was not sent. Please check your connection and try again.';
  }
  button.disabled = false;
});

const menu=document.getElementById('menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',document.getElementById('links').classList.toggle('open'));
const slides=[...document.querySelectorAll('.slide')];
if(slides.length){
  let n=0,timer;
  const show=i=>{n=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===n));};
  const stop=()=>{clearInterval(timer);timer=null;pause.textContent='Play';};
  const play=()=>{timer=setInterval(()=>show(n+1),6000);pause.textContent='Pause';};
  const pause=document.getElementById('pause');
  document.getElementById('prev').onclick=()=>{stop();show(n-1)};
  document.getElementById('next').onclick=()=>{stop();show(n+1)};
  pause.onclick=()=>timer?stop():play();
  matchMedia('(prefers-reduced-motion: reduce)').matches?stop():play();
}
const tabs=[...document.querySelectorAll('[role=tab]')];
tabs.forEach(t=>t.onclick=()=>tabs.forEach(x=>{x.setAttribute('aria-selected',x===t);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==t;}));
