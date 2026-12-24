/* Shared by the project pages. Loaded in <head> so language and transition are ready before first paint. */
const root=document.documentElement;
const setLang=l=>{root.lang=l;root.dir=l==='en'?'ltr':'rtl'};
setLang(localStorage.getItem('lang')==='en'?'en':'ar');

/* Next project: its colour fills the screen while its name travels to the new page's title.
   Browsers without cross-page transitions simply open the page. */
const project=u=>/\/d2-(?!case)[^/]*$/.test(new URL(u).pathname);
addEventListener('pageswap',e=>{
  e.viewTransition?.ready.catch(()=>{}); /* e.g. the homepage has no transition */
  const a=e.activation;
  if(!e.viewTransition||a?.navigationType!=='push'||!project(a.entry.url))return;
  root.classList.add('leaving');
  e.viewTransition.finished.finally(()=>root.classList.remove('leaving'));
});
addEventListener('pagereveal',e=>{
  root.classList.remove('leaving');
  const a=window.navigation?.activation;
  if(!e.viewTransition)return;
  e.viewTransition.ready.catch(()=>{}); /* a skipped transition is fine */
  if(a?.navigationType!=='push'||!a.from?.url||!project(a.from.url))return e.viewTransition.skipTransition();
  root.classList.add('arriving');
  e.viewTransition.finished.finally(()=>root.classList.remove('arriving'));
});

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('lang').onclick=()=>{const l=root.lang==='ar'?'en':'ar';setLang(l);localStorage.setItem('lang',l)};
  /* A tap on any screen opens it large; Escape or another tap closes it */
  const box=document.getElementById('big'),pic=box.firstElementChild;
  document.querySelectorAll('.shots button').forEach(b=>b.onclick=()=>{const i=b.firstElementChild;pic.src=i.src;pic.alt=i.alt;box.showModal()});
  box.onclick=()=>box.close();
});
