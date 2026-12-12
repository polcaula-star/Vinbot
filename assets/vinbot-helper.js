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
const launcher=button('', 'vb-help-launch',()=>toggle(panel.hidden));const mascot=document.createElement('img');mascot.src='/assets/vinbot/mascota/vinbot-hero-salutacio.webp';mascot.alt='';mascot.width=126;mascot.height=158;mascot.decoding='async';launcher.append(mascot);launcher.setAttribute('aria-label',t.open);launcher.setAttribute('aria-controls','vb-help-panel');launcher.setAttribute('aria-expanded','false');
const greeting=n('div','vb-help-greeting');greeting.hidden=true;greeting.append(button(t.extended.greeting,'vb-help-greet-text',()=>toggle(true)),button('×','vb-help-dismiss',()=>{greeting.hidden=true;clearInterval(greetingTimer);},));greeting.lastChild.setAttribute('aria-label',t.dismiss);
const panel=n('section','vb-help-panel');panel.id='vb-help-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-labelledby','vb-help-title');
const head=n('header','vb-help-head'),identity=n('div','vb-help-identity'),title=n('div','');const h=n('strong','','Vinbot');h.id='vb-help-title';title.append(h,n('span','',t.status));identity.append(icon(),title);const close=button('×','vb-help-close',()=>toggle(false));close.setAttribute('aria-label',t.close);head.append(identity,close);
const log=n('div','vb-help-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions text');log.tabIndex=0;
const quick=n('div','vb-help-quick');quick.setAttribute('role','group');quick.setAttribute('aria-label',t.intro);const form=n('form','vb-help-form');const input=n('input','');input.type='search';input.maxLength=300;input.autocomplete='off';input.placeholder=t.placeholder;input.setAttribute('aria-label',t.placeholder);const send=n('button','vb-help-send','↑');send.type='submit';send.setAttribute('aria-label',t.send);form.append(input,send);
const footer=n('div','vb-help-footer');footer.append(n('p','',t.privacy),button(t.reset,'vb-help-reset',reset));
panel.append(head,log,quick,form,footer);const dock=n('div','vb-help-dock');dock.append(greeting,launcher);root.append(panel,dock);document.body.append(root);
let cataloguePromise=null,sequence=0,opened=false,greeted=false,pending=false,context=null,greetingTimer=null;
function catalogue(){if(!cataloguePromise)cataloguePromise=Promise.all([fetch('/content/guide.json').then(r=>r.ok?r.json():null).catch(()=>null),fetch('/content/affiliates.json').then(r=>r.ok?r.json():null).catch(()=>null),fetch('/content/reviews.json').then(r=>r.ok?r.json():null).catch(()=>null)]).then(([guides,aff,reviews])=>({guides,aff,reviews}));return cataloguePromise;}
function toggle(open){panel.hidden=!open;root.classList.toggle('vb-helper-open',open);clearInterval(greetingTimer);launcher.setAttribute('aria-expanded',String(open));launcher.setAttribute('aria-label',open?t.close:t.open);greeting.hidden=true;if(open){opened=true;catalogue();input.focus({preventScroll:true});}else launcher.focus({preventScroll:true});}
document.querySelectorAll('[data-open-vinbot]').forEach(b=>b.addEventListener('click',()=>{if(!root.classList.contains('vb-helper-blocked'))toggle(true);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){toggle(false);}});
function add(text,kind='bot',links=[]){const msg=n('div','vb-help-msg '+kind);msg.append(n('p','',text));if(links.length){const actions=n('div','vb-help-links');for(const [label,href,primary] of links){const a=n('a',primary?'primary':'',label);a.href=href;if(href===trial)a.dataset.conversionSource='helper';actions.append(a);}msg.append(actions);}log.append(msg);while(log.children.length>24)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;return msg;}
function reset(){sequence++;context=null;pending=false;send.disabled=false;log.replaceChildren();input.value='';quick.hidden=false;root.classList.remove('vb-help-conversation');const welcome=n('div','vb-help-welcome'),pic=document.createElement('img');pic.src='/assets/vinbot/mascota/vinbot-hero-salutacio.webp';pic.alt='';pic.width=70;pic.height=86;const text=n('div','');text.append(n('strong','',t.hello),n('p','',t.intro));welcome.append(pic,text);log.append(welcome);}
reset();
const topics=[['trial',t.trial],['plans',t.plans],['start',t.start],['aff',t.aff],['support',t.support]];
const topicIcons={trial:'↗',plans:'€',start:'▶',aff:'%',support:'?'};for(const [id,label] of topics){const b=button('','vb-help-topic',()=>answer(label,id));b.append(n('span','vb-help-topic-icon',topicIcons[id]),n('span','',label),n('span','vb-help-topic-arrow','›'));quick.append(b);}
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

