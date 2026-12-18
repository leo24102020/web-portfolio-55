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
const prices=[0, 0],fruit=["assets/images/02-orange-slice2.webp", "assets/images/03-lime1.webp"];
let stage=5,timer,fl=0
const notes=['Сетка делит поле между заголовком и предметом.',one('footer>div').lastChild.textContent,'Акцент уравновешивает крупный заголовок.','Название читается раньше пояснения.','Контрастная кнопка завершает композицию.']
function pause(){clearInterval(timer);timer=null;one('#play').textContent=stage===5?'Собрать заново':'Продолжить'}
function step(n){stage=n;one('article').classList.toggle('grid',n===1);many('[data-l]').forEach(x=>x.style.visibility=+x.dataset.l<=n?'visible':'hidden');many('#steps button').forEach((b,j)=>b.ariaPressed=j===n-1);one('#hint').textContent=notes[n-1];one('#back').disabled=n===1;if(n===5)pause()}
notes.forEach((v,i)=>{let b=document.createElement('button');b.textContent=(i+1)+' '+['Сетка','Предмет','Акцент','Текст','Итог'][i];one('#steps').append(b);b.onclick=()=>{pause();step(i+1)};b.onfocus=b.onmouseenter=()=>{one('#hint').textContent=v;let a=one('[data-l="'+(i+1)+'"]')||one('article');a.style.outline='3px solid #17baac';a.style.outlineOffset='-4px';b.onblur=b.onmouseleave=()=>a.style.outline=''}})
one('#fmt').onclick=e=>e.target.textContent=one('article').classList.toggle('square')?'Широкий':'Квадрат'
one('#start').onclick=()=>{pause();step(1)}
one('#back').onclick=()=>{pause();step(stage-1)}
one('#play').onclick=e=>{if(timer)return pause();if(stage===5)step(1);e.target.textContent='Пауза';timer=setInterval(()=>step(stage+1),1100)}
function calc(){let count=one('input');one('output').textContent=count.value&&count.validity.valid?count.value*prices[one('select').selectedIndex]+' ₽':'Введите от 1 до 20'}
one('#cta').onclick=()=>{if(fruit.length){fl=1-fl;one('#fruit').src=fruit[fl];one('#fruit').dataset.imageId='02-1-img-0'+(fl+2);one('#flavour').textContent=one('select').options[fl].text;one('article').style.setProperty('--bg',fl?'#cefa80':'#ffe760');one('#can').style.color=fl?'#143d21':'white'}else{one('#panel').hidden=!one('#panel').hidden;calc();one('#panel').scrollIntoView({block:'nearest'})}}
one('#panel').oninput=calc;step(5)

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 {const files=[["assets/images/04-product0.webp", "02-1-img-04"], ["assets/images/05-product1.webp", "02-1-img-05"]],target=$("#object"),img=document.createElement('img');img.className='scene';img.alt="\u041f\u0443\u043b\u044c\u043f";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);let lime=0;$("#cta").addEventListener("click",()=>show(lime=1-lime));}
$('#fmt').addEventListener('click',()=>flash($('article')))
})()