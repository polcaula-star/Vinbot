const supportedLocales = ['es', 'ca', 'en', 'fr'];
const languageNames = { es: 'Español', ca: 'Català', en: 'English', fr: 'Français' };
const params = new URLSearchParams(window.location.search);
const requestedLocale = params.get('lang');
const locale = supportedLocales.includes(requestedLocale) ? requestedLocale : 'es';
const routeSlug = window.location.pathname.replace(new RegExp("^/(?:guia|guide)/?"), "").split("/")[0];
const slug = params.get("category") || routeSlug;
// Query-based links work even on static hosts without a /guia/:slug rewrite.
const guideUrl = category => `/guide/?${category ? `category=${encodeURIComponent(category)}&` : ""}lang=${locale}`;
const page = document.querySelector('#guide-app');

function isCompleteTranslation(article, localeCode) {
  const copy = article.locales?.[localeCode];
  return article.status === 'published'
    && typeof copy?.title === 'string' && copy.title.trim()
    && typeof copy?.summary === 'string' && copy.summary.trim()
    && typeof copy?.introduction === 'string' && copy.introduction.trim()
    && Array.isArray(copy.steps) && copy.steps.length > 0
    && copy.steps.every(step => typeof step.title === 'string' && step.title.trim()
      && typeof step.body === 'string' && step.body.trim());
}

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function text(copy, key) {
  return copy[key] || '';
}

function screenshotButton(image, copy) {
  const button = make('button', 'article-screenshot-button');
  button.type = 'button';
  button.dataset.guideScreenshot = '';
  button.setAttribute('aria-label', `${text(copy, 'zoom_screenshot')}: ${image.alt}`);
  const img = document.createElement('img');
  img.src = image.src;
  img.alt = image.alt;
  img.loading = 'lazy';
  button.append(img);
  return button;
}

function nativeVideoUrl(source) {
  try {
    if(typeof source!=='string'||!source.trim())return null;
    const u=new URL(source,location.origin);
    if(u.username||u.password||!u.pathname.toLowerCase().endsWith('.mp4'))return null;
    return u.origin===location.origin||(u.protocol==='https:'&&u.hostname==='videos.vinbot.app'&&!u.port)?u.href:null;
  } catch { return null; }
}

function tutorialSource(article) {
  return nativeVideoUrl(window.vinbotMedia?.tutorials?.[article.slug]?.[locale]);
}

