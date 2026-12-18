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
one('.go').insertAdjacentHTML('afterend','<p id="basket" aria-live="polite"></p>');one('.go').addEventListener('click',e=>one('#basket').textContent=e.target.innerText.includes('✓')?'Корзина · '+one('output').innerText:'Корзина пуста');many('nav button').forEach(b=>b.addEventListener('click',()=>one('#basket').textContent=''))
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 {const files=[["assets/images/01-product7.webp", "03-4-img-01"], ["assets/images/02-product8.webp", "03-4-img-02"], ["assets/images/03-product9.webp", "03-4-img-03"]],target=$("main figure svg"),img=document.createElement('img');img.className='scene';img.alt="\u0414\u0435\u043a\u0430 \u0441\u043a\u0435\u0439\u0442\u0431\u043e\u0440\u0434\u0430";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);all('#print button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));}
all('main nav button').forEach(b=>b.addEventListener('click',()=>flash($('main output'))))

})()
;(()=>{const $=q=>document.querySelector(q);
const compare=[...document.querySelectorAll('details')].find(x=>x.querySelector('input[type=range]'));if(compare){let frames=compare.lastElementChild;compare.addEventListener('toggle',()=>{if(!compare.open)return;const range=compare.querySelector('input');frames.querySelectorAll('iframe').forEach((f,i)=>{f.onload=()=>{const doc=f.contentDocument;if(!doc)return;doc.body.classList.toggle('old',!!i);if(doc.querySelector('#swap')){doc.querySelector('main').hidden=!!i;doc.querySelector('#old').hidden=!i}}});range.dispatchEvent(new Event('input'))})}
})();
