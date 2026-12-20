const RESUME="https://nini-portfolio-test-1211.oaken-grass-6384.chatgpt.site/assets/3a92645aca97bb78.jpg";
let pages; const titles={'tiktok-ranking-evaluation':'Ranking Evaluation — Nini Chang',home:'Nini Chang — Product Manager','tiktok-eval':'TikTok — Nini Chang','shopback-home':'ShopBack — Nini Chang','shopee-feed':'Shopee — Nini Chang','tiktok-automation':'Evaluation automation — Nini Chang','tiktok-try-on':'Virtual try-on — Nini Chang',systems:'System Architecture — Nini Chang','self-initiated':'Self Initiated — Nini Chang','order-cancellation-api':'Order Cancellation API Demo — Nini Chang','muse-outfit-agent':'Muse Outfit Agent — Nini Chang'};
function render(){const key=location.hash.slice(1)||'home'; document.getElementById('root').innerHTML=pages[key]||pages.home;document.title=titles[key]||titles.home;window.scrollTo(0,0);watchSystemsSections();}
fetch('pages.json?v=2162a07', {cache:'no-cache'}).then(r=>r.json()).then(p=>{pages=p;addEconomy(p);render()}).catch(()=>{document.getElementById('root').textContent='Unable to load the portfolio. Please refresh.'});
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

function addEconomy(p){
 const muse='<a href="#muse-outfit-agent">Muse Outfit Agent</a>';
 const link='<a href="#economy">The Economy as a System</a>';
 for(const k in p) p[k]=p[k].replace(muse+'</div>',muse+link+'</div>');
 const list=p['self-initiated'];
 p['self-initiated']=list.replace('</ul>','<li>'+link+'</li></ul>');
 titles.economy='The Economy as a System — Nini Chang';
 const groups=[
 ['Real Economy','实体经济','#326760','#e0eee8',[
 ['Production','Output','Capital','Productivity'],['Labour','Employment','Wages','Skills'],['Consumption','Goods','Services','Household spending']]],
 ['Financial System','金融系统','#655686','#eee9f6',[
 ['Money','Currency','Deposits','Reserves'],['Credit','Loans','Bonds','Repayments'],['Assets','Equities','Property','Commodities']]],
 ['Government & Policy','政府与政策','#895329','#f6e8d8',[
 ['Fiscal','Taxation','Public spending','Public debt'],['Monetary','Policy rates','Asset purchases','Reserve requirements'],['Regulation','Capital rules','Competition','Consumer protection']]],
 ['International System','国际经济','#365d86','#e3ecf6',[
 ['Trade','Exports','Imports','Supply chains'],['Exchange Rates','Currency demand','Exchange regimes','FX intervention'],['Capital Flows','Direct investment','Portfolio investment','Cross-border lending']]]
 ];
 p.economy=p['muse-outfit-agent'].split('<article')[0]+`
<section class="atlas" aria-label="The Economy as a System">
<style>
.atlas{max-width:1150px;margin:clamp(28px,6vw,75px) auto;color:var(--ink);--wire:#b8aa98}
.atlas *{box-sizing:border-box}
.atlas h1{background:#322f2a;color:white;font-size:clamp(22px,2.4vw,30px);letter-spacing:-.03em;text-align:center;width:fit-content;margin:0 auto;padding:17px 35px;border-radius:18px;line-height:1.2}
.atlas span{display:block;font:400 14px/1.5 sans-serif;letter-spacing:.06em;margin-top:5px;opacity:.83}
.atlas .tree{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding-top:64px;position:relative}
.atlas .tree:before,.atlas .tree:after,.atlas .arm:before,.atlas .twig:before{content:"";position:absolute;background:var(--wire)}
.atlas .tree:before{left:50%;top:0;height:33px;width:1px}
.atlas .tree:after{left:calc(12.5% - 7.5px);right:calc(12.5% - 7.5px);top:32px;height:1px}
.atlas details{position:relative;margin:0;padding:0;border:0}
.atlas .arm:before{left:50%;top:-32px;height:32px;width:1px}
.atlas summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:5px;border-radius:13px;font-size:16px;line-height:1.25;font-weight:600;padding:14px;background:var(--card);border:1px solid var(--line)}
.atlas summary::-webkit-details-marker{display:none}
.atlas summary:after{content:"+";color:var(--tone);font:400 21px/1 sans-serif}
.atlas details[open]>summary:after{content:"−"}
.atlas .arm>summary{background:var(--wash);color:var(--tone);border-color:transparent;min-height:106px;font-size:clamp(16px,1.45vw,20px);letter-spacing:-.02em}
.atlas summary:is(:hover,:focus-visible){border-color:var(--tone)}
.atlas .twigs{margin-left:14px;border-left:1px solid var(--wire);padding:1px 0 0 15px}
.atlas .twig{margin-top:13px}
.atlas .twig:before{width:16px;height:1px;left:-16px;top:25px}
.atlas .twig:last-child:after{content:"";position:absolute;left:-16px;top:26px;bottom:0;width:1px;background:var(--page)}
.atlas .twig[open]{background:var(--wash);border-radius:13px}
.atlas .twig ul{font-size:14px;line-height:1.9;margin:0;padding:10px 8px 12px 29px;color:var(--tone)}
@media(max-width:940px){
.atlas h1{margin:0}
.atlas .tree{display:block;border-left:1px solid var(--wire);margin-left:14px;padding:1px 0 0 18px}
.atlas .tree:before,.atlas .tree:after{display:none}
.atlas .arm{margin-top:14px}
.atlas .arm:before{left:-19px;width:19px;height:1px;top:36px}
.atlas .arm:last-child:after{content:"";position:absolute;left:-19px;top:37px;bottom:0;width:1px;background:var(--page)}
.atlas .arm>summary{min-height:72px;font-size:18px;padding:11px 16px}
}
.atlas-links{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin:32px 0}
.atlas-links a{border-radius:10px;border:1px solid var(--line);padding:12px 17px;font-size:15px;font-weight:600;text-decoration:none}
.atlas-links a:first-child{background:#322f2a;color:white}
.atlas-links a:hover{border-color:var(--signal)}
</style>
<h1>Global Economy<span lang="zh">全球经济系统</span></h1>
<div class="tree">${groups.map(([label,cn,tone,wash,items])=>'<details class="arm" '+(matchMedia('(min-width:941px)').matches?'open':'')+' style="--tone:'+tone+';--wash:'+wash+'"><summary><div>'+label+'<span lang="zh">'+cn+'</span></div></summary><div class="twigs">'+items.map(([topic,...leaves])=>'<details class="twig"><summary>'+topic+'</summary><ul>'+leaves.map(x=>'<li>'+x+'</li>').join('')+'</ul></details>').join('')+'</div></details>').join('')}</div>
<div class="atlas-links"><a href="https://app.diagrams.net/#Uhttps%3A%2F%2Fninichang.github.io%2FGlobal-Economy.drawio" target="_blank" rel="noopener">Edit in draw.io ↗</a><a href="Global-Economy.drawio" download>Download .drawio ↓</a></div></section></main>`;
}
