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
one('main').insertAdjacentHTML('afterend','<button class="tool">Рассмотреть детали</button>');one('.tool').onclick=()=>{let b=document.createElement('dialog');b.className='viewer';b.innerHTML='<button>Закрыть</button><p>Разница контраста отделяет дальние планы от силуэта на первом плане.</p>';let a=one('main svg,aside svg').cloneNode(true);a.style='position:relative;inset:auto;width:80vw;height:65vh;display:block';b.append(a);document.body.append(b);b.onclick=()=>b.close();b.onclose=()=>b.remove();b.showModal()}
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 all('button').forEach(b=>b.addEventListener('click',()=>flash($('#preview,#art,#model,dialog[open]'))))

})()