function createVideoSlot(article, title, copy, { hero = false } = {}) {
  const slot = make(hero ? 'figure' : 'section', hero
    ? 'article-figure article-video-slot article-hero-video'
    : 'article-video-slot');
  if (!hero) slot.append(make('h2', '', text(copy, 'video_heading')));
  const tutorial=tutorialSource(article);
  if(tutorial){
    slot.id='guide-video';
    const media=make('div','docs-video-media');
    const video=document.createElement('video');
    video.controls=true;video.playsInline=true;video.preload='none';video.lang=locale;
    video.setAttribute('aria-label', title);
    video.src=tutorial;
    video.addEventListener('error',()=>{
      media.replaceChildren(make('p','docs-video-error',copy.presentation_clip_error||copy.video_upcoming));
      const fallback=createPresentationClip(article,copy);
      if(fallback)slot.append(fallback);
    },{once:true});
    media.append(video);slot.append(media);return slot;
  }
  const videoUrlForLocale = article.video_url_by_locale?.[locale] || article.video_url;
  if (videoUrlForLocale) {
    let videoUrl;
    try {
      const parsedUrl = new URL(videoUrlForLocale);
      if (parsedUrl.protocol !== 'https:' || !['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com'].includes(parsedUrl.hostname)) {
        throw new Error('Unsupported video host');
      }
      videoUrl = parsedUrl.href;
    } catch (error) {
      console.error('Vinbot guide video URL must use a supported HTTPS video host.', error);
    }
    if (videoUrl) {
      const frame = document.createElement('iframe');
      // Do not contact a third party before the user explicitly chooses to load this video.
      const consent = make('button', 'video-consent', ({es:'Cargar vídeo externo (YouTube/Vimeo)',ca:'Carrega el vídeo extern (YouTube/Vimeo)',en:'Load external video (YouTube/Vimeo)',fr:'Charger la vidéo externe (YouTube/Vimeo)'})[locale] || 'Load external video');
      consent.type = 'button';
      const notice = make('p', 'video-privacy-notice', ({es:'Al cargarlo, el proveedor externo recibirá datos de conexión y podrá utilizar cookies.',ca:'En carregar-lo, el proveïdor extern rebrà dades de connexió i podrà utilitzar galetes.',en:'Loading this sends connection data to the external provider, which may use cookies.',fr:'Le chargement transmet des données de connexion au fournisseur, qui peut utiliser des cookies.'})[locale]);
      slot.append(notice, consent);
      const originalLabel=consent.textContent;let loaded=false;
      const removeVideo=()=>{frame.removeAttribute('src');frame.remove();loaded=false;consent.textContent=originalLabel;notice.hidden=false;};
      consent.addEventListener('click', () => { if(loaded){removeVideo();return;} frame.src = videoUrl.replace('www.youtube.com/embed/', 'www.youtube-nocookie.com/embed/'); slot.insertBefore(frame, consent); loaded=true;notice.hidden=true;consent.textContent=({es:'Retirar permiso y ocultar vídeo',ca:'Retira el permís i amaga el vídeo',en:'Withdraw permission and hide video',fr:'Retirer l’autorisation et masquer la vidéo'})[locale]; });
      document.addEventListener('vinbot:withdraw-media',removeVideo);
      frame.title = `${text(copy, 'video_accessible_title')}: ${title}`;
      frame.loading = hero ? 'eager' : 'lazy';
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      // Frame is inserted only after the video-specific consent click.
      const youtubeVideo = videoUrl.match(/^https:\/\/www\.youtube\.com\/embed\/([A-Za-z0-9_-]+)$/);
      if (youtubeVideo) {
        const youtubeLink = make('a', 'article-video-youtube-link', text(copy, 'video_youtube_link'));
        youtubeLink.href = `https://www.youtube.com/watch?v=${youtubeVideo[1]}`;
        youtubeLink.target = '_blank';
        youtubeLink.rel = 'noopener noreferrer';
        slot.append(youtubeLink);
      }
      return slot;
    }
  }
  slot.append(make('p', '', text(copy, 'video_upcoming')));
  return slot;
}

function wireScreenshotDialog() {
  const dialog = document.querySelector('#guide-screenshot-dialog');
  const image = dialog?.querySelector('img');
  if (!dialog || !image) return;
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-guide-screenshot]');
    if (!trigger) return;
    const source = trigger.querySelector('img');
    if (!source) return;
    image.src = source.src;
    image.alt = source.alt;
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function categoryFor(guide, article) {
  return guide.categories.find(category => category.id === article.category);
}

function articleLink(article, copy) {
  const link = document.createElement('a');
  link.className = 'guide-article-card';
  link.href = guideUrl(article.slug);
  const category = categoryFor(window.guideData, article);
  const categoryName = category?.locales?.[locale]?.title || '';
  const label = make('span', 'card-category', categoryName);
  if (category?.icon) {
    const icon = document.createElement('i');
    icon.setAttribute('data-lucide', category.icon);
    icon.setAttribute('aria-hidden', 'true');
    label.prepend(icon);
  }
  const title = make('h3', '', article.locales[locale].title);
  const summary = make('p', '', article.locales[locale].summary);
  const arrow = document.createElement('i');
  arrow.className = 'card-arrow';
  arrow.setAttribute('data-lucide', 'arrow-right');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(label, title, summary, arrow);
  return link;
}

