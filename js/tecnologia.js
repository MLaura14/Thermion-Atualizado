/* THERMION — interações da página Tecnologia */
document.addEventListener("DOMContentLoaded",()=>{
 const header=document.getElementById("header"),toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
 const links=document.querySelectorAll(".nav-link");
 const update=()=>header&&header.classList.toggle("scrolled",window.scrollY>30);
 update();window.addEventListener("scroll",update,{passive:true});
 const close=()=>{if(!toggle||!nav)return;toggle.classList.remove("active");nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Abrir menu");document.body.classList.remove("menu-open")};
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.classList.toggle("active",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");document.body.classList.toggle("menu-open",open)});links.forEach(a=>a.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});window.addEventListener("resize",()=>{if(innerWidth>850)close()})}
 const items=document.querySelectorAll(".reveal");
 if("IntersectionObserver"in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -30px 0px"});items.forEach((el,i)=>{el.style.transitionDelay=`${(i%4)*85}ms`;observer.observe(el)})}else items.forEach(el=>el.classList.add("visible"));
 const year=document.querySelector(".footer-bottom span");if(year)year.textContent=`© ${new Date().getFullYear()} THERMION. Todos os direitos reservados.`;
});
