/* Learnspot v178 – ergänzt Class Hub und Community Library um Cover, Statistiken, Spotlight-Effekte und gleitende Tabs.
   Ändert keine Logik: Die vorhandenen Renderfunktionen bleiben, es wird nur das gerenderte DOM veredelt (idempotent). */
(()=>{'use strict';
const $=(r,s)=>r.querySelector(s),all=(r,s)=>[...r.querySelectorAll(s)];
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
const H={mathe:228,deutsch:32,biolog:150,englisch:335,geschichte:38,chemie:272,physik:195,geograf:172,erdkunde:172,informatik:240,sozial:18,politik:18,kunst:305,musik:290,sport:12,religion:55,ethik:55,latein:350,franz:215,spanisch:15};
function hue(name){const n=String(name||'').toLowerCase();for(const k in H)if(n.indexOf(k)===0||n.indexOf(k)>0&&k.length>4)return H[k];let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h}
let lastX=null,lastW=null,curSub='',chipSig='';

function lib(){
  const sets=document.getElementById('sets96');if(!sets)return;
  const h1=$(document,'#app h1');
  if(h1&&!$(document,'.hero178')){h1.insertAdjacentHTML('afterend','<section class="hero178" style="--h:215"><div class="aurora178" aria-hidden="true"><i></i><i></i><i></i></div><div><h2>Lernmaterial, das andere schon vorbereitet haben</h2><p>Karteikarten-Sets aus der Community. Übernimm ein Set mit einem Klick in dein Fach oder teile dein eigenes.</p></div><div class="stats178" id="libStats178"></div></section>')}
  if(sets.children.length===1&&sets.firstElementChild.matches('p.mute')&&!sets.dataset.sk){sets.dataset.sk='1';sets.innerHTML='<div class="sk178" aria-label="Lernsets werden geladen"><div></div><div></div><div></div></div>'}
  const rows=window.libRows96||[],st=$(document,'#libStats178');
  if(st&&rows.length){const subs=new Set(rows.map(r=>r.subject)),cards=rows.reduce((s,r)=>s+(r.cards||[]).length,0);const sig=rows.length+'/'+subs.size+'/'+cards;if(st.dataset.sig!==sig){st.dataset.sig=sig;st.innerHTML=`<span class="stat178"><b>${rows.length}</b>Lernsets</span><span class="stat178"><b>${subs.size}</b>Fächer</span><span class="stat178"><b>${cards}</b>Karten</span>`}}
  /* Fach-Chips */
  const sel=$(document,'#lsub148');if(sel)curSub=sel.value;
  if(rows.length){let bar=document.getElementById('libChips178');if(!bar){bar=document.createElement('div');bar.id='libChips178';bar.className='chips178';bar.setAttribute('role','group');bar.setAttribute('aria-label','Nach Fach filtern');sets.before(bar);
      bar.addEventListener('click',e=>{const b=e.target.closest('.chip178');if(!b)return;curSub=b.dataset.s||'';window.lib148&&lib148.f('sub',curSub);all(bar,'.chip178').forEach(x=>x.classList.toggle('on',x===b))})}
    const count={};rows.forEach(r=>count[r.subject]=(count[r.subject]||0)+1);const subs=Object.keys(count).sort((a,b)=>count[b]-count[a]||a.localeCompare(b,'de'));const sig=subs.join('|');
    if(sig!==chipSig||!bar.firstChild){chipSig=sig;bar.innerHTML=['',...subs].map(s=>`<button class="chip178" data-s="${esc(s)}">${s?esc(s)+' <span style="opacity:.6">'+count[s]+'</span>':'Alle'}</button>`).join('')}
    all(bar,'.chip178').forEach(x=>x.classList.toggle('on',(x.dataset.s||'')===curSub))}
  /* Cover + Effekte */
  const grids=all(sets,'.setgrid148');
  if(!sets.dataset.rev&&grids.length){sets.dataset.rev='1';grids.forEach(g=>{g.classList.add('reveal178');[...g.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,10)))})}
  all(sets,'article.set148:not([data-e178])').forEach(a=>{a.dataset.e178='1';const sub=($(a,'header small')||{}).textContent||'',m=/^(\d+)\s+Karten/.exec(($(a,':scope > p')||{}).textContent||''),n=m?m[1]:'';a.style.setProperty('--h',hue(sub));
    a.insertAdjacentHTML('afterbegin',`<div class="cover178" aria-hidden="true"><span class="sub">${esc(sub)}</span><div class="stack"><i></i><i></i><i></i></div><div class="cnt"><b>${n}</b>Karten</div></div>`);spot(a)});
}
function spot(el){if(!FINE()||RM())return;let raf=0;
  el.addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');el.style.setProperty('--ry',((x/r.width-.5)*5).toFixed(2)+'deg');el.style.setProperty('--rx',((y/r.height-.5)*-5).toFixed(2)+'deg')})});
  el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})}

function slider(tabs,animate){const on=$(tabs,'[aria-selected="true"]');if(!on)return;const x=on.offsetLeft,w=on.offsetWidth;
  if(animate&&lastX!=null&&!RM()){tabs.style.setProperty('--x',lastX+'px');tabs.style.setProperty('--w',lastW+'px');tabs.getBoundingClientRect();requestAnimationFrame(()=>{tabs.style.setProperty('--x',x+'px');tabs.style.setProperty('--w',w+'px')})}
  else{tabs.style.setProperty('--x',x+'px');tabs.style.setProperty('--w',w+'px')}lastX=x;lastW=w}