function renderHeaderAndFooter(copy, home) {
  document.documentElement.lang = locale;
  document.title = home?.page_title || '';
  document.querySelector('meta[name="description"]')?.setAttribute('content', home?.description || '');
  document.querySelectorAll('[data-copy]').forEach(element => {
    const value = copy[element.dataset.copy];
    element.textContent = typeof value === 'string' ? value : '';
  });
  const brand = document.querySelector('.guide-brand');
  if (brand) brand.href = `/?lang=${locale}`;
  const footerHome = document.querySelector('.guide-footer a');
  if (footerHome) footerHome.href = `/?lang=${locale}`;
  const access = document.querySelector('.access-button');
  if (access) access.href = 'https://start.vinbot.app/';
  const trigger = document.querySelector('.language-trigger');
  if (trigger) trigger.setAttribute('aria-label', copy.language_switch);
  const screenshotClose = document.querySelector('.guide-screenshot-close');
  if (screenshotClose) {
    screenshotClose.textContent = text(copy, 'close_screenshot');
    screenshotClose.setAttribute('aria-label', text(copy, 'close_screenshot'));
  }
  document.querySelector('.guide-screenshot-dialog')?.setAttribute('aria-label', text(copy, 'zoom_screenshot'));
  document.querySelector('[data-current-language]').textContent = languageNames[locale];
  document.querySelector('[data-current-flag]').src = `/assets/flags/${locale}.svg`;
  document.querySelectorAll('.language-menu [data-locale]').forEach(option => {
    const selected = option.dataset.locale === locale;
    option.setAttribute('aria-checked', String(selected));
    option.classList.toggle('is-active', selected);
  });
}

function docsIcon(name){const i=document.createElement('i');i.setAttribute('data-lucide',name);i.setAttribute('aria-hidden','true');return i;}
function docsArticles(guide){return guide.documentation.groups.flatMap(group=>group.slugs.map(id=>guide.articles.find(a=>a.slug===id)).filter(a=>a&&isCompleteTranslation(a,locale)));}
function mountDocumentation(guide,copy,current){
  const cfg=guide.documentation,t=cfg.labels[locale],articles=docsArticles(guide);
  const original=Array.from(page.children);const article=page.querySelector('.article-page');const toc=article?.querySelector('.article-toc');
  const shell=make('div','docs-layout');
  const sidebar=make('aside','docs-sidebar');sidebar.id='docs-sidebar';
  const toggle=make('button','docs-mobile-toggle');toggle.type='button';toggle.setAttribute('aria-controls','docs-sidebar');toggle.setAttribute('aria-expanded','false');toggle.append(docsIcon('menu'),make('span','',t.menu),docsIcon('chevron-down'));
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));sidebar.classList.toggle('is-open',open);});
  const searchLabel=make('label','docs-search-label',t.search);searchLabel.htmlFor='docs-search';
  const searchWrap=make('div','docs-search-wrap');const search=document.createElement('input');search.id='docs-search';search.type='search';search.placeholder=t.search;search.autocomplete='off';searchWrap.append(docsIcon('search'),search);const key=make('kbd','docs-search-key','/');searchWrap.append(key);document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&!document.activeElement?.isContentEditable){e.preventDefault();if(!sidebar.classList.contains('is-open')){sidebar.classList.add('is-open');toggle.setAttribute('aria-expanded','true');}search.focus();}});
  const nav=make('nav','docs-nav');nav.setAttribute('aria-label',t.menu);
  const home=make('a','docs-home-link',t.home);home.href='/?lang='+locale;home.prepend(docsIcon('arrow-left'));
  const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase(locale);
  const renderNav=()=>{
    const query=normalize(search.value.trim());nav.replaceChildren();let matches=0;
    for(const group of cfg.groups){
      const ids=group.slugs.map(id=>articles.find(a=>a.slug===id)).filter(Boolean);
      const filtered=ids.filter(a=>!query||normalize([a.locales[locale].title,a.locales[locale].summary,group.titles[locale]].join(' ')).includes(query));
      if(!filtered.length)continue;matches+=filtered.length;
      const section=make('section','docs-nav-group');const title=make('h2','',group.titles[locale]);title.prepend(docsIcon(group.icon||'package'));section.append(title);const ul=make('ul','');
      for(const a of filtered){const li=make('li',''),link=make('a','docs-nav-link',a.locales[locale].title);link.href=guideUrl(a.slug);if(current===a.slug)link.setAttribute('aria-current','page');li.append(link);ul.append(li);}
      section.append(ul);nav.append(section);
    }
    if(!matches)nav.append(make('p','docs-no-results',t.nothing));
  };
  search.addEventListener('input',renderNav);
  search.addEventListener('keydown',e=>{if(e.key==='Escape'){search.value='';renderNav();}});
  sidebar.append(searchLabel,searchWrap,nav,home);renderNav();
  const content=make('div','docs-content');for(const node of original)content.append(node);
  shell.append(sidebar,content);
  if(toc){const right=make('aside','docs-page-index');right.append(toc);shell.append(right);}
  else shell.classList.add('docs-no-index');
  page.replaceChildren(toggle,shell);page.classList.add('docs-shell');
  const active=nav.querySelector('[aria-current="page"]');
  if(active){const top=active.offsetTop,base=sidebar.offsetTop;if(top-base>sidebar.clientHeight-100)sidebar.scrollTop=Math.max(0,top-base-160);}
  if(toc&&'IntersectionObserver' in window){
    const links=Array.from(toc.querySelectorAll('a[href^="#"]'));const sections=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){for(const link of links){if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}}},{rootMargin:'-100px 0px -65% 0px'});
    sections.forEach(section=>observer.observe(section));
  }
  window.lucide?.createIcons();
}

