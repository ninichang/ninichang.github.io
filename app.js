const RESUME="https://nini-portfolio-test-1211.oaken-grass-6384.chatgpt.site/assets/3a92645aca97bb78.jpg";
let pages; const titles={'tiktok-ranking-evaluation':'Ranking Evaluation — Nini Chang',home:'Nini Chang — Product Manager','tiktok-eval':'TikTok — Nini Chang','shopback-home':'ShopBack — Nini Chang','shopee-feed':'Shopee — Nini Chang','tiktok-automation':'Evaluation automation — Nini Chang','tiktok-try-on':'Virtual try-on — Nini Chang',systems:'System Architecture — Nini Chang','self-initiated':'Self Initiated — Nini Chang','order-cancellation-api':'Order Cancellation API Demo — Nini Chang','muse-outfit-agent':'Muse Outfit Agent — Nini Chang'};
function render(){const key=location.hash.slice(1)||'home'; document.getElementById('root').innerHTML=pages[key]||pages.home;document.title=titles[key]||titles.home;window.scrollTo(0,0);watchSystemsSections();}
fetch('pages.json?v=2162a07', {cache:'no-cache'}).then(r=>r.json()).then(p=>{pages=p;render()}).catch(()=>{document.getElementById('root').textContent='Unable to load the portfolio. Please refresh.'});
window.addEventListener('hashchange',render);
const dialog=document.getElementById('lightbox');
let lastFocus;
function show(src,alt){lastFocus=document.activeElement;dialog.querySelector('img').src=src;dialog.querySelector('img').alt=alt;dialog.showModal();}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.textContent.trim()==='Résumé'){show(RESUME,'Nini Chang résumé');}else if(b?.classList.contains('zoom')){const i=b.querySelector('img');show(i.src,i.alt);} });
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastFocus?.focus());

document.addEventListener('click',e=>{if(!e.target.closest('.nav-dropdown')||e.target.closest('.nav-menu a'))document.querySelectorAll('.nav-dropdown[open]').forEach(n=>n.removeAttribute('open'));});document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.nav-dropdown[open]').forEach(n=>{n.removeAttribute('open');n.querySelector('summary').focus();});}});

document.addEventListener('pointerover',e=>{const n=e.target.closest('.nav-dropdown');if(n&&e.pointerType==='mouse')n.open=true;});document.addEventListener('pointerout',e=>{const n=e.target.closest('.nav-dropdown');if(n&&e.pointerType==='mouse'&&!n.contains(e.relatedTarget))n.open=false;});


let sectionScrollHandler,sectionFrame;
function watchSystemsSections(){
 if(sectionScrollHandler)window.removeEventListener('scroll',sectionScrollHandler);
 if(sectionFrame)cancelAnimationFrame(sectionFrame);
 const rail=document.querySelector('.systems-toc');if(!rail)return;
 const links=[...rail.querySelectorAll('[data-section]')];
 const sections=links.map(link=>({link,el:document.getElementById(link.dataset.section)})).filter(s=>s.el);
 function update(){sectionFrame=null;const cutoff=rail.getBoundingClientRect().height+40;let active=sections[0];for(const s of sections){if(s.el.getBoundingClientRect().top<=cutoff)active=s;}if(window.scrollY>100&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)active=sections.at(-1);for(const s of sections){if(s===active)s.link.setAttribute('aria-current','location');else s.link.removeAttribute('aria-current');}}
 sectionScrollHandler=()=>{if(!sectionFrame)sectionFrame=requestAnimationFrame(update)};
 window.addEventListener('scroll',sectionScrollHandler,{passive:true});update();
}
document.addEventListener('click',e=>{const link=e.target.closest('.systems-toc [data-section]');if(!link)return;e.preventDefault();const target=document.getElementById(link.dataset.section);target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});document.querySelectorAll('.systems-toc a').forEach(a=>a.removeAttribute('aria-current'));link.setAttribute('aria-current','location');});
