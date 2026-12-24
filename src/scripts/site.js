/* Inlined in <head> on every page, so the language and the page transition are ready before first paint. */
const root=document.documentElement;
const saved=()=>{try{return localStorage.getItem('lang')}catch{return null}};
const setLang=l=>{
  root.lang=l;root.dir=l==='en'?'ltr':'rtl';
  document.title=root.dataset[l==='en'?'titleEn':'titleAr'];
  document.getElementById('lang')?.setAttribute('aria-label',l==='en'?'العربية':'English');
};
setLang(saved()==='en'?'en':'ar');

/* Next project: its colour fills the screen while its name travels to the new page's title.
   Browsers without cross-page transitions simply open the page. */
const project=u=>/^\/work\/[^/]+\/?$/.test(new URL(u).pathname);
const quiet=t=>[t.ready,t.finished,t.updateCallbackDone].forEach(p=>p?.catch(()=>{})); /* a skipped transition is fine */
addEventListener('pageswap',e=>{
  if(!e.viewTransition)return;
  quiet(e.viewTransition);
  const a=e.activation;
  if(a?.navigationType!=='push'||!a.entry?.url||!project(a.entry.url))return;
  root.classList.add('leaving');
  e.viewTransition.finished.catch(()=>{}).then(()=>root.classList.remove('leaving'));
});
addEventListener('pagereveal',e=>{
  root.classList.remove('leaving');
  if(!e.viewTransition)return;
  quiet(e.viewTransition);
  const a=window.navigation?.activation;
  if(a?.navigationType!=='push'||!a.from?.url||!project(a.from.url)||!project(location.href))return e.viewTransition.skipTransition();
  root.classList.add('arriving');
  e.viewTransition.finished.catch(()=>{}).then(()=>root.classList.remove('arriving'));
});

document.addEventListener('DOMContentLoaded',()=>{
  setLang(root.lang);
  document.getElementById('lang').onclick=()=>{
    const l=root.lang==='ar'?'en':'ar';setLang(l);
    try{localStorage.setItem('lang',l)}catch{}
    dispatchEvent(new Event('languagechange-site'));
  };
  /* A tap on any screen opens it large; Escape or another tap closes it */
  const box=document.getElementById('big');if(!box)return;
  const pic=box.firstElementChild;
  document.querySelectorAll('.shots button').forEach(b=>b.onclick=()=>{
    const i=b.firstElementChild;pic.src=i.dataset.full;
    pic.alt=document.getElementById(b.getAttribute('aria-labelledby')).innerText;box.showModal();
  });
  box.onclick=()=>box.close();
});
