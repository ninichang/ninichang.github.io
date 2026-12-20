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
 p.economy=p['muse-outfit-agent'].split('<h1>')[0]+`
<h1>The Economy as a System</h1>
<dl class="project-date"><dt>In progress</dt><dd>December 2026 · v0.1</dd></dl>
<p class="case-intro">If we spent 10% more this year, did we actually produce more? I built a tiny economy to see how much I could learn from one number.</p>
<div class="econ">
<style>
.econ{max-width:800px;margin:32px auto;line-height:1.55}
.econ .panel{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:clamp(16px,4vw,36px);margin:22px 0}
.econ .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:20px;margin:18px 0}
.econ input{display:block;width:100%;accent-color:#87694a;margin:18px 0}
.econ button{font:inherit;font-size:14px;background:var(--surface);color:var(--ink);border:1px solid var(--line);padding:9px 14px;border-radius:24px;cursor:pointer;margin:3px 4px 3px 0}
.econ button:hover{border-color:var(--signal)}
.econ .track{background:var(--surface);height:14px;border-radius:6px;margin:8px 0 18px;position:relative}
.econ .track:after{content:'';position:absolute;left:60%;top:-3px;bottom:-3px;border-left:2px solid var(--ink)}
.econ .track div{height:100%;border-radius:6px;background:#a0794f}
.econ details{border-top:1px solid var(--line);padding:15px 0}
.econ summary{font-weight:600;cursor:pointer}
.econ small{color:var(--ink-soft)}
</style>
<b>01 &nbsp; / &nbsp; One island, one bakery</b>
<p>Last year the island baked and sold 100 loaves at $2 each. That’s $200 of GDP. Bread is the only final good, all inputs are local and every loaf sells.</p>
<div class="panel">
<b>Try two ways to reach $220</b><br>
<button data-bread="220,100">Raise prices</button><button data-bread="200,110">Bake more</button><button data-bread="200,100">Reset</button>
<div class="pair"><label>Price per loaf · <b id="ep">$2.20</b><input type="range" min="150" max="250" step="5" value="220" id="price"></label>
<label>Loaves sold · <b id="eq">100</b><input type="range" min="70" max="130" value="100" id="quantity"></label></div>
<div aria-live="polite">
Nominal GDP · <b id="en">$220 (+10%)</b><div class="track"><div id="nb" style="width:66%"></div></div>
Real GDP · <b id="er">$200 (0%)</b><div class="track"><div id="rb" style="width:60%;background:#5f8486"></div></div>
<small>Black marks show last year’s $200. Real GDP uses last year’s price.</small>
<p id="explain">The island spent $20 more for exactly the same number of loaves.</p></div></div>
<b>02 &nbsp; / &nbsp; Follow the money</b>
<svg viewBox="0 0 340 205" style="width:100%;max-width:520px;display:block;margin:18px auto" role="img" aria-label="Households pay the bakery, which returns wages and profits. Government transfers and bank loans enter the loop."><defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="#87694a" d="M0 0L6 3L0 6Z"/></marker></defs>
<g stroke="#87694a" fill="none" stroke-width="1.6" marker-end="url(#arr)"><path d="M50 36V98"/><path d="M275 36V98"/><path d="M65 102V73H275V100"/><path d="M275 145V177H65V145"/><path d="M180 17V31H237"/></g>
<g fill="#f3ede4"><rect x="5" y="101" width="120" height="44" rx="11"/><rect x="215" y="101" width="120" height="44" rx="11"/></g>
<g text-anchor="middle" font-size="13" fill="#2b2a28"><text x="65" y="130">Households</text><text x="275" y="130">Bakery</text><text x="65" y="25">Government</text><text x="275" y="25">Banks</text><text x="170" y="66">Bread payments</text><text x="170" y="196">Wages + profits</text><text x="180" y="13" font-size="11">Central bank</text><text x="25" y="59" font-size="11">Transfers</text><text x="301" y="59" font-size="11">Loans</text></g></svg>
<p>Households buy bread → the bakery earns revenue → wages and profits go back to households → households can buy bread again.</p>
<p>That loop can amplify demand. But what happens when the oven is full? Open each connection to see where the story might change.</p>
<details open><summary>Businesses ↔ households · capacity</summary>Ovens are a stock. New installations add to it, retirements reduce it. Bread production is a flow. Extra orders can arrive today, while the next oven takes months to install.</details>
<details><summary>Central bank → banks → bakery · credit</summary>A rate cut may make an oven loan cheaper. The bank still has to approve it, and the baker needs to believe demand will last.</details>
<details><summary>Government → households · fiscal policy</summary>A transfer gives households more money. The payment itself adds no bread to GDP. What matters here is whether the bakery produces more.</details>
<details><summary>Rest of the world ↔ bakery · trade</summary>Relax the local-input assumption. If the bakery imports flour, its cost must be excluded when counting domestic production. A weaker currency can also make that flour more expensive.</details>
<p><b>Next question</b> · If borrowing gets cheaper, why might nobody buy another oven?</p>
<small>Inspired by Donella Meadows’ <i>Thinking in Systems</i> and <a href="https://www.youtube.com/watch?v=P-NmMX9rlYQ">小Lin说 on GDP</a>. <a href="https://bea.gov/news/gdp-release-additional-information">GDP definitions</a>. The island is a simplified accounting exercise. You set both inputs independently.</small>
</div></article></main>`;
}
function updateBread(event){
 const box=event.target.closest('.econ');
 if(!box)return;
 const get=id=>box.querySelector('#'+id);
 const preset=event.target.dataset.bread;
 if(preset)[get('price').value,get('quantity').value]=preset.split(',');
 else if(event.type!=='input')return;
 const price=get('price').value/100,q=+get('quantity').value;
 const fmt=x=>+x.toFixed(3);
 const label=x=>'$'+fmt(x)+' ('+(x>200.00001?'+':'')+fmt((x-200)/2)+'%)';
 get('ep').textContent='$'+price.toFixed(2);get('eq').textContent=q;
 get('en').textContent=label(price*q);get('er').textContent=label(2*q);
 get('nb').style.width=price*q*.3+'%';get('rb').style.width=q*.6+'%';
 get('explain').textContent=(q===100?'Output is unchanged.':Math.abs(q-100)+(q>100?' more':' fewer')+' loaves sold. ')+(price===2?' Prices are unchanged.':' At this year’s volume, the price change accounts for $'+fmt(Math.abs(price-2)*q)+(price>2?' of extra spending.':' in savings.'));
}
document.addEventListener('input',updateBread);
document.addEventListener('click',updateBread);
