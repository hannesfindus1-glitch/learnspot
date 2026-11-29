/* Learnspot v148 – zentrale UX-, Design- und Funktionsschicht.
   Wird nach allen bisherigen Skripten geladen und ersetzt gezielt globale Funktionen.
   Keine externen Abhängigkeiten. Alle Daten bleiben im bestehenden Zustand S (Supabase learnspot_state). */
(function(){
'use strict';
var RM=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches||(S&&S.settings&&S.settings.motion148==='reduced')};
window.RM148=RM;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function h(s){return esc(s)}

/* ---------- Icons: einheitlicher Satz (24er Grid, 1.8 Strich) ---------- */
var P={
 home:'<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
 folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/>',
 cards:'<rect x="3.5" y="7" width="12.5" height="13" rx="2"/><path d="M8 3.5h10.5A2 2 0 0 1 20.5 5.5V16"/>',
 timer:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
 tree:'<circle cx="12" cy="4.5" r="2"/><circle cx="5.5" cy="13" r="2"/><circle cx="18.5" cy="13" r="2"/><circle cx="12" cy="19.5" r="2"/><path d="M12 6.5v11M10.5 6l-3.6 5.4M13.5 6l3.6 5.4"/>',
 exam:'<path d="M7 3.5h7.5L19 8v12.5H7z"/><path d="M14.5 3.5V8H19M10 12.5l1.6 1.6L15 10.7M10 17h5"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
 library:'<path d="M4 4.5h4v15H4zM10 4.5h4v15h-4z"/><path d="m16 5.4 3.8-1 3 14.4-3.8 1z" transform="translate(-2 .4)"/>',
 class:'<path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 11.6v4.2c0 1.4 2.2 2.7 5 2.7s5-1.3 5-2.7v-4.2M21 9.5v5"/>',
 chat:'<path d="M4 5.5h16v10H9l-5 4z"/>',
 friends:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0"/><path d="M16 5a3 3 0 0 1 0 6M17.5 14a5 5 0 0 1 3.5 5.5"/>',
 adduser:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0M18.5 8v6M15.5 11h6"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 universe:'<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(50 12 12)"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2a2 2 0 1 1-4 0V21a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 profile:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
 flame:'<path d="M12 21c-4 0-7-2.6-7-6.6 0-3.4 2.4-5.4 4-7.4.3 2.4 1.5 3.4 2.6 3.6C12.6 8 12.2 5.2 11 3c4.6 2 8 6.3 8 11.4 0 4-3 6.6-7 6.6z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.2-2.4 3.8M12 17.2v.1"/>',
 play:'<path d="M7.5 5v14l11-7z"/>',
 check:'<path d="m5 12.5 4.2 4.2L19 7"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 note:'<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19M9 12h7M9 15.5h7"/>',
 image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
 pdf:'<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19"/><path d="M9 16.5v-4h1.3a1.3 1.3 0 0 1 0 2.6H9"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 wand:'<path d="M4 20 15 9M14 4v2M19 9h2M17.5 6.5 19 5M9 4.5l.5 1.5L11 6.5l-1.5.5L9 8.5 8.5 7 7 6.5l1.5-.5z"/>',
 grades:'<path d="M5 20V12M12 20V5M19 20V9"/><path d="M3 20.5h18"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 sort:'<path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/>',
 bolt:'<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
 book:'<path d="M4 5.5C7 4 10 4.4 12 6c2-1.6 5-2 8-.5V19c-3-1.4-6-1-8 .6-2-1.6-5-2-8-.6z"/><path d="M12 6v13.6"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
 send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'
};
function I(n,cls){return '<svg class="i148 '+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.spark)+'</svg>'}
window.I148=I;

/* ---------- XP & Level (zentral) ---------- */
/* Kurve: Kosten für Level L→L+1. Bis Level 100 nie teurer als die alte Kurve (1000 XP/Level),
   dadurch kann niemand durch die Migration absteigen. Danach unbegrenzt, monoton steigend. */
function cost(L){return L<100?Math.round(300+700*Math.pow((L-1)/99,1.1)):1000+60*(L-100)}
var cum=[0,0];function need(L){while(cum.length<=L){var k=cum.length;cum.push(cum[k-1]+cost(k-1))}return cum[L]} /* XP gesamt für Level L */
function levelOf(xp){xp=Math.max(0,Math.floor(xp||0));var L=1;while(need(L+1)<=xp)L++;var base=need(L),next=need(L+1);return {level:L,xp:xp,into:xp-base,span:next-base,toNext:next-xp,pct:Math.min(100,(xp-base)/(next-base)*100)}}
function xpState(){
 if(!S.xp148){var g=S.genesis114||{};var legacy=Math.max(0,Math.floor(+g.xp||0)),pre=Math.max(0,Math.floor(+g.prestige||0));
  /* Migration v148: Prestige setzte XP bei >=99.000 auf 0. Jede Prestige-Stufe entspricht daher mindestens 99.000 verdienten XP. */
  S.xp148={v:1,total:legacy+pre*99000,legacyXP:legacy,legacyPrestige:pre,migrated:ymd(),keys:{}};
  if(accountReady)setTimeout(save,0)}
 S.xp148.keys=S.xp148.keys||{};return S.xp148}
function prune(){var k=xpState().keys,lim=addDays(-3);for(var x in k){if(k[x]<lim)delete k[x]}}
var lastEarn={};
function earn(n,key,src){n=Math.round(+n||0);if(!(n>0)||!accountReady)return 0;var st=xpState();
 if(key){if(st.keys[key])return 0;st.keys[key]=ymd()}
 var sig=(src||'')+':'+n,now=Date.now();if(!key&&lastEarn[sig]&&now-lastEarn[sig]<800)return 0;lastEarn[sig]=now; /* doppelt ausgelöste Events */
 var before=levelOf(st.total).level;st.total+=n;prune();var after=levelOf(st.total).level;save();
 flyXP(n,before,after);return n}
window.XP148={cost:cost,need:need,levelOf:levelOf,state:xpState,earn:earn,current:function(){return levelOf(xpState().total)}};
/* Kompatibilität: alte Aufrufer earn114(n[,key]) */
earn114=function(n,key){return earn(n,key,'legacy')};
g114=(function(old){return function(){var g=old();return g}})(g114);

/* Levelicon: parametrisches SVG, Komplexität wächst mit dem Level */
function levelIcon(L,size){L=Math.max(1,L|0);size=size||40;var tier=Math.min(9,Math.floor((L-1)/10)),sides=3+Math.min(5,Math.floor((L-1)/5)%6),hue=[210,190,160,130,45,25,330,280,250,0][tier],sat=tier===9?0:70,light=tier===9?92:66;
 var col='hsl('+hue+' '+sat+'% '+light+'%)',col2='hsl('+((hue+40)%360)+' '+sat+'% '+(light-12)+'%)',id='lv'+L+'_'+size;
 function poly(r,n,rot){var p=[];for(var i=0;i<n;i++){var a=rot+i*2*Math.PI/n;p.push((32+Math.cos(a)*r).toFixed(1)+','+(32+Math.sin(a)*r).toFixed(1))}return p.join(' ')}
 var s='<svg class="lvl148" width="'+size+'" height="'+size+'" viewBox="0 0 64 64" role="img" aria-label="Levelsymbol Level '+L+'"><defs><radialGradient id="g'+id+'"><stop offset="0" stop-color="'+col+'" stop-opacity=".55"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient><linearGradient id="f'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+col+'"/><stop offset="1" stop-color="'+col2+'"/></linearGradient></defs>';
 if(L>=5)s+='<circle cx="32" cy="32" r="31" fill="url(#g'+id+')"/>';
 var rings=Math.min(3,Math.floor(L/15));for(var r=0;r<rings;r++)s+='<circle cx="32" cy="32" r="'+(27-r*2.5)+'" fill="none" stroke="'+col+'" stroke-opacity="'+(.5-r*.12)+'" stroke-width=".9" stroke-dasharray="'+(r?'2 3':'none')+'"/>';
 var orbits=Math.min(3,Math.floor(L/25));for(var o=0;o<orbits;o++)s+='<ellipse cx="32" cy="32" rx="29" ry="'+(9+o*3)+'" transform="rotate('+(o*60-30)+' 32 32)" fill="none" stroke="'+col2+'" stroke-opacity=".55" stroke-width=".8"/><circle cx="'+(32+29*Math.cos(o*2.1)).toFixed(1)+'" cy="32" r="1.6" fill="'+col+'" transform="rotate('+(o*60-30)+' 32 32)"/>';
 s+='<polygon points="'+poly(19,sides,-Math.PI/2)+'" fill="url(#f'+id+')" fill-opacity=".22" stroke="'+col+'" stroke-width="1.6" stroke-linejoin="round"/>';
 if(L>=10)s+='<polygon points="'+poly(12,sides,-Math.PI/2+Math.PI/sides)+'" fill="none" stroke="'+col+'" stroke-opacity=".8" stroke-width="1"/>';
 if(L>=40){for(var k=0;k<sides;k++){var a=-Math.PI/2+k*2*Math.PI/sides;s+='<line x1="32" y1="32" x2="'+(32+Math.cos(a)*19).toFixed(1)+'" y2="'+(32+Math.sin(a)*19).toFixed(1)+'" stroke="'+col+'" stroke-opacity=".35" stroke-width=".7"/>'}}
 if(L>=60)s+='<polygon points="'+poly(25,sides*2,-Math.PI/2)+'" fill="none" stroke="'+col2+'" stroke-opacity=".5" stroke-width=".7"/>';
 s+='<text x="32" y="36.5" text-anchor="middle" font-size="'+(L>99?11:13)+'" font-weight="750" fill="#fff" font-family="system-ui,sans-serif">'+L+'</text></svg>';return s}
window.levelIcon148=levelIcon;

/* XP-Dock (ersetzt Prestige-Anzeige) */
xpDock114=function(){var d=document.getElementById('xpDock114');if(!d){d=document.createElement('button');d.id='xpDock114';document.body.append(d)}d.onclick=function(){go('profile')};var c=XP148.current();d.hidden=false;d.setAttribute('aria-label','Level '+c.level+', '+c.xp.toLocaleString('de-DE')+' XP. Profil öffnen');
 d.innerHTML=levelIcon(c.level,30)+'<span class="xpt148"><small>Level '+c.level+'</small><b>'+c.xp.toLocaleString('de-DE')+' XP</b></span><i style="width:'+c.pct.toFixed(1)+'%"></i>'};
function flyXP(n,before,after){var d=document.getElementById('xpDock114');xpDock114();if(!d||RM()){if(after>before)toast('Level '+after+' erreicht');return}
 var r=d.getBoundingClientRect(),a=document.activeElement&&document.activeElement!==document.body?document.activeElement.getBoundingClientRect():null,x=a&&a.width?a.left+a.width/2:innerWidth/2,y=a&&a.height?a.top+a.height/2:innerHeight/2;
 var el=document.createElement('span');el.className='xpFly114';el.textContent='+'+n+' XP';el.style.left=x+'px';el.style.top=y+'px';document.body.append(el);
 el.animate([{transform:'translate(-50%,-50%)',opacity:0},{transform:'translate(-50%,-90%)',opacity:1,offset:.25},{transform:'translate('+(r.left+r.width/2-x)+'px,'+(r.top+r.height/2-y)+'px) scale(.5)',opacity:0}],{duration:800,easing:'cubic-bezier(.2,.65,.25,1)'}).onfinish=function(){el.remove();d.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],260)};
 if(after>before){setTimeout(function(){toast('Level '+after+' erreicht');if(typeof confetti119==='function'&&!RM())try{confetti119()}catch(e){}},700)}}

/* Profil: Prestige → Level, Levelicon, Fortschritt */
var _profileView=profileView;profileView=function(){var html=_profileView(),c=XP148.current();
 var wk=0;for(var i=0;i<7;i++)wk+=minutes(addDays(-i));var cards=S.subjects.reduce(function(n,x){return n+x.cards.length},0),mastered=(S.skill99&&S.skill99.trees||[]).reduce(function(n,t){return n+(t.done||[]).length},0);
 var tiles=[['flame',streak(),'Tage Serie'],['clock',Math.round(wk),'Min. diese Woche'],['cards',cards,'Karteikarten'],['tree',mastered,'Skills gemeistert']];
 var stats='<div class="pstats119">'+tiles.map(function(t){return '<div>'+I(t[0])+'<b>'+t[1]+'</b><small>'+t[2]+'</small></div>'}).join('')+'</div>';
 var a=html.indexOf('<div class="pstats119">'),b=html.indexOf('<div class="card" style="margin-top:14px"><h3>Profil bearbeiten');
 var card='<section class="card lvlcard148" aria-label="Level und Erfahrung"><div class="lvlicon148">'+levelIcon(c.level,76)+'</div><div class="lvlbody148"><small>Dein Level</small><h2>Level '+c.level+'</h2><div class="bar148" role="progressbar" aria-valuemin="0" aria-valuemax="'+c.span+'" aria-valuenow="'+c.into+'" aria-label="Fortschritt bis Level '+(c.level+1)+'"><i style="width:'+c.pct.toFixed(1)+'%"></i></div><p class="mute">'+c.xp.toLocaleString('de-DE')+' XP gesamt · noch <b>'+c.toNext.toLocaleString('de-DE')+' XP</b> bis Level '+(c.level+1)+'</p></div><details class="lvlmore148"><summary>So bekommst du XP</summary><ul><li>Karteikarte richtig beantwortet: 10 XP (einmal pro Karte und Tag)</li><li>Fokus-Session: 2 XP pro gelernter Minute</li><li>Skill-Tree-Fähigkeit gemeistert: 40–90 XP, ganzer Baum +200 XP</li><li>Exam Lab abgeschlossen: bis zu 60 XP</li><li>Lernplan-Schritt erledigt: 15 XP</li></ul><p class="mute">Frühe Level gehen schnell, spätere brauchen mehr XP. Es gibt keine Resets.</p></details></section>';
 if(a<0||b<0||b<a)return card+html;return html.slice(0,a)+card+stats+html.slice(b)};
/* Freundeskarte: Level ohne Prestige */
var _refresh=refreshCard119;refreshCard119=function(){_refresh();try{var c=S.profile.card119;if(c){delete c.prestige;if(c.level!=null&&S.xp148)c.level=XP148.current().level}}catch(e){}};
/* Abzeichen ohne Prestige */
if(typeof badgesData129==='function'){var _bd=badgesData129;badgesData129=function(){return (_bd()||[]).filter(function(b){return !/^Prestige/.test(b.name||'')})}}

