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
const values=[["\u041f\u0435\u0440\u0435\u0432\u0430\u043b", "\u0421\u043e\u0441\u043d\u043e\u0432\u044b\u0439 \u043f\u0435\u0440\u0435\u0432\u0430\u043b", "\u041b\u0451\u0433\u043a\u0438\u0439 \u00b7 7 \u043a\u043c \u00b7 3 \u0447\u0430\u0441\u0430 \u00b7 \u043f\u043e\u0434\u044a\u0451\u043c 230 \u043c"], ["\u0421\u043a\u0430\u043b\u044b", "\u041a\u0440\u0430\u0441\u043d\u044b\u0435 \u0441\u043a\u0430\u043b\u044b", "\u0421\u043b\u043e\u0436\u043d\u044b\u0439 \u00b7 14 \u043a\u043c \u00b7 6 \u0447\u0430\u0441\u043e\u0432 \u00b7 \u043f\u043e\u0434\u044a\u0451\u043c 620 \u043c"], ["\u041e\u0437\u0435\u0440\u043e", "\u041e\u0437\u0451\u0440\u043d\u044b\u0439 \u0431\u0435\u0440\u0435\u0433", "\u0421\u0440\u0435\u0434\u043d\u0438\u0439 \u00b7 10 \u043a\u043c \u00b7 4 \u0447\u0430\u0441\u0430 \u00b7 \u043f\u043e\u0434\u044a\u0451\u043c 320 \u043c"]],photos=["assets/images/01-pine-forest3.webp", "assets/images/02-ridge3.webp", "assets/images/03-mountain-lake1.webp"];
 function show(i){let [key,title,desc]=values[i];one('#answer').innerHTML='<h1>'+title+'</h1><p>'+desc+' · '+key+'</p>';many('nav button').forEach((b,j)=>b.ariaPressed=i===j)
 if(photos.length)one('figure').innerHTML='<img class="photo" data-image-id="08-4-img-0'+(i+1)+'" src="'+photos[i]+'" alt="'+title+'">'
 else{let a=i?[102,127,116,132,108,129,128]:[15,18,24,29,25,17];one('figure').innerHTML=a.map((v,j)=>'<div style="height:'+v/(i?1.5:.34)+'%"><b>'+v+'</b><span>'+(i?'Пн Вт Ср Чт Пт Сб Вс':'00 04 08 12 16 20').split(' ')[j]+'</span></div>').join('')}
 one('#save').onclick=()=>download(document.title+' · '+one('#answer').innerText+' '+one('figure').innerText)}
 many('nav button').forEach((b,i)=>b.onclick=()=>show(i));show(0)
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 all('nav button').forEach(b=>b.addEventListener('click',()=>flash($('#answer'))))

})()