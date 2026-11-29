/* An ephemeral, account-scoped index. Opening the palette takes a fresh snapshot. */
(() => {
  'use strict';
  const {el,button,glyph,iconButton,routes,active}=window.Interface186;
  const categories={all:'Alles',area:'Bereiche',subject:'Fächer',note:'Notizen',card:'Karten',content:'Lerninhalte',event:'Termine'};
  const icons={area:'layers',subject:'folder',note:'note',card:'cards',content:'book',event:'calendar'};
  const normalize=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase('de').replace(/ß/g,'ss').trim();
  let current=null;
  function index() {
    const entries=[];
    function add(type,title,context,body,action,detail,extra='') {
      const name=String(title||categories[type]);
      entries.push({type,title:name,context,body:String(body||''),action,detail,
        needle:normalize([context,body,extra].join(' ')),name:normalize(name)});
    }
    for(const r of routes.values()) add('area',r.label,'App-Bereich','',()=>nav(r.id),null, r.id==='focus'?'Fokus Lernen Pomodoro':r.id==='friends'?'Freunde Nachrichten':'');
    for(const s of S.subjects){
      const jump=()=>go('subject',s.id);
      add('subject',s.name,s.level||'Fach','',jump);
      const folders=new Map([...(s.folders||[]),...(s.folders54||[])].map(f=>[f.id,f.name]));
      const context=id=>[s.name,folders.get(id)].filter(Boolean).join(' · ');
      for(const n of s.notes||[]){
        const title=n.t||n.title||'Notiz',body=n.txt||n.text||'';
        const files=n.files||n.docs||[];
        const extra=[n.link,...(n.tags||[]),...files.map(f=>f.name)].filter(Boolean).join(' ');
        const detail={material:{...n,t:title,txt:body,files},route:jump,routeLabel:'Zum Fach'};
        add('note',title,context(n.folder54),body,null,detail,extra);
        for(const f of files)add('content',f.name||'Dokument',context(n.folder54)+' · '+title,body,null,{...detail,file:f},extra);
        if(n.link)add('content',title,context(n.folder54)+' · Link',n.link,null,detail);
      }
      for(const c of s.cards||[])add('card',c.q||c.question,context(c.folder||c.folder54),c.a||c.answer,null,{route:jump,routeLabel:'Zum Fach'});
      for(const f of s.files||[])add('content',f.name||f.title,s.name,f.text,null,{file:f,route:jump,routeLabel:'Zum Fach'});
      for(const [id,name] of folders){
        const contents=[...(s.notes||[]).filter(n=>n.folder54===id).map(n=>n.t||n.title||'Notiz'),
          ...(s.cards||[]).filter(c=>(c.folder||c.folder54)===id).map(c=>c.q||'Karteikarte')];
        add('content',name,s.name+' · Ordner',contents.join('\n'),null,{route:jump,routeLabel:'Zum Fach'});
      }
    }
    for(const n of S.globalNotes||[])add('note',n.title||n.t,'Note Universe',n.text||n.txt,null,{route:()=>nav('map'),routeLabel:'Zum Note Universe'},(n.tags||[]).join(' '));
    for(const [i,t] of (S.skill99?.trees||[]).entries()){
      const jump=()=>{active99=i;nav('skill99');if(V.view==='skill99')document.querySelector('.workspaceTabs176 button:last-child')?.click();};
      add('content',t.name,'Skill Tree',(t.nodes||[]).map(n=>n.title||n.name||n[0]).join('\n'),null,{route:jump,routeLabel:'Zum Skill Tree'});
      for(const n of t.nodes||[])add('content',n.title||n.name||n[0],t.name,[n.text||n[1],n.body||n[2]].filter(Boolean).join('\n'),null,{route:jump,routeLabel:'Zum Skill Tree'});
    }
    const savedTrees=new Set((S.skill99?.trees||[]).map(t=>t.name));
    for(const [name,nodes] of Object.entries(curriculum99)){
      if(savedTrees.has(name)||!Array.isArray(nodes))continue;
      const read=nodes.map(n=>[n[0],n[1],n[2]].filter(Boolean).join(' · ')).join('\n\n');
      const explore=()=>{
        subject109=name.split(' · ')[0];search109=name;nav('skill99');
        if(V.view==='skill99')document.querySelector('.workspaceTabs176 button')?.click();
      };
      add('content',name,'Skill Trees · Themenvorlage',read,null,{route:explore,routeLabel:'Thema entdecken'});
    }
    for(const p of Object.values(S.examPlans163||{}))add('content',p.title||'Klausurlernplan','Klausurvorbereitung',(p.items||[]).map(n=>n.topic).join('\n'),null,{route:()=>nav('calendar'),routeLabel:'Zum Kalender'});
    for(const e of schoolEvents())add('event',e.title||e.type,[e.subject,e.type,e.date,e.time].filter(Boolean).join(' · '),e.notes,()=>eventEdit(e.id,e.date));
    return entries;
  }
  function open() {
    if(!active()||window.Tour148?.active)return;
    if(current){current.input.focus();return;}
    if(document.querySelector('dialog[open]'))return;
    const entries=index(),d=el('dialog','palette186');
    d.setAttribute('aria-label','Universelle Suche');
    const head=el('header','paletteHead186');
    const input=el('input');
    input.type='search';input.placeholder='Was suchst du?';input.autocomplete='off';input.setAttribute('aria-label','Learnspot durchsuchen');
    const close=()=>{if(d.open)d.close();};
    function dismiss(){
      if(d.classList.contains('closing186'))return;
      if(RM148()){close();return;}
      d.classList.add('closing186');
      const anim=d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(8px)'}],{duration:120,fill:'forwards'});
      anim.onfinish=close;anim.oncancel=close;
    }
    d.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
    const closeButton=iconButton('Suche schließen','close',dismiss);
    head.append(glyph('search'),input,closeButton);
    const filters=el('div','filters186');
    filters.setAttribute('aria-label','Suchbereich');filters.setAttribute('role','group');
    const list=el('div','results186');list.id='searchResults186';
    input.setAttribute('aria-controls',list.id);
    const status=el('small','resultStatus186');status.setAttribute('role','status');
    const detail=el('section','resultDetail186');detail.hidden=true;
    const foot=el('footer','paletteFoot186');
    foot.append(status,el('small','','↑ ↓ wählen · Enter öffnen'));
    d.append(head,filters,list,detail,foot);document.body.append(d);
    let filter='all',pageSize=40,visible=[],selected=0, opener=document.activeElement;
    current={input,close};
    const controls={};
    for(const [id,label] of Object.entries(categories)){
      const b=button(label,null,()=>{filter=id;pageSize=40;renderList();input.focus();});controls[id]=b;filters.append(b);
    }
    function select(i,scroll=false){
      list.children[selected]?.classList.remove('selected186');
      selected=i; const row=list.children[i];
      if(row){row.classList.add('selected186');if(scroll)row.scrollIntoView({block:'nearest'});}
    }
    function fileLink(file){
      const data=file?.data||file?.url||'';
      if(!/^data:(application\/pdf|image\/(png|jpeg|webp)|text\/plain);base64,/i.test(data)&&!/^https?:\/\//i.test(data))return null;
      const a=el('a','fileLink186',file.name||'Datei öffnen');a.href=data;
      if(data.startsWith('data:'))a.download=file.name||'Material';else{a.target='_blank';a.rel='noopener noreferrer';}
      return a;
    }
    function choose(row) {
      if(!row)return;
      if(row.action){close();row.action();return;}
      const back=button('Suchergebnisse','back',()=>{showList();input.focus();},'back186');
      detail.replaceChildren(back,el('p','detailType186',row.context),el('h2','',row.title));
      const info=row.detail||{};
      if(row.body)detail.append(el('p','resultBody186',row.body));
      if(info.material){
        const n=info.material;
        for(const src of n.imgs||[]){if(/^data:image\/(png|jpeg|webp|gif);base64,/i.test(src)){const img=el('img');img.src=src;img.alt=n.t||'Material';img.loading='lazy';detail.append(img);}}
        if(/^https?:\/\//i.test(n.link||'')){const a=el('a','fileLink186',n.link);a.href=n.link;a.target='_blank';a.rel='noopener noreferrer';detail.append(a);}
      }
      for(const f of info.file?[info.file]:info.material?.files||[]){const a=fileLink(f);if(a)detail.append(a);else detail.append(el('p','',f.name||'Material'));}
      if(info.route)detail.append(button(info.routeLabel,'arrow',()=>{close();info.route();},'resultGo186'));
      detail.hidden=false;filters.hidden=true;list.hidden=true;foot.hidden=true;back.focus();detail.scrollTop=0;
    }
    function showList(){detail.hidden=true;filters.hidden=false;list.hidden=false;foot.hidden=false;}
    function renderList(){
      showList();
      const q=normalize(input.value),words=q.split(/\s+/).filter(Boolean);
      let matches=[];
      for(const row of entries){
        if(filter!=='all'&&filter!==row.type)continue;
        if(words.some(w=>!row.name.includes(w)&&!row.needle.includes(w)))continue;
        const score=!q?0:row.name===q?5:row.name.startsWith(q)?4:row.name.includes(q)?3:words.every(w=>row.name.includes(w))?2:1;
        matches.push({row,score});
      }
      if(q)matches.sort((a,b)=>b.score-a.score);
      visible=matches.slice(0,pageSize).map(m=>m.row);
      for(const [id,b] of Object.entries(controls))b.setAttribute('aria-pressed',String(id===filter));
      const fragment=document.createDocumentFragment();
      for(const [i,row] of visible.entries()){
        const b=el('button','result186');b.type='button'; b.append(glyph(icons[row.type]));
        const label=el('span');label.append(el('b','',row.title),el('small','',row.context));b.append(label,glyph('chevron'));
        b.onclick=()=>choose(row);b.onfocus=()=>select(i);fragment.append(b);
      }
      if(matches.length>visible.length)fragment.append(button('Weitere Ergebnisse',null,()=>{const first=visible.length;pageSize+=40;renderList();list.children[first]?.focus();},'load186'));
      if(!matches.length)fragment.append(el('p','empty186','Keine Treffer. Versuche einen anderen Suchbegriff.'));
      list.replaceChildren(fragment);list.scrollTop=0;
      status.textContent=matches.length+' Treffer';selected=0;if(visible.length)select(0);
    }
    input.oninput=()=>{pageSize=40;renderList();};
    d.addEventListener('keydown',e=>{
      if(e.isComposing||detail.hidden===false)return;
      if(!['ArrowDown','ArrowUp','Enter'].includes(e.key)||!(e.target===input||e.target.closest('.result186')))return;
      if(!visible.length)return;
      e.preventDefault();
      if(e.key==='Enter'){choose(visible[selected]);return;}
      const pos=(selected+(e.key==='ArrowDown'?1:-1)+visible.length)%visible.length;
      select(pos,true);list.children[pos]?.focus({preventScroll:true});
    });
    d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();});
    d.addEventListener('close',()=>{d.remove();if(current?.input===input)current=null;if(opener?.isConnected&&!document.querySelector('dialog[open]'))opener.focus({preventScroll:true});},{once:true});
    renderList();d.showModal();input.focus();
  }
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'&&active()){
      e.preventDefault();if(current)current.close();else open();
    }
  });
  window.LearnspotSearch186={open,close:()=>current?.close()};
})();