/* ---------- Navigation: Genesis entfernt, Hilfe, Browser-Zurück ---------- */
menuItems=function(){return [["home","Heute","home"],["subjects","Fächer","folder"],["review","Üben","cards"],["focus","Fokus","timer"],["skill99","Skill Trees","tree"],["exam94","Exam Lab","exam"],["calendar","Kalender","calendar"],["friends","Chats","chat"],["map","Note Universe","universe"],["library96","Community Library","library"],["class96","Class Hub","class"],["wrapped96","Wrapped","spark"],["settings","Einstellungen","settings"],["profile","Profil","profile"]]};
var _ic=ic;ic=function(n){return P[n]&&['home','folder','cards','timer','tree','exam','calendar','chat','universe','library','class','spark','settings','profile','plus','help','friends','adduser'].indexOf(n)>=0?I(n,'ic'):_ic(n)};
var _menuSel=menuSelection;menuSelection=function(){return _menuSel().filter(function(x){return x!=='genesis114'})};
var _navr=navr;navr=function(){_navr();var b=$('#nav .menu-plus');if(b){b.innerHTML=I('more','ic')+'<span>Mehr</span>';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Mehr: alle Bereiche und Hilfe')}$$('#nav [data-nav75]').forEach(function(x){x.setAttribute('aria-current',x.classList.contains('on')?'page':'false')})};
menuEdit=function(){closeOverlays();var d=document.createElement('dialog');d.className='menu45 more148';d.setAttribute('aria-label','Alle Bereiche');
 var groups=[['Lernen',['subjects','review','focus','skill99','exam94']],['Planen',['home','calendar','map']],['Gemeinsam',['friends','class96','library96']],['Persönlich',['profile','wrapped96','settings']]],items=menuItems();
 d.innerHTML='<header class="more148head"><h2>Alle Bereiche</h2><button class="icon148 x148" aria-label="Schließen">'+I('close')+'</button></header><div class="menuGroups148">'+groups.map(function(g){return '<section><h3>'+g[0]+'</h3><div>'+g[1].map(function(id){var x=items.find(function(y){return y[0]===id});return x?'<button data-go="'+x[0]+'" class="'+(V.view===x[0]?'cur148':'')+'">'+I(x[2])+'<span>'+x[1]+'</span></button>':''}).join('')+'</div></section>'}).join('')+'</div><section class="help148"><h3>Hilfe</h3><div><button data-help="tour">'+I('help')+'<span>Einführung erneut ansehen</span></button><button data-help="methods">'+I('timer')+'<span>Fokus-Methoden erklären</span></button><button data-help="edit">'+I('filter')+'<span>Schnellzugriffe anpassen</span></button></div></section>';
 d.querySelector('.x148').onclick=function(){d.close()};
 $$('[data-go]',d).forEach(function(b){b.onclick=function(){d.close();nav(b.dataset.go)}});
 d.querySelector('[data-help="tour"]').onclick=function(){d.close();window.Tour148&&Tour148.start(true)};
 d.querySelector('[data-help="methods"]').onclick=function(){d.close();window.focusIntro148&&focusIntro148(true)};
 d.querySelector('[data-help="edit"]').onclick=function(){d.close();oldMenu125.call(null)};
 document.body.append(d);d.addEventListener('close',function(){d.remove();var m=$('#nav .menu-plus');if(m)m.focus()});d.showModal()};
/* alte Menüanpassung (oldMenu125) liefert nur die Auswahl; Tour-Hook von v147 wird nicht mehr genutzt */

var routing=false,VIEWS=['home','subjects','subject','practice','review','focus','skill99','exam94','calendar','friends','map','library96','class96','wrapped96','settings','profile','rewards','customize','knowledge93','rooms93'];
var _go=go;go=function(v,id){if(v==='genesis114')v='profile';var prev=V.view;if(prev!==v)closeOverlays(true);_go(v,id);if(!routing&&accountReady&&S.onboarded){var st={v:V.view,sid:V.sid||null};var hash='#'+V.view+(V.view==='subject'&&V.sid?'/'+V.sid:'');if(location.hash!==hash){try{history.pushState(st,'',hash)}catch(e){}}}document.dispatchEvent(new CustomEvent('ls:route',{detail:{from:prev,to:V.view}}))};
/* Fokus navigiert direkt über startFocus statt go: dasselbe Route-Event auslösen. */
var _startFocus148=startFocus;startFocus=function(){var prev=V.view;var result=_startFocus148.apply(this,arguments);if(V.view==='focus'){if(!routing&&accountReady&&S.onboarded&&location.hash!=='#focus'){try{history.pushState({v:'focus',sid:V.sid||null},'','#focus')}catch(e){}}document.dispatchEvent(new CustomEvent('ls:route',{detail:{from:prev,to:V.view}}))}return result};
window.addEventListener('popstate',function(e){if(!accountReady||!S.onboarded)return;var st=e.state||parseHash();if(!st||!st.v)st={v:'home'};if(document.querySelector('dialog[open]')){closeOverlays(true)}routing=true;try{if(V.tm&&st.v!=='focus'){}if(st.v==='review'&&!(V.queue&&V.queue.length))st.v='practice';if(st.v==='subject'&&!S.subjects.some(function(s){return s.id===st.sid}))st.v='subjects';go(st.v,st.sid)}finally{routing=false}});
function parseHash(){var m=/^#([a-z0-9]+)(?:\/(.+))?$/i.exec(location.hash||'');if(!m||VIEWS.indexOf(m[1])<0)return null;return {v:m[1],sid:m[2]?decodeURIComponent(m[2]):null}}
/* Reload: Ansicht aus URL wiederherstellen */
var restored=false;document.addEventListener('ls:rendered',function(){if(restored||!accountReady||!S.onboarded)return;restored=true;var st=parseHash();try{history.replaceState({v:st?st.v:'home',sid:st&&st.sid},'',location.hash||'#home')}catch(e){}if(st&&st.v!=='home'&&st.v!=='review'){if(st.v==='subject'&&!S.subjects.some(function(s){return s.id===st.sid}))return;routing=true;try{go(st.v,st.sid)}finally{routing=false}}});

/* ---------- Overlay-Manager: nur ein primäres Overlay, Außenklick/Escape ---------- */
function closeOverlays(all){$$('dialog[open]').forEach(function(d){if(d.id==='tour148')return;if(all||d.matches('.menu45,.ls-dialog55,.pickDialog83,.panel148,.more148'))d.close()});$$('[data-flyout148][aria-expanded="true"]').forEach(function(b){toggleFly(b,false)})}
window.closeOverlays148=closeOverlays;
var _show=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){if(this.matches('.menu45,.ls-dialog55,.pickDialog83,.panel148,.more148')){var self=this;$$('dialog[open]').forEach(function(d){if(d!==self&&d.matches('.menu45,.ls-dialog55,.pickDialog83,.panel148,.more148'))d.close()})}
 if(!this.dataset.bd148){this.dataset.bd148='1';var dlg=this;this.addEventListener('mousedown',function(e){dlg._down=e.target===dlg});this.addEventListener('click',function(e){if(e.target!==dlg||!dlg._down||dlg.dataset.modal148==='strict'||dlg.id==='tour148')return;var r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){if(dlg.matches('.menu45,.ls-dialog55,.pickDialog83,.panel148,.more148,.social-dialog'))dlg.close()}})}
 return _show.apply(this,arguments)};
/* Flyouts (Popover-Panels innerhalb der Seite) */
function toggleFly(btn,open){var p=document.getElementById(btn.getAttribute('aria-controls'));if(!p)return;if(open==null)open=btn.getAttribute('aria-expanded')!=='true';if(open)$$('[data-flyout148][aria-expanded="true"]').forEach(function(b){if(b!==btn)toggleFly(b,false)});btn.setAttribute('aria-expanded',String(open));p.hidden=!open;p.classList.toggle('open148',open);if(open){var f=p.querySelector('button,input,select,textarea');if(f&&!('ontouchstart' in window))f.focus({preventScroll:true})}}
window.fly148=function(btn){toggleFly(btn)};
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('dialog'))return;$$('[data-flyout148][aria-expanded="true"]').forEach(function(b){var p=document.getElementById(b.getAttribute('aria-controls'));if(!b.contains(e.target)&&p&&!p.contains(e.target)&&!p.dataset.inline148)toggleFly(b,false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var open=$$('[data-flyout148][aria-expanded="true"]');if(open.length){open.forEach(function(b){toggleFly(b,false);b.focus()});e.stopPropagation()}}},true);

/* ---------- Banner (hochwertige Icon-Kompositionen) ---------- */
var BAN={subjects:['Deine Wissenswelt','Fächer, Themenordner und Materialien an einem Ort.','folder',200],practice:['Was solltest du jetzt üben?','Empfehlungen aus fälligen Karten, Prüfungen und Skill Trees.','cards',170],calendar:['Dein Schulplan','Termine, Klausuren und Lerntage im Blick.','calendar',35],friends:['Gemeinsam lernen','Freunde finden, Anfragen verwalten und chatten.','friends',265]};
function bannerArt(icon,hue){return '<svg class="bart148" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="bg'+icon+'" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="hsl('+hue+' 80% 70%)" stop-opacity=".45"/><stop offset="1" stop-color="hsl('+hue+' 80% 60%)" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="60" r="58" fill="url(#bg'+icon+')"/><circle cx="60" cy="60" r="44" fill="none" stroke="hsl('+hue+' 70% 72%)" stroke-opacity=".28"/><circle cx="60" cy="60" r="34" fill="none" stroke="hsl('+hue+' 70% 72%)" stroke-opacity=".18" stroke-dasharray="3 5"/><ellipse cx="60" cy="60" rx="54" ry="16" transform="rotate(-24 60 60)" fill="none" stroke="hsl('+hue+' 70% 75%)" stroke-opacity=".35"/><circle cx="108" cy="42" r="2.4" fill="hsl('+hue+' 90% 82%)"/><rect x="36" y="36" width="48" height="48" rx="15" fill="hsl('+hue+' 30% 14%)" stroke="hsl('+hue+' 70% 72%)" stroke-opacity=".55"/><g transform="translate(46 46) scale(1.17)" fill="none" stroke="hsl('+hue+' 85% 82%)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[icon]||P.spark)+'</g></svg>'}
window.bannerArt148=bannerArt;
visual67=function(kind){var a=BAN[kind];if(!a)return '';return '<section class="banner148" style="--bh:'+a[3]+'"><div class="btext148"><p class="bt148">'+a[0]+'</p><p>'+a[1]+'</p></div>'+''+'</section>'};
decorate67=function(a){var k=V.view;var html=visual67(k);if(!html)return;var h1=a.querySelector('h1');a.insertAdjacentHTML('afterbegin',html);if(h1&&!h1.closest('.banner148')){var t=h1.textContent.trim();var bt=a.querySelector('.bt148');if(bt&&t)bt.setAttribute('data-page',t);h1.classList.add('sr148')}};

/* ---------- Render-Hook ---------- */
var keepScroll=null;window.keepScroll148=function(){keepScroll=scrollY};
var _render=render;render=function(){var y=keepScroll;keepScroll=null;var a=$('#app');_render();
 if(y!=null)scrollTo(0,y);
 document.body.dataset.view148=V.view;document.body.classList.toggle('rm148',RM());
 try{post(V.view,a)}catch(e){console.warn('v148 post',e)}
 document.dispatchEvent(new CustomEvent('ls:rendered',{detail:{view:V.view}}))};
var posts={};window.post148=function(v,fn){(posts[v]=posts[v]||[]).push(fn)};
function post(v,a){[...(posts[v]||[]),...(posts['*']||[])].forEach(function(fn){try{fn(a)}catch(e){console.warn('Learnspot UI hook',e)}})}
post148('*',function(a){/* Semantik-Helfer: aria-expanded auf details-Summaries übernimmt der Browser; Icons ohne Label markieren */$$('button',a).forEach(function(b){if(!b.textContent.trim()&&!b.getAttribute('aria-label')&&b.title)b.setAttribute('aria-label',b.title)})});

window.__ls148={I:I,$:$,$$:$$,closeOverlays:closeOverlays,toggleFly:toggleFly,levelIcon:levelIcon};
})();

/* ===================== Interaktive Einführung (Spotlight-Tour) ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$,RM=window.RM148;
var STEPS=[
 {id:'today',nav:'home',route:'home',title:'Heute und Lernplan',navText:'Hier startest du jeden Lerntag. Klicke auf „Heute“.',target:'#plan148',fallback:'#app h1',text:'Dein Lernplan zeigt den nächsten sinnvollen Schritt. Er entsteht aus fälligen Karten, Prüfungsterminen und offenen Themen. Mit „Starten“ geht es sofort los.'},
 {id:'subjects',nav:'subjects',route:'subjects',title:'Fächer und Materialien',navText:'Alle Unterlagen liegen in deinen Fächern. Klicke auf „Fächer“.',target:'.subjects148,.today-subjects,#app .grid',fallback:'#app .addsub148,#app h1',text:'Jedes Fach enthält Themenordner und darin Notizen, Fotos, PDFs und Karteikarten. Öffne ein Fach und nutze „+ Material“, um etwas hinzuzufügen.'},
 {id:'practice',nav:'review',route:'practice',title:'Üben',navText:'Klicke auf „Üben“.',target:'#rec148',fallback:'#app h1',text:'Hier steht, was du jetzt wiederholen solltest – mit Fach, Thema und Grund. Ein Klick auf „Jetzt üben“ startet die passenden Karten.'},
 {id:'focus',nav:'focus',route:'focus',title:'Fokus',navText:'Klicke auf „Fokus“.',target:'.methods129',fallback:'#app h1',text:'Wähle eine Lernmethode wie Pomodoro oder Active Recall. Learnspot führt dich durch die Phasen und zählt deine Lernzeit.'},
 {id:'skills',nav:'skill99',route:'skill99',title:'Skill Trees',navText:'Klicke auf „Skill Trees“.',target:'.subjects109',fallback:'#app h1',text:'Skill Trees zerlegen Themen in kleine Fähigkeiten. Du lernst, beantwortest eine Frage und schaltest so den nächsten Schritt frei.'},
 {id:'universe',nav:'map',route:'map',title:'Note Universe',navText:'Klicke auf „Note Universe“.',target:'#u134',fallback:'#app h1',text:'Deine Notizen, Karten und Skills als räumliches Netzwerk. Ziehe zum Drehen, scrolle oder kneife zum Zoomen und tippe auf Punkte für Details.'},
 {id:'friends',nav:'friends',route:'friends',title:'Chat und Freunde',navText:'Klicke auf „Chats“.',target:'#addfriend148',fallback:'#app h1',text:'Unter „Freunde“ fügst du Personen per Freundescode hinzu und siehst offene Anfragen. Unter „Nachrichten“ schreibst du mit Freunden und Gruppen.'},
 {id:'profile',nav:'profile',route:'profile',title:'Profil und XP',navText:'Klicke auf „Profil“.',target:'.lvlcard148',fallback:'#app h1',text:'Für echte Lernaktivitäten bekommst du XP und steigst im Level auf. Hier siehst du, wie viel bis zum nächsten Level fehlt.'}
];
var st=null; /* {i, phase:'nav'|'info', el, raf, cleanup:[]} */
var root,ring,panes,panel,live;
function ensure(){if(root&&root.isConnected)return;root=document.createElement('div');root.id='tour148';root.innerHTML='<div class="tp148 t"></div><div class="tp148 r"></div><div class="tp148 b"></div><div class="tp148 l"></div><div class="tring148" aria-hidden="true"></div><section class="tpanel148" role="dialog" aria-modal="false" aria-labelledby="tt148" aria-describedby="tx148"></section><div class="sr148" aria-live="polite" id="tlive148"></div>';document.body.append(root);panes=$$('.tp148',root);ring=$('.tring148',root);panel=$('.tpanel148',root);live=$('#tlive148',root);
 panes.forEach(function(p){p.style.pointerEvents='none'})}
function navTarget(id){var b=$('#nav [data-nav75="'+id+'"]');if(b&&b.offsetParent!==null){var r=b.getBoundingClientRect();if(r.width&&r.height)return b}return null}
function waitFor(sel,ms){return new Promise(function(res){var el=pick(sel);if(el)return res(el);var t0=performance.now(),done=false;var mo=new MutationObserver(function(){var e=pick(sel);if(e&&!done){done=true;mo.disconnect();res(e)}});mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});setTimeout(function(){if(!done){done=true;mo.disconnect();res(pick(sel))}},ms||2500)})}
function pick(sel){var list=sel.split(',');for(var i=0;i<list.length;i++){var e=$(list[i].trim());if(e&&e.getClientRects().length)return e}return null}
function place(){if(!st)return;
 var W=innerWidth,H=innerHeight,m=12,el=st.el, mobile=W<640;
 var vv=window.visualViewport;if(vv){W=Math.min(W,vv.width);H=Math.min(H,vv.height)}
 var pw=panel.offsetWidth;panel.style.maxHeight=Math.max(80,H-2*m)+'px';var ph=panel.offsetHeight;
 var r={x:W/2,y:H/2,w:0,h:0};
 if(el&&el.isConnected){var b=el.getBoundingClientRect(),x=Math.max(4,b.left-5),y=Math.max(4,b.top-5),right=Math.min(W-4,b.right+5),bottom=Math.min(H-4,b.bottom+5);if(right>x&&bottom>y)r={x:x,y:y,w:right-x,h:bottom-y};}
 var px=(W-pw)/2,py=(H-ph)/2;
 if(r.w){var above=r.y-m-8,below=H-r.y-r.h-m-8;
 if(below>=ph)py=r.y+r.h+8;else if(above>=ph)py=r.y-ph-8;
 else if(!mobile&&W-r.x-r.w>=pw+2*m){px=r.x+r.w+m;py=r.y;}
 else if(!mobile&&r.x>=pw+2*m){px=r.x-pw-m;py=r.y;}
 else { /* Reserve a separate panel area; show only the visible portion of large targets. */
 var topSpace=r.y, bottomSpace=H-r.y-r.h;
 if(topSpace>bottomSpace){py=m;var edge=py+ph+8,oldBottom=r.y+r.h;r.y=Math.max(r.y,edge);r.h=Math.max(0,oldBottom-r.y);}
 else {py=H-ph-m;r.h=Math.max(0,Math.min(r.y+r.h,py-8)-r.y);}
 if(r.h<12)r.w=r.h=0;
 }}
 px=Math.max(m,Math.min(W-pw-m,px));py=Math.max(m,Math.min(H-ph-m,py));
 if(!r.w){r={x:W/2,y:H/2,w:0,h:0};}
 var t=panes[0],ri=panes[1],bo=panes[2],le=panes[3];
 t.style.cssText='top:0;left:0;width:100%;height:'+r.y+'px';bo.style.cssText='top:'+(r.y+r.h)+'px;left:0;width:100%;bottom:0';le.style.cssText='top:'+r.y+'px;left:0;width:'+r.x+'px;height:'+r.h+'px';ri.style.cssText='top:'+r.y+'px;left:'+(r.x+r.w)+'px;right:0;height:'+r.h+'px';
 ring.style.transform='translate('+r.x+'px,'+r.y+'px)';ring.style.width=r.w+'px';ring.style.height=r.h+'px';ring.style.opacity=r.w?1:0;
 panel.style.transform='translate('+Math.round(px)+'px,'+Math.round(py)+'px)';}
function loop(){if(!st)return;if(!root||!root.isConnected){finish('paused');return}if(!st.lastPlace||performance.now()-st.lastPlace>120){st.lastPlace=performance.now();place()}st.raf=requestAnimationFrame(loop)}
function controls(primary){var s=STEPS[st.i];return '<div class="tbar148"><span>Station '+(st.i+1)+' von '+STEPS.length+'</span><button class="tlink148" data-t="end">Beenden</button></div><div class="tprog148" aria-hidden="true">'+STEPS.map(function(_,j){return '<i class="'+(j<st.i?'d':j===st.i?'c':'')+'"></i>'}).join('')+'</div><h2 id="tt148" tabindex="-1">'+esc(s.title)+'</h2><p id="tx148">'+primary+'</p><div class="tact148"><button data-t="back" '+(st.i===0&&st.phase==='nav'?'disabled':'')+'>'+I('back')+'<span>Zurück</span></button><button class="p" data-t="next">'+(st.phase==='nav'?'Öffnen':st.i===STEPS.length-1?'Abschließen':'Weiter')+I('arrow')+'</button></div><div class="tfoot148"><button data-t="skip" class="tlink148">Station überspringen</button><label class="toff148"><button type="button" class="tourSwitch152" role="switch" aria-label="Nicht mehr automatisch anzeigen" aria-checked="'+Boolean(S.settings.tour148Off)+'"><span></span></button><span>Nicht mehr automatisch anzeigen</span></label></div>'}
function bindTourSwitch152(){var c=$('.tourSwitch152',panel);if(c)c.onclick=function(){S.settings.tour148Off=!S.settings.tour148Off;c.setAttribute('aria-checked',String(S.settings.tour148Off));save()}}
function bind(){$$('[data-t]',panel).forEach(function(b){b.onclick=function(){act(b.dataset.t)}});bindTourSwitch152()}
async function show(){if(!st)return;var s=STEPS[st.i];ensure();root.hidden=false;st.el=null;
 if(st.phase==='nav'){if(V.view===s.route||(s.route==='practice'&&V.view==='practice')){st.phase='info';return show()}
  var t=navTarget(s.nav);st.el=t;panel.innerHTML=controls(t?esc(s.navText):esc(s.navText.replace(/Klicke auf „([^“]+)“\./,'Tippe auf „Öffnen“, um „$1“ aufzurufen.')));
 }else{panel.innerHTML=controls('<span class="mute">Wird geladen …</span>');bind();place();
  var el=await waitFor(s.target,2600);if(!st||STEPS[st.i]!==s||st.phase!=='info')return;if(!el)el=pick(s.fallback);st.el=el;
  if(el){el.scrollIntoView({block:el.offsetHeight>innerHeight*.6?'start':'center',behavior:RM()?'auto':'smooth'})}
  panel.innerHTML=controls(esc(s.text))}
 bind();place();if(!RM()&&panel.animate)panel.animate([{opacity:.65},{opacity:1}],{duration:180,easing:'ease-out'});live.textContent=s.title+'. '+(st.phase==='nav'?s.navText:s.text);
 var hd=$('#tt148',panel);hd&&hd.focus({preventScroll:true})}