function rel(d){return d===0?'Heute':d===1?'Morgen':d>1?'in '+d+' Tagen':d===-1?'Gestern':'vor '+(-d)+' Tagen'}
function eventRows(root){all(root,'p').forEach(p=>{const b=$(p,'b');if(!b||p.dataset.e178)return;const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(b.textContent.trim());if(!m)return;
  const d=new Date(+m[3],+m[2]-1,+m[1]),t0=new Date();t0.setHours(0,0,0,0);const diff=Math.round((d-t0)/864e5),title=p.textContent.slice(b.textContent.length).replace(/^\s*·\s*/,'');
  const el=document.createElement('div');el.className='ev178'+(p.classList.contains('mute')||diff<0?' past':'');el.dataset.e178='1';
  el.innerHTML=`<div class="d"><small>${esc(d.toLocaleDateString('de-DE',{month:'short'}).replace('.',''))}</small><b>${m[1]}</b></div><div class="t"><b>${esc(title)}</b><small>${rel(diff)}</small></div>`;p.replaceWith(el)})}
function setRows(root){all(root,'p').forEach(p=>{const b=$(p,'b');if(!b||p.dataset.e178)return;const rest=p.textContent.slice(b.textContent.length).replace(/^\s*·\s*/,''),sub=rest.split(' · ')[0];
  const el=document.createElement('div');el.className='row178';el.dataset.e178='1';el.style.setProperty('--h',hue(sub));el.innerHTML=`<span class="dot">${esc((sub||'?').charAt(0))}</span><div class="t"><b>${esc(b.textContent)}</b><small>${esc(rest)}</small></div>`;p.replaceWith(el)})}
function cls(){
  const cl=document.getElementById('classes96');if(!cl)return;
  if(cl.children.length===1&&cl.firstElementChild.matches('p.mute')&&!cl.dataset.sk){cl.dataset.sk='1';cl.innerHTML='<div class="sk178" aria-label="Klassen werden geladen"><div></div><div></div><div></div></div>'}
  const grid=$(cl,'.cgrid148');
  if(grid&&!grid.dataset.rev){grid.dataset.rev='1';grid.classList.add('reveal178');[...grid.children].forEach((c,i)=>c.style.setProperty('--i',i))}
  all(cl,'.ccard148:not([data-e178])').forEach(c=>{c.dataset.e178='1';c.style.setProperty('--h',hue(($(c,'b')||{}).textContent)+(String(($(c,'b')||{}).textContent||'').length%5)*9);spot(c)});
  const on=$(cl,'.ccard148.on'),hub=$(cl,'.chub148');
  if(on&&hub){const h=on.style.getPropertyValue('--h');hub.style.setProperty('--h',h);const head=$(hub,'.sh148');
    if(head&&!head.dataset.e178){head.dataset.e178='1';head.insertAdjacentHTML('afterbegin','<div class="aurora178" aria-hidden="true"><i></i><i></i><i></i></div>');head.style.setProperty('--h',h);const parts=(($(on,'small')||{}).textContent||'').split(' · ').map(s=>/^(\d+)\s+(.+)$/.exec(s.trim())).filter(Boolean);
      if(parts.length)head.insertAdjacentHTML('beforeend','<div class="stats178">'+parts.map(m=>`<span class="stat178"><b>${m[1]}</b>${esc(m[2])}</span>`).join('')+'</div>')}
    const tabs=$(hub,'.ctabs148');if(tabs&&!tabs.dataset.e178){tabs.dataset.e178='1';slider(tabs,true)}
    all(hub,'.cov148 > .card').forEach(card=>{const t=(($(card,'h3')||{}).textContent||'').toLowerCase();if(t.includes('termin'))eventRows(card);else if(t.includes('lernset'))setRows(card)});
    const ev=$(hub,'#events96');if(ev)eventRows(ev);
    const code=$(hub,'.code148');if(code&&!code.dataset.e178){code.dataset.e178='1';code.title='Zum Kopieren tippen';code.style.setProperty('--h',h);code.addEventListener('click',()=>{try{navigator.clipboard.writeText(code.textContent.trim()).then(()=>window.toast&&toast('Code kopiert'))}catch(e){}})}}
}
/* Akzentfarbe: neutrale Themes bekommen das macOS-Blau, farbige Themes behalten ihre Akzentfarbe */
function accent(){const cs=getComputedStyle(document.body);let raw=(cs.getPropertyValue('--banner-accent71')||cs.getPropertyValue('--accent80')).trim(),m=/^#?([0-9a-f]{6})$/i.exec(raw),root=document.documentElement.style;
  if(!m){root.setProperty('--m-acc','#0a84ff');root.setProperty('--m-acc-ink','#fff');return}
  const v=parseInt(m[1],16),r=v>>16&255,g=v>>8&255,b=v&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx?(mx-mn)/mx:0;
  if(sat<.22){root.setProperty('--m-acc','#0a84ff');root.setProperty('--m-acc-ink','#fff')}
  else{root.setProperty('--m-acc','#'+m[1]);root.setProperty('--m-acc-ink',(.299*r+.587*g+.114*b)>150?'#0b1220':'#fff')}}
let raf=0;function run(){raf=0;const v=window.V&&V.view;try{if(v==='library96')lib();else if(v==='class96')cls()}catch(e){console.warn('design178',e)}}
function boot(){accent();new MutationObserver(accent).observe(document.body,{attributes:true,attributeFilter:['data-theme','style']});const app=document.getElementById('app');if(!app)return;new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(run)}).observe(app,{childList:true,subtree:true});
  addEventListener('resize',()=>{const t=$(document,'.ctabs148');if(t)slider(t,false)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{const t=$(document,'.ctabs148');if(t)slider(t,false)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
