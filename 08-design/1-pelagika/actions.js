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
const values=[["12:00", "\u0413\u043b\u0443\u0431\u0438\u043d\u044b", "\u0421\u0432\u0435\u0442\u044f\u0449\u0438\u0435\u0441\u044f \u043e\u0431\u0438\u0442\u0430\u0442\u0435\u043b\u0438 \u043e\u043a\u0435\u0430\u043d\u0430 \u00b7 \u0437\u0430\u043b 03"], ["15:00", "\u0422\u0430\u043d\u0435\u0446 \u043c\u0435\u0434\u0443\u0437", "\u0421\u0432\u0435\u0442 \u0438 \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u0432 \u0442\u043e\u043b\u0449\u0435 \u0432\u043e\u0434\u044b \u00b7 \u0437\u0430\u043b 04"], ["18:00", "\u0422\u0435\u0447\u0435\u043d\u0438\u0435", "\u0416\u0438\u0437\u043d\u044c \u0432 \u043f\u043e\u0442\u043e\u043a\u0435 \u00b7 \u0437\u0430\u043b 05"]],photos=["assets/images/01-jellyfish1.webp", "assets/images/02-jellyfish4.webp", "assets/images/03-jellyfish-ocean3.webp"];
 function show(i){let [key,title,desc]=values[i];one('#answer').innerHTML='<h1>'+title+'</h1><p>'+desc+' · '+key+'</p>';many('nav button').forEach((b,j)=>b.ariaPressed=i===j)
 if(photos.length)one('figure').innerHTML='<img class="photo" data-image-id="08-1-img-0'+(i+1)+'" src="'+photos[i]+'" alt="'+title+'">'
 else{let a=i?[102,127,116,132,108,129,128]:[15,18,24,29,25,17];one('figure').innerHTML=a.map((v,j)=>'<div style="height:'+v/(i?1.5:.34)+'%"><b>'+v+'</b><span>'+(i?'Пн Вт Ср Чт Пт Сб Вс':'00 04 08 12 16 20').split(' ')[j]+'</span></div>').join('')}
 one('#save').onclick=()=>download(document.title+' · '+one('#answer').innerText+' '+one('figure').innerText)}
 many('nav button').forEach((b,i)=>b.onclick=()=>show(i));show(0)
})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 all('nav button').forEach(b=>b.addEventListener('click',()=>flash($('#answer'))))

})()