async function act(a){if(!st)return;var s=STEPS[st.i];
 if(a==='end'){confirmEnd();return}
 if(a==='next'){if(st.phase==='nav'){var current=st;await nav(s.nav);if(st===current&&STEPS[st.i]===s&&st.phase==='nav'&&V.view===s.route){st.phase='info';show()}return}/* Route-Event führt weiter */ step(1);return}
 if(a==='back'){if(st.phase==='info'){if(st.i>0){st.i--;st.phase='info';nav(STEPS[st.i].nav);return}st.phase='nav';show();return}if(st.i>0){st.i--;st.phase='info';nav(STEPS[st.i].nav)}return}
 if(a==='skip'){step(1,true)}}
function step(d,skip){st.i+=d;if(st.i>=STEPS.length){finish('done');return}st.phase='nav';show()}
function onRoute(e){if(!st)return;var s=STEPS[st.i],to=e.detail.to;if(to===s.route){st.phase='info';setTimeout(show,30);return}var k=STEPS.findIndex(function(x){return x.route===to});if(k>=0){st.i=k;st.phase='info';setTimeout(show,30)}else{st.el=null;show()}}
function onClick(e){if(!st||st.phase!=='nav'||!st.el)return;if(st.el.contains(e.target)){/* echter Klick auf das Ziel – Navigation übernimmt die App */}}
function confirmEnd(){panel.innerHTML='<h2 id="tt148" tabindex="-1">Einführung beenden?</h2><p id="tx148">Du kannst sie jederzeit unter „Mehr“ → „Hilfe“ → „Einführung erneut ansehen“ wiederholen.</p><div class="tact148"><button data-c="stay">Weiter ansehen</button><button class="p" data-c="end">Beenden</button></div><label class="toff148"><button type="button" class="tourSwitch152" role="switch" aria-label="Nicht mehr automatisch anzeigen" aria-checked="'+Boolean(S.settings.tour148Off)+'"><span></span></button> Nicht mehr automatisch anzeigen</label>';$('[data-c="stay"]',panel).onclick=function(){show()};$('[data-c="end"]',panel).onclick=function(){finish(S.settings.tour148Off?'off':'paused')};bindTourSwitch152();$('#tt148',panel).focus()}
function keys(e){if(!st)return;if(e.key==='Escape'){if(document.querySelector('dialog[open]'))return;e.preventDefault();e.stopPropagation();if($('[data-c="end"]',panel))show();else confirmEnd();return}
 if(e.key==='Tab'){var f=$$('button:not([disabled]),input',panel);if(st.el&&st.phase==='nav')f.unshift(st.el);if(!f.length)return;var i=f.indexOf(document.activeElement);if(i<0){e.preventDefault();f[0].focus();return}var n=e.shiftKey?(i-1+f.length)%f.length:(i+1)%f.length;e.preventDefault();f[n].focus()}}
var endedThisSession=false;function finish(state){if(!st)return;endedThisSession=true;cancelAnimationFrame(st.raf);st=null;document.removeEventListener('ls:route',onRoute);document.removeEventListener('keydown',keys,true);document.removeEventListener('click',onClick,true);removeEventListener('resize',place);
 if(state==='done'){root.hidden=false;panes.forEach(function(p){p.style.cssText='inset:0'});ring.style.opacity=0;panel.style.transform='';panel.classList.add('tcenter148');panel.innerHTML='<div class="tdone148">'+I('check')+'</div><h2 id="tt148" tabindex="-1">Du kennst jetzt Learnspot</h2><p>Am besten startest du direkt mit deinem Lernplan unter „Heute“. Die Einführung findest du jederzeit unter „Mehr“ → „Hilfe“.</p><div class="tact148"><button class="p" data-c="go">Zum Lernplan</button></div>';$('[data-c="go"]',panel).onclick=function(){cleanup();nav('home')};$('#tt148',panel).focus();var esc2=function(e){if(e.key==='Escape'){cleanup();removeEventListener('keydown',esc2)}};addEventListener('keydown',esc2)}
 else cleanup();
 S.settings.tour148=state;if(state==='done')S.settings.tour148Done=ymd();S.settings.tour147Seen=true;save()}
function cleanup(){if(root){root.remove();root=null}document.body.classList.remove('touring148');var a=$('#app h1');if(a){a.setAttribute('tabindex','-1');a.focus({preventScroll:true})}}
function start(manual){if(st)return;if(!accountReady||!S.onboarded)return;closeOverlays148(true);st={i:0,phase:'nav',el:null};document.body.classList.add('touring148');ensure();root.hidden=false;panel.classList.remove('tcenter148');
 document.addEventListener('ls:route',onRoute);document.addEventListener('keydown',keys,true);document.addEventListener('click',onClick,true);addEventListener('resize',place);loop();
 if(V.view==='home'){st.phase='info'}show()}
window.Tour148={start:start,cleanup:function(){if(st)finish('paused');else cleanup()},get active(){return !!st},steps:STEPS};
document.addEventListener('ls:rendered',function(){if(st||endedThisSession||!accountReady||!S.onboarded)return;var s=S.settings;if(s.tour148Off||s.tour148==='done'||s.tour148==='off'||s.tour148==='skipped')return;
 /* Bestandsnutzer (alte Einführung gesehen) werden nicht automatisch unterbrochen, sondern bekommen einen Hinweis auf Heute */
 if(s.tour147Seen&&s.tour148!=='paused')return;if(V.view!=='home'||document.querySelector('dialog[open]'))return;setTimeout(function(){if(!st&&V.view==='home'&&!document.querySelector('dialog[open]'))start(false)},350)});
})();

/* ===================== Daten: Empfehlungen & Lernplan ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$,RM=window.RM148;
var EXAMS=['Klausur','Klassenarbeit','Test'];
function folderName(s,id){if(!id)return '';var f=(s.folders54||[]).concat(s.folders||[]).find(function(x){return x.id===id});return f?f.name:(/^[a-z0-9]{7}$/.test(id)?'':String(id))}
function cardFolder(c){return c.folder||c.folder54||''}
function daysUntil(d){return Math.round((new Date(d+'T12:00:00')-new Date(ymd()+'T12:00:00'))/86400000)}
function nextExam(s){var e=schoolEvents().filter(function(e){return e.subject===s.name&&e.date>=ymd()&&EXAMS.indexOf(e.type)>=0}).sort(function(a,b){return a.date.localeCompare(b.date)})[0];return e?{e:e,days:daysUntil(e.date)}:null}
function mins(n){return Math.max(2,Math.round(n*0.5))} /* ca. 30 s pro Karte – nachvollziehbare Schätzung */
function recs(){var out=[],today=ymd();
 S.subjects.forEach(function(s){var lvl=S.settings.upper?(s.level||'GK'):'';var ex=nextExam(s);var groups={};due(s).forEach(function(c){var k=cardFolder(c);(groups[k]=groups[k]||[]).push(c)});
  Object.keys(groups).forEach(function(k){var cs=groups[k],topic=folderName(s,k);var reason=cs.length+(cs.length===1?' Karteikarte':' Karteikarten')+' zur Wiederholung fällig';if(ex&&ex.days<=14)reason+=' · '+ex.e.type+' in '+(ex.days===0?'heute':ex.days===1?'1 Tag':ex.days+' Tagen');
   out.push({id:'due:'+s.id+':'+k,kind:'due',s:s,level:lvl,topic:topic||'Ohne Themenordner',reason:reason,size:cs.length+' Karten · ca. '+mins(cs.length)+' Min.',minutes:mins(cs.length),score:cs.length+(ex&&ex.days<=14?60-ex.days*3:0),ids:cs.map(function(c){return c.id}),act:'Jetzt üben'})});
  if(ex&&ex.days<=14&&!due(s).length){out.push({id:'exam:'+s.id+':'+ex.e.id,kind:'exam',s:s,level:lvl,topic:ex.e.title||ex.e.type,reason:ex.e.type+' in '+(ex.days===0?'heute':ex.days===1?'1 Tag':ex.days+' Tagen')+(s.cards.length?' · keine Karten fällig – Probeprüfung empfohlen':''),size:s.cards.length?Math.min(10,s.cards.length)+' Fragen · ca. '+mins(Math.min(10,s.cards.length)*2)+' Min.':'Probeprüfung aus Themenvorlagen',minutes:10,score:50-ex.days*3,act:'Probeprüfung'})}});
 (S.skill99&&S.skill99.trees||[]).forEach(function(t,i){var n=(t.nodes||[]).length,d=(t.done||[]).length;if(d>0&&d<n){var f=String(t.name).split(' · ');var s=S.subjects.find(function(x){return x.name.toLowerCase()===f[0].toLowerCase()});out.push({id:'skill:'+t.name,kind:'skill',s:s||{name:f[0],color:skillColor108({name:f[0]}),level:''},level:s&&S.settings.upper?(s.level||'GK'):'',topic:f[1]||t.name,reason:(n-d)+' von '+n+' Fähigkeiten im Skill Tree noch offen',size:'nächste Fähigkeit · ca. 5 Min.',minutes:5,score:8+d,tree:i,act:'Weiterlernen'})}});
 return out.sort(function(a,b){return b.score-a.score})}
function runRec(r){if(!r)return;V.plan148={id:r.id,date:ymd()};
 if(r.kind==='due'){var s=r.s;V.sid=s.id;var set=new Set(r.ids);var q=s.cards.filter(function(c){return set.has(c.id)});if(!q.length){toast('Diese Karten sind nicht mehr fällig.');render();return}V.repeatMode=false;reviewStop();V.queue=q.map(function(c){return c.id});reviewClock={total:q.length,seconds:0,last:Date.now(),running:!document.hidden};V.show=false;go('review');return}
 if(r.kind==='exam'){window.examPreset148={subject:r.s.name,sid:r.s.id};go('exam94');return}
 if(r.kind==='skill'){active99=r.tree;subject109=String(r.s.name);go('skill99');setTimeout(function(){var e=document.getElementById('activeTree109');e&&e.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'})},60)}}
window.Rec148={list:recs,run:function(id){runRec(recs().find(function(r){return r.id===id}))},folderName:folderName,cardFolder:cardFolder,nextExam:nextExam,daysUntil:daysUntil};
/* Lernplan-Schritt abgeschlossen → einmalig XP */
var _rate=rate;rate=function(ok){_rate(ok);try{if(V.plan148&&V.view==='review'&&(!V.queue||!V.queue.length)){var p=V.plan148;V.plan148=null;S.plan148=S.plan148||{};var day=S.plan148[p.date]=S.plan148[p.date]||[];if(day.indexOf(p.id)<0){day.push(p.id);Object.keys(S.plan148).forEach(function(d){if(d<addDays(-14))delete S.plan148[d]});XP148.earn(15,'plan:'+p.date+':'+p.id,'plan');save()}}}catch(e){}};

/* ===================== Heute ===================== */
function recCard(r,big){var lv=r.level?'<span class="lvl148 badge148 '+(r.level==='LK'?'lk':'gk')+'">'+r.level+'</span>':'';return '<article class="rec148'+(big?' big148':'')+'" style="--c:'+h(r.s.color||'#8aa')+'"><div class="recmain148"><div class="rechead148"><span class="dot148" aria-hidden="true"></span><b>'+h(r.s.name)+'</b>'+lv+'</div><h3>'+h(r.topic)+'</h3><p>'+h(r.reason)+'</p><small>'+h(r.size)+'</small></div><button class="p" data-rec="'+h(r.id)+'">'+I(r.kind==='skill'?'tree':r.kind==='exam'?'exam':'play')+'<span>'+h(r.act)+'</span></button></article>'}
function h(x){return esc(x)}
function greeting(){var hr=new Date().getHours();return hr<5?'Gute Nacht':hr<11?'Guten Morgen':hr<14?'Guten Mittag':hr<18?'Guten Tag':'Guten Abend'}
function eventsBlock(){var today=ymd(),ev=schoolEvents().filter(function(e){return e.date>=today}).sort(function(a,b){return (a.date+(a.time||'')).localeCompare(b.date+(b.time||''))});var t=ev.filter(function(e){return e.date===today}),soon=ev.filter(function(e){return e.date!==today&&daysUntil(e.date)<=7}).slice(0,3);
 function row(e){var d=daysUntil(e.date);return '<li class="ev148"><span class="evd148" style="--c:'+h(eventColor57?eventColor57(e.type):'#999')+'">'+(d===0?'Heute':d===1?'Morgen':new Date(e.date+'T12:00:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'}))+'</span><span class="evt148"><b>'+h(e.title||e.type)+'</b><small>'+h([e.type,e.subject,e.time].filter(Boolean).join(' · '))+'</small></span></li>'}
 var html='<section class="card tasks148" aria-labelledby="tasksT148"><header class="sh148"><h2 id="tasksT148">Heute</h2><button class="g" onclick="eventEdit(null,ymd())">'+I('plus')+'<span>Termin</span></button></header>';
 var td=totalDue();var items='';if(td)items+='<li class="ev148"><span class="evd148 due148">'+I('cards')+'</span><span class="evt148"><b>'+td+' Karteikarten fällig</b><small>Im Lernplan unten eingeplant</small></span></li>';
 items+=t.map(row).join('');
 html+=items?'<ul class="evl148">'+items+'</ul>':'<p class="mute empty148">Für heute sind keine Termine eingetragen.</p>';
 if(soon.length)html+='<h3 class="sub148">Nächste 7 Tage</h3><ul class="evl148">'+soon.map(row).join('')+'</ul>';
 return html+'</section>'}
function planBlock(){var all=recs(),goal=S.goal||30,left=Math.max(0,Math.ceil(goal-minutes())),open=!!V.planOpen148,done=(S.plan148&&S.plan148[ymd()])||[];
 var first=all[0];var html='<section class="card plan148" id="plan148" aria-labelledby="planT148"><header class="sh148"><div><h2 id="planT148">Dein Lernplan</h2><small class="mute">'+(left?left+' Min. bis zum Tagesziel':'Tagesziel erreicht')+'</small></div>'+(all.length>1||done.length?'<button class="g disc148" aria-expanded="'+open+'" aria-controls="planMore148" onclick="V.planOpen148=!V.planOpen148;var b=this,p=document.getElementById(\'planMore148\');b.setAttribute(\'aria-expanded\',V.planOpen148);p.hidden=!V.planOpen148">'+(open?'Weniger':'Ganzer Tag')+I('chevron','rot148')+'</button>':'')+'</header>';
 if(!first){html+='<div class="planempty148">'+I('check')+'<div><b>Gerade ist nichts fällig.</b><p class="mute">Es gibt keine fälligen Karten, keine nahe Prüfung und keinen angefangenen Skill Tree. Du kannst trotzdem etwas tun:</p><div class="row148"><button class="p" onclick="nav(\'review\')">'+I('cards')+'<span>Übung starten</span></button><button onclick="go(\'skill99\')">'+I('tree')+'<span>Neues Thema lernen</span></button><button onclick="go(\'subjects\')">'+I('folder')+'<span>Material wiederholen</span></button></div></div></div>'}
 else{html+='<p class="kicker148">Nächster Schritt</p>'+recCard(first,true)}
 var rest=all.slice(1);html+='<div id="planMore148" class="planmore148" '+(open?'':'hidden')+'>';
 if(rest.length){var acc=first?first.minutes:0;html+='<h3 class="sub148">Danach</h3><ol class="steps148">'+rest.slice(0,6).map(function(r){acc+=r.minutes;return '<li><span class="dot148" style="--c:'+h(r.s.color||'#8aa')+'"></span><span><b>'+h(r.s.name)+' · '+h(r.topic)+'</b><small>'+h(r.reason)+' · '+h(r.size)+'</small></span><button class="g" data-rec="'+h(r.id)+'">Starten</button></li>'}).join('')+'</ol>'+(rest.length>6?'<p class="mute">+ '+(rest.length-6)+' weitere unter „Üben“</p>':'')}
 if(done.length)html+='<h3 class="sub148">Heute erledigt</h3><p class="mute">'+I('check')+' '+done.length+' Lernplan-Schritt'+(done.length>1?'e':'')+' abgeschlossen</p>';
 html+='<div class="goal148"><span>Tagesziel</span>'+cleanBar(Math.min(100,minutes()/goal*100),'Tagesziel')+'<label class="sr148" for="goalSel148">Tagesziel</label><select id="goalSel148" aria-label="Tagesziel" onchange="S.goal=+this.value;save();render()">'+[15,30,45,60,90].map(function(x){return '<option value="'+x+'"'+(x===goal?' selected':'')+'>'+x+' min</option>'}).join('')+'</select></div></div></section>';return html}
function quick(){var q=[['startFocus()','timer','Fokus starten'],['nav(\'review\')','cards','Üben'],['go(\'subjects\')','plus','Material'],['go(\'exam94\')','exam','Exam Lab'],['go(\'calendar\')','calendar','Kalender']];return '<section aria-labelledby="qa148"><h2 class="sub148 h2s148" id="qa148">Schnelle Aktionen</h2><div class="quick148">'+q.map(function(x){return '<button onclick="'+x[0]+'">'+I(x[1])+'<span>'+x[2]+'</span></button>'}).join('')+'</div></section>'}
function stats(){var m=minutes(),c=XP148.current(),wk='';for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var mm=minutes(ymd(d));wk+='<span class="wd148 '+(mm>=10?'on':'')+(i===0?' now':'')+'" title="'+d.toLocaleDateString('de-DE',{weekday:'long'})+': '+Math.round(mm)+' Min."><small>'+d.toLocaleDateString('de-DE',{weekday:'short'}).slice(0,2)+'</small></span>'}
 return '<section class="stats148" aria-labelledby="st148"><h2 class="sub148 h2s148" id="st148">Deine Woche</h2><div class="sgrid148"><div class="stat148"><small>Heute gelernt</small><b>'+timeLabel(totalSeconds())+'</b><span class="mute">von '+(S.goal||30)+' Min.</span></div><div class="stat148"><small>Serie</small><b>'+streak()+' Tage</b><div class="wk148" aria-label="Lerntage dieser Woche">'+wk+'</div></div><button class="stat148" onclick="go(\'profile\')"><small>Level</small><b>'+c.level+'</b><div class="bar148"><i style="width:'+c.pct.toFixed(1)+'%"></i></div></button><button class="stat148" onclick="go(\'wrapped96\')"><small>Rückblick</small><b>Wrapped</b><span class="mute">Monat &amp; Jahr</span></button></div></section>'}
function subjectsMini(){if(!S.subjects.length)return '<section class="card"><h2>Meine Fächer</h2><p class="mute">Noch kein Fach angelegt.</p><button class="p" onclick="go(\'subjects\')">'+I('plus')+'<span>Erstes Fach anlegen</span></button></section>';return '<section aria-labelledby="sf148"><header class="sh148"><h2 class="sub148 h2s148" id="sf148">Meine Fächer</h2><button class="g" onclick="go(\'subjects\')">Alle Fächer'+I('chevron')+'</button></header><div class="grid today-subjects">'+courseOrder(S.subjects).map(tile).join('')+'</div></section>'}
home=function(){var name=(S.settings.displayName||S.profile.name||'').trim();
 var hint='';if(S.settings.tour147Seen&&!S.settings.tour148&&!S.settings.tour148HintOff)hint='<div class="card hint148">'+I('help')+'<div><b>Neu: interaktive Einführung</b><p class="mute">Lerne die überarbeiteten Bereiche direkt in der App kennen – dauert etwa zwei Minuten.</p></div><div class="row148"><button class="p" onclick="Tour148.start(true)">Ansehen</button><button class="g" onclick="S.settings.tour148HintOff=true;save();render()">Ausblenden</button></div></div>';
 var guide=typeof guide117==='function'?guide117():'';
 return '<section class="today148"><header class="greet148"><p class="mute">'+new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})+'</p><h1>'+greeting()+(name?', '+esc(name):'')+'</h1></header>'+hint+guide+'<div class="tgrid148">'+eventsBlock()+planBlock()+'</div>'+quick()+stats()+subjectsMini()+'</section>'};
