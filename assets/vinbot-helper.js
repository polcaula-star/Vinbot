/* Local, documentation-based helper. No AI API, telemetry, cookies or chat storage. */
(()=>{
'use strict';
const data=window.VinbotHelpData;if(!data)return;
const lang=data.ui[document.documentElement.lang]?document.documentElement.lang:'es',t=data.ui[lang],gl=['es','ca','en','fr'].includes(lang)?lang:'en';
const guideUrl=slug=>'/guide/?'+(slug?'category='+encodeURIComponent(slug)+'&':'')+'lang='+gl;
const home='/'+ '?lang='+lang,trial='https://start.vinbot.app/',affiliate='/afiliados/?lang='+lang,mail='mailto:pol@vinbot.app';
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set('que qui como com quan cuando what how which where when why can does is the a to for of de del la el les els un una en amb por para y i es se me mi my vinbot vinted please porfavor bon dia hola hello bonjour quin quina quins quines funciona funcionar funciona funcionament temps temps fara dema manana tomorrow hoy avui quiero quiero vull want need gostaria gostaria please ich wie was ist der die das und con per che come cos posso uma um posso para o os as et le les du des au vous je mon ma'.split(' '));
const words=s=>[...new Set(normalize(s).split(' ').filter(x=>(x.length>2||['ia','ai','ki'].includes(x))&&!stop.has(x)))];
const n=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const root=n('aside','vb-helper');root.setAttribute('aria-label',t.status);
const button=(txt,cls,fn)=>{const b=n('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b};
const icon=()=>{const img=document.createElement('img');img.src='/assets/vinbot/brand/image-1797092650584.jpg';img.alt='';img.width=48;img.height=48;return img;};
const launcher=button('', 'vb-help-launch',()=>toggle(panel.hidden));launcher.append(icon());launcher.setAttribute('aria-label',t.open);launcher.setAttribute('aria-controls','vb-help-panel');launcher.setAttribute('aria-expanded','false');
const greeting=n('div','vb-help-greeting');greeting.hidden=true;greeting.append(button(t.prompt,'vb-help-greet-text',()=>toggle(true)),button('×','vb-help-dismiss',()=>{greeting.hidden=true;},));greeting.lastChild.setAttribute('aria-label',t.dismiss);
const panel=n('section','vb-help-panel');panel.id='vb-help-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-labelledby','vb-help-title');
const head=n('header','vb-help-head'),identity=n('div','vb-help-identity'),title=n('div','');const h=n('strong','','Vinbot');h.id='vb-help-title';title.append(h,n('span','',t.status));identity.append(icon(),title);const close=button('×','vb-help-close',()=>toggle(false));close.setAttribute('aria-label',t.close);head.append(identity,close);
const log=n('div','vb-help-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions text');log.tabIndex=0;
const quick=n('div','vb-help-quick');const form=n('form','vb-help-form');const input=n('input','');input.type='search';input.maxLength=300;input.autocomplete='off';input.placeholder=t.placeholder;input.setAttribute('aria-label',t.placeholder);const send=n('button','vb-help-send','↑');send.type='submit';send.setAttribute('aria-label',t.send);form.append(input,send);
const footer=n('div','vb-help-footer');footer.append(n('p','',t.privacy),button(t.reset,'vb-help-reset',reset));
panel.append(head,log,quick,form,footer);root.append(greeting,panel,launcher);document.body.append(root);
let cataloguePromise=null,sequence=0,opened=false,greeted=false,pending=false;
function catalogue(){if(!cataloguePromise)cataloguePromise=Promise.all([fetch('/content/guide.json').then(r=>r.ok?r.json():null).catch(()=>null),fetch('/content/affiliates.json').then(r=>r.ok?r.json():null).catch(()=>null)]).then(([guides,aff])=>({guides,aff}));return cataloguePromise;}
function toggle(open){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));launcher.setAttribute('aria-label',open?t.close:t.open);greeting.hidden=true;if(open){opened=true;catalogue();input.focus({preventScroll:true});}else launcher.focus({preventScroll:true});}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){toggle(false);}});
function add(text,kind='bot',links=[]){const msg=n('div','vb-help-msg '+kind);msg.append(n('p','',text));if(links.length){const actions=n('div','vb-help-links');for(const [label,href,primary] of links){const a=n('a',primary?'primary':'',label);a.href=href;if(href===trial)a.dataset.conversionSource='helper';actions.append(a);}msg.append(actions);}log.append(msg);while(log.children.length>24)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;return msg;}
function reset(){sequence++;pending=false;send.disabled=false;log.replaceChildren();input.value='';add(t.hello+' '+t.intro);}
reset();
const topics=[['trial',t.trial],['plans',t.plans],['start',t.start],['aff',t.aff],['support',t.support]];
for(const [id,label] of topics)quick.append(button(label,'',()=>answer(label,id)));
const faq=data.faqs[lang],supportLinks=[[t.library,guideUrl()],[t.support,mail]];
function planAnswer(){const p=window.VinbotPrices;const fmt=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'});return faq[2][1]+(p?'\n\n'+data.plans[lang].map(x=>x.name+': '+fmt.format(p[x.id].monthly/100)+t.month+' · '+fmt.format(p[x.id].annual/100)+t.year).join('\n'):'');}
function direct(id,c){switch(id){case 'trial':return [t.trialAnswer,[[t.go,trial,true]]];case 'plans':return [planAnswer(),[[t.choose,home+'#plan-match'],[t.go,trial,true]]];case 'start':return [c.guides?.articles?.find(a=>a.slug==='empezar-con-vinbot')?.locales?.[gl]?.summary||faq[0][1],[[gl!==lang?t.english:t.guide,guideUrl('empezar-con-vinbot')],[t.go,trial,true]]];case 'aff':{const a=c.aff?.locales?.[lang];return [a?a.questions[1][1]+' '+a.questions[2][1]:t.fallback,[[t.more,affiliate,true]]];}case 'support':return [t.fallback,[[t.support,mail,true],[t.library,guideUrl()]]];case 'cancel':return [faq[6][1],[[t.guide, '/legal/?section=terms&lang='+gl],[t.support,mail]]];case 'relist':return [faq[4][1],[[gl!==lang?t.english:t.guide,guideUrl('republicacion-automatica')]]];case 'multi':return [t.extra,[[t.choose,home+'#planes']]];case 'independent':return [t.safety,[[t.support,mail]]];default:return null;}}
const keys=['trial','plans','start','aff','support','cancel','relist','multi','independent'];
// Require a meaningful token match; do not generate or infer facts from unmatched prompts.
function findAnswer(question,c){
 const q=words(question);if(!q.length)return null;
 const matches=t.keywords.map((s,i)=>({id:keys[i],score:words(s).filter(k=>q.includes(k)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
 const safety=matches.find(x=>['cancel','independent'].includes(x.id));if(safety)return direct(safety.id,c);
 if(matches[0]&&['trial','plans','aff','multi','support'].includes(matches[0].id))return direct(matches[0].id,c);
 const full=normalize(question),padded=' '+full+' ';
 const aliases=Object.entries(t.features).map(([slug,raw])=>{
  const chunks=raw.split('|');let score=0;
  // A chunk may be a phrase or a collection of distinctive synonyms.
  for(const chunk of chunks){const phrase=normalize(chunk),tokens=words(chunk);if(phrase.includes(' ')&&padded.includes(' '+phrase+' '))score=Math.max(score,10+tokens.length);
   const count=tokens.filter(k=>q.includes(k)).length;
   if(count>=2)score=Math.max(score,5+count);
   if(count===1&&tokens.some(k=>q.includes(k)&&(k.length>=4||['lot','nps'].includes(k))&&!['anuncios','anuncis','listings','annonces','anzeigen','annunci','anuncio','crear','create','photos','fotos','automaticas','automatiques','mensajes','missatges','messages','compradors','compradores','buyers','offres','ofertes','ofertas','contas','cuentas','comptes','account','accounts'].includes(k)))score=Math.max(score,3);
  }
  return {slug,score};
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
 if(matches[0]?.id==='relist'&&(!aliases.length||aliases[0].slug!=='republicacion-horas-punta'))return direct('relist',c);
 const best=aliases[0];if(best&&(!aliases[1]||best.score>aliases[1].score||best.score>=7)){
  const article=c.guides?.articles?.find(a=>a.slug===best.slug&&a.status==='published'),x=article?.locales?.[gl];if(x?.title&&x.summary)return [t.found+'\n\n'+x.title+'\n'+x.summary,[[gl!==lang?t.english:t.guide,guideUrl(best.slug)],[t.library,guideUrl()]]];
 }
 if(matches[0]&&['start','relist'].includes(matches[0].id))return direct(matches[0].id,c);
 // Only accept an actual multiword question match, not isolated generic words.
 const score=s=>words(s).filter(x=>q.includes(x)).length;
 const faqs=faq.map(([question,body],i)=>({body,i,score:score(question)})).sort((a,b)=>b.score-a.score);
 if(faqs[0]?.score>=2&&faqs[0].score>(faqs[1]?.score||0))return [faqs[0].body,supportLinks];
 return null;
}
async function answer(text,id){const question=String(text||'').trim();if(!question||pending)return;pending=true;send.disabled=true;const token=++sequence;add(question,'user');input.value='';const c=await catalogue();if(token!==sequence)return;pending=false;send.disabled=false;const result=id?direct(id,c):findAnswer(question,c);add(result?.[0]||t.fallback,'bot',result?.[1]||supportLinks);}
form.addEventListener('submit',e=>{e.preventDefault();answer(input.value);});
function syncOverlay(){const banner=document.querySelector('.cookie-banner');const blocked=!!banner&&!banner.hidden;root.classList.toggle('vb-helper-blocked',blocked);if(!blocked&&!greeted&&!opened)setTimeout(showGreeting,4500);if(blocked&& !panel.hidden){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.setAttribute('aria-label',t.open);}}
const observer=new MutationObserver(syncOverlay);const banner=document.querySelector('.cookie-banner');if(banner)observer.observe(banner,{attributes:true,attributeFilter:['hidden']});syncOverlay();
function showGreeting(){if(opened||greeted||root.classList.contains('vb-helper-blocked')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;greeted=true;greeting.hidden=false;}setTimeout(showGreeting,4500);
})();
