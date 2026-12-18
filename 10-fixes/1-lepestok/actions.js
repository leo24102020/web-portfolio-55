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
document.body.insertAdjacentHTML('beforeend','<details style="padding:18px"><summary>Что исправлено</summary>Увеличьте количество букетов. Каждая строка учитывается с её количеством.</details>')
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 $('nav').insertAdjacentHTML('afterend','<div class="proof"><div><strong>2 × 2 400 ₽ и 1 × 1 500 ₽</strong><p>В итог попадал один букет каждого вида. Теперь цена умножается на количество.</p></div><div>До правки<em>3 900 ₽</em></div><div>После правки<em>6 300 ₽</em></div></div>');document.addEventListener('click',e=>{if(e.target.closest('button')){document.body.classList.toggle('bad',!fixed);flash($('#sum,#choice,#grid,output'))}});{const files=[["assets/images/01-roses0.webp", "10-1-img-01"]],target=$("section:nth-of-type(1) svg"),img=document.createElement('img');img.className='scene';img.alt="\u0426\u0432\u0435\u0442\u044b";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);}
{const files=[["assets/images/02-tulips4.webp", "10-1-img-02"]],target=$("section:nth-of-type(2) svg"),img=document.createElement('img');img.className='scene';img.alt="\u0426\u0432\u0435\u0442\u044b";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);}

})()