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
  function navSection(label,icon,ids){
    const section=el('details','community186 navSection194');
    section.dataset.section=label;
    const heading=el('summary');
    heading.append(glyph(icon),el('span','',label),glyph('chevron'));
    section.append(heading,...ids.map(routeButton));
    return section;
  }
  function buildRail() {
    const scroll = rail.querySelector('.railScroll186')?.scrollTop || 0;
    const brand = button('Learnspot',null,()=>{closeDrawer();nav('home');},'brand186');
    brand.prepend(mark());
    const brandRow = el('div','brandRow186');
    brandRow.append(brand,iconButton('Navigation schließen','close',closeDrawer));
    const body = el('div','railScroll186');
    const expanded=new Set([...rail.querySelectorAll('details[open]')].map(d=>d.dataset.section));
    const area=group('Arbeitsbereich');
    ['home','calendar'].forEach(id=>area.append(routeButton(id)));
    const learning=navSection('Lernen','timer',['review','focus','exam94','skill99']);
    const knowledge=navSection('Fächer & Wissen','folder',['subjects','map']);
    const community=navSection('Gemeinsam','friends',['friends','class96','library96']);
    const folders=group('Meine Fächer');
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
    knowledge.append(folders);
    for(const section of [learning,knowledge,community])section.open=expanded.has(section.dataset.section);
    body.append(area,learning,knowledge,community);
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
    host.classList.add('nebula189');
    host.append(el('div','cloud189'),el('div','dust189'));
    // Local offsets in pixels keep the motion small at every viewport size.
    for(let i=0;i<56;i++){
      const point=el('span','grain192');
      point.style.left=(5+(i*37.31)%91)+'%';
      point.style.top=(9+(i*23.79)%66)+'%';
      point.style.setProperty('--diameter',(1.6+i%4*.55)+'px');
      point.style.setProperty('--dx',((i%2?1:-1)*(7+i%8))+'px');
      point.style.setProperty('--dy',((i%4<2?-1:1)*(4+i%5))+'px');
      point.style.setProperty('--period',(6+i%6)+'s');
      point.style.setProperty('--phase',-(i*1.37)+'s');
      host.append(point);
    }
  }
  let heroClock;
  function refreshHeroClock(){heroClock?.();}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshHeroClock();});
  window.addEventListener('pageshow',refreshHeroClock);
  let heroTimer;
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
    let day=ymd();
    const question=el('div','checkin187');
    question.append(h,moodsRow);
    const greeting=el('h1','greeting190');
    greeting.setAttribute('aria-live','polite');
    function refresh(){
      clearTimeout(heroTimer);
      if(!hero.isConnected){heroClock=null;return;}
      const now=new Date(), hour=now.getHours();
      day=ymd(now);
      const period=hour<5?'Gute Nacht':hour<11?'Guten Morgen':hour<14?'Guten Mittag':hour<18?'Guten Nachmittag':'Guten Abend';
      const label=period+(first?', '+first:'')+'.';
      if(greeting.textContent!==label)greeting.textContent=label;
      date.lastChild.textContent=now.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
      question.hidden=Number.isInteger(S.moods186?.[day]);
      question.inert=question.hidden;
      greeting.hidden=!question.hidden;
      Array.from(moodsRow.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(S.moods186?.[day]===i)));
      const next=new Date(now);next.setHours(hour+1,0,0,0);
      heroTimer=setTimeout(refresh,next-now);
    }
    moods.forEach((name,i)=>{
      const b=button(name,null,()=>{
        const log=S.moods186 ||= {};
        if(day!==ymd())refresh();
        if(Number.isInteger(log[day]))return;
        log[day]=i;
        for(const [k,item] of [...moodsRow.children].entries())item.setAttribute('aria-pressed',String(log[day]===k));
        save();question.inert=true;
        if(RM148())refresh();
        else question.animate([{opacity:1},{opacity:0,transform:'translateY(-8px)'}],{duration:230,easing:'ease-in'}).finished.then(()=>{if(hero.isConnected)refresh();},()=>{});
      },'mood186');
      const face=el('span','face186'); face.innerHTML=moodFace(i); b.prepend(face);
      b.setAttribute('aria-pressed',String(S.moods186?.[day]===i)); moodsRow.append(b);
    });
    const actions=root.querySelector('.quick148');
    const section=actions.parentElement;
    actions.className='actions186';
    actions.setAttribute('role','group'); actions.setAttribute('aria-label','Schnellaktionen');
    hero.append(date,question,greeting,actions);heroClock=refresh;refresh();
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
    root.querySelector('.stats148')?.remove();
    stats.id='progressMetrics193';
    const progress=button('Lernfortschritt','chevron',()=>{
      progress.setAttribute('aria-expanded',String(progress.getAttribute('aria-expanded')!=='true'));
    },'progressToggle193');
    progress.setAttribute('aria-controls',stats.id);
    progress.setAttribute('aria-expanded','false');
    hero.after(progress,stats);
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
    const upcoming=el('section','upcoming188');
    upcoming.append(el('h3','','Demnächst'));
    const dates=schoolEvents().filter(e=>e.date>=ymd()).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,3);
    for(const e of dates){
      const row=button(e.title||e.type,null,()=>eventEdit(e.id,e.date),'agendaItem188');
      const date=new Date(e.date+'T12:00:00'),stamp=el('time','',date.getDate());
      stamp.dateTime=e.date;stamp.append(el('small','',date.toLocaleDateString('de-DE',{month:'short'})));
      row.prepend(stamp);row.querySelector('.label186').append(el('small','',[e.subject,e.time].filter(Boolean).join(' · ')));
      upcoming.append(row);
    }
    if(!dates.length)upcoming.append(button('Ersten Termin planen','plus',()=>eventEdit(null,ymd())));
    const side=el('div','agendaSide188');agenda.before(side);side.append(agenda,upcoming);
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
  post148('exam94',a=>{
    const form=a.querySelector('.exam164'),area=form?.querySelector('textarea');
    if(!area)return;
    const header=el('header','examIntro188');header.append(glyph('exam'));
    const words=el('div');words.append(form.querySelector('h2'),form.querySelector('p'));
    header.append(words);form.prepend(header);
    const input=area.closest('.field166'),importer=form.querySelector('.import164');
    if(input&&importer){const grid=el('div','sourceGrid188');input.before(grid);grid.append(input,importer);}
    const upcoming=schoolEvents().filter(e=>['Klausur','Test','Klassenarbeit'].includes(e.type)&&e.date>=ymd()).sort((a,b)=>a.date.localeCompare(b.date))[0];
    if(upcoming){const date=new Date(upcoming.date+'T12:00:00');header.append(button(upcoming.title+' · '+date.toLocaleDateString('de-DE',{day:'numeric',month:'short'}),'calendar',()=>eventEdit(upcoming.id,upcoming.date),'examDate188'));}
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
      if(p.textContent.startsWith('Learnspot v'))p.textContent='Learnspot v194';
      if(p.textContent.startsWith('Häufig genutzte Einstellungen'))p.remove();
    }
  });
  post148('focus',a=>{
    const methods=a.querySelector('.selector168');
    if(!methods)return;
    methods.id='focusMethods193';
    const picker=button('Methode wählen','chevron',()=>{
      const open=picker.getAttribute('aria-expanded')!=='true';
      picker.setAttribute('aria-expanded',String(open));
    },'focusPicker193');
    picker.setAttribute('aria-controls',methods.id);
    picker.setAttribute('aria-expanded','false');
    methods.before(picker);
    function showSelection(){
      const name=methods.querySelector(':scope > button.on b')?.textContent;
      picker.querySelector('.label186').textContent=name?'Methode · '+name:'Methode wählen';
    }
    methods.addEventListener('click',e=>{
      const choice=e.target.closest('button');
      if(choice?.parentElement!==methods)return;
      showSelection();
      picker.setAttribute('aria-expanded','false');
      if(picker.offsetWidth)picker.focus({preventScroll:true});
    });
    showSelection();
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
