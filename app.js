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
<dl class="project-date"><dt>In progress</dt><dd>December 2026 · v0.2</dd></dl>
<p class="case-intro">How does a rate change in one country reach a household in another? I’m using Donella Meadows’ <i>Thinking in Systems</i> to map those connections, then testing my assumptions against cases from 小Lin说.</p>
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
.econ button[aria-pressed=true]{background:#514638;color:white}
.econ .reading{background:var(--surface);padding:18px;border-radius:14px;margin:16px 0}
.econ .reading p{margin:6px 0}
.econ .world{color:#514638}
.econ .world text{font-family:Figtree,sans-serif}
.econ .modes{display:flex;align-items:center;flex-wrap:wrap;gap:4px}
.econ .modes small{width:90px}
@media(max-width:600px){.econ .world{margin:0 -14px}.econ .modes small{width:100%}}
</style>
<b>The global economy</b>
<p>Start inside one economy. “Other economies” contains its trading and financial partners, each with its own version of this network. All draw on a shared environment.</p>
<div class="world">${worldMap()}</div>
<small>Solid arrows show selected flows. Dashed arrows show signals. Choose a path to highlight it.</small>
${[['Structure','All links','Trade & capital','Capacity'],['Dynamics','Income','Rates','Fiscal policy'],['Case studies','Japan','US dollar']].map(([group,...items],j)=>'<div class="modes"><small>'+group+'</small>'+items.map((t,k)=>'<button aria-pressed="'+(!j&&!k)+'" data-trace="'+[[0,4,5],[1,2,3],[6,7]][j][k]+'">'+t+'</button>').join('')+'</div>').join('')}
<div class="reading" aria-live="polite"><b>${pathsEconomy[0][1]}</b><p>${pathsEconomy[0][2]}</p></div>
<details><summary>Map boundaries and assumptions</summary><p>This map follows income, finance and resources across borders. Households supply labour and receive income. Firms supply goods and services. The map omits many return flows, including loan repayments. Finance groups banks and markets. Technology, demographics and institutions shape the strength of each connection. No single actor controls the whole system.</p><p>Highlighted paths are hypotheses to test. The arrows indicate direction, not size or certainty. <a href="https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html">ECB on monetary transmission ↗</a></p></details>
<details><summary>Drill-down · Households and firms — explore GDP</summary><p>If spending rises 10%, how much more did the economy produce?</p>
<b>One island, one bakery</b>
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
<b>Follow the money</b>
<p>Households buy bread → the bakery earns revenue → wages and profits go back to households → households can buy bread again.</p>
<p>That loop can amplify demand. But what happens when the oven is full? Open each connection to see where the story might change.</p>
<details open><summary>Businesses ↔ households · capacity</summary>Ovens are a stock. New installations add to it, retirements reduce it. Bread production is a flow. Extra orders can arrive today, while the next oven takes months to install.</details>
<details><summary>Central bank → banks → bakery · credit</summary>A rate cut may make an oven loan cheaper. The bank still has to approve it, and the baker needs to believe demand will last.</details>
<details><summary>Government → households · fiscal policy</summary>A transfer gives households more money. The payment itself adds no bread to GDP. What matters here is whether the bakery produces more.</details>
<details><summary>Rest of the world ↔ bakery · trade</summary>Relax the local-input assumption. If the bakery imports flour, its cost must be excluded when counting domestic production. A weaker currency can also make that flour more expensive.</details>
<p><b>Next question</b> · If borrowing gets cheaper, why might nobody buy another oven?</p>
<small>Inspired by Donella Meadows’ <i>Thinking in Systems</i> and <a href="https://www.youtube.com/watch?v=P-NmMX9rlYQ">小Lin说 on GDP</a>. <a href="https://bea.gov/news/gdp-release-additional-information">GDP definitions</a>. The island is a simplified accounting exercise. You set both inputs independently.</small>
</details></div></article></main>`;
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

function worldMap(){
 const nodes=[
 [26,34,'Central bank','Policy rate'],[334,34,'Finance','Loans outstanding'],
 [26,175,'Households','Savings balances'],[334,175,'Firms','Productive capital'],
 [26,316,'Government','Public debt'],[334,316,'Other economies','Foreign assets'],
 [180,450,'Environment','Resource reserves']];
 const links=[
 ['M186 66H334',260,57,'Policy signal'],
 ['M414 98V175',385,145,'Credit'],
 ['M186 191H334',245,182,'Spending'],
 ['M334 224H186',260,245,'Income'],
 ['M60 239V316',38,280,'Taxes'],
 ['M151 316V239',198,280,'Transfers'],
 ['M186 348H280V259H358V239',281,296,'Orders'],
 ['M393 239V316',368,305,'Exports'],
 ['M480 316V239',471,269,'Imports'],
 ['M494 66H513V348H494',473,127,'Capital flows'],
 ['M280 450V398H313V247H337V239',323,419,'Materials'],
 ['M334 205H311V118H106V98',188,139,'Inflation signal']];
 return '<svg role="img" aria-label="Global economy. A representative economy trades and invests across borders. Select a path below for a text explanation." viewBox="0 0 530 530" style="width:100%;max-width:560px;display:block;margin:auto"><defs><marker id="tip" orient="auto-start-reverse" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="#645647"/></marker></defs>'+
 links.map(([d,x,y,label],i)=>'<g data-edge="'+i+'"><path fill="none" stroke="currentColor" stroke-width="2" '+([0,11].includes(i)?'stroke-dasharray="5 4" ':'')+(i===9?'marker-start="url(#tip)" ':'')+'marker-end="url(#tip)" d="'+d+'"/><text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="15" stroke="#fbf9f6" stroke-width="5" paint-order="stroke" fill="currentColor">'+label+'</text></g>').join('')+
 nodes.map(([x,y,a,b],i)=>'<g transform="translate('+x+' '+y+')" text-anchor="middle" fill="#2b2a28"><rect width="160" height="64" rx="12" fill="'+['#efe4d5','#e3e3f0','#dcebe7','#dcebe7','#efe4d5','#e2e9f3','#e6ebd9'][i]+'"/><text x="80" y="26" font-size="17" font-weight="650">'+a+'</text><text x="80" y="47" font-size="14">'+b+'</text></g>').join('')+'</svg>';
}
const pathsEconomy=[
 [null,'Structure · What accumulates?','Each box pairs an actor or subsystem with a stock it tracks, except the central bank, which shows a policy lever. Follow a solid arrow for a flow and a dashed arrow for information. A loan is an asset to the lender and a debt to the borrower. Count it once when measuring credit.'],
 [[2,3],'R1 · Income and spending','More spending can raise firms’ revenue, wages and profits. Households may spend part of that income, reinforcing the initial change. The same loop can amplify a downturn. Saving and imports weaken the local effect.'],
 [[11,0,1],'B1 · Inflation and interest rates','When demand outruns capacity, prices may rise faster. A central bank may raise rates. Costlier credit can slow investment and ease price pressure after a delay. This balancing loop is weaker when the problem is scarce fuel.'],
 [[4,5,2,3,6],'B2 · Fiscal stabilisers','During a downturn, tax receipts tend to fall and eligible households may receive more benefits. That cushions spending and limits the decline in income. Government orders can also support firms. The deficit is a flow, public debt is a stock.'],
 [[7,8,9],'Across borders · Follow both sides','One economy’s exports are another’s imports. When a foreign investor buys a domestic bond, the investor gains an asset and the issuer owes a debt. Exchange rates affect prices in each currency. Worldwide, exports and imports cancel in principle.'],
 [[10,1,6],'Long delays · Productive capacity','Credit and public orders can encourage investment. New equipment adds capacity only after installation. Depreciation erodes it. Extraction depletes resource stocks, and renewable resources can recover only as fast as they regenerate.'],
 [[0,1,2,3,11],'Japan · Why might cheaper credit fail?','Suppose firms use cash to repay debt after an asset crash. Each decision can make sense on its own. Together, cuts to investment can reduce income and demand, making debt harder to repay. Look for evidence of weak loan demand versus banks refusing to lend.'],
 [[7,8,9,0],'The dollar · Who feels a rate change?','Suppose US yields rise and the dollar strengthens. An importer paying in dollars faces higher local costs. A borrower with dollar debt and local revenue faces higher repayments. Which effect survives if the firm also earns dollars?']
];
function showEconomyPath(b){
 const root=b.closest('.econ'),i=+b.dataset.trace,[edges,title,body]=pathsEconomy[i];
 root.querySelectorAll('[data-edge]').forEach(g=>g.style.opacity=!edges||edges.includes(+g.dataset.edge)?1:.12);
 root.querySelectorAll('[data-trace]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 root.querySelector('.reading').innerHTML='<b>'+title+'</b><p>'+body+'</p>'+ (i>5?'<a href="https://www.youtube.com/watch?v='+(i===6?'Ls9Qlhsu9AA':'Q73s8v_d46M')+'">Watch 小Lin说 ↗</a>':'');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-trace]');if(b)showEconomyPath(b)});
