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
function mark(){many('img').forEach(i=>{let n=i.src.match(/images\/(\d+)-/);if(n)i.dataset.imageId='01-5-img-'+n[1]})}mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']})
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(b&&!b.disabled)flash(b)})
})()
;(()=>{const $=q=>document.querySelector(q);
const notice=document.createElement('div');notice.className='cart-feedback';notice.setAttribute('role','status');document.body.append(notice);let timeout;document.addEventListener('click',e=>{if(!e.target.closest('.product-image [data-add],#detail-add')||!$('#overlay').hidden)return;notice.textContent='Добавлено в корзину · '+$('#cart-signal').textContent+' шт.';clearTimeout(timeout);timeout=setTimeout(()=>notice.textContent='',2100)})
})();
