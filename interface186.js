/* Learnspot v186. The shell is persistent. Views continue to use Learnspot's router. */
(() => {
  'use strict';
  const app = document.getElementById('app');
  const rail = document.getElementById('nav');
  const mobile = matchMedia('(max-width: 899px)');
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const glyph = name => {
    const span = el('span', 'glyph186');
    span.innerHTML = I148(name);
    span.setAttribute('aria-hidden', 'true');
    return span;
  };
  function button(label, icon, action, cls = '') {
    const b = el('button', cls);
    b.type = 'button';
    if (icon) b.append(glyph(icon));
    b.append(el('span', 'label186', label));
    b.onclick = action;
    return b;
  }
  function iconButton(label, icon, action) {
    const b = button(label, icon, action, 'iconButton186');
    b.setAttribute('aria-label', label);
    b.title = label;
    return b;
  }
  const mark = () => {
    const span = el('span', 'mark186');
    span.setAttribute('aria-hidden','true');
    span.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.65">' +
      [0,45,90,135].map(a => '<ellipse cx="16" cy="16" rx="5.4" ry="13" transform="rotate('+a+' 16 16)"/>').join('')+'</svg>';
    return span;
  };
  const routes = new Map(menuItems().map(([id, label, icon]) =>
    [id, {id, label: id === 'focus' ? 'Focus Lab' : label, icon}]));
  const userName = () => (S.settings.displayName || S.profile?.name ||
    accountUser?.user_metadata?.display_name || accountUser?.user_metadata?.name || '').trim();
  const active = () => accountReady && S.onboarded;
  const palette = ['#c39bd7','#8cbfa9','#a1a9dc','#c2ae81','#d69ba6','#88b8bd'];
  function subjectColor(s, index) {
    return /^#[0-9a-f]{6}$/i.test(s.color || '') ? s.color : palette[index % palette.length];
  }
  const search = () => window.LearnspotSearch186.open();
  const keycap = () => el('kbd', '', /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Strg K');
  const dock = el('div', 'dock186');
  dock.setAttribute('role','toolbar');
  dock.setAttribute('aria-label','Schnellzugriff');
  const launch = button('Learnspot durchsuchen', 'search', search, 'launch186');
  launch.append(keycap());
  const dockLinks = el('div', 'dockLinks186');
  dock.append(launch, dockLinks);
  const top = el('header', 'top186');
  const drawer = el('dialog', 'drawer186');
  drawer.setAttribute('aria-label','Navigation');
  const mobileMenu = iconButton('Navigation öffnen','layers', () => {
    drawer.append(rail);
    drawer.showModal();
    mobileMenu.setAttribute('aria-expanded','true');
  });
  mobileMenu.setAttribute('aria-haspopup','dialog');
  mobileMenu.setAttribute('aria-expanded','false');
  drawer.addEventListener('close', () => {
    top.before(rail);
    mobileMenu.setAttribute('aria-expanded','false');
  });
  drawer.addEventListener('click', e => {
    if(e.target === drawer && e.clientX >= drawer.getBoundingClientRect().right) drawer.close();
  });
  const closeDrawer = () => { if(drawer.open) drawer.close(); };
  const routeLabel = el('b');
  const trail = el('div','trail186');
  trail.append(mobileMenu, glyph('layers'), el('span','','Lernraum'), el('i','','/'), routeLabel);
  const tools = el('div','tools186');
  tools.append(iconButton('Kalender öffnen','calendar',()=>nav('calendar')),iconButton('Suche öffnen','search',search));
  const installTools = document.getElementById('pwa-tools');
  top.append(trail,tools);
  app.before(top);
  document.body.append(dock,drawer);
  let signature = '', lastImage, lastAccount;
  function routeButton(id) {
    const r = routes.get(id);
    const b = button(r.label, r.icon, () => { closeDrawer(); nav(id); }, 'route186');
    b.dataset.nav75 = id;
    return b;
  }
  function group(label) {
    const section = el('section','navGroup186');
    section.setAttribute('aria-label',label);
    section.append(el('h2','railCaption186',label));
    return section;
  }
  function buildRail() {
    const scroll = rail.querySelector('.railScroll186')?.scrollTop || 0;
    const brand = button('Learnspot',null,()=>{closeDrawer();nav('home');},'brand186');
    brand.prepend(mark());
    const brandRow = el('div','brandRow186');
    brandRow.append(brand,iconButton('Navigation schließen','close',closeDrawer));
    const body = el('div','railScroll186');
    const area = group('Arbeitsbereich');
    ['home','calendar','map','subjects'].forEach(id=>area.append(routeButton(id)));
    const learning = group('Lernen');
    ['review','focus','skill99','exam94'].forEach(id=>learning.append(routeButton(id)));
    const community = el('details','community186');
    const summary = el('summary');
    summary.append(glyph('friends'),el('span','','Gemeinsam'),glyph('chevron'));
    community.append(summary,...['friends','class96','library96'].map(routeButton));
    const folders = group('Meine Fächer');
    const add = iconButton('Fach anlegen','plus',()=>{closeDrawer();nav('subjects');document.getElementById('nf')?.focus();});
    folders.firstChild.append(add);
    S.subjects.forEach((s,i) => {
      const b = button(s.name,'folder',()=>{closeDrawer();go('subject',s.id);},'folderLink186');
      b.dataset.folderId = s.id;
      b.style.setProperty('--folder', subjectColor(s,i));
      const count = (s.notes?.length||0)+(s.cards?.length||0);
      b.append(el('small','',String(count)));
      folders.append(b);
    });
    if (!S.subjects.length) folders.append(button('Erstes Fach anlegen','folder',()=>{closeDrawer();nav('subjects');},'folderLink186'));
    body.append(area,learning,community,folders);
    const foot = el('footer','railFoot186');
    const menu = button('Mehr & Hilfe','more',()=>{closeDrawer();menuEdit();},'menu-plus');
    const footTools = el('div','railFootTools186');
    footTools.append(menu,iconButton('Einstellungen','settings',()=>{closeDrawer();nav('settings');}));
    const profile = button(userName() || 'Mein Profil',null,()=>{closeDrawer();nav('profile');},'user186');
    profile.dataset.nav75='profile';profile.setAttribute('aria-label',(userName()||'Mein Profil')+' · Profil öffnen');
    const avatar = el('span','avatar186',(userName() || 'L').charAt(0).toLocaleUpperCase());
    if (/^data:image\/(png|jpeg|gif|webp);base64,/i.test(S.profile?.image || '')) {
      const img = el('img'); img.alt = ''; img.src = S.profile.image; avatar.replaceChildren(img);
    }
    profile.querySelector('.label186').append(el('small','', 'Profil öffnen'));
    profile.prepend(avatar); profile.append(glyph('chevron'));
    foot.append(footTools,profile);
    rail.replaceChildren(brandRow,body,foot);
    body.scrollTop=scroll;
    const custom = S.settings[mobile.matches?'menuMobile':'menuDesktop'];
    const order=S.settings.navOrder75||[];
    const picks = Array.isArray(custom) ? [...new Set(custom)].filter(id=>routes.has(id)&&id!=='home'&&id!=='profile')
      .sort((a,b)=>(order.includes(a)?order.indexOf(a):999)-(order.includes(b)?order.indexOf(b):999)) : ['focus','subjects'];
    dockLinks.replaceChildren(...picks.slice(0,mobile.matches?2:4).map(id=>iconButton(routes.get(id).label,routes.get(id).icon,()=>nav(id))));
  }
  function updateShell() {
    const enabled=active();
    document.body.classList.toggle('workspace186',enabled);
    if(!enabled) { if(installTools && top.contains(installTools))document.body.append(installTools); closeDrawer(); signature=''; rail.replaceChildren(); window.LearnspotSearch186?.close(); return; }
    if(installTools && !tools.contains(installTools))tools.prepend(installTools);
    rail.style.removeProperty('display');
    const key = JSON.stringify([userName(),mobile.matches,S.settings.menuDesktop,S.settings.menuMobile,S.settings.navOrder75,
      S.subjects.map(s=>[s.id,s.name,s.color,s.notes?.length,s.cards?.length])]);
    if(key!==signature || lastImage!==S.profile?.image || lastAccount!==accountUser?.id) {
      buildRail(); signature=key; lastImage=S.profile?.image; lastAccount=accountUser?.id;
    }
    const userMeta=rail.querySelector('.user186 small'),xp=XP148.current();
    const xpLabel='Level '+xp.level+' · '+xp.xp.toLocaleString('de-DE')+' XP';
    if(userMeta&&userMeta.textContent!==xpLabel)userMeta.textContent=xpLabel;
    const view = ({subject:'subjects',practice:'review',customize:'profile',rewards:'profile',rooms93:'focus'})[V.view]||V.view;
    routeLabel.textContent = V.view==='subject' ? subj()?.name || 'Fach' : routes.get(view)?.label || 'Lernraum';
    for(const b of rail.querySelectorAll('[data-nav75],[data-folder-id]')) {
      const selected=b.dataset.folderId ? V.view==='subject' && b.dataset.folderId===V.sid : view===b.dataset.nav75 && V.view!=='subject';
      b.classList.toggle('on',selected);
      if(selected) { b.setAttribute('aria-current','page'); const d=b.closest('details'); if(d)d.open=true; }
      else b.removeAttribute('aria-current');
    }
  }
  navr = function(){ countUp(); updateShell(); };
  const auth = authView;
  authView = function(...args){auth.apply(this,args);updateShell();};
  document.addEventListener('ls:rendered',updateShell);
  mobile.addEventListener('change',()=>{closeDrawer();updateShell();});
  document.addEventListener('ls:route',e=>{if(e.detail.from!==e.detail.to && !window.Tour148?.active) window.scrollTo(0,0);});
  window.Interface186 = {el,button,glyph,iconButton,routes,active};
  const moods=['Erschöpft','Müde','Okay','Gut','Sehr gut'];
  function moodFace(i) {
    const mouths=['M7 16q5-6 10 0','M8 15q4-3 8 0','M8 15h8','M7 14q5 5 10 0','M7 13q5 8 10 0'];
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" aria-hidden="true"><path d="M8 9h.3M15.7 9h.3" stroke-width="2.6"/><path d="'+mouths[i]+'"/></svg>';
  }
  function livingField(host){
    const canvas=el('canvas');
    host.append(canvas);
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    let last=-Infinity, phase=0, width=0,height=0;
    const dust=Array.from({length:160},(_,i)=>({
      x:((i*479)%997)/997,y:((i*811)%991)/991,size:.45+(i%6)*.19
    }));
    function paint(now){
      if(!canvas.isConnected)return;
      const calm=RM148(),w=host.clientWidth,h=host.clientHeight;
      if(!document.hidden && host.getBoundingClientRect().bottom>0 && w && h &&
         (w!==width||h!==height||(!calm&&now-last>=40))){
        phase+=calm||!Number.isFinite(last)?0:Math.min(80,now-last)*.00046;
        last=now;
        const scale=Math.min(window.devicePixelRatio||1,2);
        if(w!==width||h!==height){width=w;height=h;canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);}
        ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
        for(let band=0;band<3;band++){
          const tint=['178,213,197','180,165,213','213,195,205'][band];
          for(let strand=0;strand<36;strand++){
            const u=strand/35-.5;
            ctx.beginPath();
            for(let j=0;j<=110;j++){
              const x=j/110;
              const bend=Math.sin(x*8.4+phase*.8+band*.55);
              const y=.46+.19*bend+.12*Math.cos(x*5.1-phase*.65+band*.6)
                +u*(.09+.26*Math.sin(x*10-phase+band))+.027*Math.sin(x*13+u*5+phase);
              if(j===0)ctx.moveTo(0,y*h);else ctx.lineTo(x*w,y*h);
            }
            ctx.strokeStyle='rgba('+tint+','+(.07+.19*(1-2*Math.abs(u)))+')';
            ctx.lineWidth=.65+Math.abs(u)*.6;ctx.stroke();
          }
        }
        for(const [i,p] of dust.entries()){
          const x=(p.x+.012*Math.sin(phase+i))*w,y=(p.y+.021*Math.cos(phase*.8+i))*h;
          ctx.fillStyle='rgba(226,230,221,'+(.18+.17*(1+Math.sin(i+phase)))+')';
          ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
        }
      }
      requestAnimationFrame(paint);
    }
    requestAnimationFrame(paint);
  }
  function makeHero(root) {
    const hero=root.querySelector('.greet148');
    const field=el('div','field186');field.setAttribute('aria-hidden','true');root.prepend(field);livingField(field);
    hero.className='hero186';
    hero.replaceChildren();
    const date = el('p','date186',new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long'}).format(new Date()));
    date.prepend(el('i'));
    const h=el('h1','','Wie geht’s dir');
    const first=userName().split(/\s+/)[0];
    h.append(el('span','',first?', '+first+'?':'?'));
    const moodsRow=el('div','moods186');
    moodsRow.setAttribute('role','group'); moodsRow.setAttribute('aria-label','Stimmung für heute');
    const day=ymd();
    const question=el('div','checkin187');
    question.append(h,moodsRow);
    const edit=button('',null,()=>{question.hidden=false;edit.hidden=true;moodsRow.querySelector('[aria-pressed=true]')?.focus();},'editMood187');
    function answered(animate){
      const value=S.moods186?.[day];
      if(!Number.isInteger(value)){edit.hidden=true;return;}
      edit.querySelector('.label186').textContent='Stimmung: '+moods[value]+' · ändern';
      const finish=()=>{question.hidden=true;edit.hidden=false;if(animate&&edit.isConnected)edit.focus({preventScroll:true});};
      if(animate&&!RM148()){
        question.inert=true;
        const motion=question.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-12px)'}],{duration:280,easing:'ease-in'});
        motion.finished.then(()=>{question.inert=false;finish();},()=>{question.inert=false;finish();});
      }else finish();
    }
    moods.forEach((name,i)=>{
      const b=button(name,null,()=>{
        const log=S.moods186 ||= {};
        log[day]=i;
        for(const [k,item] of [...moodsRow.children].entries())item.setAttribute('aria-pressed',String(log[day]===k));
        save();answered(true);
      },'mood186');
      const face=el('span','face186'); face.innerHTML=moodFace(i); b.prepend(face);
      b.setAttribute('aria-pressed',String(S.moods186?.[day]===i)); moodsRow.append(b);
    });
    const actions=root.querySelector('.quick148');
    const section=actions.parentElement;
    actions.className='actions186';
    actions.setAttribute('role','group'); actions.setAttribute('aria-label','Schnellaktionen');
    hero.append(date,question,edit,actions);answered(false);
    section.remove();
    const stats=el('section','metrics186'); stats.setAttribute('aria-label','Dein Lernfortschritt');
    function metric(label,icon,value,unit,action) {
      const b=el('button','metric186'); b.type='button'; b.onclick=action;
      const head=el('span','metricHead186',label); head.prepend(glyph(icon)); head.append(glyph('chevron'));
      const big=el('strong','',value); if(unit)big.append(el('small','',unit));
      b.append(head,big); stats.append(b);return b;
    }
    const days=Array.from({length:7},(_,i)=>addDays(i-6));
    const times=days.map(d=>totalSeconds(d)/60);
    const time=metric('Lernzeit heute','clock',String(Math.floor(totalSeconds()/60)),'Min.',()=>nav('wrapped96'));
    const bars=el('span','bars186'); const max=Math.max(1,...times);
    for(const [i,t] of times.entries()){
      const bar=el('i');bar.title=days[i]+' · '+Math.round(t)+' Min.';bar.style.height=Math.max(8,t/max*100)+'%';bars.append(bar);
    }
    time.append(bars,el('small','metricSub186','Letzte 7 Tage'));
    const series=metric('Lernserie','flame',String(streak()),streak()===1?'Tag':'Tage',()=>nav('calendar'));
    const week=el('span','week186');
    for(const [i,d] of days.entries()){
      const badge=el('span',times[i]>=10?'done':'',new Date(d+'T12:00:00').toLocaleDateString('de-DE',{weekday:'narrow'}));
      badge.title=d+' · '+Math.round(times[i])+' Min.';week.append(badge);
    } series.append(week,el('small','metricSub186','Ab 10 Minuten pro Tag'));
    const cards=metric('Wiederholen','cards',String(totalDue()),'fällig',()=>nav('review'));
    const total=S.subjects.reduce((n,s)=>n+(s.cards?.length||0),0);
    cards.append(el('span','cardLines186'),el('small','metricSub186', total+' Karten insgesamt'));
    const xp=XP148.current();
    const level=metric('Dein Level','layers',String(xp.level),'',()=>document.getElementById('xpDock114')?.click());
    const xpBar=el('span','xpBar186');const bar=el('i');bar.style.width=xp.pct+'%';xpBar.append(bar);
    level.append(xpBar,el('small','metricSub186',xp.toNext.toLocaleString('de-DE')+' XP bis Level '+(xp.level+1)));
    root.querySelector('.stats148')?.remove();hero.after(stats);
    const grid=root.querySelector('.tgrid148');
    if(grid){
      grid.querySelector('#tasksT148').textContent='Deine Termine';
      const duplicate=grid.querySelector('.ev148:has(.evd148.due148)');
      if(duplicate){const list=duplicate.parentElement;duplicate.remove();if(!list.children.length)list.replaceWith(el('p','mute empty148','Für heute sind keine Termine eingetragen.'));}
    }
    const guide=root.querySelector('.guide117');
    if(guide) {
      const fold=el('details','guideFold186');fold.append(el('summary','','Erste Schritte'));
      guide.before(fold);fold.append(guide);root.append(fold);
    }
    const goal=root.querySelector('#goalSel148');
    if(goal)goal.onchange=()=>{
      S.goal=Number(goal.value);save();
      const left=Math.max(0,Math.ceil(S.goal-minutes()));
      const subtitle=root.querySelector('#plan148 .sh148 small');
      if(subtitle)subtitle.textContent=left?left+' Min. bis zum Tagesziel':'Tagesziel erreicht';
      const progress=root.querySelector('.goal148 [role=progressbar]');
      const pct=Math.min(100,100*minutes()/S.goal);
      if(progress){progress.setAttribute('aria-valuenow',String(Math.round(pct)));progress.firstElementChild.style.width=pct+'%';}
    };
  }
  post148('home',()=>{const root=app.querySelector('.today148');if(root&&!root.querySelector('.hero186'))makeHero(root);});
  // Reuse existing interactive forms, editors and content. Keep the Universe canvas isolated.
  post148('*',()=> {
    if(!active() || V.view==='map')return;
    const banner=app.querySelector(':scope > .banner148');
    if(banner){
      const heading=app.querySelector('h1.sr148');
      if(heading){heading.classList.remove('sr148');banner.querySelector('.bt148')?.replaceWith(heading);}
    }
    for(const [i,t] of [...app.querySelectorAll('.tile148')].entries()){
      const c=t.style.getPropertyValue('--c');
      t.style.setProperty('--folder',/^#[0-9a-f]{6}$/i.test(c)?c:palette[i%palette.length]);
    }
  });
  post148('subjects',a=>{
    const toolbar=a.querySelector('.toolbar148'), addForm=a.querySelector('.addsub148');
    if(!toolbar||!addForm)return;
    const sort=toolbar.querySelector('select'),filters=[...toolbar.querySelectorAll('.seg148 button')];
    function showSubjects(){
      const template=el('template');template.innerHTML=subjectsView();
      const list=template.content.querySelector('.toolbar148')?.nextElementSibling;
      if(list&&toolbar.nextElementSibling!==addForm){
        toolbar.nextElementSibling.replaceWith(list);
        list.querySelectorAll('.tile148').forEach((tile,i)=>tile.style.setProperty('--folder',tile.style.getPropertyValue('--c')||palette[i%palette.length]));
      }
      filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(V.filter===['all','LK','GK'][i])));
    }
    filters.forEach((b,i)=>{b.onclick=()=>{V.filter=['all','LK','GK'][i];showSubjects();};});
    if(sort)sort.onchange=()=>{S.settings.subjSort148=sort.value;save();showSubjects();};
  });
  post148('calendar',a=>{
    const month=a.querySelector('.pet42calendar')?.closest('.card');
    const agenda=a.querySelector('.event-agenda');
    if(!month||!agenda)return;
    const split=el('div','calendar186');
    month.before(split);split.append(month,agenda);
    // Changing a day only changes the agenda and selection.
    month.querySelectorAll('[data-day]').forEach(b=>{b.onclick=()=>{
      eventDay=b.dataset.day;
      for(const day of month.querySelectorAll('[data-day]')){
        const selected=day===b;day.classList.toggle('selected',selected);day.setAttribute('aria-pressed',String(selected));
      }
      const fresh=el('template');fresh.innerHTML=calendarPage();
      const next=fresh.content.querySelector('.event-agenda');
      if(next)agenda.replaceChildren(...next.childNodes);
    };});
  });
  let settingsSection='Darstellung';
  post148('settings',a=>{
    const cards=[...a.querySelectorAll('.set148,.card.open148')].filter(c=>!c.closest('.setbody148'));
    const labels=cards.map(c=>c.querySelector(':scope > summary b,:scope > h2')?.textContent.trim());
    if(!labels.includes('Darstellung'))return;
    const layout=el('div','settings186'),menu=el('nav','settingsMenu186'),panels=el('div','settingsPanels186');
    menu.setAttribute('aria-label','Einstellungsbereiche');
    const search=a.querySelector('.settingsSearch173 input');
    const icons=['layers','book','class','profile','link','lock','settings'];
    cards[0].before(layout);layout.append(menu,panels);
    const links=cards.map((card,i)=>{
      panels.append(card);
      const b=button(labels[i]||'Optionen',icons[i]||'settings',()=>{
        if(search?.value){search.value='';search.dispatchEvent(new Event('input'));}
        settingsSection=labels[i];show();
      });menu.append(b);return b;
    });
    function show(){
      const querying=Boolean(search?.value.trim());menu.hidden=querying;
      layout.classList.toggle('query186',querying);
      cards.forEach((c,i)=>{
        if(querying){
          const text=(c.textContent+' '+[...c.querySelectorAll('select,input,[aria-label]')].map(x=>[x.value,x.placeholder,x.getAttribute('aria-label')].join(' ')).join(' ')).toLocaleLowerCase('de');
          c.hidden=!search.value.trim().toLocaleLowerCase('de').split(/\s+/).every(word=>text.includes(word));
        }else c.hidden=labels[i]!==settingsSection;
        if(!c.hidden && c.tagName==='DETAILS')c.open=true;
        links[i].setAttribute('aria-pressed',String(!c.hidden));
      });
    }
    show();search?.addEventListener('input',()=>{show();const empty=a.querySelector('.settingsSearch173 p');if(empty)empty.hidden=cards.some(c=>!c.hidden);});
    for(const p of a.querySelectorAll('p.mute')){
      if(p.textContent.startsWith('Learnspot v'))p.textContent='Learnspot v187';
      if(p.textContent.startsWith('Häufig genutzte Einstellungen'))p.remove();
    }
  });
  post148('focus',a=>{
    const methods=a.querySelector('.selector168');
    if(!methods)return;
    const labels=['Alle','Zeitstruktur','Lerntechnik','Eigene'];
    const groups={rhythm:1,depth:1,flow:1,recall:2,explain:2,write:2,mix:2,repeat:2,adaptive:3,custom:3};
    const bar=el('div','methodFilters186');
    bar.setAttribute('role','group');bar.setAttribute('aria-label','Methoden filtern');
    methods.prepend(bar);
    labels.forEach((label,i)=>{const b=button(label,null,()=>{
      for(const m of methods.querySelectorAll(':scope > button'))m.hidden=!!i&&groups[m.dataset.method170]!==i;
      [...bar.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));
    });b.setAttribute('aria-pressed',String(!i));bar.append(b);});
  });
  if(active())render();else updateShell();
})();