const ext=t.extended;
const tokens=s=>normalize(s).split(' ').filter(Boolean);
const has=(q,k)=>tokens(ext[k]).some(w=>q.includes(w));
const planId=q=>q.includes('enterprise')?'enterprise':q.includes('pro')?'pro':q.some(x=>['basic','basico','basique'].includes(x))?'basic':null;
const linkTo=slug=>[[gl!==lang?t.english:t.guide,guideUrl(slug)],[t.library,guideUrl()]];
const planLinks=[[t.choose,home+'#plan-match'],[t.go,trial,true]];
const ctx=(result,memory)=>result?[result[0],result[1],memory]:null;
function articleReply(slug,c,mode='summary'){
 const article=c.guides?.articles?.find(a=>a.slug===slug&&a.status==='published'),x=article?.locales?.[gl];if(!x?.title||!x.summary)return null;
 const feature=data.catalogue[lang]?.product.find(x=>x.slug===slug);
 let text=feature?feature.title+'\n'+feature.description:x.title+'\n'+x.summary;
 if(!feature&&gl!==lang)text=t.english+'\n'+text;
 if(feature?.plan)text+='\n'+ext.included+': '+feature.plan;
 if(mode==='steps'||mode==='example'){
  const steps=x.steps||[],selected=mode==='example'?steps.filter(s=>/exemple|ejemplo|example/i.test(s.title)):steps;
  if(!selected.length)return null;
  text+='\n\n'+(gl!==lang?t.english+'\n':'')+(mode==='example'?ext.example:ext.steps)+':\n'+selected.map((s,i)=>(mode==='steps'?String(i+1)+'. ':'')+s.title+' — '+s.body).join('\n\n');
  if(x.notice?.text)text+='\n\n'+x.notice.text;
 }
 return [text,linkTo(slug),{kind:'guide',slug}];
}
function planReply(id,mode){
 const p=data.plans[lang].find(x=>x.id===id),price=window.VinbotPrices?.[id];if(!p)return null;
 const fmt=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'});let text=p.name+' — '+p.description;
 if(price)text+='\n'+fmt.format(price.monthly/100)+t.month+'\n'+fmt.format(price.annual/100)+t.year;
 if(mode==='features')text+='\n\n'+p.features.map(x=>'• '+x.label+(x.comingSoon?' ('+data.catalogue[lang].comingSoon+')':'')).join('\n');
 return [text,planLinks,{kind:'plan',id}];
}
function affiliateReply(c,q){
 const a=c.aff?.locales?.[lang];if(!a)return null;
 const text=has(q,'paymentWords')?a.questions[4]?.[1]:has(q,'codeWords')?a.steps.slice(0,2).map(s=>s.join(' — ')).join('\n\n'):has(q,'durationWords')?a.questions[2]?.[1]:a.questions[1]?.[1]+' '+a.questions[2]?.[1];
 return [text||t.fallback,[[t.more,affiliate,true],[t.support,mail]],{kind:'aff'}];
}
function legalReply(section){
 const legal=window.VinbotLegalData,ll=legal?.[lang]?lang:'en',s=legal?.[ll]?.sections?.[section];if(!s)return null;
 return [ext.draft+'\n\n'+(ll!==lang?ext.englishText+'\n':'')+s[0]+'\n'+s.slice(1).join('\n\n'),[[ext.source,'/legal/?section='+section+'&lang='+ll],[t.support,mail]],{kind:'legal',section}];
}
function reviewReply(c){
 const rows=(c.reviews?.reviews||[]).filter(r=>r.confirmed===true&&r.published===true&&typeof(r.locales?.[lang]||r.text)==='string');if(!rows.length)return null;
 return [ext.reviews+'\n\n'+rows.slice(0,3).map(r=>r.name+': “'+(r.locales?.[lang]||r.text)+'”').join('\n\n'),[[ext.reviews,home+'#resenas']],{kind:'reviews'}];
}
function resolveQuestion(question,c,id,previous){
 if(id==='aff')return affiliateReply(c,[]);
 if(id==='start')return articleReply('empezar-con-vinbot',c,'steps')||ctx(direct(id,c),{kind:id});
 if(id)return ctx(direct(id,c),{kind:id});
 const q=tokens(question),pid=planId(q),mode=has(q,'exampleWords')?'example':has(q,'stepWords')?'steps':'summary';
 if(has(q,'blockWords')||q.some(k=>/^(bloqu|block|bann|shadowban|sperr|restric)/.test(k)))return ctx(direct('independent',c),{kind:'safety'});
 const section=has(q,'privacyWords')?'privacy':has(q,'cookieWords')?'cookies':has(q,'termsWords')?'terms':has(q,'securityWords')?'security':null;
 if(section)return legalReply(section);
 if(has(q,'reviewWords'))return reviewReply(c);
 const affKeys=words(t.keywords[3]).filter(k=>!['codigo','codi','code','codes'].includes(k));
 if(affKeys.some(k=>q.includes(k))||previous?.kind==='aff'&&(has(q,'paymentWords')||has(q,'codeWords')||has(q,'durationWords')))return affiliateReply(c,q);
 const existing=findAnswer(question,c);
 const guideLink=existing?.[1]?.find(x=>x[1]?.startsWith('/guide/?category='));
 const slug=guideLink?.[1].match(/category=([^&]+)/)?.[1];
 // A specific feature takes precedence over a mention of its plan.
 if(slug&&slug!=='empezar-con-vinbot'&&!pid)return articleReply(decodeURIComponent(slug),c,mode)||existing;
 if(pid)return planReply(pid,has(q,'priceWords')&&!has(q,'featureWords')?'price':'features');
 if(previous?.kind==='plan'&&(has(q,'priceWords')||has(q,'featureWords')))return planReply(previous.id,has(q,'priceWords')?'price':'features');
 if(previous?.kind==='guide'&&mode!=='summary'&&(!slug||slug==='empezar-con-vinbot'))return articleReply(previous.slug,c,mode);
 if(slug)return articleReply(decodeURIComponent(slug),c,mode)||existing;
 if(previous?.kind==='plans'&&has(q,'priceWords'))return ctx(direct('plans',c),{kind:'plans'});
 if(existing)return ctx(existing,{kind:existing[1]?.some(x=>x[1]===home+'#plan-match')?'plans':existing[1]?.some(x=>x[1]===affiliate)?'aff':'other'});
 // Search all published guides, including their steps, using distinctive terms.
 // Never select a guide based on a single incidental body-word match.
 const query=words(question).filter(x=>!['configurar','activar','exemple','ejemplo','example','passos','pasos','steps','instruccions','instructions','anuncis','anuncios','listings'].includes(x));
 if(query.length>=2){
  const ranked=(c.guides?.articles||[]).filter(a=>a.status==='published'&&a.locales?.[gl]?.title).map(a=>{const x=a.locales[gl],title=words(x.title+' '+x.summary),body=words((x.steps||[]).map(s=>s.title+' '+s.body).join(' '));const matched=query.filter(k=>title.includes(k)||body.includes(k));return {slug:a.slug,score:matched.length>=2?matched.length+query.filter(k=>title.includes(k)).length*3:0};}).sort((a,b)=>b.score-a.score);
  if(ranked[0]?.score>=5&&ranked[0].score>(ranked[1]?.score||0))return articleReply(ranked[0].slug,c,mode);
 }
 return null;
}

