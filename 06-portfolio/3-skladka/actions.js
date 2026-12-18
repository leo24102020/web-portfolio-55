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
one('main').insertAdjacentHTML('afterend','<button class="tool">Рассмотреть детали</button>');one('.tool').onclick=()=>{let b=document.createElement('dialog');b.className='viewer';b.innerHTML='<button>Закрыть</button><p>Форма коробки остаётся постоянной, оттенок и рисунок обозначают вкус.</p>';let a=one('aside img.scene').cloneNode(true);a.style='object-fit:contain;width:80vw;height:65vh;display:block';b.append(a);document.body.append(b);b.onclick=()=>b.close();b.onclose=()=>b.remove();b.showModal()}
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 {const files=[["assets/images/01-product4.webp", "06-3-img-01"], ["assets/images/02-product5.webp", "06-3-img-02"], ["assets/images/03-product6.webp", "06-3-img-03"]],target=$("aside svg"),img=document.createElement('img');img.className='scene';img.alt="\u041b\u0435\u0442\u043e \u00b7 \u0443\u043f\u0430\u043a\u043e\u0432\u043a\u0430 \u043b\u0438\u0441\u0442\u043e\u0432\u043e\u0433\u043e \u0447\u0430\u044f";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);all('nav button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));}
$('aside').insertAdjacentHTML('beforeend','<small id="flav" aria-live="polite">Персик · 80 г</small>');all('nav button').forEach(b=>b.addEventListener('click',()=>$('#flav').textContent=b.textContent+' · 80 г'));all('button').forEach(b=>b.addEventListener('click',()=>flash($('#preview,#art,#model,dialog[open]'))))

})()