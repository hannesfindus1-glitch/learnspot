// Runs actual LLM inference in a dedicated worker, not on the UI thread.
import {CreateMLCEngine} from 'https://esm.run/@mlc-ai/web-llm@0.2.89';
let engine;
self.onmessage=async ({data:m})=>{
 try {
  if(m.type==='init'){
   engine=await CreateMLCEngine(m.model,{initProgressCallback:r=>self.postMessage({id:m.id,type:'progress',progress:r.progress,text:r.text})});
   self.postMessage({id:m.id,type:'result',value:true});
  }else if(m.type==='complete'){
   if(!engine)throw Error('Modell nicht geladen');
   const out=await engine.chat.completions.create(m.request);
   const choice=out.choices?.[0];
   if(!choice?.message?.content)throw Error('Leere Modellantwort');
   if(choice.finish_reason==='length')throw Error('Antwort zu lang. Bitte kürzere Themen oder Fragen verwenden.');
   self.postMessage({id:m.id,type:'result',value:choice.message.content});
  }
 }catch(e){self.postMessage({id:m.id,type:'error',text:String(e?.message||e)})}
};
