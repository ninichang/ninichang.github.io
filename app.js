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
 p.economy=p['muse-outfit-agent'].split('<article')[0]+`
<style>#app:has(#economy-guide){max-width:1340px}</style><section id="economy-guide" aria-label="World economy learning guide"></section><section class="systems-key" aria-labelledby="lookup-heading">
<style>
.systems-key{margin:42px auto 80px;max-width:1120px;line-height:1.52}
.systems-key h2{font-size:clamp(24px,3vw,34px);letter-spacing:-.035em;margin-bottom:8px}
.systems-key details{border-top:1px solid var(--line);margin-top:18px}
.systems-key summary{font-size:19px;font-weight:650;padding:16px 0;cursor:pointer}
.systems-key table{width:100%;border-collapse:collapse;font-size:16px;text-align:left}
.systems-key th,.systems-key td{padding:14px 16px;vertical-align:top;border-bottom:1px solid var(--line);text-align:left}
.systems-key thead{background:var(--surface);font-size:14px}
.systems-key tbody th{width:23%;font-weight:650}
.systems-key td:nth-child(2){width:27%;color:#735033}
.systems-key p{color:var(--ink-soft);margin:0 0 14px}
@media(max-width:675px){.systems-key thead{position:absolute;clip-path:inset(100%);width:1px;height:1px;overflow:hidden}.systems-key table,.systems-key tbody,.systems-key tr{display:block}.systems-key tr{border-bottom:1px solid var(--line);padding:12px 0}.systems-key tbody :is(th,td){display:block;width:100%!important;padding:3px 0;border:none}.systems-key tbody th{font-size:18px}}
</style>
<h2 id="lookup-heading">Thinking in Systems · 12 leverage points</h2>
<p>From adjusting a number to rethinking the assumptions behind a decision, in Donella Meadows’ order of increasing leverage.</p>
<table><thead><tr><th scope="col">Leverage point</th><th scope="col">Economic example</th><th scope="col">Why it fits</th></tr></thead><tbody><tr><th scope="row">1. Numbers/parameters</th><td>Policy rate</td><td>A central bank can change the rate while keeping the same policy framework. The number is the lever.</td></tr><tr><th scope="row">2. Buffers/stock sizes</th><td>Resource reserves</td><td>Compare available reserves with daily use. A larger usable reserve buys more time during a supply disruption.</td></tr><tr><th scope="row">3. Structure of stocks and flows</th><td>Government debt and net borrowing</td><td>The repayment schedule determines how much principal comes due each year. Staggering maturities can prevent a large share of debt coming due at once.</td></tr><tr><th scope="row">4. Delays</th><td>New bond yield and interest expense</td><td>Longer fixed-rate borrowing slows the effect of new yields on interest costs because less debt needs refinancing each year.</td></tr><tr><th scope="row">5. Negative feedback loop strength</th><td>Fiscal response · Balancing loop</td><td>When debt rises, a larger increase in the primary surplus can reduce the deficit more sharply. The response counteracts the original rise.</td></tr><tr><th scope="row">6. Positive feedback loop strength</th><td>Interest burden · Reinforcing loop</td><td>When more interest is paid with new borrowing, more debt feeds back into future interest costs. Funding part of the bill from revenue weakens that cycle.</td></tr><tr><th scope="row">7. Information flows</th><td>Sovereign risk and new bond yield</td><td>Publishing the repayment schedule lets investors see when the government must refinance. That information can change how they price risk.</td></tr><tr><th scope="row">8. Rules</th><td>Environmental rules and material use</td><td>An extraction limit changes how much firms are allowed to take from a reserve. Enforcement determines how strongly the rule affects behaviour.</td></tr><tr><th scope="row">9. Self-organization</th><td>New lending and perceived risk</td><td>If lenders can create a shared credit registry, they can redesign how they assess risk. The leverage comes from their ability to build a new institution.</td></tr><tr><th scope="row">10. Goals</th><td>Fiscal deficit and government debt</td><td>A government aiming to slow debt growth can run a smaller deficit. A goal of reducing outstanding debt may require a different budget.</td></tr><tr><th scope="row">11. Paradigms</th><td>Public investment and government debt</td><td>Seeing borrowing as a burden or as a way to build productive capacity changes which costs and benefits guide the decision.</td></tr><tr><th scope="row">12. Transcending paradigms</th><td>Interest expense and production</td><td>Test both views of borrowing. Compare the cost of servicing the debt with the extra output the investment could generate, and reconsider the assumptions behind each estimate.</td></tr></tbody></table></section></main>`;
}

// Keep wrapped navigation menus attached to their trigger on small screens.
function alignPortfolioMenu() {
  const mobile = window.matchMedia('(max-width: 600px)').matches;
  document.querySelectorAll('.portfolio-nav > .nav-dropdown[open]').forEach(dropdown => {
    const menu = dropdown.querySelector('.nav-menu');
    if (!menu) return;
    if (!mobile) {
      dropdown.style.removeProperty('position');
      menu.style.removeProperty('left');
      menu.style.removeProperty('right');
      return;
    }
    dropdown.style.position = 'relative';
    menu.style.right = 'auto';
    menu.style.left = '0px';
    const trigger = dropdown.getBoundingClientRect();
    const available = document.documentElement.clientWidth - 16 - trigger.left;
    menu.style.left = Math.min(0, available - menu.offsetWidth) + 'px';
  });
}
document.addEventListener('toggle', event => {
  if (event.target.matches('.portfolio-nav > .nav-dropdown[open]')) alignPortfolioMenu();
}, true);
window.addEventListener('resize', alignPortfolioMenu);
document.fonts?.addEventListener('loadingdone', alignPortfolioMenu);