document.addEventListener('click',function(e){var b=e.target.closest('[data-rec]');if(!b)return;e.preventDefault();Rec148.run(b.dataset.rec)});

/* ===================== Üben ===================== */
var _practice=practiceView;
practiceView=function(){var f=V.recFilter148||'all',up=S.settings.upper,all=recs();var list=all.filter(function(r){return f==='all'||!up||r.level===f});
 var head='<div class="row sp pr148"><h1>Üben</h1><div class="row148">'+(up?'<div class="seg148" role="group" aria-label="Kursniveau">'+[['all','Alle'],['LK','LK'],['GK','GK']].map(function(x){return '<button aria-pressed="'+(f===x[0])+'" onclick="V.recFilter148=\''+x[0]+'\';render()">'+x[1]+'</button>'}).join('')+'</div>':'')+'<button class="g" aria-pressed="'+(S.settings.cardSound!==false)+'" onclick="toggleCardSound()">Ton '+(S.settings.cardSound===false?'aus':'an')+'</button></div></div>';
 var body;if(list.length){var groups=up?[['LK','Leistungskurse'],['GK','Grundkurse'],['','Weitere']]:[['','']];body=groups.map(function(g){var items=list.filter(function(r){return up?(g[0]?r.level===g[0]:!r.level):true});if(!items.length)return '';return (g[1]?'<h2 class="sub148 h2s148">'+g[1]+'</h2>':'')+'<div class="recs148">'+items.map(function(r){return recCard(r)}).join('')+'</div>'}).join('')}
 else body='<div class="card planempty148">'+I('check')+'<div><b>'+(all.length?'Für '+(f==='LK'?'Leistungskurse':'Grundkurse')+' ist gerade nichts fällig.':'Gerade gibt es keinen eindeutigen Übungsbedarf.')+'</b><p class="mute">Learnspot zeigt hier nur echte Gründe: fällige Karteikarten, nahe Prüfungen und angefangene Skill Trees. Du kannst trotzdem jedes Fach frei wiederholen.</p><button class="p" onclick="var d=document.getElementById(\'allp148\');d.open=true;d.scrollIntoView({behavior:\'smooth\'})">Alle Fächer anzeigen</button></div></div>';
 var old=_practice();old=old.replace(/^<div class="row sp"><h1>Üben<\/h1>.*?<\/div><p class="mute">/,'<p class="mute">');
 return head+'<p class="mute lead148">Empfehlungen aus deinen Daten – Fach, Thema und Grund stehen jeweils dabei.</p><div id="rec148">'+body+'</div><details class="card all148" id="allp148"'+(list.length?'':' open')+'><summary><b>Alle Fächer frei wiederholen</b></summary>'+old+'</details>'};
})();

/* ===================== Fokus: Methoden-Onboarding & Kartenstapel ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$,RM=window.RM148;
var M=[
 {n:'Pomodoro',use:'Du willst anfangen, aber dir fehlt der Antrieb, oder die Aufgabe ist klein und klar.',how:'Du arbeitest 25 Minuten an genau einer Aufgabe ohne Handy und ohne Wechsel. Danach folgen 5 Minuten echte Pause, in der du aufstehst. Nach vier Runden lohnt sich eine längere Pause von 15–20 Minuten.',flow:'25 Min. Lernen → 5 Min. Pause',dur:'30 Min. pro Runde',goal:'Konzentration aufbauen und Aufschieben überwinden.'},
 {n:'Deep Focus',use:'Für anspruchsvolle Aufgaben wie Klausurvorbereitung, Aufsätze oder lange Rechenwege.',how:'Du blockst 50 Minuten für ein einziges Thema. Lege vorher fest, was am Ende fertig sein soll. Die 10-Minuten-Pause ist Pflicht, damit die zweite Runde genauso konzentriert wird.',flow:'50 Min. Lernen → 10 Min. Pause',dur:'60 Min.',goal:'Tief in ein Thema einsteigen, ohne ständig neu anzufangen.'},
 {n:'Flowtime',use:'Wenn du schon gut im Thema drin bist und dich ein fester Timer stören würde.',how:'Du startest ohne Zeitlimit und lernst, bis deine Konzentration spürbar nachlässt. Dann beendest du die Phase selbst. Als Faustregel gilt: nach 25 Min. Lernen 5 Min. Pause, nach 50 Min. etwa 10 Min.',flow:'Freies Lernen → Phase selbst beenden',dur:'offen',goal:'Einen guten Lernfluss nutzen, statt ihn zu unterbrechen.'},
 {n:'Active Recall',use:'Für Fakten, Definitionen und Zusammenhänge, die du in der Prüfung frei wissen musst.',how:'Zuerst arbeitest du den Stoff 15 Minuten durch. Dann schließt du alle Unterlagen und schreibst oder sagst 10 Minuten lang alles, was du noch weißt. Zum Schluss vergleichst du mit den Unterlagen und markierst Lücken.',flow:'15 Min. erarbeiten → 10 Min. frei abrufen → 5 Min. vergleichen',dur:'30 Min.',goal:'Wissen wirklich abrufbar machen, nicht nur wiedererkennen.'},
 {n:'Feynman',use:'Wenn du ein Konzept zwar gelesen, aber noch nicht richtig verstanden hast.',how:'Du liest dich 15 Minuten in das Thema ein. Dann erklärst du es 10 Minuten in einfachen Worten, als würdest du es einer jüngeren Person beibringen. Wo du stockst oder Fachwörter brauchst, liegt eine Lücke – die schließt du in den letzten 5 Minuten.',flow:'15 Min. verstehen → 10 Min. erklären → 5 Min. Lücken schließen',dur:'30 Min.',goal:'Echtes Verständnis statt auswendig gelernter Sätze.'},
 {n:'Blurting',use:'Kurz vor Tests, um schnell zu sehen, was schon sitzt.',how:'Du liest 10 Minuten eine Seite oder ein Kapitel. Dann schreibst du 10 Minuten lang alles, was dir dazu einfällt, ohne nachzusehen. In 5 Minuten vergleichst du und ergänzt Fehlendes in einer anderen Farbe.',flow:'10 Min. lesen → 10 Min. aufschreiben → 5 Min. vergleichen',dur:'25 Min.',goal:'Wissenslücken sichtbar machen.'},
 {n:'Interleaving',use:'In Mathe, Physik oder Chemie, wenn ähnliche Aufgabentypen leicht verwechselt werden.',how:'Statt 30 Minuten nur einen Aufgabentyp zu üben, wechselst du ab: 10 Minuten Typ A, 10 Minuten Typ B, dann 10 Minuten gemischt. Bei jeder Aufgabe überlegst du zuerst, welches Verfahren passt.',flow:'10 Min. Typ A → 10 Min. Typ B → 10 Min. gemischt',dur:'30 Min.',goal:'Lernen, welches Verfahren wann passt – wie in der Klausur.'},
 {n:'Spaced Learning',use:'Für alles, was du langfristig behalten willst, besonders mit Karteikarten.',how:'Du wiederholst zuerst 15 Minuten die heute fälligen Karten. Danach lernst du 10 Minuten neue Inhalte. Learnspot plant Karten, die du sicher weißt, in immer größeren Abständen wieder ein.',flow:'15 Min. fällige Karten → 10 Min. Neues',dur:'25 Min.',goal:'Vergessen verhindern mit wenig Aufwand pro Tag.'},
 {n:'Adaptive Focus',use:'Wenn du nur eine bestimmte Zeit hast und eine sinnvolle Mischung willst.',how:'Du wählst 20, 30, 45 oder 60 Minuten. Learnspot teilt die Zeit auf: etwa ein Drittel erarbeiten, ein Viertel frei abrufen, eine kurze Pause und der Rest Üben und Lücken prüfen.',flow:'Erarbeiten → Abrufen → Pause → Üben',dur:'20–60 Min. nach Wahl',goal:'Aus begrenzter Zeit eine ausgewogene Lerneinheit machen.'}
];
window.FocusMethods148=M;
function intro(manual){if(window.Tour148&&Tour148.active&&!manual)return;var d=document.createElement('dialog');d.className='panel148 fintro148';d.setAttribute('aria-labelledby','fiT148');
 d.innerHTML='<header class="more148head"><div><small class="kick148">Fokus</small><h2 id="fiT148">So funktionieren die Lernmethoden</h2></div><button class="icon148 x148" aria-label="Schließen">'+I('close')+'</button></header><p class="mute">Jede Methode teilt deine Lernzeit in Phasen. Wähle nach Situation: Was willst du erreichen, wie viel Zeit hast du?</p><div class="mlist148">'+M.map(function(m,i){return '<details '+(i===0?'open':'')+'><summary><b>'+m.n+'</b><span>'+m.flow+'</span></summary><dl><dt>So funktioniert es</dt><dd>'+m.how+'</dd><dt>Geeignet, wenn</dt><dd>'+m.use+'</dd><dt>Ablauf</dt><dd>'+m.flow+'</dd><dt>Typische Dauer</dt><dd>'+m.dur+'</dd><dt>Lernziel</dt><dd>'+m.goal+'</dd></dl></details>'}).join('')+'<details><summary><b>Eigene Methode</b><span>Phasen selbst festlegen</span></summary><dl><dt>So funktioniert es</dt><dd>Du legst bis zu 12 Phasen mit Namen und Minuten fest, zum Beispiel „Lesen 20 · Pause 5 · Wiederholen 10“. Learnspot führt dich genauso durch wie bei den anderen Methoden.</dd></dl></details></div><div class="row148 end148"><button class="p" data-ok>Verstanden</button></div>';
 var entries=$$('details',d).map(function(old){var el=document.createElement('section');el.className='methodEntry149';el.dataset.expanded=String(old.open);var summary=document.createElement('button');summary.type='button';summary.className='methodToggle149';summary.innerHTML=old.querySelector('summary').innerHTML;el.append(summary,old.querySelector('dl'));old.replaceWith(el);return el});entries.forEach(function(el){var summary=el.querySelector('button'),content=el.querySelector('dl'),wrap=document.createElement('div');wrap.className='methodBody149';content.before(wrap);wrap.append(content);var expanded=el.dataset.expanded==='true';summary.setAttribute('aria-expanded',String(expanded));el.classList.toggle('expanded149',expanded);wrap.inert=!expanded;summary.addEventListener('click',function(e){e.preventDefault();var next=!el.classList.contains('expanded149');entries.forEach(function(other){var on=other===el&&next;other.classList.toggle('expanded149',on);other.querySelector('button').setAttribute('aria-expanded',String(on));other.querySelector('.methodBody149').inert=!on})})});
 function close(){d.close()}d.querySelector('.x148').onclick=close;d.querySelector('[data-ok]').onclick=close;d.addEventListener('close',function(){S.settings.focusIntro148=true;save();d.remove()});document.body.append(d);d.showModal()}
window.focusIntro148=intro;
post148('focus',function(a){var grid=$('.methods129',a);if(!grid)return;
 var h=$('.lab129>.row.sp',a);if(h&&!$('.fhelp148',h)){var b=document.createElement('button');b.className='g fhelp148';b.innerHTML=I('help')+'<span>Methoden erklären</span>';b.onclick=function(){intro(true)};h.append(b)}
 grid.classList.add('stack148');grid.style.setProperty('scrollbar-width','none','important');grid.setAttribute('role','list');
 grid.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.ctrlKey)return;var delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?grid.clientWidth:1);if((delta>0&&grid.scrollLeft<grid.scrollWidth-grid.clientWidth-1)||(delta<0&&grid.scrollLeft>1)){e.preventDefault();grid.scrollLeft+=delta}},{passive:false});
 $$(':scope>button',grid).forEach(function(btn,i){var m=M[i];btn.setAttribute('role','listitem');btn.classList.add('mcard148');btn.style.setProperty('--i',i);var on=btn.classList.contains('on');btn.setAttribute('aria-pressed',String(on));
  if(m){var sm=btn.querySelector('small');if(sm)sm.textContent=m.dur;btn.insertAdjacentHTML('beforeend','<span class="mgoal148">'+m.goal+'</span><span class="mgo148">'+(on?'Ausgewählt · unten starten':'Auswählen')+'</span>')}});
 var sel=$('.mcard148.on',grid);if(sel&&!RM()&&innerWidth<700)sel.scrollIntoView({inline:'center',block:'nearest'});
 if(!S.settings.focusIntro148&&!(window.Tour148&&Tour148.active))setTimeout(function(){if(V.view==='focus'&&!document.querySelector('dialog[open]'))intro(false)},250)});
})();

/* ===================== Kalender: ohne Neuaufbau ===================== */
(function(){
'use strict';var $=window.__ls148.$,$$=window.__ls148.$$;
var _cal=calendarPage;calendarPage=function(){return _cal().replace(/onclick="eventDay=this\.dataset\.day;render\(\)"/g,'onclick="cal148(this.dataset.day)"').replace(/onclick="petMonth--;[^"]*"/,'onclick="calMonth148(-1)"').replace(/onclick="petMonth\+\+;[^"]*"/,'onclick="calMonth148(1)"')};
function parts(){var t=document.createElement('template');t.innerHTML=calendarPage();return t.content}
window.cal148=function(day){eventDay=day;$$('#app .pet42day').forEach(function(b){var on=b.dataset.day===day;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});var ag=$('#app .event-agenda'),n=parts().querySelector('.event-agenda');if(ag&&n){ag.replaceChildren.apply(ag,Array.prototype.slice.call(n.childNodes))}};
window.calMonth148=function(d){petMonth+=d;eventDay=ymd(new Date(new Date().getFullYear(),new Date().getMonth()+petMonth,1));var cur=$('#app .pet42calendar'),c=cur&&cur.closest('.card'),p=parts(),nc=p.querySelector('.pet42calendar'),ncard=nc&&nc.closest('.card');if(c&&ncard){c.replaceChildren.apply(c,Array.prototype.slice.call(ncard.childNodes))}var ag=$('#app .event-agenda'),na=p.querySelector('.event-agenda');if(ag&&na)ag.replaceChildren.apply(ag,Array.prototype.slice.call(na.childNodes));var f=$('#app .cal-arrow[aria-label="'+(d<0?'Vorheriger':'Nächster')+' Monat"]');f&&f.focus({preventScroll:true})};
post148('calendar',function(a){$$('.pet42day',a).forEach(function(b){b.setAttribute('aria-pressed',String(b.classList.contains('selected')))})});
})();

