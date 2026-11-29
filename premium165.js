(()=>{'use strict';
post148('focus',a=>{const grid=a.querySelector('.methods129');if(!grid)return;const buttons=[...grid.querySelectorAll(':scope > button')];const groups={0:'Fokus & Konzentration',3:'Aktives Erinnern',6:'Transfer & Wiederholung',9:'Eigene Methoden'};buttons.forEach((b,i)=>{if(groups[i]){const h=document.createElement('span');h.className='group165';h.textContent=groups[i];grid.insertBefore(h,b)}})});
// Keep the original in-place method refresh compatible with group headings.
const refresh=refreshMethod129;refreshMethod129=function(){refresh();document.querySelectorAll('.methods129 > button').forEach((b,i)=>{b.classList.toggle('on',i===pick129);b.setAttribute('aria-pressed',String(i===pick129))})};
})();