function renderGuideHome(guide, copy) {
  const first=guide.articles.find(a=>a.slug==='empezar-con-vinbot'&&isCompleteTranslation(a,locale));
  if(first){renderArticle(guide,first,copy);return;}
  renderNotFound(copy);
}

function renderGuideCategory(guide, category, copy) {
  page.replaceChildren();
  const categoryCopy = category.locales[locale];
  document.title = `${categoryCopy.title} | ${copy.guide_label}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', categoryCopy.description);
  const wrapper = make('section', 'guide-category-page');
  const breadcrumb = make('nav', 'breadcrumbs');
  breadcrumb.setAttribute('aria-label', copy.breadcrumb_guide);
  const homeLink = make('a', '', copy.breadcrumb_guide);
  homeLink.href = guideUrl('');
  const separator = document.createElement('i');
  separator.setAttribute('data-lucide', 'chevron-right');
  separator.setAttribute('aria-hidden', 'true');
  breadcrumb.append(homeLink, separator, make('span', '', categoryCopy.title));

  const heading = make('header', 'guide-category-heading');
  const backLink = make('a', 'guide-back-link', copy.back_label);
  backLink.href = guideUrl('');
  heading.append(backLink, make('h1', '', categoryCopy.title), make('p', '', categoryCopy.description));

  const published = guide.articles.filter(article => article.category === category.id && isCompleteTranslation(article, locale));
  wrapper.append(breadcrumb, heading);
  if (published.length) {
    const articleList = make('div', 'guide-article-list');
    published.forEach(article => articleList.append(articleLink(article, copy)));
    wrapper.append(articleList);
  } else {
    const empty = make('div', 'guide-preparing');
    const icon = document.createElement('i');
    icon.setAttribute('data-lucide', 'notebook-pen');
    icon.setAttribute('aria-hidden', 'true');
    empty.append(icon, make('h2', '', text(copy, 'empty_category')));
    wrapper.append(empty);
  }
  page.append(wrapper);
  mountDocumentation(guide,copy,category.id);
}

function renderNotFound(copy) {
  page.replaceChildren();
  document.title = `${copy.not_found_title} | ${copy.guide_label}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', copy.not_found_text);
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex,follow';
  document.head.append(robots);
  const section = make('section', 'not-found');
  section.append(make('h1', '', text(copy, 'not_found_title')));
  section.append(make('p', '', text(copy, 'not_found_text')));
  const link = make('a', '', text(copy, 'back_label'));
  link.href = guideUrl('');
  section.append(link);
  page.append(section);
}

