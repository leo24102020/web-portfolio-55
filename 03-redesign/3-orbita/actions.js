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
const compare=document.createElement('details');compare.style='padding:14px;background:#eee;color:#222;font:16px Arial';compare.innerHTML='<summary style="cursor:pointer">Сравнить компоновки</summary><input type="range" min="0" max="100" value="50" aria-label="Доля исходной версии" style="width:100%"><section style="position:relative;height:65vh;overflow:hidden"></section>';document.body.append(compare)
 compare.ontoggle=()=>{if(!compare.open||compare.querySelector('iframe'))return
 for(let x of [0,1]){let f=document.createElement('iframe');f.title=x?'Исходная структура':'Итог';f.style='position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;'+(x?'clip-path:inset(0 50% 0 0)':'');f.inert=true;f.srcdoc=document.documentElement.outerHTML.replace('class="old"','class=""').split('<script src="actions.js"')[0]+'<script>if('+x+')document.querySelector("#swap, [onclick*=true]")?.click()</script>';compare.lastChild.append(f)}
 compare.querySelector('input').oninput=e=>compare.lastChild.lastChild.style.clipPath='inset(0 '+(100-e.target.value)+'% 0 0)'}
const paths=["assets/images/01-saturn0.webp"];const names=["\u0421\u0430\u0442\u0443\u0440\u043d"];
const old=one('main svg'),pic=document.createElement('img');pic.className='photo';pic.style.cssText='max-height:58vh;object-fit:cover;border-radius:12px;min-height:180px';old.before(pic);old.style.display='none'
function picture(i){pic.src=paths[i];pic.alt=names[i];pic.dataset.imageId='03-3-img-0'+(i+1)}
picture(0);many('noscript').forEach((b,i)=>b.addEventListener('click',()=>picture(i%paths.length)))

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 $('#new main').insertAdjacentHTML('afterbegin','<div class=cosmos aria-hidden=true></div>');for(let i=1;i<200;i++){let star=document.createElement('i');star.style.cssText='top:'+((i*i*37.81)%100)+'%;left:'+((i*71.36)%100)+'%;animation-delay:-'+i%17/4+'s;scale:'+(i%7+1)/6;$('.cosmos').append(star)}
all('main nav button').forEach(b=>b.addEventListener('click',()=>flash($('main output'))))

})()
;(()=>{const $=q=>document.querySelector(q);
const compare=[...document.querySelectorAll('details')].find(x=>x.querySelector('input[type=range]'));if(compare){let frames=compare.lastElementChild;compare.addEventListener('toggle',()=>{if(!compare.open)return;const range=compare.querySelector('input');frames.querySelectorAll('iframe').forEach((f,i)=>{f.onload=()=>{const doc=f.contentDocument;if(!doc)return;doc.body.classList.toggle('old',!!i);if(doc.querySelector('#swap')){doc.querySelector('main').hidden=!!i;doc.querySelector('#old').hidden=!i}}});range.dispatchEvent(new Event('input'))})}
})();
