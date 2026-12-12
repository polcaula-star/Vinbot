/* Local integration contract only. No collector, network calls, identifiers, cookies, or storage. */
(()=>{'use strict';const allowedSources=new Set(['hero','header','pricing','reviews','mobile','time_estimator','affiliate','plan_match','onboarding','helper']);
const emit=(name,detail={})=>document.dispatchEvent(new CustomEvent('vinbot:conversion-intent',{detail:{event:name,...detail}}));
document.addEventListener('click',event=>{const a=event.target.closest?.('a');if(!a)return;const locale=document.documentElement.lang;
if(a.matches('[data-join]')){emit('affiliate_application_click',{locale});return;}
const source=a.dataset.conversionSource;if(allowedSources.has(source)){const detail={locale,source};const focus=document.body.dataset.campaignFocus;if(['automation','ai','business'].includes(focus))detail.focus=focus;if(['basic','pro','enterprise'].includes(a.dataset.planId))detail.plan=a.dataset.planId;if(['monthly','annual'].includes(a.dataset.billing))detail.billing=a.dataset.billing;emit('trial_cta_click',detail);return;}
if(a.dataset.featureId)emit('feature_guide_click',{locale,feature:a.dataset.featureId});
});
const seen=new WeakSet();document.addEventListener('play',event=>{if(event.target.matches?.('#presentacion video')&&!seen.has(event.target)){seen.add(event.target);emit('presentation_play',{locale:document.documentElement.lang});}},true);
})();