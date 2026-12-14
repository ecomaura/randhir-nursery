(function(){
var d=document,WA='919999999999';/* TODO: replace with the real WhatsApp number (country code + number, no +) */
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
d.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(a.getAttribute('data-wa'));a.target='_blank';a.rel='noopener'});
var hd=d.querySelector('.hd'),nav=d.querySelector('.nav'),bg=d.querySelector('.burger'),pr=d.getElementById('prog');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.closest('a'))nav.classList.remove('open')});
function sc(){var y=window.scrollY,h=d.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>10);pr.style.transform='scaleX('+(h>0?y/h:0)+')'}
addEventListener('scroll',sc,{passive:true});sc();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,s=el.dataset.s||'',t0=null;co.unobserve(el);
function f(t){t0=t0||t;var p=Math.min((t-t0)/1400,1),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.6});
d.querySelectorAll('[data-n]').forEach(function(el){co.observe(el)});
d.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
d.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');
var k=c.dataset.f;d.querySelectorAll('[data-cat]').forEach(function(p){var s=k==='all'||p.dataset.cat===k;p.classList.toggle('hide',!s);if(s){p.classList.remove('show');void p.offsetWidth;p.classList.add('show')}})})});
var fm=d.getElementById('wf');if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return fm.elements[i].value.trim()};
window.open(wa('Hello Randhir Nursery! I am '+g('n')+'. Interested in: '+g('t')+'. '+g('m')),'_blank','noopener')});
d.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(https?:|mailto:|tel:)/.test(h)||a.target==='_blank')return;
a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();d.body.classList.add('leaving');setTimeout(function(){location.href=a.href},230)})});
addEventListener('pageshow',function(e){if(e.persisted)d.body.classList.remove('leaving')});
})();
