const nav=document.querySelector('nav'),btn=nav.querySelector('button'),menu=nav.querySelector('div');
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
