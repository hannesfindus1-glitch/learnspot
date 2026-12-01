(() => {
  'use strict';
  const {el, button, glyph} = Interface186;
  const entries = topics196.flatMap(topic => topic.questions.map(question => ({
    topic, question, key: [topic.subject, topic.title, question.title].join('/')
  })));
  const subjects = [...new Set(topics196.map(topic => topic.subject))].sort((a,b) => a.localeCompare(b,'de'));
  const subjectIcons = {Mathematik:'grid', Deutsch:'book', Englisch:'chat', Biologie:'leaf', Physik:'bolt', Geschichte:'clock', Geografie:'map', Religion:'book', Sozialkunde:'class', Informatik:'layers'};
  const progress = () => S.studio196 || {};
  function shuffled(items) {
    const result = items.slice();
    for (let i=result.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function countKnown(topic) {
    return entries.filter(e => e.topic===topic && progress()[e.key]?.correct).length;
  }
  function knowledge(topic) {
    const details = el('details','knowledge196');
    details.append(el('summary','','Hintergrundwissen'));
    ['Grundidee','Beispiel','Merke'].forEach((label,i)=>{
      const p=el('p'); p.append(el('b','',label+' '),document.createTextNode(topic.knowledge[i])); details.append(p);
    });
    return details;
  }
  const normalized = value => value.trim().toLowerCase().replace(/\s+/g,'').replace(/−/g,'-').replace(/,/g,'.');
  function matches(input, question) {
    if(question.exactDigits)return question.accepted.includes(input.trim());
    const accepted=question.accepted;
    const term = normalized(input);
    return accepted.some(raw => {
      const answer = normalized(raw);
      if (term===answer) return true;
      return /^-?\d+\.\d+$/.test(term) && /^-?\d+(\.\d+)?$/.test(answer) && Number(term)===Number(answer);
    });
  }

  function run(items, title, refresh) {
    if (!items.length || document.querySelector('.session196[open]')) return;
    const owner=accountUser?.id, dialog=el('dialog','session196');
    dialog.setAttribute('aria-labelledby','sessionTitle196');
    const heading=el('h2','',title); heading.id='sessionTitle196';
    const close=button('Schließen','close',()=>dialog.close(),'exit196');
    close.setAttribute('aria-label','Übung schließen');
    const header=el('header','sessionHead196');header.append(heading,close);
    const stage=el('section','stage196');
    dialog.append(header,stage);document.body.append(dialog);
    let queue=items, index=0, wrong=[], xp=0, activeSince=null, remainder=0;
    function accountValid(){return accountReady && accountUser?.id===owner;}
    function track() {
      if(activeSince===null) return;
      const now=performance.now(), elapsed=now-activeSince+remainder;
      const seconds=Math.floor(elapsed/1000);remainder=elapsed-seconds*1000;activeSince=now;
      if(seconds && accountValid()){
        S.practiceSeconds ||= {};const day=ymd();
        S.practiceSeconds[day]=(S.practiceSeconds[day]||0)+seconds;save();
      }
    }
    function visibility() {
      if(document.hidden){track();activeSince=null;}
      else if(index<queue.length && activeSince===null)activeSince=performance.now();
    }
    function routeCheck(){
      if(V.view!=='practice'||!accountValid())dialog.close();
    }
    function cleanup(){
      track();activeSince=null;
      document.removeEventListener('visibilitychange',visibility);
      document.removeEventListener('ls:rendered',routeCheck);
      window.removeEventListener('pagehide',track);
      dialog.remove();if(accountValid())refresh();
    }
    document.addEventListener('visibilitychange',visibility);
    document.addEventListener('ls:rendered',routeCheck);
    window.addEventListener('pagehide',track);
    dialog.addEventListener('close',cleanup,{once:true});
    function summary(){
      track();activeSince=null;
      const result=el('h3','score196',(queue.length-wrong.length)+' / '+queue.length);
      result.tabIndex=-1;
      const label=el('p','', 'Richtige Antworten'+(xp?' · +'+xp+' XP':''));
      stage.replaceChildren(el('small','over196','Runde beendet'),result,label);
      if(wrong.length)stage.append(button('Fehler wiederholen','cards',()=>{
        queue=shuffled(wrong);wrong=[];index=0;xp=0;next();
      },'primary196'));
      stage.append(button('Zur Übersicht','chevron',()=>dialog.close(),'secondary196'));
      result.focus();
    }
    function next(){
      if(!accountValid()){dialog.close();return;}
      if(index===queue.length){summary();return;}
      const item=queue[index], q=item.question;
      if(activeSince===null&&!document.hidden)activeSince=performance.now();
      const meta=el('div','meta196');meta.append(el('span','',item.topic.subject+' / '+item.topic.title),el('span','',(index+1)+' / '+queue.length));
      const meter=el('progress');meter.max=queue.length;meter.value=index;meter.setAttribute('aria-label','Beantwortete Aufgaben');
      const prompt=el('h3','prompt196',q.prompt);prompt.tabIndex=-1;
      const answers=el('form','answers196');
      const feedback=el('div','feedback196');feedback.setAttribute('aria-live','polite');
      let locked=false;
      function submit(ok, selected) {
        if(locked || !accountValid())return;
        locked=true;track();
        const log=S.studio196 ||= {}, previous=log[item.key]||{};
        log[item.key]={correct:ok, mastered:!!previous.mastered||ok};
        if(ok && !previous.mastered)xp+=XP148.earn(10,'studio196:'+item.key,'studio');
        if(!ok)wrong.push(item);
        save();meter.value=index+1;
        answers.querySelectorAll('input,button').forEach(n=>n.disabled=true);
        if(selected)selected.dataset.result=ok?'right':'wrong';
        const solution=(q.choices||q.accepted)[0];
        feedback.append(el('b',ok?'right196':'',ok?'Richtig':'Lösung: '+solution),el('p','',q.explanation));
        feedback.append(knowledge(item.topic));
        const forward=button(index+1===queue.length?'Auswertung':'Weiter','chevron',()=>{index++;next();},'primary196');
        feedback.append(forward);forward.focus({preventScroll:true});forward.scrollIntoView({block:'nearest'});
      }
      if(q.choices){
        answers.onsubmit=e=>e.preventDefault();
        shuffled(q.choices).forEach(choice=>{
          const b=button(choice,null,()=>submit(choice===q.choices[0],b),'answer196');
          answers.append(b);
        });
      }else{
        const input=el('input');input.type='text';input.inputMode='decimal';input.autocomplete='off';input.placeholder='Antwort eingeben';input.setAttribute('aria-label','Deine Antwort');
        const check=el('button','primary196','Prüfen');check.type='submit';check.disabled=true;
        input.oninput=()=>{check.disabled=!input.value.trim();};
        answers.onsubmit=e=>{e.preventDefault();if(input.value.trim())submit(matches(input.value,q),input);};
        answers.append(input,check);
      }
      answers.append(button('Lösung zeigen',null,()=>submit(false),'skip196'));
      stage.replaceChildren(meta,meter,prompt,answers,feedback);prompt.focus();
    }
    dialog.showModal();next();
  }

  let mode='studio', subject='', query='';
  const cardsPage=practiceView;
  practiceView=function(){
    if(mode==='cards')return cardsPage();
    return '<div class="studio196"><h1>Üben</h1></div>';
  };
  post148('practice',app=>{
    const studio=app.querySelector('.studio196');
    const tabs=el('div','tabs196');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Übungsbereich');
    for(const [key,label] of [['studio','Wissensbank'],['cards','Meine Wiederholung']]){
      const b=button(label,null,()=>{mode=key;render();},'tab196');b.setAttribute('aria-pressed',String(key===mode));tabs.append(b);
    }
    if(!studio){const anchor=app.querySelector('.pr148');anchor?.after(tabs);return;}
    studio.append(tabs);
    const feature=el('section','sprint196');
    const copy=el('div');copy.append(el('small','over196','5 AUFGABEN'),el('h2','','Wissenssprint'),el('p','','Trainiere quer durch die Wissensbank. Nach jeder Antwort siehst du die Erklärung.'));
    const launch=button('Sprint starten','chevron',()=>{
      const mix=shuffled(topics196).slice(0,5).map(topic=>shuffled(entries.filter(e=>e.topic===topic))[0]);
      run(mix,'Wissenssprint',refresh);
    },'primary196');
    copy.append(launch);feature.append(copy);
    const status=el('div','status196');
    const head=el('div','catalogHead196');head.append(el('h2','','Themen trainieren'));
    const controls=el('div','controls196');
    const filter=el('select');filter.setAttribute('aria-label','Nach Fach filtern');
    filter.add(new Option('Alle Fächer',''));subjects.forEach(s=>filter.add(new Option(s,s)));filter.value=subject;
    const search=el('input');search.type='search';search.placeholder='Thema suchen';search.setAttribute('aria-label','Thema suchen');search.value=query;
    controls.append(search,filter);head.append(controls);
    const catalog=el('div','catalog196');
    studio.append(feature,status,head,catalog);
    function refresh(){
      if(!studio.isConnected)return;
      const missed=entries.filter(e=>progress()[e.key]?.correct===false);
      const known=entries.filter(e=>progress()[e.key]?.correct).length;
      status.replaceChildren(el('span','',known+' / '+entries.length+' Aufgaben richtig'));
      if(missed.length)status.append(button('Fehler üben ('+missed.length+')','cards',()=>run(shuffled(missed),'Fehler wiederholen',refresh),'quiet196'));
      const term=query.trim().toLocaleLowerCase('de');
      const matches=topics196.filter(t=>(!subject||subject===t.subject)&&(t.title+' '+t.subject).toLocaleLowerCase('de').includes(term));
      catalog.replaceChildren();
      for(const t of matches){
        const row=el('article','topic196');
        const label=el('small','over196',t.subject);label.prepend(glyph(subjectIcons[t.subject]||'book'));
        const title=el('h3','',t.title), footer=el('div','topicFoot196');
        const known=countKnown(t), line=el('span','topicCount196',known?known+' / 6 richtig':'6 Aufgaben');
        const start=button('Üben','chevron',()=>run(shuffled(entries.filter(e=>e.topic===t)),t.title,refresh),'topicStart196');
        start.setAttribute('aria-label',t.title+' üben');
        footer.append(line,start);row.append(label,title,knowledge(t),footer);catalog.append(row);
      }
      if(!matches.length)catalog.append(el('p','', 'Kein Thema gefunden.'),button('Filter zurücksetzen',null,()=>{subject=query='';filter.value=search.value='';refresh();},'quiet196'));
    }
    filter.onchange=()=>{subject=filter.value;refresh();};
    search.oninput=()=>{query=search.value;refresh();};
    refresh();
  });
  post148('settings',app=>{
    const panel=app.querySelector('.open148:has([aria-label="Tagesziel"])')||app.querySelector('.open148:has(.helpActions184)');
    if(!panel||panel.querySelector('.sound196'))return;
    for(const [key,label] of [['startSound177','Startklang'],['focusSound196','Signal am Timerende']]){
      const row=el('div','srow148 sound196');const text=el('b','',label);
      const toggle=button('',null,()=>{
        S.settings[key]=S.settings[key]===false;
        if(key==='startSound177'){try{localStorage.setItem('learnspot-opening-sound',S.settings[key]?'on':'off');}catch{}}
        save();paint();
      });
      toggle.setAttribute('role','switch');toggle.setAttribute('aria-label',label);
      function paint(){const enabled=S.settings[key]!==false;toggle.textContent=enabled?'An':'Aus';toggle.setAttribute('aria-checked',String(enabled));}
      paint();row.append(text,toggle);panel.append(row);
    }
  });
})();
