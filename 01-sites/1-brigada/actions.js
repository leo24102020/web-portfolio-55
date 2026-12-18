const one=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)]
function download(text){const link=document.createElement('a');link.download=document.title+'.txt';link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
function view(list,i){
 let box=document.createElement('dialog');box.className='viewer';box.innerHTML='<img><button aria-label="Назад">←</button><button>Закрыть</button><button aria-label="Далее">→</button><span></span>';document.body.append(box)
 function go(step){i=(i+step+list.length)%list.length;box.firstChild.src=list[i].src;box.firstChild.alt=box.lastChild.textContent=list[i].alt}
 box.onclick=e=>{if(e.target===box||e.target.innerText==='Закрыть')box.close();else if(e.target.tagName==='BUTTON')go(e.target.innerText==='←'?-1:1)}
 box.onkeydown=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}
 box.onclose=()=>box.remove();go(0);box.showModal()
}
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)many('.go,.button-dark,button[type=submit],#cta').forEach(b=>{
 b.onpointermove=e=>{let r=b.getBoundingClientRect();requestAnimationFrame(()=>b.style.translate=((e.clientX-r.left)/r.width-.5)*9+'px '+((e.clientY-r.top)/r.height-.5)*9+'px')};b.onpointerleave=()=>requestAnimationFrame(()=>b.style.translate='')
})

;(()=>{
many('.service-card').forEach((a,i)=>{
 let b=document.createElement('a');b.href='#contact';b.textContent='Рассчитать стоимость ↗';b.onclick=()=>one('#scope').selectedIndex=i;a.lastElementChild.append(b)
 let img=a.querySelector('img');img.tabIndex=0;img.role='button';img.onclick=()=>view(many('.service-card img'),i);img.onkeydown=e=>{if(e.key==='Enter')img.click()}
})
one('.site-header').insertAdjacentHTML('beforeend','<button id="menu" aria-expanded="false">Меню</button>')
one('#menu').onclick=e=>e.target.ariaExpanded=one('.site-nav').classList.toggle('open')
one('.site-nav').onclick=()=>{one('.site-nav').classList.remove('open');one('#menu').ariaExpanded=false}

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(b&&!b.disabled)flash(b)})
})()
;(()=>{const $=q=>document.querySelector(q);
const m=$('#menu'),nav=$('#site-nav');m.setAttribute('aria-controls',nav.id);function closeNav(){m.ariaExpanded='false';nav.classList.remove('open');m.textContent='Меню'}m.addEventListener('click',()=>m.textContent=nav.classList.contains('open')?'Закрыть':'Меню');document.addEventListener('click',e=>{if(!m.contains(e.target))closeNav()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();m.focus()}});
})();