function createPresentationClip(article,copy){
 const clip=article.presentation_clip;if(!clip||clip.locale!=='es'||!Number.isFinite(clip.start)||!Number.isFinite(clip.end)||clip.end<=clip.start)return null;
 const t=window.guideData.documentation.visual[locale],wrap=make('section','article-video-slot article-presentation-clip docs-video-card');
 const fmt=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
 const head=make('div','docs-video-head');const title=make('h2','',copy.presentation_clip_heading);title.prepend(docsIcon('film'));head.append(title,make('span','clip-time',fmt(clip.start)+' – '+fmt(clip.end)));wrap.append(head);
 const media=make('div','docs-video-media');const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',copy.presentation_clip_heading);video.lang='es';const local='/assets/vinbot/presentation/vinbot-es.mp4';const source=nativeVideoUrl(window.vinbotMedia?.videos?.es?.src)||new URL(local,location.origin).href;const fragment=u=>u.split('#')[0]+'#t='+clip.start+','+clip.end;video.src=fragment(source);
 const overlay=make('button','docs-video-play');overlay.type='button';overlay.setAttribute('aria-label',copy.presentation_clip_play);overlay.append(make('span','docs-play-triangle','▶'),make('span','docs-play-caption',t.play));
 let ready=false;
 video.addEventListener('loadedmetadata',()=>{if(!ready){ready=true;try{video.currentTime=clip.start;}catch{}}});
 video.addEventListener('play',()=>{overlay.hidden=true;if(video.currentTime>=clip.end||video.currentTime<clip.start-.2)video.currentTime=clip.start;});
 video.addEventListener('timeupdate',()=>{if(video.currentTime>=clip.end&&!video.paused){video.pause();}});
 let fallbackTried=source===new URL(local,location.origin).href;
 video.addEventListener('error',()=>{if(!fallbackTried){fallbackTried=true;ready=false;video.src=fragment(new URL(local,location.origin).href);return;}overlay.hidden=true;const error=make('p','docs-video-error',copy.presentation_clip_error);media.replaceChildren(error);});
 overlay.addEventListener('click',()=>{if(video.currentTime>=clip.end||video.currentTime<clip.start)video.currentTime=clip.start;video.play().catch(()=>{overlay.hidden=true;});});
 media.append(video,overlay);wrap.append(media,make('p','video-privacy-notice',copy.presentation_clip_caption));return wrap;
}