async function answer(text,id){const question=String(text||'').trim();if(!question||pending)return;quick.hidden=true;root.classList.add('vb-help-conversation');pending=true;send.disabled=true;const token=++sequence;add(question,'user');input.value='';const c=await catalogue();if(token!==sequence)return;pending=false;send.disabled=false;const result=resolveQuestion(question,c,id,context);context=result?.[2]||null;add(result?.[0]||t.fallback,'bot',result?.[1]||supportLinks);}
form.addEventListener('submit',e=>{e.preventDefault();answer(input.value);});
function syncOverlay(){const banner=document.querySelector('.cookie-banner');const blocked=!!banner&&!banner.hidden;root.classList.toggle('vb-helper-blocked',blocked);if(!blocked&&!greeted&&!opened)setTimeout(showGreeting,4500);if(blocked&& !panel.hidden){panel.hidden=true;root.classList.remove('vb-helper-open');launcher.setAttribute('aria-expanded','false');launcher.setAttribute('aria-label',t.open);}}
const observer=new MutationObserver(syncOverlay);const banner=document.querySelector('.cookie-banner');if(banner)observer.observe(banner,{attributes:true,attributeFilter:['hidden']});syncOverlay();
function showGreeting(){if(opened||greeted||root.classList.contains('vb-helper-blocked'))return;greeted=true;greeting.hidden=false;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let i=0;const messages=[ext.greeting,ext.recommend,ext.discover];greetingTimer=setInterval(()=>{if(greeting.hidden||++i>=messages.length){clearInterval(greetingTimer);return;}greeting.firstChild.textContent=messages[i];},9000);}}setTimeout(showGreeting,4500);
})();
