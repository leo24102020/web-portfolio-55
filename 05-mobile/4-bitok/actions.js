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
if(window.top===window){let button=document.createElement('button');button.className='tool';button.textContent='Узкий и широкий экран';document.body.append(button);button.onclick=()=>{let box=document.createElement('dialog');box.className='viewer';box.innerHTML='<button>Сменить ширину</button><button>Закрыть</button><div style="max-width:89vw;overflow:auto"><iframe title="Просмотр" src="index.html" style="width:390px;height:70vh;border:0"></iframe></div>';document.body.append(box);box.firstChild.onclick=()=>{let f=box.querySelector('iframe');f.style.width=f.style.width==='390px'?'1160px':'390px'};box.children[1].onclick=()=>box.close();box.onclose=()=>box.remove();box.showModal()}}

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 {const files=[["assets/images/01-drum-machine1.webp", "05-4-img-01"], ["assets/images/02-drum-machine0.webp", "05-4-img-02"], ["assets/images/03-drum-machine2.webp", "05-4-img-03"]],target=$("figure svg"),img=document.createElement('img');img.className='scene';img.alt="\u0420\u0438\u0442\u043c-\u043c\u0430\u0448\u0438\u043d\u0430";target.insertAdjacentElement('afterend',img);target.style.setProperty('display','none','important');
 const show=i=>{[img.src,img.dataset.imageId]=files[i%files.length];flash(img)};show(0);all('nav button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));}
all('main button').forEach(el=>el.addEventListener('click',()=>flash($('main output,footer output'))))

})()
;(()=>{const $=q=>document.querySelector(q);
const tempo=$('#tempo');function speed(){$('figure').style.setProperty('--beat',240/tempo.value+'s')}tempo.addEventListener('input',speed);speed()
})();
