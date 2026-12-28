(()=>{
const host=document.getElementById("root");
function mount(){
 const original=host.querySelector(".econView");
 if(!original||host.querySelector("#economy-v2"))return;
 const box=document.createElement("section");box.id="economy-v2";original.after(box);
 const jump=document.createElement("button");
 jump.textContent="Compare V2 ↓";jump.style.cssText="background:#205e50;color:white;border:0;border-radius:8px;padding:8px 13px;cursor:pointer;font:600 14px Figtree,sans-serif";
 original.querySelector(".econBar").append(jump);
 const root=box.attachShadow({mode:"open"}),$=s=>root.querySelector(s);
 const nodes=[
 ["Currency strength","本币强度",140,65,0,"A stronger currency makes imports cheaper, which can slow inflation. Higher relative interest rates can attract capital and support the currency."],
 ["Policy rate","政策利率",420,65,0,"Central banks may raise rates when inflation rises. Tighter policy can raise borrowing costs and strengthen the currency."],
 ["Borrowing costs","借贷成本",700,65,0,"Higher rates can discourage spending and investment. As old bonds mature, refinancing can also raise government interest payments."],
 ["Public debt","政府债务",980,65,2,"Deficits add to debt. More debt increases interest payments at a given rate and may raise the risk premium lenders require."],
 ["Inflation","通胀率",140,230,0,"Demand running ahead of capacity can push prices up. When wages lag, households lose purchasing power."],
 ["Aggregate demand","总需求",420,230,1,"Consumption feeds demand. When firms have spare capacity, they can meet extra orders by producing more. Near capacity, prices tend to rise."],
 ["Real output","实际产出",700,230,1,"Higher production can generate jobs and earnings. A larger tax base can reduce the deficit if spending stays unchanged."],
 ["Fiscal deficit","财政赤字",980,230,2,"A deficit is the annual gap between spending, including interest, and revenue. Financing that gap by borrowing adds to the stock of debt."],
 ["Consumption","居民消费",420,395,1,"More disposable income can support spending. Rising prices can squeeze consumption if household incomes fail to keep pace."],
 ["Disposable income","可支配收入",700,395,1,"Employment and wages connect output to household income after taxes and transfers. Households can spend or save that income."]
 ];
 // Source, destination, polarity, path, sign position, delayed response
 const links=[
 [1,0,1,"M329 65H234",281,65],
 [0,4,-1,"M140 98V194",140,146,1],
 [4,1,1,"M231 210Q298 183 379 100",302,169,1],
 [1,2,1,"M511 65H606",559,65],
 [2,5,-1,"M665 98Q612 181 514 215",603,168,1],
 [5,4,1,"M329 230H234",282,230],
 [5,6,1,"M511 230H606",559,230],
 [6,9,1,"M700 263V359",700,311,1],
 [9,8,1,"M609 395H514",562,395],
 [8,5,1,"M420 362V266",420,314],
 [4,8,-1,"M140 263Q140 395 326 395",189,364],
 [6,7,-1,"M791 230H886",838,230],
 [7,3,1,"M1014 197V101",1014,149],
 [3,7,1,"M946 98V194",946,146,1],
 [3,2,1,"M889 65H794",842,65],
 [2,7,1,"M746 98Q807 176 886 210",812,163,1]
 ];
 const modes=[
 ["All links","How do the three systems interact?","Follow the arrows or select a variable to see its immediate connections. Each link shows a possible effect, holding other factors constant."],
 ["B1 · Interest rates","Higher rates can cool demand","Inflation can prompt a rate rise. More expensive credit can curb demand and ease price pressure.",[2,3,4,5]],
 ["B2 · Exchange rates","A stronger currency can slow inflation","Higher relative rates can support the currency. Cheaper imports can ease inflation and reduce pressure for further rate rises.",[0,1,2]],
 ["R1 · Income","Spending can generate more income","Extra demand can raise output and household income. Some of that income returns as spending, reinforcing demand.",[6,7,8,9]],
 ["R2 · Public debt","Interest costs can compound","Borrowing to fund a deficit adds to debt. Interest payments can widen the next deficit, especially if lenders demand higher rates.",[12,13,14,15]],
 ["B3 · Purchasing power","Rising prices can weaken spending","If incomes lag prices, households can afford less. Weaker demand can then reduce price pressure.",[10,9,5]]
 ];
 root.innerHTML=`<style>
 :host{display:block;max-width:1220px;margin:46px auto 38px;scroll-margin-top:16px;color:#2b2a28;font:16px/1.4 Figtree,system-ui,sans-serif}
 *{box-sizing:border-box}header,nav,footer,.note{display:flex;align-items:center;flex-wrap:wrap;gap:8px}header{justify-content:space-between;margin-bottom:16px}
 small{font-weight:700;letter-spacing:.13em;color:#205e50;font-size:12px}h2{font:650 clamp(25px,3vw,36px)/1.1 'Bricolage Grotesque',system-ui;letter-spacing:-.04em;margin:5px 0}
 button{background:#fffdf9;border:1px solid #dcd6ca;border-radius:9px;font:600 14px Figtree,system-ui;color:inherit;cursor:pointer;padding:9px 13px}
 button:hover,button:focus-visible{outline:2px solid #50816e;outline-offset:1px}nav button[aria-pressed=true]{background:#205e50;color:white;border-color:#205e50}
 article{background:#fffdf9;border:1px solid #ded9ce;border-radius:16px;overflow:hidden}nav{padding:13px 16px;background:#f4f0e9;border-bottom:1px solid #e5dfd5}
 .viewport{overflow:auto;background:radial-gradient(#dcd8ce80 .85px,transparent 1px) 0 0/18px 18px}
 .map{position:relative;width:100%;min-width:870px;aspect-ratio:1120/460;container-type:inline-size}
 svg{width:100%;height:100%;position:absolute;inset:0}
 .node{position:absolute;transform:translate(-50%,-50%);width:16.25%;height:14.35%;display:grid;align-content:center;justify-items:center;padding:0;gap:3px;background:var(--bg);color:var(--c);border:1.4px solid var(--c);border-radius:12px;font-size:1.45cqw;line-height:1.14}
 .node span{font-size:1.22cqw;font-weight:500}.node[aria-pressed=true]{background:var(--c);color:white;box-shadow:0 0 0 4px var(--bg)}
 .node:hover{outline-color:var(--c)}.soft{opacity:.48}g.soft{opacity:.14}.soft:hover,.soft:focus-visible{opacity:1}
 footer{padding:10px 18px;gap:8px 20px;color:#615e55;font-size:13px;border-block:1px solid #ebe5da}
 .note{padding:14px 18px;justify-content:space-between}.note div{flex:1;min-width:210px}.note p{margin:3px 0;color:#57584f;font-size:15px;max-width:95ch}
 .phone{display:none}@media(max-width:870px){.phone{display:block;font-size:13px;padding:8px 14px;color:#625e58}nav{padding:10px}nav button{font-size:13px;padding:8px}footer{gap:5px 10px}}
 </style>
 <header><div><small>V2 · 10 VARIABLES</small><h2>How the economy feeds back on itself</h2></div><button id="back">↑ Original map</button></header>
 <article><nav aria-label="Feedback loops">${modes.map(([label],i)=>'<button data-mode="'+i+'">'+label+'</button>').join('')}</nav>
 <div class="phone">Swipe across the map to follow the connections.</div>
 <div class="viewport" tabindex="0" aria-label="Economic feedback map"><div class="map">
 <svg viewBox="0 0 1120 460" aria-hidden="true"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#485c56"/></marker></defs>
 ${links.map(([a,b,s,d,x,y,delay],i)=>'<g data-edge="'+i+'"><path d="'+d+'" fill="none" stroke="#536961" stroke-width="2" stroke-dasharray="'+(delay?'7 5':'none')+'" marker-end="url(#arrow)"/><circle cx="'+x+'" cy="'+y+'" r="11" fill="#fffdf9" stroke="#c7cec6"/><text x="'+x+'" y="'+(y+6)+'" font-weight="700" font-size="18" text-anchor="middle" fill="#33443e">'+(s>0?'+':'−')+'</text></g>').join('')}</svg>
 ${nodes.map(([name,zh,x,y,c],i)=>'<button class="node" data-id="'+i+'" style="left:'+x/11.2+'%;top:'+y/4.6+'%;--c:'+['#514273','#175f55','#8b4924'][c]+';--bg:'+['#eee9f6','#dff0e9','#f9e9d9'][c]+'">'+name+'<span lang="zh">'+zh+'</span></button>').join('')}
 </div></div>
 <footer><span>+ Same direction</span><span>− Opposite direction</span><span>Dashed = delayed</span><span>B = balancing</span><span>R = reinforcing</span></footer>
 <div class="note"><div aria-live="polite"><strong></strong><p></p></div><button id="reset">Show all</button></div></article>`;
 function show(mode=0,id=-1){
 const active=id>=0?links.flatMap(([a,b],i)=>a===id||b===id?[i]:[]):modes[mode][3];
 const near=new Set(active?.flatMap(i=>links[i].slice(0,2)));
 root.querySelectorAll('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',id<0&&mode===i));
 root.querySelectorAll('.node').forEach((b,i)=>{b.classList.toggle('soft',!!active&&!near.has(i));b.setAttribute('aria-pressed',i===id)});
 root.querySelectorAll('[data-edge]').forEach((g,i)=>g.classList.toggle('soft',!!active&&!active.includes(i)));
 $('strong').textContent=id<0?modes[mode][1]:nodes[id][0]+' · '+nodes[id][1];
 $('p').textContent=id<0?modes[mode][2]:nodes[id][5];
 $('#reset').hidden=!active;
 if(id<0){const f=$('.viewport'),xs=active?[...near].map(i=>nodes[i][2]):[560];f.scrollLeft=(Math.max(...xs)+Math.min(...xs))/2240*f.scrollWidth-f.clientWidth/2}
 }
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='back')original.scrollIntoView();else if(b.dataset.id!==undefined)show(0,b.getAttribute('aria-pressed')==='true'?-1:+b.dataset.id);else show(+b.dataset.mode||0)});
 jump.onclick=()=>{show();box.scrollIntoView()};
 show();
}
new MutationObserver(mount).observe(host,{childList:true});mount();
})();