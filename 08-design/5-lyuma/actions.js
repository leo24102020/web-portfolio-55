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
const values=[["\u041a\u0443\u043f\u043e\u043b", "\u041a\u0443\u043f\u043e\u043b \u041c\u0430\u043d\u0434\u0430\u0440\u0438\u043d", "\u0413\u043b\u044f\u043d\u0446\u0435\u0432\u0430\u044f \u0441\u0442\u0430\u043b\u044c \u00b7 36 \u0441\u043c \u00b7 12 500 \u20bd"], ["\u041a\u043e\u043d\u0443\u0441", "\u041a\u043e\u043d\u0443\u0441 \u041b\u0451\u043d", "\u041b\u0451\u043d \u0438 \u043a\u0435\u0440\u0430\u043c\u0438\u043a\u0430 \u00b7 42 \u0441\u043c \u00b7 14 900 \u20bd"]],photos=["assets/images/01-table-lamp2.webp", "assets/images/02-table-lamp4.webp"];
 function show(i){let [key,title,desc]=values[i];one('#answer').innerHTML='<h1>'+title+'</h1><p>'+desc+' · '+key+'</p>';many('nav button').forEach((b,j)=>b.ariaPressed=i===j)
 if(photos.length)one('figure').innerHTML='<img class="photo" data-image-id="08-5-img-0'+(i+1)+'" src="'+photos[i]+'" alt="'+title+'">'
 else{let a=i?[102,127,116,132,108,129,128]:[15,18,24,29,25,17];one('figure').innerHTML=a.map((v,j)=>'<div style="height:'+v/(i?1.5:.34)+'%"><b>'+v+'</b><span>'+(i?'Пн Вт Ср Чт Пт Сб Вс':'00 04 08 12 16 20').split(' ')[j]+'</span></div>').join('')}
 one('#save').onclick=()=>download(document.title+' · '+one('#answer').innerText+' '+one('figure').innerText)}
 many('nav button').forEach((b,i)=>b.onclick=()=>show(i));show(0)
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 $('#save').insertAdjacentHTML('afterend',' <button id="light">Приглушить свет</button>');$('#light').onclick=e=>e.target.textContent=$('main').classList.toggle('dim')?'Вернуть свет':'Приглушить свет';all('nav button').forEach(b=>b.addEventListener('click',()=>flash($('#answer'))))

})()