function docsVisualExample(article,guide){
 const e=article.visual_example;if(!e)return null;const t=guide.documentation.visual[locale],section=make('section','docs-example');section.id='guide-example';
 const header=make('div','docs-example-head');header.append(docsIcon('calculator'),make('h2','',t.example));section.append(header);
 const grid=make('div','docs-metric-grid '+(e.type==='neg'?'is-negotiation':''));
 const format=(value,percent)=>new Intl.NumberFormat(locale,{style:percent?'percent':'currency',...(percent?{maximumFractionDigits:1}:{currency:'EUR',maximumFractionDigits:2})}).format(percent?value/100:value);
 e.values.forEach((value,i)=>{const card=make('div','docs-metric');if(i===e.values.length-1||e.type==='accounting'&&i===2)card.classList.add('is-result');card.append(make('span','docs-metric-label',t[e.type][i]),make('strong','docs-metric-value',format(value,(e.type==='lot'&&i===3)||(e.type==='accounting'&&i===3)||(e.type==='goal'&&i===2))));grid.append(card);});
 section.append(grid);
 if(e.type==='goal'){const bar=make('div','docs-progress');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',t.goal[2]);bar.setAttribute('aria-valuenow',String(Math.round(e.values[2])));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');const fill=make('span','');fill.style.width=Math.max(0,Math.min(100,e.values[2]))+'%';bar.append(fill);section.append(bar);}
 section.append(make('p','docs-example-note',t.notice));return section;
}
function docsMediaHeader(article,guide,copy){
 const t=guide.documentation.visual[locale],group=guide.documentation.groups.find(x=>x.slugs.includes(article.slug));
 const header=make('div','docs-article-meta');const icon=make('span','docs-article-icon');icon.append(docsIcon(group?.icon||'package'));
 const category=make('span','docs-article-group',group?.titles[locale]||'');header.append(icon,category);
 const steps=make('span','docs-meta-item');steps.append(docsIcon('list-checks'),document.createTextNode(article.locales[locale].steps.length+' '+t.steps.toLocaleLowerCase(locale)));header.append(steps);
 if(article.presentation_clip||tutorialSource(article)){const watch=make('a','docs-meta-video',t.watch);watch.href='#guide-video';watch.prepend(docsIcon('film'));header.append(watch);}
 return header;
}
function renderArticle(guide, article, copy) {
  const articleCopy = article.locales[locale];
  const category = categoryFor(guide, article);
  const categoryCopy = category.locales[locale];
  page.replaceChildren();
  document.title = `${articleCopy.title} | ${copy.guide_label}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', articleCopy.summary);
  const wrapper = make('article', 'article-page');

  const crumbs = make('nav', 'breadcrumbs');
  crumbs.setAttribute('aria-label', copy.breadcrumb_guide);
  const guideCrumb = make('a', '', copy.breadcrumb_guide);
  guideCrumb.href = guideUrl('');
  const separatorOne = document.createElement('i');
  separatorOne.setAttribute('data-lucide', 'chevron-right');
  separatorOne.setAttribute('aria-hidden', 'true');
  const categoryCrumb = make('a', '', categoryCopy.title);
  categoryCrumb.href = guideUrl(category.id);
  const separatorTwo = document.createElement('i');
  separatorTwo.setAttribute('data-lucide', 'chevron-right');
  separatorTwo.setAttribute('aria-hidden', 'true');
  const currentCrumb = make('span', '', articleCopy.title);
  crumbs.append(guideCrumb, separatorOne, categoryCrumb, separatorTwo, currentCrumb);

  const header = make('header', 'article-header');
  header.append(docsMediaHeader(article,guide,copy));
  header.append(make('h1', '', articleCopy.title));
  header.append(make('p', 'article-summary', articleCopy.summary));
  if (article.date) {
    const updated = make('p', 'article-updated', `${copy.updated_label}: ${article.date}`);
    header.append(updated);
  }
  if (article.reading_time_minutes) {
    header.append(make('p', 'article-reading-time', `${article.reading_time_minutes} ${copy.reading_time_suffix}`));
  }
  const nativeTutorial=tutorialSource(article);
  const hasVideo = Boolean(nativeTutorial || article.video_url_by_locale?.[locale] || article.video_url);
  const usesHeroVideo = article.slug === 'mensajes-automaticos-eventos' && hasVideo;
  wrapper.append(crumbs, header);
  if(article.slug==='empezar-con-vinbot'){const banner=make('div','docs-start-banner');const txt=make('div','');txt.append(make('strong','',articleCopy.summary));const link=make('a','access-button',guide.documentation.visual[locale].open);link.href='https://start.vinbot.app/';txt.append(link);const mascot=document.createElement('img');mascot.src='/assets/vinbot/mascota/vinbot-guia-configuracio.webp';mascot.alt='';mascot.width=160;mascot.height=160;banner.append(txt,mascot);wrapper.append(banner);}
  if (usesHeroVideo) wrapper.append(createVideoSlot(article, articleCopy.title, copy, { hero: true }));

  const columns = make('div', 'article-columns');
  const toc = make('nav', 'article-toc');
  toc.setAttribute('aria-label', copy.toc_heading);
  toc.append(make('h2', '', copy.toc_heading));
  const tocList = document.createElement('ol');
  const introductionItem = document.createElement('li');
  const introductionLink = make('a', '', copy.introduction_heading);
  introductionLink.href = '#guide-introduction';
  introductionItem.append(introductionLink);
  tocList.append(introductionItem);
  const body = make('div', 'article-body');
  const introduction = make('p', '', articleCopy.introduction);
  introduction.id = 'guide-introduction';
  body.append(introduction);
  if (hasVideo && !usesHeroVideo) body.append(createVideoSlot(article, articleCopy.title, copy));
  const clip = nativeTutorial?null:createPresentationClip(article, copy);
  if (clip) { clip.id='guide-video'; body.append(clip); }
  if(clip||nativeTutorial){const li=make('li','');const a=make('a','',guide.documentation.labels[locale].video);a.href='#guide-video';li.append(a);tocList.append(li);}
  const screenshots = [...(articleCopy.screenshots || [])];
  const localizedImage = article.image_by_locale?.[locale];
  if (localizedImage && articleCopy.image_alt) screenshots.unshift({ src: localizedImage, alt: articleCopy.image_alt });
  screenshots.filter(image => image?.src && image?.alt).forEach(image => {
    const figure = make('figure', 'article-figure');
    figure.append(screenshotButton(image, copy));
    if (image.caption) figure.append(make('figcaption', '', image.caption));
    body.append(figure);
  });
  articleCopy.steps.forEach((step, index) => {
    const id = `guide-step-${index + 1}`;
    const tocItem = document.createElement('li');
    const tocLink = make('a', '', step.title);
    tocLink.href = `#${id}`;
    tocItem.append(tocLink);
    tocList.append(tocItem);
    const section = make('section', 'article-step');
    section.id = id;
    const stepNumber=make('span','docs-step-number',String(index+1));stepNumber.setAttribute('aria-hidden','true');section.append(stepNumber,make('h2','',step.title));
    section.append(make('p', '', step.body));
    if(step.link?.href==='https://start.vinbot.app/'){const link=make('a','docs-step-link',step.link.label);link.href=step.link.href;link.append(docsIcon('arrow-up-right'));section.append(link);}
    if (step.screenshot?.src && step.screenshot?.alt) {
      section.append(screenshotButton(step.screenshot, copy));
    }
    body.append(section);
    if(index===articleCopy.steps.length-2&&article.visual_example){const example=docsVisualExample(article,guide);if(example)body.append(example);}
  });
  if (articleCopy.tip?.text) {
    const tip = make('aside', 'article-callout article-tip');
    tip.append(make('h2', '', articleCopy.tip.title || copy.tip_heading));
    tip.append(make('p', '', articleCopy.tip.text));
    body.append(tip);
  }
  if (articleCopy.notice?.text) {
    const notice = make('aside', 'article-callout article-notice');
    notice.append(make('h2', '', articleCopy.notice.title || copy.notice_heading));
    notice.append(make('p', '', articleCopy.notice.text));
    body.append(notice);
  }
  toc.append(tocList);
  columns.append(toc, body);

  const cta = make('section', 'guide-cta');
  cta.append(make('h2', '', articleCopy.cta_title || copy.cta_title));
  const ctaButton = make('a', 'access-button', text(copy, 'cta_button'));
  ctaButton.href = 'https://start.vinbot.app/';
  cta.append(ctaButton);
  wrapper.append(columns, cta);

  const related = (article.related || []).map(relatedSlug => guide.articles.find(item => item.slug === relatedSlug))
    .filter(item => item && isCompleteTranslation(item, locale));
  if (related.length) {
    const relatedSection = make('section', 'related-guides');
    relatedSection.append(make('h2', '', copy.related_heading));
    const relatedList = document.createElement('ul');
    related.forEach(item => {
      const li = document.createElement('li');
      const link = make('a', '', item.locales[locale].title);
      link.href = guideUrl(item.slug);link.prepend(docsIcon('notebook-pen'));link.append(docsIcon('arrow-right'));
      li.append(link);
      relatedList.append(li);
    });
    relatedSection.append(relatedList);
    wrapper.append(relatedSection);
  }

  const allPublished = docsArticles(guide);
  const articleIndex = allPublished.findIndex(item => item.slug === article.slug);
  const previous = allPublished[articleIndex - 1];
  const next = allPublished[articleIndex + 1];
  if (previous || next) {
    const navigation = make('nav', 'article-navigation');
    navigation.setAttribute('aria-label', copy.steps_heading);
    if (previous) {
      const link = make('a', 'previous-link', previous.locales[locale].title);
      link.href = guideUrl(previous.slug);
      link.prepend(make('span', '', copy.previous_label));
      navigation.append(link);
    }
    if (next) {
      const link = make('a', 'next-link', next.locales[locale].title);
      link.href = guideUrl(next.slug);
      link.append(make('span', '', copy.next_label));
      navigation.append(link);
    }
    wrapper.append(navigation);
  }
  page.append(wrapper);
  mountDocumentation(guide,copy,article.slug);
}

