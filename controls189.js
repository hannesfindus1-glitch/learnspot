/* Keep the sliding selection independent of content, focus and route handlers. */
(()=>{
  const groups='.examTabs172,.workspaceTabs176,.seg148,.practiceSwitch174,.methodFilters186,.filters186,.tabs,.opts';
  const current='[aria-selected="true"],[aria-pressed="true"],.on';
  const observed=new Map();
  let queued=false;
  function align(group){
    const buttons=Array.from(group.children).filter(b=>b.tagName==='BUTTON');
    const active=buttons.filter(b=>b.matches(current));
    if(active.length!==1||buttons.length<2){if(group.classList.contains('sliding189'))group.classList.remove('sliding189');return;}
    if(!group.classList.contains('sliding189'))group.classList.add('sliding189');
    const b=active[0];
    if(!b.offsetWidth)return;
    for(const [k,v] of Object.entries({left:b.offsetLeft,top:b.offsetTop,width:b.offsetWidth,height:b.offsetHeight})){
      const value=v+'px';
      if(group.style.getPropertyValue('--sel-'+k)!==value)group.style.setProperty('--sel-'+k,value);
    }
  }
  function sync(){
    queued=false;
    for(const [group,observers] of observed)if(!group.isConnected){
      observers.forEach(o=>o.disconnect());observed.delete(group);
    }
    for(const group of document.querySelectorAll(groups)){
      if(group.closest('#u134')||observed.has(group))continue;
      const resize=new ResizeObserver(()=>align(group));
      const state=new MutationObserver(()=>align(group));
      state.observe(group,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed','class']});
      resize.observe(group);for(const b of group.children)resize.observe(b);
      observed.set(group,[state,resize]);align(group);
    }
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(sync);}}
  // Async community views and dialogs can insert controls between route changes.
  new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches(groups)||n.querySelector(groups)))))schedule();
  }).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('ls:rendered',schedule);
  document.fonts?.ready.then(()=>observed.forEach((_,g)=>align(g)));
  schedule();
})();
