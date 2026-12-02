/* Dashboard views of the account's existing learning history and subjects. */
(() => {
  'use strict';
  const {el, button, glyph} = Interface186;
  const number = new Intl.NumberFormat('de-DE',{maximumFractionDigits:1});
  const shortDate = new Intl.DateTimeFormat('de-DE',{day:'2-digit',month:'2-digit'});
  const longDate = new Intl.DateTimeFormat('de-DE',{weekday:'short',day:'numeric',month:'long'});
  let range=7;
  function svg(tag, attributes) {
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attributes))node.setAttribute(key,String(value));
    return node;
  }
  function chart() {
    const panel=el('section','activity197');
    panel.setAttribute('aria-label','Verlauf der Lernzeit');
    const header=el('header','plotHeading197');
    const heading=el('h2','','Lernvolumen');
    const ranges=el('div','range197');ranges.setAttribute('role','group');ranges.setAttribute('aria-label','Zeitraum');
    header.append(heading,ranges);
    const value=el('div','plotValue197'), total=el('strong'), caption=el('span');
    value.append(total,caption);
    const figure=el('div','plot197'), axis=el('div','axis197');
    const output=el('output','readout197');
    output.id='volumeReadout197';
    panel.append(header,value,figure,axis,output);
    for(const n of [7,30]){
      const b=button(n+'T',null,()=>{range=n;draw();},'rangeButton197');
      b.dataset.days=String(n);b.setAttribute('aria-label',n+' Tage');ranges.append(b);
    }
    function draw(){
      const points=Array.from({length:range},(_,i)=>{
        const day=addDays(i+1-range);
        const value=Number(totalSeconds(day));
        return {day:new Date(day+'T12:00:00'),seconds:Number.isFinite(value)?Math.max(0,value):0};
      });
      const sum=points.reduce((s,p)=>s+p.seconds,0), peak=Math.max(60,...points.map(p=>p.seconds));
      total.textContent=number.format(sum/60);
      caption.textContent='Min. in '+range+' Tagen';
      for(const b of ranges.children)b.setAttribute('aria-pressed',String(Number(b.dataset.days)===range));
      const W=600,H=100,pad=7,base=H-pad;
      const coords=points.map((p,i)=>[pad+i*(W-2*pad)/(points.length-1),base-(H-2*pad)*p.seconds/peak]);
      const path=coords.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');
      const graph=svg('svg',{viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'none','aria-hidden':true});
      graph.append(svg('path',{d:path+' L'+(W-pad)+' '+base+' L'+pad+' '+base+' Z',class:'area197'}),svg('path',{d:path,class:'line197','vector-effect':'non-scaling-stroke'}));
      const cross=svg('line',{y1:0,y2:H,class:'cross197','vector-effect':'non-scaling-stroke'});
      graph.append(cross);
      const dot=el('span','plotDot197');
      const slider=el('input','inspect197');
      slider.type='range';slider.min='0';slider.max=String(points.length-1);slider.step='1';
      slider.setAttribute('aria-label','Lernzeit pro Tag');slider.setAttribute('aria-describedby',output.id);
      function inspect(i){
        const [x,y]=coords[i],p=points[i];
        cross.setAttribute('x1',x);cross.setAttribute('x2',x);
        dot.style.left=x/W*100+'%';dot.style.top=y/H*100+'%';
        slider.value=String(i);
        const label=longDate.format(p.day)+' · '+number.format(p.seconds/60)+' Min.';
        slider.setAttribute('aria-valuetext',label);
        output.textContent=sum?label:'Noch keine Lernzeit in diesem Zeitraum';
      }
      slider.oninput=()=>inspect(Number(slider.value));
      slider.onpointermove=e=>{
        if(e.pointerType!=='mouse'||e.buttons)return;
        const box=slider.getBoundingClientRect();
        const ratio=(e.clientX-box.left)/Math.max(1,box.width);
        inspect(Math.max(0,Math.min(points.length-1,Math.round(ratio*(points.length-1)))));
      };
      figure.replaceChildren(graph,dot,slider);
      axis.replaceChildren(el('span','',shortDate.format(points[0].day)),el('span','','Heute'));
      inspect(points.length-1);
    }
    draw();return panel;
  }

  function buildWatchlist(section,grid){
    const title=section.querySelector('#sf148');
    if(!title)return;
    title.textContent='Fächer-Watchlist';
    const list=el('table','watch197');
    list.setAttribute('aria-labelledby',title.id);
    const head=list.createTHead().insertRow();
    for(const label of ['Favorit','Fach','Karten','Fällig']){
      const th=el('th','',label);th.scope='col';
      if(label==='Favorit')th.innerHTML='<span class="sr148">Favorit</span>';
      head.append(th);
    }
    const body=list.createTBody();
    function paint(focusId){
      const pins=new Set(S.settings.watchSubjects197||[]);
      const sorted=courseOrder(S.subjects).map(s=>({s,dueCount:due(s).length}))
        .sort((a,b)=>Number(pins.has(b.s.id))-Number(pins.has(a.s.id))||b.dueCount-a.dueCount);
      body.replaceChildren();
      for(const {s,dueCount} of sorted){
        const row=body.insertRow(),pinCell=row.insertCell(),nameCell=row.insertCell();
        const pin=el('button','pin197');pin.type='button';pin.append(glyph('star'));
        pin.setAttribute('aria-label',s.name+' als Favorit');pin.setAttribute('aria-pressed',String(pins.has(s.id)));
        pin.onclick=()=>{
          if(pins.has(s.id))pins.delete(s.id);else pins.add(s.id);
          S.settings.watchSubjects197=[...pins];save();paint(s.id);
        };
        pinCell.append(pin);
        const open=button(s.name,null,()=>go('subject',s.id),'subject197');
        const dot=el('i');if(/^#[a-f0-9]{6}$/i.test(s.color))dot.style.backgroundColor=s.color;
        open.prepend(dot);
        if(S.settings.upper&&s.level)open.append(el('small','',s.level));
        nameCell.append(open);
        row.insertCell().textContent=String(s.cards.length);
        const dueCell=row.insertCell();dueCell.textContent=String(dueCount);
        if(dueCount)dueCell.className='dueCount197';
        if(s.id===focusId)pin.focus({preventScroll:true});
      }
    }
    grid.replaceWith(list);paint();
  }
  post148('home',app=>{
    const root=app.querySelector('.today148'),hero=root?.querySelector('.hero186');
    if(!hero||root.querySelector('.desk197'))return;
    const desk=el('div','desk197');
    hero.before(desk);desk.append(hero,chart());
    const grid=root.querySelector('.today-subjects');
    if(grid){
      const section=grid.parentElement;
      buildWatchlist(section,grid);
      const schedule=root.querySelector('.tgrid148 .tasks148');
      if(schedule){
        const side=el('div','watchSide197');
        schedule.before(side);side.append(section,schedule);
      }
    }
  });
})();