function wireLanguageMenu() {
  const switcher = document.querySelector('[data-language-switcher]');
  const trigger = switcher?.querySelector('.language-trigger');
  const menu = switcher?.querySelector('.language-menu');
  trigger?.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') !== 'true';
    trigger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  });
  switcher?.querySelectorAll('[data-locale]').forEach(option => option.addEventListener('click', () => {
    document.querySelector('.article-video-slot iframe')?.removeAttribute('src');
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('lang', option.dataset.locale);
    window.location.assign(`${nextUrl.pathname}${nextUrl.search}`);
  }));
  switcher?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu && trigger) {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
      return;
    }
    const options = [...(switcher?.querySelectorAll('[data-locale]') || [])];
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || !options.length) return;
    event.preventDefault();
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const currentIndex = options.indexOf(document.activeElement);
    const targetIndex = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1
      : currentIndex < 0 ? (event.key === 'ArrowDown' ? 0 : options.length - 1)
        : (currentIndex + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length;
    options[targetIndex].focus();
  });
  document.addEventListener('click', event => {
    if (switcher?.contains(event.target)) return;
    if (menu) menu.hidden = true;
    trigger?.setAttribute('aria-expanded', 'false');
  });
}

async function startGuide() {
  wireLanguageMenu();
  wireScreenshotDialog();
  try {
    const response = await fetch('/content/guide.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Guide data could not be loaded');
    const guide = await response.json();
    window.vinbotMedia=await fetch('/content/presentation.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({}));
    window.guideData = guide;
    const copy = guide.interface[locale];
    const currentHome = guide.home[locale];
    renderHeaderAndFooter(copy, currentHome);
    if (!slug) {
      renderGuideHome(guide, copy);
      document.documentElement.classList.remove('i18n-loading');
      return;
    }
    const category = guide.categories.find(item => item.id === slug);
    if (category) {
      renderGuideCategory(guide, category, copy);
      document.documentElement.classList.remove('i18n-loading');
      return;
    }
    const article = guide.articles.find(item => item.slug === slug && isCompleteTranslation(item, locale));
    if (!article) {
      renderNotFound(copy);
      document.documentElement.classList.remove('i18n-loading');
      return;
    }
    renderArticle(guide, article, copy);
    document.documentElement.classList.remove('i18n-loading');
  } catch (error) {
    console.error('Vinbot guide could not be loaded.', error);
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex,follow';
    document.head.append(robots);
    const errorCopy = {
      es: 'No se ha podido cargar la guía. Vuelve a intentarlo más tarde.',
      ca: 'No s’ha pogut carregar la guia. Torna-ho a provar més tard.',
      en: 'The guide could not be loaded. Please try again later.',
      fr: 'Le guide n’a pas pu être chargé. Veuillez réessayer plus tard.'
    };
    page.replaceChildren(make('p', 'guide-error', errorCopy[locale]));
    document.documentElement.classList.remove('i18n-loading');
  }
}

startGuide();
