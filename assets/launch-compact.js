/* Vinbot compact launch catalogue. First-party assets only. */
(()=> {
  'use strict';
  const lang = ['es','ca','en','fr'].includes(document.documentElement.lang) ? document.documentElement.lang : 'es';
  const labels = {
    es:{features:'Funcionalidades',start:'Primeros pasos',all:'Ver todas las guías',trial:'Probar 3 días gratis',note:'Vídeo en español',guides:'Guías de Vinbot'},
    ca:{features:'Funcionalitats',start:'Primers passos',all:'Veure totes les guies',trial:'Prova 3 dies gratis',note:'Vídeo en castellà',guides:'Guies de Vinbot'},
    en:{features:'Features',start:'Getting started',all:'Browse all guides',trial:'Try 3 days free',note:'Video in Spanish',guides:'Vinbot guides'},
    fr:{features:'Fonctionnalités',start:'Premiers pas',all:'Voir tous les guides',trial:'Essayer 3 jours gratuitement',note:'Vidéo en espagnol',guides:'Guides Vinbot'}
  }[lang];
  const groups=['ventas-automatizacion','anuncios-inventario','chats-envios','gestion-negocio','control-privacidad'];
  const element=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
  const linkTo=slug=>'/guide/?category='+encodeURIComponent(slug)+'&lang='+lang;
  const normalise=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
  const unwanted=/^(todo lo que puedes hacer con vinbot|tot el que pots fer amb vinbot|everything you can do with vinbot|tout ce que vous pouvez faire avec vinbot|cada funcion a traves de la interfaz real|cada funcio a traves de la interficie real|every feature through the real interface|each feature through the real interface|chaque fonctionnalite a travers l.interface reelle)/;
  function cleanShowcases(){
    document.querySelectorAll('#feature-showcases,.feature-showcases,.feature-showcase-section,#feature-showcase,.feature-showcase,.feature-showcase-grid').forEach(e=>{if(!e.querySelector('#product-groups')&&!e.closest('#product-groups'))e.remove();});
    document.querySelectorAll('main h1,main h2,main h3').forEach(h=>{
      if(!unwanted.test(normalise(h.textContent)))return;
      const section=h.closest('section');
      if(section && !section.querySelector('#product-groups') && !section.matches('#funcionalidades') && !section.closest('#product-groups')) section.remove();
      else {const heading=h.closest('.section-heading');if(heading&&!heading.querySelector('#product-groups'))heading.remove();else h.remove();}
    });
    document.querySelectorAll('#product-title,#product-description,#product-jump').forEach(e=>{e.hidden=true;});
  }
  function compactFeatures(){
    const root=document.querySelector('#product-groups');if(!root)return;
    for(const card of root.querySelectorAll('a.product-feature')){
      if(card.classList.contains('launch-tile'))continue;
      const title=card.querySelector('h3,h4'),symbol=card.querySelector('.product-symbol');
      if(!title)continue;
      const name=title.textContent.trim();
      card.classList.add('launch-tile');
      card.setAttribute('aria-label',name);
      const text=element('span','launch-tile-name',name);
      card.replaceChildren(...(symbol?[symbol,text]:[text]));
    }
    root.querySelectorAll('.feature-count,.product-index,.product-preview').forEach(e=>{e.hidden=true;});
  }
  let guideData=null;
  function renderDirectory(){
    const root=document.querySelector('#guide-grid');if(!root||!guideData||root.querySelector('.launch-guide-group'))return;
    const valid=guideData.articles.filter(a=>a.status==='published'&&a.locales?.[lang]?.title&&a.locales[lang].steps?.length);
    const groupNames=new Map(guideData.categories.map(c=>[c.id,c.locales[lang].title]));
    const all=valid.filter(a=>!groups.includes(a.category));
    const buckets=[{title:labels.start,items:all},...groups.map(id=>({title:groupNames.get(id),items:valid.filter(a=>a.category===id)}))];
    const blocks=buckets.filter(b=>b.items.length).map(b=>{
      const section=element('section','launch-guide-group');
      section.append(element('h3','launch-guide-heading',b.title));
      const list=element('ul','launch-guide-list');
      b.items.forEach(a=>{const li=element('li'),link=element('a','launch-guide-title',a.locales[lang].title);link.href=linkTo(a.slug);const arrow=element('span','launch-guide-arrow','›');arrow.setAttribute('aria-hidden','true');link.append(arrow);li.append(link);list.append(li);});
      section.append(list);return section;
    });
    const allLink=element('a','launch-all-guides',labels.all+' →');allLink.href='/guide/?lang='+lang;
    root.replaceChildren(...blocks,allLink);
  }
  function media(){
    const logo='/assets/vinbot/brand/image-1797092650584.jpg';
    fetch(logo,{method:'HEAD'}).then(r=>{if(!r.ok||!/^image\//i.test(r.headers.get('content-type')||''))return;document.querySelectorAll('.brand img,.guide-brand img,.legal-brand img,.hero-demo-brand img').forEach(img=>{img.src=logo;});document.querySelectorAll('link[rel="icon"]').forEach(x=>{x.href=logo;x.type='image/jpeg';});}).catch(()=>{});
    const v=document.querySelector('#presentacion video');if(!v)return;
    const section=document.querySelector('#presentacion');const note=element('p','launch-video-language');note.hidden=true;v.insertAdjacentElement('afterend',note);
    const sync=()=>{const src=v.getAttribute('src')||v.currentSrc||'';note.hidden=v.hidden||lang==='es'||!src.includes('vinbot-es.mp4');note.textContent=labels.note;};
    new MutationObserver(sync).observe(v,{attributes:true,attributeFilter:['src','hidden']});sync();
  }
  const main=document.querySelector('#product-groups');
  if(main){
    cleanShowcases();compactFeatures();
    const root=document.querySelector('#guide-grid');
    const observer=new MutationObserver(()=>{cleanShowcases();compactFeatures();renderDirectory();});
    observer.observe(main,{childList:true,subtree:true});
    if(root)observer.observe(root,{childList:true,subtree:true});
    fetch('/content/guide.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('guide');return r.json();}).then(data=>{guideData=data;renderDirectory();}).catch(()=>{});
    document.querySelectorAll('.nav-links a[href="#funcionalidades"]').forEach(a=>{a.textContent=labels.features;});
  }
  media();
})();
