(()=>{'use strict';
const mk=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e};
post148('practice',a=>{const bar=a.querySelector('.practiceSwitch174');if(!bar)return;const lead=a.querySelector('.lead148');if(lead)lead.hidden=true;const intro=mk('section','practiceIntro175');intro.append(mk('h2','','Was möchtest du heute trainieren?'),mk('p','','Empfohlen: fällige Karten oder anstehende Klausuren. Freie Wiederholung: selbst ein Fach auswählen und seine Karten trainieren.'));bar.before(intro);bar.querySelectorAll('button').forEach((b,i)=>{const title=b.querySelector('b');if(title){const icon=mk('span');icon.innerHTML=ic(i?'folder':'cards');title.prepend(icon)}})});
post148('calendar',a=>{a.querySelectorAll('.premiumPlans .premiumTask>b').forEach(b=>{const t=b.textContent,idx=t.lastIndexOf(' · ');if(idx<0)return;b.textContent=t.slice(0,idx);b.append(mk('time','date175',t.slice(idx+3)))})});
// Generated photos are unnecessary for community workspaces; retain content and real controls.
for(const view of ['class96','library96'])post148(view,a=>{a.querySelectorAll('.communityHero174,.banner148,.libhero148').forEach(h=>{h.querySelectorAll('img,picture,.bart148,.visual67art').forEach(n=>n.remove());h.style.backgroundImage='none'})});
})();