/* ===================== Exam Lab: Prüfung aus Fach & Thema ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$;
var ALIAS={mathe:'Mathematik',math:'Mathematik',bio:'Biologie',deu:'Deutsch',eng:'Englisch',ge:'Geschichte',geo:'Geografie',erdkunde:'Geografie',ch:'Chemie',ph:'Physik',inf:'Informatik',sowi:'Sozialkunde',politik:'Sozialkunde',powi:'Sozialkunde'};
function canon(n){n=String(n||'').trim();var k=n.toLowerCase().replace(/\s+(lk|gk)$/,'');return ALIAS[k]||n}
function curSubjects(){var o={};Object.keys(curriculum99).forEach(function(k){o[k.split(' · ')[0]]=1});return Object.keys(o)}
function subjects(){var list=[];S.subjects.forEach(function(s){list.push({key:'u:'+s.id,name:s.name,canon:canon(s.name),s:s})});curSubjects().forEach(function(c){if(!list.some(function(x){return x.canon===c}))list.push({key:'c:'+c,name:c,canon:c,s:null})});return list.sort(function(a,b){return (b.s?1:0)-(a.s?1:0)||a.name.localeCompare(b.name,'de')})}
function topics(sub){var t=[];Object.keys(curriculum99).filter(function(k){return k.split(' · ')[0]===sub.canon}).forEach(function(k){t.push({key:'c:'+k,name:k.split(' · ')[1],src:'Themenvorlage',cur:k})});
 if(sub.s){var f={};sub.s.cards.forEach(function(c){var id=Rec148.cardFolder(c);f[id]=(f[id]||0)+1});Object.keys(f).forEach(function(id){var nm=Rec148.folderName(sub.s,id)||'Ohne Ordner';var ex=t.find(function(x){return x.name.toLowerCase()===nm.toLowerCase()});if(ex){ex.folder=id;ex.src='Themenvorlage + deine Karten'}else t.push({key:'f:'+id,name:nm,src:'deine Karteikarten',folder:id})});if(sub.s.cards.length)t.push({key:'all',name:'Alle eigenen Karteikarten',src:'deine Karteikarten',all:true})}
 if(sub.canon==='Mathematik')['Ableitungen','Integralrechnung','Nullstellen'].forEach(function(n){var ex=t.find(function(x){return x.name.toLowerCase().indexOf(n.toLowerCase().slice(0,6))>=0});if(ex)ex.gen=n;else t.push({key:'g:'+n,name:n,src:'Rechenaufgaben (generiert)',gen:n})});
 return t}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function gen(kind,n){var out=[];for(var i=0;i<n;i++){var q,a,v;if(/Ableit|Kurven/.test(kind)){var c=rnd(2,6),e=rnd(2,4),x=rnd(1,3);v=c*e*Math.pow(x,e-1);q='Gegeben ist f(x) = '+c+'x'+(['','','²','³','⁴'][e])+'. Berechne f′('+x+').';a=String(v)}
 else if(/Integral/.test(kind)){var k=rnd(1,6),b=rnd(1,5)*2;v=k*b*b/2;q='Berechne ∫₀^'+b+' '+k+'x dx.';a=String(v)}
 else{var r=rnd(2,9),s2=r*r;v=r;q='Bestimme die positive Nullstelle von f(x) = x² − '+s2+'.';a=String(v)}
 out.push({q:q,a:a,type:'calc',num:v,src:'generiert'})}return out}
function pool(sub,top){var items=[];if(top.cur)(curriculum99[top.cur]||[]).forEach(function(x){items.push({q:x[1],a:x[2],src:'Vorlage: '+x[0]})});
 if(sub.s&&(top.folder!=null||top.all))sub.s.cards.forEach(function(c){if(top.all||Rec148.cardFolder(c)===top.folder)items.push({q:c.q,a:c.a,src:'Deine Karte'})});
 var seen={};items=items.filter(function(x){var k=(x.q+'|'+x.a).toLowerCase();if(seen[k]||!x.q||!x.a)return false;seen[k]=1;return true});return items}
var st={sub:null,top:null,size:10,types:{free:true,mc:true,calc:true}};
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function build(){var sub=subjects().find(function(x){return x.key===st.sub}),top=sub&&topics(sub).find(function(x){return x.key===st.top});if(!sub||!top)return null;
 var base=pool(sub,top),answers=base.map(function(x){return x.a}),canMC=new Set(answers).size>=4,calcN=top.gen?Math.max(3,Math.round(st.size/3)):0;
 var types=[];if(st.types.free)types.push('free');if(st.types.mc&&canMC)types.push('mc');
 var qs=[];shuffle(base.slice()).forEach(function(x,i){if(!types.length)return;var t=types[i%types.length];if(t==='mc'){var wrong=shuffle(answers.filter(function(a){return a!==x.a})).slice(0,3);qs.push({q:x.q,a:x.a,type:'mc',opts:shuffle(wrong.concat([x.a])),src:x.src})}else qs.push({q:x.q,a:x.a,type:'free',src:x.src})});
 if(st.types.calc&&top.gen)qs=qs.concat(gen(top.gen,Math.min(calcN,st.size)));
 var avail=qs.length;qs=shuffle(qs).slice(0,st.size);return {sub:sub,top:top,qs:qs,avail:avail,canMC:canMC,hasCalc:!!top.gen,poolN:base.length}}
function setup(){var subs=subjects();if(window.examPreset148){var p=window.examPreset148;window.examPreset148=null;var m=subs.find(function(x){return x.s&&x.s.id===p.sid})||subs.find(function(x){return x.canon===canon(p.subject)});if(m){st.sub=m.key;st.top=null}}
 if(!subs.some(function(x){return x.key===st.sub}))st.sub=subs[0]&&subs[0].key;var sub=subs.find(function(x){return x.key===st.sub});var tops=sub?topics(sub):[];if(!tops.some(function(x){return x.key===st.top}))st.top=tops[0]&&tops[0].key;
 var b=build(),exams=exams94();
 var steps='<ol class="xsteps148" aria-label="Ablauf"><li>Thema wählen</li><li>Umfang &amp; Aufgabentypen</li><li>Prüfung bearbeiten</li><li>Auswertung</li></ol>';
 var h='<h1>Exam Lab</h1><p class="mute lead148">Learnspot stellt eine Probeprüfung aus Themenvorlagen, deinen Karteikarten und – in Mathe – generierten Rechenaufgaben zusammen. Alles läuft lokal, ohne KI.</p>'+steps;
 if(exams.length)h+='<div class="card xup148">'+I('calendar')+'<div><b>Nächste Prüfung: '+esc(exams[0].title||exams[0].type)+'</b><small class="mute">'+esc([exams[0].subject,exams[0].date.split('-').reverse().join('.')].filter(Boolean).join(' · '))+'</small></div>'+(exams[0].subject?'<button class="g" onclick="examPreset148={subject:'+esc(JSON.stringify(exams[0].subject)).replace(/"/g,'&quot;')+'};render()">Dafür trainieren</button>':'')+'</div>';
 h+='<section class="card xform148"><h2>1 · Fach und Thema</h2><div class="xfield148"><label for="xs148">Fach</label><select id="xs148" onchange="exam148.set(\'sub\',this.value)">'+subs.map(function(x){return '<option value="'+esc(x.key)+'"'+(x.key===st.sub?' selected':'')+'>'+esc(x.name)+(x.s?'':' (Vorlage)')+'</option>'}).join('')+'</select></div>';
 h+='<div class="xfield148"><span class="lab148" id="xtl148">Thema</span>'+(tops.length?'<div class="chips148" role="radiogroup" aria-labelledby="xtl148">'+tops.map(function(t){return '<button role="radio" aria-checked="'+(t.key===st.top)+'" onclick="exam148.set(\'top\','+esc(JSON.stringify(t.key)).replace(/"/g,'&quot;')+')"><b>'+esc(t.name)+'</b><small>'+esc(t.src)+'</small></button>'}).join('')+'</div>':'<p class="mute">Für dieses Fach gibt es noch keine Themenvorlage und keine eigenen Karten. Lege Karteikarten an oder wähle ein anderes Fach.</p>')+'</div></section>';
 h+='<section class="card xform148"><h2>2 · Umfang und Aufgabentypen</h2><div class="seg148" role="group" aria-label="Umfang">'+[[5,'Kurz'],[10,'Standard'],[20,'Lang']].map(function(x){return '<button aria-pressed="'+(st.size===x[0])+'" onclick="exam148.set(\'size\','+x[0]+')">'+x[1]+' · '+x[0]+'</button>'}).join('')+'</div><div class="types148">'+[['free','Freie Antwort','Du formulierst selbst und vergleichst ehrlich mit der Lösung.',true],['mc','Multiple Choice','Vier Antworten, automatisch ausgewertet.',b&&b.canMC],['calc','Rechenaufgaben','Zufällige Zahlen, automatisch geprüft.',b&&b.hasCalc]].map(function(t){var ok=t[3];return '<label class="sw148'+(ok?'':' off148')+'"><input type="checkbox" '+(st.types[t[0]]&&ok?'checked':'')+' '+(ok?'':'disabled')+' onchange="exam148.type(\''+t[0]+'\',this.checked)"><span><b>'+t[1]+'</b><small>'+(ok?t[2]:t[0]==='mc'?'Braucht mindestens vier verschiedene Antworten im Thema.':'Nur für ausgewählte Mathe-Themen verfügbar.')+'</small></span></label>'}).join('')+'</div></section>';
 if(b){var n=b.qs.length,mins=Math.max(3,Math.round(n*1.5));var note=n<st.size?'<p class="warn148">'+I('help')+' Für dieses Thema sind nur '+n+' passende Aufgaben verfügbar. Die Prüfung wird entsprechend kürzer.</p>':'';
  h+='<section class="card xsum148" aria-labelledby="xsT148"><h2 id="xsT148">3 · Zusammenfassung</h2><dl class="xdl148"><div><dt>Fach</dt><dd>'+esc(b.sub.name)+'</dd></div><div><dt>Thema</dt><dd>'+esc(b.top.name)+'</dd></div><div><dt>Umfang</dt><dd>'+n+' Aufgaben</dd></div><div><dt>Dauer</dt><dd>ca. '+mins+' Min.</dd></div><div><dt>Aufgabentypen</dt><dd>'+[st.types.free&&'Freie Antwort',st.types.mc&&b.canMC&&'Multiple Choice',st.types.calc&&b.hasCalc&&'Rechenaufgaben'].filter(Boolean).join(', ')+'</dd></div><div><dt>Quellen</dt><dd>'+esc(b.top.src)+'</dd></div></dl>'+note+'<button class="p big148" '+(n?'':'disabled')+' onclick="exam148.start()">'+I('play')+'<span>Prüfung starten</span></button>'+(n?'':'<p class="mute">Wähle mindestens einen verfügbaren Aufgabentyp.</p>')+'</section>'}
 return h}
var run=null;
function runner(){var r=run,q=r.qs[r.i];if(!q)return report();
 var h='<div class="row sp"><h1>'+esc(r.title)+'</h1><button onclick="exam148.quit()">Beenden</button></div>'+cleanBar(r.i/r.qs.length*100,'Prüfungsfortschritt')+'<section class="card examQuestion94 xq148"><small>AUFGABE '+(r.i+1)+' / '+r.qs.length+' · '+({free:'Freie Antwort',mc:'Multiple Choice',calc:'Rechenaufgabe'})[q.type]+'</small><h2>'+esc(q.q)+'</h2>';
 if(q.type==='mc'){h+='<div class="mc148" role="radiogroup" aria-label="Antwortmöglichkeiten">'+q.opts.map(function(o,i){var cls=r.reveal?(o===q.a?'ok148':(i===r.pick?'no148':'')):'';return '<button role="radio" aria-checked="'+(r.pick===i)+'" class="'+cls+'" '+(r.reveal?'disabled':'')+' onclick="exam148.pick('+i+')">'+esc(o)+'</button>'}).join('')+'</div>'+(r.reveal?fb(r.ok,q):'<button class="p" '+(r.pick==null?'disabled':'')+' onclick="exam148.check()">Antwort prüfen</button>')}
 else if(q.type==='calc'){h+=r.reveal?'<p class="mute">Deine Antwort: '+esc(r.typed||'–')+'</p>'+fb(r.ok,q):'<label class="sr148" for="xin148">Ergebnis</label><input id="xin148" inputmode="decimal" autocomplete="off" placeholder="Ergebnis eingeben" onkeydown="if(event.key===\'Enter\')exam148.check()"><button class="p" onclick="exam148.check()">Antwort prüfen</button>'}
 else{h+=r.reveal?(r.typed?'<p class="mute">Deine Antwort: '+esc(r.typed)+'</p>':'')+'<p class="examAnswer94">'+esc(q.a)+'</p><p>Vergleiche ehrlich: Hast du das Wesentliche gewusst?</p><div class="row148"><button onclick="exam148.self(false)">Nicht gewusst</button><button class="p" onclick="exam148.self(true)">Gewusst</button></div>':'<label class="sr148" for="xin148">Deine Antwort</label><textarea id="xin148" placeholder="Formuliere deine Antwort ohne Hilfe …"></textarea><button class="p" onclick="exam148.check()">Lösung anzeigen</button>'}
 return h+'<p class="mute xsrc148">Quelle: '+esc(q.src||'')+'</p></section>'}
function fb(ok,q){return '<p class="'+(ok?'okt148':'not148')+'">'+(ok?I('check')+' Richtig.':'Nicht richtig. Lösung: <b>'+esc(q.a)+'</b>')+'</p><button class="p" onclick="exam148.next()">Weiter</button>'}
function report(){var r=run,n=r.res.filter(function(x){return x.ok}).length,pct=Math.round(n/r.qs.length*100);
 if(!r.xp){r.xp=XP148.earn(Math.min(60,10+n*5),'exam:'+r.id,'exam')||0;r.done=true}
 return '<h1>Auswertung</h1><section class="card examHero94"><div><small>'+esc(r.title)+'</small><h2>'+pct+' %</h2><p>'+n+' von '+r.qs.length+' Aufgaben richtig'+(r.res.some(function(x){return x.type==='free'})?' (freie Antworten nach deiner Selbsteinschätzung)':'')+'.</p>'+(r.xp?'<p class="okt148">+'+r.xp+' XP</p>':'')+'</div></section><section class="card"><h2>Wissenslücken</h2>'+(r.res.filter(function(x){return !x.ok}).map(function(x){return '<div class="gap148"><b>'+esc(x.q)+'</b><p>'+esc(x.a)+'</p></div>'}).join('')||'<p>Keine Lücken in dieser Prüfung.</p>')+'<p class="mute">Das ist eine Übungsauswertung, keine Notenprognose.</p><div class="row148"><button class="p" onclick="exam148.retry()" '+(n===r.qs.length?'disabled':'')+'>Nur Fehler wiederholen</button><button onclick="exam148.quit()">Fertig</button></div></section>'}
window.exam148={set:function(k,v){var a=document.activeElement;st[k]=v;if(k==='sub')st.top=null;keepScroll148();render()},type:function(k,v){st.types[k]=v;keepScroll148();render()},
 start:function(){var b=build();if(!b||!b.qs.length)return;run={id:Date.now().toString(36),title:b.sub.name+' · '+b.top.name,qs:b.qs,i:0,res:[],reveal:false};render()},
 pick:function(i){run.pick=i;keepScroll148();render()},
 check:function(){var q=run.qs[run.i],el=document.getElementById('xin148');if(q.type==='mc'){if(run.pick==null)return;run.ok=q.opts[run.pick]===q.a}else if(q.type==='calc'){run.typed=el?el.value.trim():'';var v=parseFloat(run.typed.replace(',','.'));run.ok=isFinite(v)&&Math.abs(v-q.num)<1e-6}else{run.typed=el?el.value.trim():''}run.reveal=true;keepScroll148();render()},
 self:function(ok){run.ok=ok;this.next()},
 next:function(){var q=run.qs[run.i];run.res.push({q:q.q,a:q.a,ok:!!run.ok,type:q.type});run.i++;run.reveal=false;run.pick=null;run.typed='';run.ok=false;render();var f=document.getElementById('xin148');f&&f.focus()},
 retry:function(){var qs=run.res.filter(function(x){return !x.ok}).map(function(x){return run.qs.find(function(q){return q.q===x.q})}).filter(Boolean);run={id:Date.now().toString(36),title:run.title+' · Fehler',qs:qs,i:0,res:[],reveal:false};render()},
 quit:function(){run=null;examRun94=null;render()}};
var legacy=exam94;exam94=function(){if(examRun94){return legacy()}return run?runner():setup()};
})();

/* ===================== Fächer, Materialien, Ordner, Noten ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$;
function used(id){S.subjectUsed148=S.subjectUsed148||{};S.subjectUsed148[id]=Date.now()}
var _go2=go;go=function(v,id){if(v==='subject'&&id){used(id);V.matOpen148=false}_go2(v,id)};
function ago(t){if(!t)return '';var d=Math.floor((Date.now()-t)/86400000);return d<=0?'heute geöffnet':d===1?'gestern geöffnet':'vor '+d+' Tagen geöffnet'}
tile=function(s){var d=due(s).length,f=(s.folders54||[]).length,last=(S.subjectUsed148||{})[s.id];return '<button class="w fach tile148 '+(s.level==='LK'?'fach-lk':'fach-gk')+'" style="--c:'+esc(s.color)+'" onclick="go(\'subject\',\''+s.id+'\')"><span class="tt148"><span class="ticon148" aria-hidden="true">'+I('folder')+'</span>'+(S.settings.upper?'<span class="badge148 '+(s.level==='LK'?'lk':'gk')+'">'+esc(s.level||'GK')+'</span>':'')+'</span><b>'+esc(s.name)+'</b><span class="mute">'+f+' Ordner · '+s.notes.length+' Materialien · '+s.cards.length+' Karten</span>'+(d?'<span class="due148">'+d+' fällig</span>':'')+(last?'<small class="mute">'+ago(last)+'</small>':'')+'</button>'};
subjectsView=function(){var so=S.settings.subjSort148||'std',shown=S.subjects.filter(function(x){return V.filter==='all'||(x.level||'GK')===V.filter});
 var list=so==='az'?shown.slice().sort(function(a,b){return a.name.localeCompare(b.name,'de')}):so==='recent'?shown.slice().sort(function(a,b){var u=S.subjectUsed148||{};return (u[b.id]||0)-(u[a.id]||0)}):courseOrder(shown);
 var h='<h1>Fächer</h1><div class="toolbar148">'+(S.settings.upper?'<div class="seg148" role="group" aria-label="Kursart filtern">'+[['all','Alle'],['LK','LK'],['GK','GK']].map(function(x){return '<button aria-pressed="'+(V.filter===x[0])+'" onclick="V.filter=\''+x[0]+'\';render()">'+x[1]+'</button>'}).join('')+'</div>':'')+'<label class="sortl148">'+I('sort')+'<span class="sr148">Sortierung</span><select aria-label="Sortierung" onchange="S.settings.subjSort148=this.value;save();render()">'+[['std',S.settings.upper?'LK zuerst':'Eigene Reihenfolge'],['az','Alphabetisch'],['recent','Zuletzt geöffnet']].map(function(x){return '<option value="'+x[0]+'"'+(so===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label></div>';
 h+=list.length?'<div class="grid subjects148">'+list.map(tile).join('')+'</div>':'<div class="card mute">Noch keine Fächer in dieser Kategorie.</div>';
 h+='<section class="card addsub148"><h2>Neues Fach anlegen</h2><div class="row148"><label class="sr148" for="nf">Fachname</label><input id="nf" placeholder="Fachname, z. B. Biologie" onkeydown="if(event.key===\'Enter\')addSubj()">'+(S.settings.upper?'<select id="nlevel" aria-label="Kursart"><option value="GK">GK</option><option value="LK">LK</option></select>':'')+'<button class="p" onclick="addSubj()">'+I('plus')+'<span>Anlegen</span></button></div></section>';return h};
/* Themenordner als Karten */
folderBar54=function(s){var fs=folders54(s);function cnt(id){return s.notes.filter(function(n){return (n.folder54||'')===id}).length+s.cards.filter(function(c){return (c.folder||c.folder54||'')===id}).length}
 var cur=V.folder54||'';return '<section class="folders148" aria-labelledby="fT148"><header class="sh148"><h2 id="fT148">Themenordner</h2><button class="g" onclick="newFolder54()">'+I('plus')+'<span>Ordner</span></button></header><div class="fgrid148">'+[{id:'',name:'Allgemein'}].concat(fs).map(function(f){var n=cnt(f.id);return '<button class="fcard148'+(cur===f.id?' on':'')+'" aria-pressed="'+(cur===f.id)+'" onclick="V.folder54=\''+f.id+'\';keep();keepScroll148();render()"><span class="fic148">'+I('folder')+'</span><b>'+esc(f.name)+'</b><small>'+n+(n===1?' Eintrag':' Einträge')+'</small></button>'}).join('')+'</div></section>'};
