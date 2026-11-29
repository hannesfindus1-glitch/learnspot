(()=>{'use strict';
window.chooseSubject166=function(button){subject109=button.dataset.sub;search109='';const picker=button.closest('.skillPicker109');const input=picker.querySelector('.search109');if(input)input.value='';picker.querySelectorAll('.subject109').forEach(b=>{const active=b===button;b.classList.toggle('selected109',active);b.setAttribute('aria-pressed',String(active))});const list=picker.querySelector('#topicList109');if(list){list.innerHTML=skillList109();const heading=list.previousElementSibling;if(heading)heading.textContent=subject109+' / Themen'}};
post148('skill99',a=>a.querySelectorAll('.subject109').forEach(b=>{b.type='button';b.onclick=()=>chooseSubject166(b);b.setAttribute('aria-pressed',String(b.classList.contains('selected109')))}));
})();
