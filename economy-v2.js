(()=>{
const host=document.querySelector('#root');
function mount(){
 const original=host.querySelector('.econView');
 if(!original||host.querySelector('#economy-v2'))return;
 const box=document.createElement('section');box.id='economy-v2';original.after(box);
 const jump=document.createElement('button');
 jump.textContent='Compare V2 ↓';jump.style.cssText='background:#205e50;color:white;border:0;border-radius:8px;padding:8px 13px;cursor:pointer;font:600 14px Figtree,sans-serif';
 jump.onclick=()=>{const selected=original.querySelector('#solutions').value;if(selected!==''&&selected!==scenario){remember();scenario=selected;step=0;draw()}box.scrollIntoView({block:'start'})};
 original.querySelector('.econBar').append(jump);
 const root=box.attachShadow({mode:'open'}), $=s=>root.querySelector(s);
 const nodes=new Map(),edges=[],groups=['Physical foundations','Real economy','Government and institutions','Information and expectations','Financial system'];
 original.querySelectorAll('[data-node]').forEach(g=>{
 const [en,zh]=g.querySelectorAll('text');
 nodes.set(g.dataset.node,{zh:zh.textContent,c:en.getAttribute('fill'),bg:g.querySelector('rect').getAttribute('fill'),group:+g.dataset.pair});
 });
 original.querySelectorAll('[data-ends]').forEach(g=>{
 const [a,b]=JSON.parse(g.dataset.ends),label=g.querySelector('text')?.textContent.trim()||'',dash=g.querySelector('polyline')?.getAttribute('stroke-dasharray');
 if(!nodes.has(a)||!nodes.has(b)||edges.some(e=>e.a===a&&e.b===b))return;
 const negative=['−','subtract','divisor','÷','reduces','may reduce','may erode'].includes(label);
 edges.push({a,b,label,dash,sign:negative?'−':['uncertainty','anchors'].includes(label)?'±':'+'});
 });
 const names=[...nodes.keys()].sort(),options=names.map(n=>'<option value="'+n+'">'+n+' · '+nodes.get(n).zh+'</option>').join('');
 root.innerHTML=`<style>
 :host{display:block;margin:48px auto 32px;max-width:1240px;scroll-margin-top:24px;color:#292e2b;font:16px/1.4 Figtree,system-ui,sans-serif}
 *{box-sizing:border-box}button,select{font:inherit;color:inherit;cursor:pointer}button,select,.panel{border:1px solid #ded9ce;background:#fffdf9;border-radius:10px}
 button,select{padding:9px 12px;font-size:14px;font-weight:600;min-height:39px}button:hover,select:hover{border-color:#276d5b}button:focus-visible,select:focus-visible,.scroll:focus-visible{outline:3px solid #ba8037;outline-offset:2px}
 button[aria-pressed=true]{background:#205e50;color:white;border-color:#205e50}button:disabled{cursor:default;opacity:.42}
 .head,.tools,.foot,.bar,.hint,.legend{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.head,.foot,.hint{justify-content:space-between}
 .head{margin-bottom:18px}h2{font:650 clamp(26px,3vw,38px)/1.1 'Bricolage Grotesque',system-ui;letter-spacing:-.04em;margin:7px 0}
 small,label,.cap{display:block;font-size:12px;font-weight:700;letter-spacing:.06em;color:#58695e}
 small{color:#205e50;letter-spacing:.14em}p{margin:5px 0;color:#625e58}
 .panel{overflow:hidden;border-radius:17px}.tools{padding:16px 20px;background:#f4f0e9;align-items:flex-end;gap:12px 18px;border-bottom:1px solid #ded9ce}
 label{margin-bottom:5px}.field{flex:1;min-width:180px}select{width:100%;max-width:100%;text-overflow:ellipsis}
 .seg{display:flex}.seg button{border-radius:0;margin-left:-1px}.seg button:first-child{border-radius:9px 0 0 9px;margin-left:0}.seg button:last-child{border-radius:0 9px 9px 0}
 .hint,.foot{padding:12px 20px;font-size:14px}.hint{background:#fffdf9;min-height:54px}
 .scroll{overflow:auto;max-height:min(68vh,700px);background:radial-gradient(#dad9cf88 .8px,transparent .9px) 0 0/17px 17px;border-block:1px solid #e8e3da;overscroll-behavior:contain}
 .plot{position:relative;margin:auto}.plot svg{position:absolute;inset:0;pointer-events:none}
 .node{position:absolute;padding:6px 7px;display:grid;align-content:center;justify-items:center;line-height:1.12;gap:4px;letter-spacing:0;font-size:14px;border-color:var(--color);color:var(--color);background:var(--bg);border-radius:12px;box-shadow:0 2px 3px #392c1506}
 .node span{font-size:12px;font-weight:500}.node.focus{background:var(--color);color:white;box-shadow:0 0 0 4px var(--bg)}.node:hover{box-shadow:0 0 0 3px var(--color)}
 .cap{position:absolute;text-align:center;letter-spacing:0;font-size:13px}.legend{font-size:12px;gap:6px 15px;margin:12px 0;color:#645f57}.legend i{display:inline-block;height:9px;width:9px;border-radius:3px;margin-right:5px}
 .bar{gap:6px}.bar button{min-height:32px;padding:6px 10px}.foot{color:#645f57}.hint span{color:#655f55}.hint strong{font-weight:650}.hint div:first-child{flex:1;min-width:210px}
 [hidden]{display:none!important}
 @media(max-width:700px){.field{flex-basis:100%}.tools,.foot,.hint{padding:12px;gap:10px}.seg button{padding:8px 10px}.head{gap:4px}.legend{font-size:12px}.scroll{max-height:62vh}.node{font-size:13px}.head p{font-size:14px}}
 </style>
 <div class="head"><div><small>V2 · INTERACTIVE MAP</small><h2>Trace a change through the economy</h2><p>Select a variable to see what affects it or what it affects next.</p></div><button id="back">↑ Original map</button></div>
 <div class="panel"><div class="tools">
 <div class="field"><label for="variable">Variable · 变量</label><select id="variable">${options}</select></div>
 <div><label>Direction · 方向</label><div class="seg"><button data-dir="in">Causes</button><button data-dir="out">Effects</button></div></div>
 <div><label>Steps · 层级</label><div class="seg">${[1,2,3].map(i=>'<button data-depth="'+i+'">'+i+'</button>').join('')}</div></div>
 <div class="field"><label for="scenario">Scenario · 情境</label><select id="scenario">${original.querySelector('#solutions').innerHTML}</select></div>
 </div><div class="hint" aria-live="polite"><div id="info"></div><div class="bar" id="pager"><button id="prev">Previous</button><span id="progress"></span><button id="next">Next</button></div></div>
 <div class="scroll" tabindex="0" aria-label="Interactive economic relationships"><div class="plot"></div></div>
 <div class="foot"><div>+ Same direction　− Opposite　± Depends<br>Dashed lines show delays. Dotted lines show accounting links.</div><div class="bar"><button id="undo">Back one</button><button id="reset">Reset</button></div></div></div>
 <div class="legend">${groups.map((g,i)=>'<span><i style="background:'+['#4C6742','#1C6965','#8E5028','#375D8F','#674B84'][i]+'"></i>'+g+'</span>').join('')}</div>`;
 $('#scenario').options[0].textContent='Free exploration';
 let focus='Policy rate',dir='out',depth=2,scenario='',step=0,history=[];
 const plot=$('.plot'),frame=$('.scroll');
 function remember(){history.push({focus,dir,depth,scenario,step})}
 function explore(n){remember();scenario='';focus=n;if(!edges.some(e=>e[dir==='out'?'a':'b']===n))dir=dir==='out'?'in':'out';draw()}
 function draw(){
 const guided=scenario!=='',reverse=!guided&&dir==='in',cols=[],links=[];
 let title='',caption='';
 if(guided){
 const route=solutionRoutes[+scenario],paths=route.flatMap(([sheet,en,zh,chains])=>chains.map(chain=>({en,zh,seq:chain.map(i=>original.querySelector('#map'+sheet+'-'+(100+i)).dataset.node)})));
 const {en,zh,seq}=paths[step];title=en;caption=zh;
 seq.forEach((n,i)=>{cols.push([n]);if(i){const a=seq[i-1];links.push({i:i-1,j:i,a,b:n,e:edges.find(e=>e.a===a&&e.b===n)})}});
 $('#progress').textContent=(step+1)+' / '+paths.length;$('#prev').disabled=!step;$('#next').disabled=step===paths.length-1;
 }else{
 const seen=new Set([focus]);cols.push([focus]);
 for(let i=0;i<depth;i++){
 const next=[];
 for(const n of cols[i])for(const e of edges){
 const a=reverse?e.b:e.a,b=reverse?e.a:e.b;
 if(a!==n||seen.has(b))continue;
 if(!next.includes(b))next.push(b);
 links.push({i,j:i+1,a,b,e});
 }
 if(!next.length)break;cols.push(next);next.forEach(n=>seen.add(n));
 }
 title=(reverse?'What influences ':'What changes with ')+focus.toLowerCase()+'?';
 caption=seen.size===1?'No links in this direction. Switch direction to continue.':(seen.size-1)+' related variables · Select a node to continue.';
 }
 $('#variable').value=guided?cols[0][0]:focus;$('#scenario').value=scenario;$('#pager').hidden=!guided;$('#undo').disabled=!history.length;
 root.querySelectorAll('[data-dir],[data-depth]').forEach(b=>b.setAttribute('aria-pressed',!guided&&(b.dataset.dir===dir||+b.dataset.depth===depth)));
 if(guided&&cols[0][0]===cols[cols.length-1][0]){
 const neg=links.filter(l=>l.e?.sign==='−').length;
 title=(neg%2?'B · Balancing loop — ':'R · Reinforcing loop — ')+title;
 }
 $('#info').innerHTML='<strong>'+title+'</strong><br><span>'+caption+'</span>';

 const width=frame.clientWidth,mobile=width<600,W=mobile?143:178,H=76,gap=mobile?48:76;
 const per=guided?Math.max(1,Math.min(cols.length,Math.floor((width+gap-32)/(W+gap)))):cols.length;
 const dx=Math.max(W+gap,Math.min(355,(width-W-42)/Math.max(1,per-1)));
 const full=Math.max(width,Math.ceil((per-1)*dx+W+36)),rows=guided?Math.ceil(cols.length/per):Math.max(...cols.map(c=>c.length));
 const height=guided?Math.max(272,rows*140+45):Math.max(270,rows*100+60),pos=[];
 plot.style.width=full+'px';plot.style.height=height+'px';
 let html='',lines='',tags='';
 cols.forEach((col,i)=>{
 const r=Math.floor(i/per),x=(full-(per-1)*dx)/2+(reverse?per-i-1:guided&&r%2?per-1-i%per:i%per)*dx;
 pos[i]=new Map();
 if(!guided)html+='<div class="cap" style="top:17px;left:'+(x-W/2)+'px;width:'+W+'px">'+(!i?'Selected':(reverse?'Causes':'Effects')+' · '+i)+'</div>';
 col.forEach((n,k)=>{
 const y=guided?(height-(rows-1)*140)/2+r*140:height/2+13+(k-(col.length-1)/2)*Math.min(143,(height-60)/col.length);
 pos[i].set(n,{x,y});const m=nodes.get(n);
 html+='<button class="node '+(!i?'focus':'')+'" data-name="'+n+'" style="--bg:'+m.bg+';--color:'+m.c+';left:'+(x-W/2)+'px;top:'+(y-H/2)+'px;width:'+W+'px;height:'+H+'px">'+n+'<span lang="zh">'+m.zh+'</span></button>';
 });
 });
 for(const {i,j,a,b,e} of links){
 let p=pos[i].get(a),q=pos[j].get(b);if(reverse)[p,q]=[q,p];
 const vertical=p.x===q.x,x=p.x+(vertical?0:Math.sign(q.x-p.x)*W/2),y=p.y+(vertical?H/2:0),u=q.x-(vertical?0:Math.sign(q.x-p.x)*(W/2+2)),v=q.y-(vertical?H/2+2:0);
 const mid=(x+u)/2,cy=(y+v)/2;
 const d=vertical?'M'+x+','+y+' L'+u+','+v:'M'+x+','+y+' C'+mid+','+y+' '+mid+','+v+' '+u+','+v;
 lines+='<path d="'+d+'" stroke="#7a827b" stroke-width="1.65" fill="none" marker-end="url(#tip)" stroke-dasharray="'+(e?.dash||'none')+'"/>';
 const t=vertical ? .5 : reverse ? .28 : .72,tx=vertical?x:x+(u-x)*(1.5*t-1.5*t*t+t*t*t),ty=vertical?cy:y+(v-y)*(3*t*t-2*t*t*t);
 if(e)tags+='<g transform="translate('+tx+' '+ty+')"><circle r="9" fill="#fffdf9" stroke="#d6d9ce"/><text text-anchor="middle" y="5" fill="#34453d" font-size="15" font-weight="700">'+e.sign+'</text></g>';
 }
 plot.innerHTML='<svg width="'+full+'" height="'+height+'" aria-hidden="true"><defs><marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#626e67"/></marker></defs>'+lines+tags+'</svg>'+html;
 frame.scrollLeft=reverse?full:0;frame.scrollTop=guided?0:(height-frame.clientHeight)/2;
 }
 $('#variable').onchange=e=>explore(e.target.value);
 $('#scenario').onchange=e=>{remember();scenario=e.target.value;step=0;draw()};
 $('#back').onclick=()=>original.scrollIntoView({block:'start'});
 root.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.id==='back')return;
 if(b.dataset.name){explore(b.dataset.name);if(!ev.detail) $('.focus').focus({preventScroll:true});return}
 if(b.id==='reset'){focus='Policy rate';depth=2;dir='out';scenario='';step=0;history=[]}
 else if(b.id==='undo'){if(!history.length)return;({focus,dir,depth,scenario,step}=history.pop())}
 else if(b.id==='prev'||b.id==='next')step+=b.id==='prev'?-1:1;
 else {remember();if(scenario!=='')focus=$('#variable').value;scenario='';if(b.dataset.dir)dir=b.dataset.dir;else depth=+b.dataset.depth}
 draw();
 });
 let last=frame.clientWidth;const ro=new ResizeObserver(()=>{if(frame.clientWidth!==last){last=frame.clientWidth;draw()}});ro.observe(frame);
 const clean=new MutationObserver(()=>{if(!box.isConnected){ro.disconnect();clean.disconnect()}});clean.observe(host,{childList:true});
 draw();
}
new MutationObserver(mount).observe(host,{childList:true});mount();
})();