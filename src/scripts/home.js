/* Homepage. Inlined at the end of the body so nothing flashes before it runs. */
const h=document.documentElement,$$=q=>[...document.querySelectorAll(q)];
const c=document.getElementById('clock'),tick=()=>c.textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Riyadh'});tick();setInterval(tick,1000);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:810px)');let start=()=>{};
$$('.card').forEach(e=>{const on=v=>()=>e.classList.toggle('on',v);e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&on(true)());e.addEventListener('pointerleave',on(false));e.addEventListener('focus',()=>e.matches(':focus-visible')&&on(true)());e.addEventListener('blur',on(false))});
if(!still){
  /* Entrances: one spring, rising 150px, played once as each block comes into view */
  const ease=getComputedStyle(h).getPropertyValue('--slow').trim(),plan=new Map,
  add=(q,y,delay=()=>0)=>$$(q).forEach((e,i)=>{e.classList.add('pre');plan.set(e,[y,delay(i)])}),
  play=e=>{const [y,d]=plan.get(e);e.classList.remove('pre');e.animate([{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],{duration:1800,delay:d,easing:ease,fill:'backwards'})};
  add('.hero h1',150);add('.hero .glow',150,()=>100);add('.logos',150,()=>300);add('.card',150,i=>i%2*100);
  add('.skills>div',0);add('.skills ul',150);add('.faq h2',150);add('.faq details',150,i=>i*100);add('.end>*',30,i=>i*100);add('footer>*',30,i=>i*100);
  start=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);play(e.target)}}));plan.forEach((_,e)=>io.observe(e))};
  /* Loops rest while off screen */
  const nap=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('rest',!e.isIntersecting)));$$('.logos,.hero .glow').forEach(e=>nap.observe(e));
  /* Logo strip: 50px a second, half that under the pointer */
  const strip=document.querySelector('.logos'),pace=()=>strip.style.setProperty('--t',strip.firstElementChild.offsetWidth/50+'s'),rate=r=>()=>strip.getAnimations({subtree:true}).forEach(a=>a.animationName==='run'&&a.updatePlaybackRate(r));
  addEventListener('load',pace);strip.addEventListener('pointerenter',rate(.5));strip.addEventListener('pointerleave',rate(1));
  /* Service cards shrink as the next slides over. Positions are measured on resize only, never while scrolling */
  const li=$$('.skills li'),ul=li[0].parentElement;let at=[],end=0,near=false,queued=false,prev=[];
  const place=()=>{queued=false;if(!near)return;const y=scrollY,top=at.map(o=>Math.min(Math.max(o.y-y,o.stick),end-y-o.h));
    li.forEach((e,i)=>{let k=1;for(let j=i+1;j<li.length;j++)k-=.05*Math.min(1,Math.max(0,1-(top[j]-top[i]-14)/(at[i].h+16)));k=+k.toFixed(4);if(k!==prev[i])e.style.transform=`scale(${prev[i]=k})`})},
  ask=()=>{if(!queued){queued=true;requestAnimationFrame(place)}},
  measure=()=>{const r=ul.getBoundingClientRect(),pad=parseFloat(getComputedStyle(ul).paddingTop);let y=r.top+scrollY+pad;end=r.bottom+scrollY;at=li.map((e,i)=>{const o={y,h:e.offsetHeight,stick:128+i*14};y+=o.h+30;return o});ask()};
  new IntersectionObserver(([e])=>{near=e.isIntersecting;ask()}).observe(ul);new ResizeObserver(measure).observe(document.body);addEventListener('scroll',ask,{passive:true});
}
/* Questions: animate height both ways, one open at a time */
const qs=[...document.querySelectorAll('.faq details')],calm=matchMedia('(prefers-reduced-motion:reduce)');
const move=(d,open)=>{const from=d.offsetHeight;d._a?.cancel();if(open&&!d.open){d.classList.add('shut');d.open=true;d.offsetHeight}d.classList.toggle('shut',!open);
  const sum=d.querySelector('summary').offsetHeight,to=open?sum+d.querySelector('p').offsetHeight:sum,a=d._a=d.animate({height:[from+'px',to+'px']},{duration:calm.matches?0:380,easing:'cubic-bezier(.3,.7,.2,1)'});
  a.onfinish=()=>{d._a=null;if(!open){d.open=false;d.classList.remove('shut')}}};
qs.forEach(d=>{d.removeAttribute('name');d.querySelector('summary').onclick=e=>{e.preventDefault();const open=!d.open||d.classList.contains('shut');qs.forEach(o=>o!==d&&o.open&&!o.classList.contains('shut')&&move(o,false));move(d,open)}});
/* Fit the Arabic hero lines to the last line: kashida first, then a hair of word spacing.
   Five per joint at most: Thmanyah draws a curved stroke up to five and a flat bar beyond */
const even=()=>{const ls=[...document.querySelectorAll('.ln')],w=e=>e.getBoundingClientRect().width,to=w(ls[2]);if(!to)return;
  ls.slice(0,2).forEach(e=>{const t=e.dataset.t,g=t.split('*').length-1,set=n=>{let k=0;e.textContent=t.replace(/\*/g,()=>'ـ'.repeat(Math.floor(n/g)+(k++<n%g?1:0)))};
    e.style.wordSpacing='';let n=2;set(n);while(n<g*5&&w(e)<=to)set(++n);if(w(e)>to)set(n-1);
    e.style.wordSpacing=(to-w(e))/(e.textContent.split(' ').length-1)/parseFloat(getComputedStyle(e).fontSize)+'em'})};
document.fonts.load('700 64px Thmanyah','ريان').finally(()=>{even();start()});addEventListener('languagechange-site',even);
