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
let b=one('#book,#order');b.href='data:text/plain,';b.onclick=e=>{e.preventDefault();download(one('.garage [aria-pressed=true]').textContent+' · '+b.dataset.info+' · '+one('#price').textContent+' · '+one('main').innerText)}

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 $('aside').insertAdjacentHTML('afterend','<div class="garage"><button>Спорткар</button><button>Лада</button><button>Компакт</button></div>');all('.garage button').forEach((b,i)=>b.onclick=()=>all('.garage button').forEach(z=>z.setAttribute('aria-pressed',z===b)));$('.garage button').click();
 {const files=[["assets/images/01-car-detailing2.webp", "07-5-img-01"], ["assets/images/02-lada1.webp", "07-5-img-02"], ["assets/images/03-economy-car1.webp", "07-5-img-03"]],target=$("aside svg"),img=document.createElement('img');img.className='scene';img.alt="\u0410\u0432\u0442\u043e\u043c\u043e\u0431\u0438\u043b\u044c";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);all('.garage button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));}
;all('input,button,select').forEach(b=>b.addEventListener('change',()=>flash($('output,#price'))))

})()