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

})()
;(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,flash=el=>{if(motion&&el)el.animate([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:320})};
 const c=document.createElement('canvas');c.width=1400;c.height=340;c.style='width:100%;height:auto;display:block';$('svg').after(c);$('svg').style.display='none';let a=c.getContext('2d'),samples=new Uint8Array(1024);
 function frame(t){a.clearRect(0,0,1400,340);let active=typeof ctx!=='undefined'&&ctx&&window.meter;if(active)window.meter.getByteTimeDomainData(samples);for(let n=0;n<280;n++){let x=n*5,r=Math.sin(n*Math.PI/280),y=active?Math.abs(samples[n*3]-128)*16:0,h=4+r*(22+Math.abs(Math.sin(n*.043+t*.0006)*Math.cos(n*.086-t*.0002))*88+y*.64);a.fillStyle='hsl('+(12+n/10)+' 96% 60%)';a.fillRect(x,170-h,3,h*2)}if(motion)requestAnimationFrame(frame)}frame(0);all('input,button,select').forEach(b=>b.addEventListener('change',()=>flash($('output,#price'))))

})()