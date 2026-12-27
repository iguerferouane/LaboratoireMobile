const nav=document.querySelector('nav'),btn=nav.querySelector('.burger'),menu=nav.querySelector('.menu');
const toggle=o=>{menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);nav.classList.toggle('on',o||scrollY>40)};
btn.onclick=()=>toggle(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...menu.querySelectorAll('a:not(.btn)')];
function scrolled(){
  nav.classList.toggle('on',scrollY>40||menu.classList.contains('open'));
  let cur=links[0];
  links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<200)cur=a});
  links.forEach(a=>a.classList.toggle('on',a===cur));
}
addEventListener('scroll',scrolled,{passive:true});scrolled();
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'});
  document.querySelectorAll('section .w').forEach(el=>io.observe(el));
}

// Langues : français par défaut
const items=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
for(let n;(n=walker.nextNode());){
  const key=n.nodeValue.trim(),raw=n.nodeValue;
  if(key in I18N.en)items.push([key,t=>{n.nodeValue=raw.replace(key,()=>t)}]);
}
document.querySelectorAll('[alt],[title],meta[name=description]').forEach(el=>{
  ['alt','title','content'].forEach(a=>{const key=el.getAttribute(a);if(key in I18N.en)items.push([key,t=>el.setAttribute(a,t)])});
});
const pageTitle=document.title,map=document.getElementById('map'),langButtons=document.querySelectorAll('[data-lang]');
function setLang(lang){
  if(!I18N[lang])lang='fr';
  const tr=k=>lang==='fr'?k:I18N[lang][k]||k;
  items.forEach(([key,apply])=>apply(tr(key)));
  document.title=tr(pageTitle);
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  langButtons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  const src=map.getAttribute('src').replace(/hl=\w+/,'hl='+lang);
  if(src!==map.getAttribute('src'))map.setAttribute('src',src);
  try{localStorage.setItem('lang',lang)}catch(e){}
}
langButtons.forEach(b=>b.onclick=()=>{
  setLang(b.dataset.lang);
  try{const u=new URL(location.href);u.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',u)}catch(e){}
});
let saved;try{saved=localStorage.getItem('lang')}catch(e){}
setLang(new URLSearchParams(location.search).get('lang')||saved||'fr');