var TYPES=[['note','Notiz','note','Text, Lernzettel oder Zusammenfassung'],['image','Foto','image','Tafelbild, Heftseite oder Skizze'],['pdf','PDF','pdf','Arbeitsblatt oder Skript (bis 2 MB)'],['link','Link','link','Quelle aus dem Internet'],['card','Karteikarte','cards','Frage und Antwort zum Üben']];
function panel(){var t=V.matType148||'',fname=(folders54(subj()).find(function(f){return f.id===V.folder54})||{}).name||'Allgemein';
 var h='<div id="matp148" class="matp148" '+(V.matOpen148?'':'hidden')+'><div class="card"><header class="sh148"><h2>Material hinzufügen</h2><small class="mute">Ordner: '+esc(fname)+'</small></header>';
 if(!t)return h+'<p class="mute">Was möchtest du hinzufügen?</p><div class="mtypes148">'+TYPES.map(function(x){return '<button onclick="mat148(\''+x[0]+'\')">'+I(x[2])+'<b>'+x[1]+'</b><small>'+x[3]+'</small></button>'}).join('')+'</div></div></div>';
 var x=TYPES.find(function(y){return y[0]===t});h+='<button class="g back148" onclick="mat148(\'\')">'+I('back')+'<span>Andere Art wählen</span></button><h3 class="mtitle148">'+I(x[2])+x[1]+'</h3>';
 h+='<label for="nt">Titel <small class="mute">(optional)</small></label><input id="nt" placeholder="z. B. Mendelsche Regeln">';
 if(t==='note')h+='<label for="nx">Inhalt</label><textarea id="nx" placeholder="Notizen, Lernzettel oder Text hier einfügen …"></textarea>';else h+='<textarea id="nx" hidden aria-hidden="true"></textarea>';
 if(t==='link')h+='<label for="nl">Adresse</label><input id="nl" type="url" placeholder="https://…">';else h+='<input id="nl" type="hidden">';
 if(t==='image')h+='<label class="file148">'+I('image')+'<span>Fotos auswählen</span><input type="file" accept="image/*" multiple onchange="addImgs(this.files)"></label><div class="thumbs" id="th">'+V.pend.map(function(x){return '<img src="'+x+'" alt="Vorschau">'}).join('')+'</div>';
 if(t==='pdf')h+='<label class="file148">'+I('pdf')+'<span>PDF auswählen</span><input type="file" accept="application/pdf" multiple onchange="addDocs(this.files)"></label>'+(V.docs.length?'<ul class="mute">'+V.docs.map(function(d){return '<li>'+esc(d.name)+'</li>'}).join('')+'</ul>':'');
 return h+'<div class="row148 end148"><button onclick="V.matOpen148=false;V.matType148=\'\';V.pend=[];V.docs=[];render()">Abbrechen</button><button class="p" onclick="saveMat148()">Speichern</button></div></div></div>'}
window.mat148=function(t){keep();if(t==='card'){V.tab='cards';V.matOpen148=false;V.matType148='';render();var q=document.getElementById('cq');q&&(q.scrollIntoView({block:'center'}),q.focus());return}V.matType148=t;V.matOpen148=true;keepScroll148();render();var f=document.getElementById(t==='note'?'nx':t==='link'?'nl':'nt');f&&f.focus()};
window.saveMat148=function(){var s=subj(),n=s.notes.length;addNote();if(s.notes.length>n){V.matOpen148=false;V.matType148='';render();toast('Material gespeichert')}else toast('Bitte zuerst Inhalt, Foto, PDF oder Link hinzufügen.')};
window.toggleMat148=function(b){V.matOpen148=!V.matOpen148;if(!V.matOpen148)V.matType148='';keepScroll148();render();var p=document.getElementById('matp148');if(V.matOpen148&&p){var f=p.querySelector('button,input');f&&f.focus()}};
var _sv=subjectView;subjectView=function(){var s=subj();if(!s||V.tab==='grades')return _sv();var x=_sv();
 x=x.replace(/<div class="grade-launch">[\s\S]*?<\/button><span>Noten<\/span><\/div>/,'');
 var d=due(s).length;var bar='<div class="sact148"><button class="p" id="addmat148" aria-expanded="'+!!V.matOpen148+'" aria-controls="matp148" onclick="toggleMat148(this)">'+I('plus')+'<span>Material</span></button><button onclick="V.tab=\'grades\';render()">'+I('grades')+'<span>Noten</span></button>'+(d?'<button onclick="startReview()">'+I('cards')+'<span>'+d+' fällig üben</span></button>':s.cards.length?'<button onclick="startReview(true)">'+I('cards')+'<span>Karten wiederholen</span></button>':'')+'<button onclick="startFocus(\''+s.id+'\')">'+I('timer')+'<span>Fokus</span></button></div>'+panel();
 x=x.replace(/<div class="row" style="margin-bottom:6px"><button class="p" style="flex:1" onclick="startFocus[\s\S]*?(?=<div class="tabs">)/,bar);
 x=x.replace(/<div class="card"><b>Material schnell hinzufügen<\/b>[\s\S]*?Material speichern<\/button><\/div><\/div>/,'');
 x=x.replace('‹ Zurück</button>','‹ Fächer</button>').replace("onclick=\"go('home')\">‹ Fächer","onclick=\"go('subjects')\">‹ Fächer");
 x=x.replace('<h2>Gespeichert</h2>','<h2 class="sub148 h2s148">Materialien in „'+esc((folders54(s).find(function(f){return f.id===V.folder54})||{}).name||'Allgemein')+'“</h2>');
 x=x.replace('Noch keine Materialien. Füge Text, Fotos oder PDFs hinzu.','Noch keine Materialien in diesem Ordner. Nutze „+ Material“, um Notizen, Fotos, PDFs oder Links hinzuzufügen.');
 return x};
post148('subject',function(a){var g=$('.grade-page',a);if(g)return;var t=$('.tabs',a);if(t){t.classList.add('seg148');t.setAttribute('role','group');t.setAttribute('aria-label','Ansicht');$$('button',t).forEach(function(b){b.setAttribute('aria-pressed',String(b.classList.contains('on')))})}if(window.draft&&V.matOpen148){var e;if((e=document.getElementById('nt'))&&draft.t)e.value=draft.t;if((e=document.getElementById('nx'))&&draft.x)e.value=draft.x;if((e=document.getElementById('nl'))&&draft.l&&e.type!=='hidden')e.value=draft.l}});
})();

/* ===================== Chat & Freunde ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$;
socialView=function(){var t=V.soc119==='chats'?'chats':V.soc119==='friends'||V.soc119==='add'?'friends':'chats';var code=accountUser?accountUser.id:'';
 return '<h1>Chats &amp; Freunde <small id="unread52"></small></h1><div class="seg148 soctabs119" role="tablist" aria-label="Bereich">'+[['chats','Nachrichten','chat'],['friends','Freunde','friends']].map(function(x){return '<button role="tab" id="tab-'+x[0]+'148" aria-controls="'+(x[0]==='chats'?'chats52':'friends119')+'" aria-selected="'+(t===x[0])+'" data-t="'+x[0]+'" class="'+(t===x[0]?'on':'')+'" onclick="soc119(\''+x[0]+'\')">'+I(x[2])+'<span>'+x[1]+'</span>'+(x[0]==='friends'?'<em id="reqBadge119" hidden></em>':'')+'</button>'}).join('')+'</div>'
 +'<section id="chats52" role="tabpanel" aria-labelledby="tab-chats148" '+(t!=='chats'?'hidden':'')+'><div class="social-layout chatLayout82"><div class="card chatList82"><div class="row sp"><b>Unterhaltungen</b><button title="Neue Gruppe" aria-label="Neue Gruppe" onclick="createGroup()">'+I('plus')+'<span>Gruppe</span></button></div><input placeholder="Chats suchen" aria-label="Chats suchen" oninput="filterChats82(this.value)"><div class="chatlabel125">Direktnachrichten</div><div id="private52"></div><div class="chatlabel125">Gruppen</div><div id="groupList"></div></div><div id="chatBox" class="card"><div class="emptychat125">'+I('chat')+'<h2>Deine Nachrichten</h2><p>Wähle eine Unterhaltung. Noch niemand da? Füge zuerst Freunde hinzu.</p><button onclick="soc119(\'add\')">'+I('adduser')+'<span>Freunde hinzufügen</span></button></div></div></div></section>'
 +'<section id="friends119" role="tabpanel" aria-labelledby="tab-friends148" '+(t!=='friends'?'hidden':'')+'><section class="card addf148" id="addfriend148" aria-labelledby="afT148"><div class="afhead148"><span class="afic148">'+I('adduser')+'</span><div><h2 id="afT148">Freunde hinzufügen</h2><p class="mute">Freunde verbindet ihr über einen persönlichen Code: Einer schickt seinen Code, der andere fügt ihn hier ein und sendet eine Anfrage.</p></div></div><ol class="afsteps148"><li><b>Code teilen</b><span>Kopiere deinen Code und schick ihn z. B. per Messenger.</span></li><li><b>Code einfügen</b><span>Hast du einen Code bekommen? Füge ihn unten ein.</span></li><li><b>Anfrage senden</b><span>Dein Freund sieht sie unter „Anfragen“ und nimmt an.</span></li></ol><div class="afgrid148"><div class="afcode148"><span class="lab148">Dein Freundescode</span><code>'+esc(code)+'</code><button onclick="copyCode119()">'+I('copy')+'<span>Code kopieren</span></button></div><div class="afin148"><label class="lab148" for="friendCode">Code eines Freundes</label><input id="friendCode" placeholder="Code einfügen" autocomplete="off"><button class="p" onclick="friendRequest()">'+I('send')+'<span>Anfrage senden</span></button></div></div></section><div id="reqList119"></div><h2 class="sub148 h2s148">Deine Freunde</h2><div class="fgrid119" id="friendGrid119"></div><div id="sentList119"></div></section><section id="add119" hidden></section>'};
soc119=function(t){var focus=t==='add';if(t==='add')t='friends';V.soc119=t;['chats','friends'].forEach(function(k){var e=document.getElementById(k==='chats'?'chats52':'friends119');if(e)e.hidden=k!==t});$$('.soctabs119 button').forEach(function(b){var on=b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))});if(focus){var a=document.getElementById('addfriend148');a&&a.scrollIntoView({block:'start',behavior:RM148()?'auto':'smooth'});var i=document.getElementById('friendCode');i&&i.focus({preventScroll:true})}};
var friendObserver167;post148('friends',function(a){if(friendObserver167)friendObserver167.disconnect();/* Status ausstehender Anfragen verständlich benennen */var mo=new MutationObserver(function(){var s=$('#sentList119 h2',a);if(s&&s.textContent==='Ausstehend'){s.textContent='Gesendet – wartet auf Annahme';s.className='sub148 h2s148'}var r=$('#reqList119 h2',a);if(r&&r.textContent==='Anfragen'){r.textContent='Anfragen an dich';r.className='sub148 h2s148'}var e=$('.empty119 .mute',a);if(e&&/Hinzufügen/.test(e.textContent)&&e.textContent!=='Teile oben deinen Code oder füge den Code eines Freundes ein.')e.textContent='Teile oben deinen Code oder füge den Code eines Freundes ein.'});friendObserver167=mo;mo.observe(a,{childList:true,subtree:true});document.addEventListener('ls:route',function d(){mo.disconnect();document.removeEventListener('ls:route',d)})});
})();

