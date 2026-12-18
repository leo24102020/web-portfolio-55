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
one('output').insertAdjacentHTML('afterend','<label>Длина стопы, см <select><option>24,5</option><option>25</option><option>26</option><option>26,5</option><option>27,5</option></select></label><details><summary>Размеры</summary>39 — 24,5 · 40 — 25 · 41 — 26 · 42 — 26,5 · 43 — 27,5 см</details>');one('select').onchange=e=>one('#r'+e.target.selectedIndex).click();for(let i=0;i<5;i++)one('#r'+i).addEventListener('click',()=>one('select').selectedIndex=i);one('dialog').insertAdjacentHTML('beforeend','<button class="tool">Сохранить пару</button>');one('dialog .tool').onclick=()=>download(one('dialog').innerText);one('#r0').click();const shoes=["assets/images/01-shoe0.webp", "assets/images/02-shoe1.webp", "assets/images/03-shoe2.webp"];one('article svg').style.display='none';one('article svg').insertAdjacentHTML('beforebegin','<img class="photo" style="border-radius:16px;margin:12px auto;height:auto" alt="">');function pair(i){const pic=one('article img');pic.src=shoes[i];pic.alt=one('#p'+i).ariaLabel;pic.dataset.imageId='04-5-img-0'+(i+1)}many('#paints button').forEach((b,i)=>b.addEventListener('click',()=>pair(i)));pair(0)
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 
})()