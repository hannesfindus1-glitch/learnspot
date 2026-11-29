(()=>{'use strict';
// A dropdown whose original control was replaced by a render must not retain the modal top layer.
function releaseStale(){for(const d of document.querySelectorAll('dialog.ls-dialog55[open]'))if(d._source167&&!d._source167.isConnected)d.close();}
document.addEventListener('ls:rendered',releaseStale);
// Explicit recovery without clearing storage or reloading the application.
window.recoverLearnspot167=function(){if(window.Tour148)Tour148.cleanup();for(const d of document.querySelectorAll('dialog[open]'))d.close();if(window.closeOverlays148)closeOverlays148(true);};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.shiftKey){e.preventDefault();window.recoverLearnspot167();}},true);
// Keep diagnostics local, without capturing account data or text entered by the user.
window.learnspotUI167={inspect(){return {view:document.body.dataset.view148,dialogs:[...document.querySelectorAll('dialog[open]')].map(d=>d.className),tour:!!window.Tour148?.active,inert:[...document.querySelectorAll('#app[inert],#nav[inert]')].map(e=>e.id)};}};
})();