/* ===================== Skill Trees: Fahrt zum Baum & zurück ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$,RM=window.RM148;
function toTree(){var e=document.getElementById('activeTree109');if(!e)return;if(RM()){e.scrollIntoView({block:'start'});e.classList.add('fade148')}else{e.scrollIntoView({behavior:'smooth',block:'start'});e.classList.add('arrive148')}var h=e.querySelector('h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
selectTree109=function(k){var trees=state99().trees,i=trees.findIndex(function(t){return t.name===k});if(i<0){i=trees.length;trees.push({name:k,nodes:curriculum99[k],done:[]})}active99=i;save();keepScroll148();render();requestAnimationFrame(toTree)};
window.openTree148=function(i){active99=i;keepScroll148();render();requestAnimationFrame(toTree)};
window.treeBack148=function(){var p=$('.skillPicker109');if(p){p.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'});var h=p.querySelector('.subject109.selected109')||p.querySelector('input');h&&h.focus({preventScroll:true})}};
post148('skill99',function(a){$$('.saved109 button',a).forEach(function(b,i){b.setAttribute('onclick','openTree148('+i+')')});
 var t=$('#activeTree109',a);if(t&&!$('.tback148',t)){var h=t.querySelector('h2');var bar=document.createElement('div');bar.className='sh148 tback148';bar.innerHTML='<button class="g" onclick="treeBack148()">'+I('back')+'<span>Zur Themenübersicht</span></button>';t.insertBefore(bar,t.firstChild)}
 $$('.topic109',a).forEach(function(b){var sm=b.querySelector('small');if(sm)b.setAttribute('aria-label',b.querySelector('b').textContent+', '+sm.textContent)})});
})();

/* ===================== Community Library & Class Hub ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$;
var F={q:'',sub:'',sort:'new'},tab='overview',events=[],loading=false;
community96=function(){var c=V.view==='class96';
 if(!c)return '<h1>Community Library</h1><section class="libhero148"><div><p class="kick148">Community Library</p><p class="bt148">Lernmaterialien anderer Schüler finden</p><p class="mute">Hier teilen Learnspot-Nutzer ihre Karteikarten-Sets. Übernimm ein Set mit einem Klick in dein passendes Fach.</p></div>'+''+'</section><div class="libbar148"><div class="search148">'+I('search')+'<label class="sr148" for="search96">Lernsets suchen</label><input id="search96" placeholder="Titel oder Fach suchen" value="'+esc(F.q)+'" oninput="lib148.q(this.value)"></div><button class="g" data-flyout148 aria-expanded="false" aria-controls="libf148" onclick="fly148(this)">'+I('filter')+'<span>Filter</span></button><button class="p" data-flyout148 aria-expanded="false" aria-controls="share96" onclick="fly148(this)">'+I('plus')+'<span>Teilen</span></button></div><div id="libf148" class="fly148" hidden></div><div id="share96" class="fly148" hidden></div><div id="sets96" class="sets148" aria-live="polite"><p class="mute">Wird geladen …</p></div>';
 return '<h1>Class Hub</h1><div id="classes96" aria-live="polite"><p class="mute">Klassen werden geladen …</p></div>'};
function shareForm(cls){var subs=S.subjects.filter(function(s){return s.cards.length});return '<div class="card"><h2>Lernset teilen</h2>'+(subs.length?'<label for="shareSubject96">Fach (alle Karten werden geteilt)</label><select id="shareSubject96">'+S.subjects.map(function(s,i){return s.cards.length?'<option value="'+i+'">'+esc(s.name)+' · '+s.cards.length+' Karten</option>':''}).join('')+'</select><label for="shareTitle96">Titel</label><input id="shareTitle96" placeholder="z. B. Genetik – Grundbegriffe"><button class="p" onclick="publish96()">Veröffentlichen</button><p class="mute">'+(cls?'Nur Mitglieder dieser Klasse sehen das Set.':'Alle angemeldeten Learnspot-Nutzer können das Set sehen.')+'</p>':'<p class="mute">Du hast noch keine Karteikarten, die du teilen könntest.</p>')+'</div>'}
function setCard(r,i){var mine=accountUser&&r.owner===accountUser.id,dt=r.created?new Date(r.created).toLocaleDateString('de-DE'):'';return '<article class="set148"><header><span class="badge148">Karteikarten</span><small class="mute">'+esc(r.subject)+'</small></header><h3>'+esc(r.title)+'</h3><p class="mute">'+(r.cards||[]).length+' Karten · '+(mine?'von dir':'aus der Community')+(dt?' · '+dt:'')+'</p><ul class="prev148">'+(r.cards||[]).slice(0,2).map(function(c){return '<li>'+esc(c.q)+'</li>'}).join('')+'</ul><details><summary>Alle Fragen ansehen</summary><ul>'+(r.cards||[]).slice(0,30).map(function(c){return '<li>'+esc(c.q)+'</li>'}).join('')+'</ul></details><div class="row148"><button class="p" onclick="import96('+i+')">'+I('plus')+'<span>Übernehmen</span></button>'+(mine?'<button class="g" onclick="remove96('+i+')">Löschen</button>':'')+'</div></article>'}
paintSets96=function(){var el=document.getElementById('sets96');if(!el)return;var q=F.q.toLowerCase();var rows=libRows96.map(function(r,i){return {r:r,i:i}}).filter(function(x){return (x.r.title+' '+x.r.subject).toLowerCase().indexOf(q)>=0&&(!F.sub||x.r.subject===F.sub)});
 rows.sort(function(a,b){return F.sort==='az'?a.r.title.localeCompare(b.r.title,'de'):F.sort==='size'?(b.r.cards||[]).length-(a.r.cards||[]).length:String(b.r.created||'').localeCompare(String(a.r.created||''))});
 var mine=S.subjects.map(function(s){return s.name});var rel=rows.filter(function(x){return mine.indexOf(x.r.subject)>=0});
 var html='';if(!F.q&&!F.sub&&rel.length&&rel.length<rows.length)html+='<h2 class="sub148 h2s148">Passend zu deinen Fächern</h2><div class="setgrid148">'+rel.slice(0,4).map(function(x){return setCard(x.r,x.i)}).join('')+'</div><h2 class="sub148 h2s148">Alle Lernsets</h2>';
 html+=rows.length?'<div class="setgrid148">'+rows.map(function(x){return setCard(x.r,x.i)}).join('')+'</div>':'<div class="card empty148"><b>Keine Lernsets gefunden.</b><p class="mute">'+(libRows96.length?'Ändere Suche oder Filter.':'Noch hat niemand etwas geteilt. Teile als Erste:r ein eigenes Set.')+'</p></div>';el.innerHTML=html;
 var f=document.getElementById('libf148');if(f){var subs=[];libRows96.forEach(function(r){if(subs.indexOf(r.subject)<0)subs.push(r.subject)});f.innerHTML='<div class="card"><label for="lsub148">Fach</label><select id="lsub148" onchange="lib148.f(\'sub\',this.value)"><option value="">Alle Fächer</option>'+subs.sort().map(function(s){return '<option'+(s===F.sub?' selected':'')+'>'+esc(s)+'</option>'}).join('')+'</select><label for="lsort148">Sortierung</label><select id="lsort148" onchange="lib148.f(\'sort\',this.value)">'+[['new','Neueste zuerst'],['az','Titel A–Z'],['size','Meiste Karten']].map(function(x){return '<option value="'+x[0]+'"'+(F.sort===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></div>'}};
window.lib148={q:function(v){F.q=v;paintSets96()},f:function(k,v){F[k]=v;paintSets96()},tab:function(t){tab=t;paintClass()}};
function paintClass(){var el=document.getElementById('classes96');if(!el)return;
 var form='<section class="card cjoin148"><h2>'+(classRows96.length?'Weitere Klasse':'Starte mit deiner Klasse')+'</h2><p class="mute">Im Class Hub teilt ihr Lernsets und Termine innerhalb eurer Klasse oder eures Kurses. Erstelle eine Klasse und gib den Einladungscode weiter – oder tritt mit einem Code bei.</p><div class="cjgrid148"><div><label for="className96">Neue Klasse</label><input id="className96" placeholder="z. B. Bio LK 12"><button class="p" onclick="createClass96()">Klasse erstellen</button></div><div><label for="classCode96">Einladungscode</label><input id="classCode96" placeholder="Code einfügen"><button onclick="joinClass96()">Beitreten</button></div></div></section>';
 if(!classRows96.length){el.innerHTML=form;return}
 var c=classRows96.find(function(x){return x.id===classId96})||classRows96[0];classId96=c.id;var today=ymd(),up=events.filter(function(e){return e.day>=today});
 var cards='<div class="cgrid148">'+classRows96.map(function(x,i){return '<button class="ccard148'+(x.id===c.id?' on':'')+'" aria-pressed="'+(x.id===c.id)+'" onclick="classId96=classRows96['+i+'].id;load96()"><span class="fic148">'+I('class')+'</span><b>'+esc(x.name)+'</b><small>'+(x.id===c.id?(libRows96.length+' Lernsets · '+up.length+' Termine'):'Öffnen')+'</small></button>'}).join('')+'</div>';
 var tabs=[['overview','Übersicht'],['sets','Lernsets'],['events','Termine'],['invite','Einladen']];
 var body='';if(tab==='overview'){body='<div class="cov148"><div class="card"><h3>Nächste Termine</h3>'+(up.slice(0,3).map(function(e){return '<p><b>'+esc(e.day.split('-').reverse().join('.'))+'</b> · '+esc(e.title)+'</p>'}).join('')||'<p class="mute">Keine anstehenden Termine.</p>')+'<button class="g" onclick="lib148.tab(\'events\')">Alle Termine</button></div><div class="card"><h3>Neueste Lernsets</h3>'+(libRows96.slice(0,3).map(function(r,i){return '<p><b>'+esc(r.title)+'</b> · '+esc(r.subject)+' · '+(r.cards||[]).length+' Karten</p>'}).join('')||'<p class="mute">Noch keine Lernsets in dieser Klasse.</p>')+'<button class="g" onclick="lib148.tab(\'sets\')">Alle Lernsets</button></div><div class="card"><h3>Nächster Schritt</h3><p class="mute">'+(!libRows96.length?'Teile das erste Lernset mit deiner Klasse.':!up.length?'Tragt eure nächste Klausur als Termin ein.':'Lade weitere Mitschüler:innen ein.')+'</p><button class="p" onclick="lib148.tab(\''+(!libRows96.length?'sets':!up.length?'events':'invite')+'\')">Los geht’s</button></div></div>'}
 else if(tab==='sets')body=shareForm(true)+'<div id="sets96" class="sets148"></div>';
 else if(tab==='events')body='<div class="card"><h3>Termin hinzufügen</h3><div class="row148"><label class="sr148" for="eventTitle96">Titel</label><input id="eventTitle96" placeholder="Klausur / Termin"><label class="sr148" for="eventDate96">Datum</label><input id="eventDate96" type="date"><button class="p" onclick="event96()">Hinzufügen</button></div></div><div class="card"><h3>Alle Termine</h3><div id="events96">'+(events.map(function(e){return '<p'+(e.day<today?' class="mute"':'')+'><b>'+esc(e.day.split('-').reverse().join('.'))+'</b> · '+esc(e.title)+'</p>'}).join('')||'<p class="mute">Noch keine Termine.</p>')+'</div></div>';
 else body='<div class="card"><h3>Einladungscode</h3><code class="code148">'+esc(c.code)+'</code><div class="row148"><button onclick="navigator.clipboard&&navigator.clipboard.writeText('+esc(JSON.stringify(c.code)).replace(/"/g,'&quot;')+').then(function(){toast(\'Code kopiert\')})">'+I('copy')+'<span>Code kopieren</span></button><button class="g" onclick="inviteFriends97()">Freunde per Chat einladen</button></div><div id="invite97"></div></div>';
 el.innerHTML=cards+'<section class="card chub148"><header class="sh148"><h2>'+esc(c.name)+'</h2></header><div class="seg148 ctabs148" role="tablist" aria-label="Klassenbereich">'+tabs.map(function(t){return '<button role="tab" aria-selected="'+(tab===t[0])+'" onclick="lib148.tab(\''+t[0]+'\')">'+t[1]+'</button>'}).join('')+'</div><div class="cbody148">'+body+'</div></section><details class="card cmore148"><summary>Klasse erstellen oder beitreten</summary>'+form.replace('<section class="card cjoin148">','<div>').replace(/<\/section>$/,'</div>')+'</details>';
 if(tab==='sets')paintSets96()}
load96=async function(){var view=V.view;if(loading)return;loading=true;try{if(view==='class96'){classRows96=(await db96('ls96_classes',{}))||[];if(V.view!==view)return;if(!classRows96.some(function(c){return c.id===classId96}))classId96=classRows96[0]?classRows96[0].id:null;if(classId96){var r=await Promise.all([db96('ls96_events',{cid:classId96}),db96('ls96_sets',{cid:classId96})]);events=r[0]||[];libRows96=r[1]||[]}else{events=[];libRows96=[]}if(V.view===view)paintClass();return}
 var sh=document.getElementById('share96');if(sh)sh.innerHTML=shareForm(false);libRows96=(await db96('ls96_sets',{cid:null}))||[];if(V.view===view)paintSets96()}catch(e){var el=document.getElementById(view==='class96'?'classes96':'sets96');if(el)el.innerHTML='<div class="card empty148"><b>Gerade nicht verfügbar.</b><p class="mute">Die Community-Funktionen brauchen die Datenbank-Einrichtung aus setup-community96.sql. Deine eigenen Fächer sind davon nicht betroffen.</p></div>'}finally{loading=false}};
})();

/* ===================== Einstellungen ===================== */
(function(){
'use strict';var L=window.__ls148,I=L.I,$=L.$,$$=L.$$;
post148('settings',function(a){var cards=$$('.card',a);function byTitle(t){return cards.find(function(c){var h=c.querySelector('h2');return h&&h.textContent.trim().indexOf(t)===0})}
 var dienste=byTitle('Dienste'),status=byTitle('Status'),look=byTitle('Darstellung'),base=byTitle('Grunddaten');var z=S.settings;
 function wrap(card,title,sum,open){if(!card)return null;var d=document.createElement('details');d.className='card set148';if(open)d.open=true;var s=document.createElement('summary');s.innerHTML='<span><b>'+title+'</b><small>'+sum+'</small></span>'+I('chevron','rot148');d.append(s);var h=card.querySelector('h2');if(h&&h.textContent.trim()===title)h.remove();var body=document.createElement('div');body.className='setbody148';while(card.firstChild)body.append(card.firstChild);d.append(body);card.replaceWith(d);return d}
 var intro=a.querySelector('p.mute');if(intro)intro.textContent='Häufig genutzte Einstellungen stehen oben. Seltene findest du in den aufklappbaren Bereichen.';
 var learn=document.createElement('section');learn.className='card set148 open148';learn.innerHTML='<h2>Lernen &amp; Hilfe</h2><div class="srow148"><span><b>Tagesziel</b><small>Ab diesem Wert gilt der Tag als geschafft.</small></span><select aria-label="Tagesziel" onchange="S.goal=+this.value;save();toast(\'Tagesziel gespeichert\')">'+[15,30,45,60,90].map(function(x){return '<option value="'+x+'"'+(x===(S.goal||30)?' selected':'')+'>'+x+' Minuten</option>'}).join('')+'</select></div><div class="srow148"><span><b>Bewegung</b><small>'+(matchMedia('(prefers-reduced-motion: reduce)').matches?'Dein Gerät wünscht reduzierte Bewegung – Learnspot hält sich daran.':'Reduziert Kamerafahrten, Partikel und Animationen.')+'</small></span><select aria-label="Bewegung" onchange="S.settings.motion148=this.value;save();render()"><option value="system"'+(z.motion148!=='reduced'?' selected':'')+'>Wie Gerät</option><option value="reduced"'+(z.motion148==='reduced'?' selected':'')+'>Reduziert</option></select></div><div class="row148"><button onclick="Tour148.start(true)">'+I('help')+'<span>Einführung erneut ansehen</span></button><button onclick="focusIntro148(true)">'+I('timer')+'<span>Fokus-Methoden erklären</span></button></div>';
 if(look){look.classList.add('open148');var lh=look.querySelector('h2');lh&&(lh.textContent='Darstellung')}
 var g=wrap(base,'Grunddaten',esc([z.displayName,z.schoolType,'Klasse '+z.grade,z.upper?'Oberstufe':''].filter(Boolean).join(' · ')));
 var stt=wrap(status,'Status',({online:'Online',abwesend:'Abwesend',offline:'Offline'})[S.profile.status]||'Online');
 var srv=wrap(dienste,'Dienste','itslearning, WebUntis');
 var acc=document.createElement('details');acc.className='card set148';acc.innerHTML='<summary><span><b>Konto</b><small>'+esc(accountUser&&accountUser.email||'Angemeldet')+'</small></span>'+I('chevron','rot148')+'</summary><div class="setbody148"><p class="mute">Deine Daten werden mit deinem Konto synchronisiert. <span id="syncStatus"></span></p><button onclick="signOutAccount()">Abmelden</button></div>';
 var anchor=look||a.querySelector('.card,details');var parent=anchor?anchor.parentNode:a;var order=[look,learn,g,stt,srv,acc].filter(Boolean);var ref=anchor;order.forEach(function(el){parent.insertBefore(el,null)});
 var ver=$$('p.mute',a).find(function(p){return /Learnspot v\d+/.test(p.textContent)});if(ver){ver.textContent='Learnspot v148 · Änderungen werden automatisch mit deinem Konto synchronisiert.';parent.append(ver)}
 if(V.settingsOpen148){$$('details.set148',a).forEach(function(d){var t=d.querySelector('b').textContent;if(V.settingsOpen148[t])d.open=true})}
 $$('details.set148',a).forEach(function(d){d.addEventListener('toggle',function(){V.settingsOpen148=V.settingsOpen148||{};V.settingsOpen148[d.querySelector('b').textContent]=d.open})})});
})();

/* ===================== Wrapped: Partikel-Intro ===================== */
(function(){
'use strict';var $=window.__ls148.$,RM=window.RM148;
post148('wrapped96',function(a){var sec=$('.wrap96',a);if(!sec)return;var c=document.createElement('canvas');c.className='wp148';c.setAttribute('aria-hidden','true');sec.prepend(c);
 $$opts(a);
 var g=c.getContext('2d'),dpr=Math.min(1.5,devicePixelRatio||1),W=0,H=0,N=0,X,Y,V0,SZ,VAR,AL,t0=performance.now(),last=t0,raf=0,rm=RM();
 function size(){var r=sec.getBoundingClientRect();W=r.width;H=r.height;c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.style.width=W+'px';c.style.height=H+'px';
  var n=Math.round(Math.min(160,Math.max(50,W*H/4200)));if(n!==N){N=n;X=new Float32Array(N);Y=new Float32Array(N);V0=new Float32Array(N);SZ=new Float32Array(N);VAR=new Float32Array(N);AL=new Float32Array(N);for(var i=0;i<N;i++){X[i]=Math.random()*W;Y[i]=H*(.55+Math.random()*.5);V0[i]=8+Math.random()*14;SZ[i]=.6+Math.random()*1.6;VAR[i]=.88+Math.random()*.24;AL[i]=.35+Math.random()*.55}}}
 size();var ro=new ResizeObserver(size);ro.observe(sec);
 /* Geschwindigkeit: sanft abklingender Schub, keine Sprünge (stetige Funktion) */
 function boost(t,i){if(rm)return 1;var k=Math.exp(-t/0.42);return 1+46*k*VAR[i]}
 function frame(now){if(!c.isConnected){ro.disconnect();return}if(document.hidden){last=now;raf=requestAnimationFrame(frame);return}var dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap='round';
  for(var i=0;i<N;i++){var v=V0[i]*boost(t,i);Y[i]-=v*dt;if(Y[i]<-12){Y[i]+=H+24;X[i]=Math.random()*W}var edge=Math.min(1,(Y[i]+12)/40,(H+12-Y[i])/40);var a=AL[i]*Math.max(0,edge);
   var len=Math.min(60,v*0.028);if(len>1.5){g.globalAlpha=a*.8;g.lineWidth=SZ[i];g.beginPath();g.moveTo(X[i],Y[i]);g.lineTo(X[i],Y[i]+len);g.stroke()}else{g.globalAlpha=a;g.fillRect(X[i]-SZ[i]/2,Y[i]-SZ[i]/2,SZ[i],SZ[i])}}
  g.globalAlpha=1;if(rm&&t>0.1){return}/* reduzierte Bewegung: statisches Bild */raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)});
function $$opts(a){var o=a.querySelector('.opts'),sec=a.querySelector('.wrap96');if(!o||!sec)return;var h=a.querySelector('h1');if(h){var head=document.createElement('header');head.className='wrappedHead158';h.before(head);head.append(h,o);}o.classList.add('seg148','wrappedTabs156');o.setAttribute('role','group');o.setAttribute('aria-label','Zeitraum');sec.dataset.period156=period96;Array.prototype.forEach.call(o.children,function(b,i){var period=i===0?'month':'year';b.removeAttribute('onclick');b.type='button';b.dataset.period156=period;b.setAttribute('aria-pressed',String(period96===period));b.onclick=function(){if(period96===period)return;period96=period;keepScroll148();render()}})}
})();

