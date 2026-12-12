function validate(read,exists){
 const errors=[],warnings=[],check=(condition,message)=>{if(!condition)errors.push(message);};
 const locales=['es','ca','en','fr','de','it','pt'],main=read('main.js'),html=read('afiliados/index.html'),aff=JSON.parse(read('content/affiliates.json')),guides=JSON.parse(read('content/guide.json')),media=JSON.parse(read('content/presentation.json'));
 for(const path of ['main.js','assets/catalog-prices.js','afiliados/affiliate.js','guide/guide.js','assets/help-data.js','assets/vinbot-helper.js'])try{new Function(read(path))}catch(e){errors.push(path+': '+e.message)}
 const w={};new Function('window',read('assets/catalog-prices.js'))(w);const prices=w.VinbotPrices;
 for(const p of aff.plans)check(Math.round(p.price*100)===prices[p.name.toLowerCase()]?.monthly,'Affiliate fallback price differs: '+p.name);
 for(const [id,p] of Object.entries(prices))check(Number.isSafeInteger(p.monthly)&&Number.isSafeInteger(p.annual)&&p.monthly>0&&p.annual>0&&p.annual<=p.monthly*12,'Invalid price: '+id);
 for(const path of ['index.html','de/index.html','it/index.html','pt/index.html']){
  const h=read(path),ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);
  check(new Set(ids).size===ids.length,'Duplicate IDs: '+path);
  check(h.includes('catalog-prices.js')&&h.indexOf('catalog-prices.js')<h.indexOf('src="/main.js'),'Pricing catalogue order: '+path);
  check(h.includes('<details class="plan-match"')&&!h.includes('id="ahorro-tiempo"'),'Compact storefront: '+path);
  for(const a of [...h.matchAll(/href="#([^"]+)"/g)].map(x=>x[1]))check(ids.includes(a),'Missing anchor '+a+' in '+path);
 }
 for(const l of locales)for(const k of [...html.matchAll(/data-aff="([^"]+)"/g)].map(x=>x[1]))check(typeof aff.locales[l]?.[k]==='string'&&aff.locales[l][k].trim(),'Missing affiliate translation '+l+':'+k);
 check(!/<input id="aff-users"[^>]*max=/.test(html),'Affiliate estimator capped');
 check(html.indexOf('id="aff-annual"')<html.indexOf('id="aff-month"'),'Annual affiliate result must be first');
 check(aff.tiers.length===2&&aff.tiers[0].minimum===3&&aff.tiers[0].rate===20&&aff.tiers[1].minimum===25&&aff.tiers[1].rate===25&&aff.months===12,'Affiliate tier configuration differs');
 const ids=JSON.parse(main.match(/const featureGuideIds\s*=\s*(\[[^\n;]+\]);/)[1]).flat();
 for(const id of ids)check(guides.articles.some(a=>a.slug===id&&a.status==='published'),'Broken guide link '+id);
 for(const a of guides.articles.filter(a=>a.status==='published'))for(const l of locales.slice(0,4)){const c=a.locales[l];check(!!c?.title?.trim()&&!!c?.summary&&!!c?.introduction&&c.steps?.length>0&&c.steps.every(s=>s.title&&s.body),'Incomplete guide '+a.slug+':'+l);for(const pic of c.screenshots||[])check(exists(decodeURIComponent(pic.src).replace(/^\//,'')),'Missing guide screenshot '+pic.src);}
 for(const l of locales)for(const k of ['src','poster'])if(!media.videos[l]?.[k]||!exists(media.videos[l][k].replace(/^\//,'')))warnings.push('Missing presentation '+l+' '+k);
 for(const r of JSON.parse(read('content/reviews.json')).reviews)if(r.published&&r.photoConsent&&r.photo)check(exists(r.photo.replace(/^\//,'')),'Missing approved review photo: '+r.name);
 if(!aff.dashboardUrl)warnings.push('Affiliate dashboard URL not configured');if(!aff.joinUrl)warnings.push('Affiliate signup URL not configured');
 return {errors,warnings,features:ids.length,guides:guides.articles.filter(x=>x.status==='published').length,locales:locales.length};
}
const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..');const result=validate(p=>fs.readFileSync(path.join(root,p),'utf8'),p=>fs.existsSync(path.join(root,p)));console.log(JSON.stringify(result,null,2));if(result.errors.length)process.exitCode=1;