/* ===================== Note Universe: dynamisches schwarzes Loch ===================== */
(function(){
'use strict';var RM=window.RM148;
var R=27; /* Ereignishorizont in Welt-Einheiten */window.bhR148=R*1.25;
var TIERS=[{n:260,bands:3,seg:40},{n:520,bands:4,seg:56},{n:900,bands:5,seg:72}];
var tier=2,N=0,PR,PA,PW,PL,PM,PB,PH; /* Radius, Winkel, Winkelgeschw., Leben, Lebensdauer, Helligkeit, Höhe */
var cache={},perf=window.__perf148={fps:0,frameMs:0,particles:0,tier:'hoch',longTasks:0,dpr:Math.min(1.5,devicePixelRatio||1)};
try{new PerformanceObserver(function(l){perf.longTasks+=l.getEntries().length}).observe({type:'longtask',buffered:false})}catch(e){}
function rgb(hex){var m=/^#?([0-9a-f]{6})$/i.exec(hex||'');var v=m?parseInt(m[1],16):0xe5e7eb;return [(v>>16)&255,(v>>8)&255,v&255]}
function spawn(i,outer){var r=R*(1.55+Math.pow(Math.random(),1.4)*(outer?2.9:2.9));PR[i]=r;PA[i]=Math.random()*6.2832;PW[i]=1.9*Math.pow(R/r,1.5)*(.92+Math.random()*.16);PM[i]=3+Math.random()*7;PL[i]=outer?PM[i]:Math.random()*PM[i];PB[i]=.45+Math.random()*.55;PH[i]=(Math.random()-.5)*R*.10*(r/R)}
function alloc(n){N=n;PR=new Float32Array(n);PA=new Float32Array(n);PW=new Float32Array(n);PL=new Float32Array(n);PM=new Float32Array(n);PB=new Float32Array(n);PH=new Float32Array(n);for(var i=0;i<n;i++)spawn(i,false);perf.particles=n}
function sprites(color,white){var key=color+'|'+white;if(cache.key===key)return cache;var c=rgb(color);
 function mk(sz,fn){var cv=document.createElement('canvas');cv.width=cv.height=sz;fn(cv.getContext('2d'),sz/2);return cv}
 var glow=mk(256,function(x,r){var g=x.createRadialGradient(r,r,0,r,r,r);var a=white?1:.8;g.addColorStop(0,'rgba(255,255,255,'+(.0)+')');g.addColorStop(.18,'rgba('+c+','+(.55*a)+')');g.addColorStop(.32,'rgba('+c+','+(.22*a)+')');g.addColorStop(.6,'rgba('+c+','+(.06*a)+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(0,0,2*r,2*r)});
 var ring=mk(256,function(x,r){var rr=r*.42;for(var k=0;k<5;k++){x.beginPath();x.arc(r,r,rr,0,6.2832);x.strokeStyle='rgba('+(white?'255,255,255':c)+','+(.09+k*.04)+')';x.lineWidth=14-k*3;x.stroke()}x.beginPath();x.arc(r,r,rr,0,6.2832);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=1.6;x.stroke()});
 var dot=mk(32,function(x,r){var g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba('+c+',.7)');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(0,0,2*r,2*r)});
 cache={key:key,glow:glow,ring:ring,dot:dot,c:c};return cache}
var lastT=0,ema=16,slow=0,fast=0,fcount=0,fstart=0;
function adapt(dt,opt){var mode=opt.detail||'auto';if(mode==='low'){if(tier!==0){tier=0;alloc(TIERS[0].n)}return}if(mode==='high'){if(tier!==2){tier=2;alloc(TIERS[2].n)}return}
 ema=ema*.95+dt*.05;if(ema>24){slow++;fast=0}else if(ema<17.5){fast++;slow=0}else{slow=fast=0}
 if(slow>90&&tier>0){tier--;alloc(TIERS[tier].n);slow=0}if(fast>400&&tier<2){tier++;alloc(TIERS[tier].n);fast=0}perf.tier=['sparsam','mittel','hoch'][tier]}
window.bh148=function(g,cx,cy,s,yaw,pitch,t,opt,w,h){var now=performance.now(),dt=lastT?Math.min(100,now-lastT):16;lastT=now;fcount++;if(now-fstart>1000){perf.fps=Math.round(fcount*1000/(now-fstart));fcount=0;fstart=now}perf.frameMs=Math.round(ema*10)/10;
 if(!N){var lowDev=(navigator.hardwareConcurrency||8)<=4||(innerWidth<600);tier=opt.detail==='low'||lowDev?0:opt.detail==='high'?2:1;alloc(TIERS[tier].n)}adapt(dt,opt);
 var white=/^#?f{6}$/i.test(opt.color||'');var sp=sprites(white?'#ffffff':opt.color,white),c=sp.c,calm=RM()||opt.calm;var bright=Math.max(.2,(+opt.glow||2.2)/2.2);
 var tm=calm?.25:1,step=dt/1000*tm*(opt.speed!=null?Math.max(.15,+opt.speed):1);
 var cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),spi=Math.sin(pitch);
 function P3(x,y,z,o){var X=x*cyw-z*syw,Z=x*syw+z*cyw,Y=y*cp-Z*spi;Z=y*spi+Z*cp;var k=700/(700+Z)*s;o.x=cx+X*k;o.y=cy+Y*k;o.z=Z;o.k=k;return o}
 var o={},o2={};var rH=R*s;
 g.save();g.globalCompositeOperation='lighter';
 /* 1 volumetrischer Glow (mehrere Ebenen, leicht asymmetrisch) */
 var gl=rH*(white?11:9);g.globalAlpha=Math.min(1,.55*bright);g.drawImage(sp.glow,cx-gl/2,cy-gl/2,gl,gl);g.globalAlpha=Math.min(1,.35*bright);var off=Math.sin(yaw)*rH*.35;g.drawImage(sp.glow,cx-gl*.32+off,cy-gl*.32,gl*.64,gl*.64);
 /* 2 Scheiben-Bänder (hinten) */
 var T=TIERS[tier];function bands(front){for(var b=0;b<T.bands;b++){var rr=R*(1.7+b*.55),seg=T.seg;for(var i=0;i<seg;i++){var a0=i/seg*6.2832+t*.00025*tm*(3-b*.4),a1=a0+6.2832/seg;P3(Math.cos(a0)*rr,0,Math.sin(a0)*rr,o);P3(Math.cos(a1)*rr,0,Math.sin(a1)*rr,o2);if((o.z<0)!==front)continue;var dop=.55+.45*Math.sin(a0+yaw+1.2);var noise=.75+.25*Math.sin(a0*3+t*.0011+b*1.7);g.globalAlpha=Math.min(1,(.05+.13*dop*noise)*bright*(1-b*.12));g.strokeStyle=b===0?'rgba(255,240,225,1)':'rgba('+c+',1)';g.lineWidth=Math.max(.6,(5-b)*.55*(o.k/s)*Math.max(.7,s));g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o2.x,o2.y);g.stroke()}}}
 /* 3 Partikel (hinten) */
 for(var i=0;i<N;i++){PA[i]+=PW[i]*step;PL[i]-=step;PR[i]-=step*R*.035*(R*2/PR[i]);if(PL[i]<=0||PR[i]<R*1.4)spawn(i,true)}
 function parts(front){for(var i=0;i<N;i++){var a=PA[i],r=PR[i];P3(Math.cos(a)*r,PH[i],Math.sin(a)*r,o);if((o.z<0)!==front)continue;var life=PL[i]/PM[i],fade=Math.min(1,life*4,(1-life)*6);var dop=.45+.55*(.5+.5*Math.sin(a+yaw+1.2));var heat=Math.max(0,1-(r-R*1.5)/(R*3));var sz=(1.2+heat*2.2)*o.k/s*Math.max(.6,s);g.globalAlpha=Math.min(1,fade*PB[i]*dop*(.35+heat*.65)*bright);g.drawImage(sp.dot,o.x-sz,o.y-sz,sz*2,sz*2)}}
 bands(false);parts(false);
 /* 4 Gravitationslinse: Licht der Rückseite wird über/unter den Schatten gebogen */
 var lens=Math.max(.15,1-Math.abs(Math.sin(pitch))*1.2);g.globalAlpha=Math.min(1,.5*bright*lens);g.lineWidth=rH*.28;var lg=g.createLinearGradient(cx-rH*2,cy,cx+rH*2,cy);lg.addColorStop(0,'rgba('+c+',.15)');lg.addColorStop(.5+.3*Math.sin(yaw+1.2)*.5,'rgba(255,248,235,.9)');lg.addColorStop(1,'rgba('+c+',.15)');g.strokeStyle=lg;g.beginPath();g.ellipse(cx,cy,rH*1.55,rH*(1.25+.25*Math.abs(Math.cos(pitch))),0,Math.PI*1.04,Math.PI*1.96);g.stroke();g.globalAlpha=Math.min(1,.28*bright*lens);g.beginPath();g.ellipse(cx,cy,rH*1.45,rH*1.15,0,Math.PI*.08,Math.PI*.92);g.stroke();
 /* 5 Ereignishorizont (dunkles Zentrum) */
 g.globalCompositeOperation='source-over';g.globalAlpha=1;var hg=g.createRadialGradient(cx,cy,rH*.6,cx,cy,rH*1.12);hg.addColorStop(0,'#000');hg.addColorStop(.85,'#000');hg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=hg;g.beginPath();g.arc(cx,cy,rH*1.12,0,6.2832);g.fill();
 /* 6 Photonenring */
 g.globalCompositeOperation='lighter';var pr=rH*2.62*(1+.012*Math.sin(t*.0017*tm));g.globalAlpha=Math.min(1,.95*bright);g.drawImage(sp.ring,cx-pr,cy-pr,pr*2,pr*2);
 /* 7 Vorderseite */
 bands(true);parts(true);
 if(white){g.globalAlpha=Math.min(1,.18*bright);g.drawImage(sp.glow,cx-gl*.75,cy-gl*.75,gl*1.5,gl*1.5)}
 g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over'};

/* Einstellungen in vier verständlichen Kategorien */
var COLORS=[['#ffffff','Radiant White'],['#e5e7eb','Mondlicht'],['#a8c9ed','Eisblau'],['#a8e2cb','Aurora'],['#c4b5fd','Nebula'],['#f6ce9b','Sonnenglut']];
function seg(key,label,help,opts){var cur=opts.findIndex(function(o){return Object.keys(o[1]).every(function(k){return (typeof o[1][k]==='number'?Math.abs(Number(opt136[k])-o[1][k])<1e-6:opt136[k]===o[1][k])})});return '<div class="useg148"><span><b>'+label+'</b>'+(help?'<small>'+help+'</small>':'')+'</span><div class="seg148" role="group" aria-label="'+label+'">'+opts.map(function(o,i){return '<button data-seg148=\''+esc(JSON.stringify(o[1]))+'\' aria-pressed="'+(i===cur)+'">'+o[0]+'</button>'}).join('')+'</div></div>'}
function tog(k,label,help){return '<div class="useg148"><span><b>'+label+'</b>'+(help?'<small>'+help+'</small>':'')+'</span><button role="switch" class="sw2148" data-tg148="'+k+'" aria-checked="'+!!opt136[k]+'"><i></i><span class="sr148">'+label+'</span></button></div>'}
settings136=function(){var col=(opt136.color||'').toLowerCase();return '<div class="u136head">Darstellung <button id="close136" aria-label="Schließen">×</button></div><p class="uhelp148">Änderungen siehst du sofort im Universum.</p>'
 +'<details class="u138group" open><summary>Aussehen</summary><div class="useg148"><span><b>Farbe</b><small>Färbt Kern, Glow, Scheibe und Lichtpunkte.</small></span><div class="ucols148">'+COLORS.map(function(x){return '<button data-col148="'+x[0]+'" style="--swatch:'+x[0]+'" aria-pressed="'+(col===x[0])+'" title="'+x[1]+'"><i></i><span>'+x[1]+'</span></button>'}).join('')+'</div></div>'+seg('glow','Helligkeit','',[['Dezent',{glow:1.3}],['Normal',{glow:2.2}],['Hell',{glow:3}]])+tog('stars','Sternenhintergrund','')+'</details>'
 +'<details class="u138group" open><summary>Ansicht</summary>'+seg('mode','Darstellungsmodus','',[['Wissensgraph',{mode:'graph',spin:0,blackHole:false}],['Universum',{mode:'universe'}]])+tog('blackHole','Schwarzes Loch','Optionaler Lichteffekt')+'</details><details class="u138group"><summary>Universum</summary>'+seg('links','Netzwerkdichte','Wie deutlich das Hintergrundnetz zu sehen ist.',[['Wenig',{links:.25}],['Mittel',{links:.65}],['Viel',{links:1}]])+seg('rings','Umlaufbahnen','',[['Aus',{rings:0}],['Dezent',{rings:.45}],['Deutlich',{rings:.9}]])+tog('labels','Themennamen anzeigen','')+'</details>'
 +'<details class="u138group"><summary>Bewegung</summary>'+seg('spin','Rotation','Automatisches Drehen, wenn du nichts anfasst.',[['Aus',{spin:0}],['Langsam',{spin:.6}],['Normal',{spin:1.2}]])+seg('speed','Animation','Tempo von Scheibe und Lichtpunkten.',[['Ruhig',{speed:.4,beads:30}],['Normal',{speed:1,beads:65}],['Lebendig',{speed:1.8,beads:110}]])+tog('pulse','Pulsierende Punkte','')+tog('calm','Reduzierte Bewegung','Verlangsamt alle Effekte stark. Folgt automatisch deiner Geräteeinstellung.')+'</details>'
 +'<details class="u138group"><summary>Erweitert</summary>'+seg('detail','Detailgrad','„Automatisch“ passt die Partikelmenge an dein Gerät an.',[['Automatisch',{detail:'auto'}],['Hoch',{detail:'high'}],['Sparsam',{detail:'low'}]])+seg('size','Punktgröße','',[['Klein',{size:.6}],['Mittel',{size:.8}],['Groß',{size:1.3}]])+'<p class="uperf148" id="uperf148"></p></details><button id="defaults136" class="u136reset">Standard wiederherstellen</button>'};
function persist(){try{localStorage.setItem('universe139',JSON.stringify(opt136))}catch(e){}}
function repaint(p){var open=[].map.call(p.querySelectorAll('details'),function(d){return d.open});var y=p.scrollTop;p.innerHTML=settings136();[].forEach.call(p.querySelectorAll('details'),function(d,i){d.open=!!open[i]});p.scrollTop=y;var c=p.querySelector('#close136');if(c)c.onclick=function(){p.hidden=true;var b=document.getElementById('custom136');b&&b.focus()};var d=p.querySelector('#defaults136');if(d)d.onclick=function(){opt136=Object.assign({},defaults136,{color:'#ffffff'});persist();repaint(p)}}
document.addEventListener('click',function(e){var p=e.target.closest&&e.target.closest('#settings136');if(!p)return;var b=e.target.closest('[data-seg148],[data-col148],[data-tg148]');if(!b)return;
 if(b.dataset.seg148)Object.assign(opt136,JSON.parse(b.dataset.seg148));else if(b.dataset.col148)opt136.color=b.dataset.col148;else{var k=b.dataset.tg148;opt136[k]=!opt136[k]}persist();var f=b.dataset.seg148?'[data-seg148=\''+b.dataset.seg148+'\']':b.dataset.col148?'[data-col148="'+b.dataset.col148+'"]':'[data-tg148="'+b.dataset.tg148+'"]';repaint(p);var nb=p.querySelector(f);nb&&nb.focus()});
setInterval(function(){var e=document.getElementById('uperf148');if(e)e.textContent='Leistung: '+perf.fps+' FPS · '+perf.particles+' Partikel · Qualität '+perf.tier}, 1000);
/* Radiant White als neue Standardfarbe nur für Nutzer ohne eigene Wahl */
try{var saved=JSON.parse(localStorage.getItem('universe139')||'{}');if(!saved.color)opt136.color='#ffffff'}catch(e){}
post148('map',function(a){var b=document.getElementById('custom136');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','settings136');var p=document.getElementById('settings136');new MutationObserver(function(){b.setAttribute('aria-expanded',String(!p.hidden));if(!p.hidden&&!p.dataset.r148){p.dataset.r148='1'}}).observe(p,{attributes:true,attributeFilter:['hidden']});
 /* erste Darstellung mit eigenen Handlern verbinden */setTimeout(function(){repaint(p)},0)}
 var hint=a.querySelector('.u136bottom span');var c=document.getElementById('uc134');if(c){c.setAttribute('role','img');c.setAttribute('aria-label','Note Universe: interaktives Netzwerk deiner Notizen, Karteikarten und Skills. Ziehen zum Drehen, Mausrad oder Pinch zum Zoomen.')}
 /* Pinch-Zoom auf Touchgeräten über das bestehende Wheel-Handling */if(c&&!c.dataset.pinch){c.dataset.pinch='1';var pts=new Map(),d0=0;c.addEventListener('pointerdown',function(e){pts.set(e.pointerId,e)});c.addEventListener('pointermove',function(e){if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);if(pts.size===2){var v=[].concat(Array.from(pts.values()));var d=Math.hypot(v[0].clientX-v[1].clientX,v[0].clientY-v[1].clientY);if(d0){c.dispatchEvent(new WheelEvent('wheel',{deltaY:(d0-d)*3,cancelable:true}))}d0=d}});['pointerup','pointercancel'].forEach(function(t){c.addEventListener(t,function(e){pts.delete(e.pointerId);d0=0})});c.style.touchAction='none'}});
})();

/* Falls das Konto schon vor diesem Skript geladen wurde: einmal mit neuer Oberfläche rendern */
if(window.accountReady||(typeof accountReady!=="undefined"&&accountReady))render();

/* v149: preserve horizontal focus position and animate route changes only */
(function(){var lastView='',lastScroll=0;document.addEventListener('ls:rendered',function(e){var a=document.getElementById('app'),view=e.detail.view;if(!a)return;var grid=a.querySelector('.stack148');if(grid){if(lastView==='focus')grid.scrollLeft=lastScroll;else lastScroll=grid.scrollLeft;grid.addEventListener('scroll',function(){lastScroll=grid.scrollLeft},{passive:true})}if(view!==lastView&&!RM148()&&a.animate)a.animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});lastView=view})})();

/* v156: custom exam controls */
post148('exam94',function(a){a.querySelectorAll('.sw148 input[type=checkbox]').forEach(function(input){if(input.nextElementSibling?.classList.contains('examSwitch156'))return;var track=document.createElement('i');track.className='examSwitch156';track.setAttribute('aria-hidden','true');input.after(track)});a.querySelectorAll('button').forEach(function(b){b.classList.add('examButton156')});});

/* v157: Desktop preference and stale overlay recovery */
(function(){
 const api=window.learnspotDesktop;
 function recover(){if(!['settings','profile','wrapped96'].includes(V.view))return; if(!window.Tour148?.active){const tour=document.getElementById('tour148');if(tour&&!tour.querySelector('.tdone148'))window.Tour148?.cleanup();if(!tour)document.body.classList.remove('touring148');} }
 document.addEventListener('ls:route',recover);document.addEventListener('ls:rendered',recover);
 function paint(v){const b=document.getElementById('desktopFullscreen157');if(b){b.setAttribute('aria-checked',String(v));b.querySelector('small').textContent=v?'Ein':'Aus';}}
 if(api)api.onFullscreen(paint);
 post148('settings',function(a){if(!api)return;const section=document.createElement('section');section.className='card set148 open148';section.innerHTML='<h2>Desktop-App</h2><div class="srow148"><span><b>Vollbildmodus</b><small>Ohne Titelleiste und Taskleiste. F11 oder Esc zum Verlassen.</small></span><button type="button" id="desktopFullscreen157" role="switch" aria-label="Vollbildmodus" aria-checked="false" disabled><i></i><small>Aus</small></button></div>';a.append(section);const b=section.querySelector('button');api.getFullscreen().then(v=>{paint(v);b.disabled=false}).catch(()=>{b.querySelector('small').textContent='Nicht verfügbar'});b.onclick=async()=>{b.disabled=true;try{paint(await api.setFullscreen(b.getAttribute('aria-checked')!=='true'))}catch(e){toast('Vollbild konnte nicht geändert werden')}finally{b.disabled=false}};});
})();
