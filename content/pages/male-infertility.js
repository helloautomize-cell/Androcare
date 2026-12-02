(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;window.RM=RM;window.$=$;window.$$=$$;
const root=document.documentElement;if(!RM)root.classList.add('js');
if(RM)document.querySelectorAll('svg').forEach(v=>v.pauseAnimations&&v.pauseAnimations());
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
$$('.split').forEach(el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement('span');s.className='sw';[...w].forEach(ch=>{const k=document.createElement('span');k.className='ch';k.style.setProperty('--i',i++);k.textContent=ch;s.append(k)});f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(el)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.fh-up,.split,.fh-bento').forEach(e=>io.observe(e));
$$('.fh-bento .fh-b').forEach((b,k)=>{b.style.setProperty('--k',k);b.addEventListener('click',()=>b.classList.toggle('open'))});
requestAnimationFrame(()=>setTimeout(()=>{$('#fhHero')?.classList.add('go');$('.fh-h1')?.classList.add('in')},80));
const hdr=$('#hdr'),prog=$('#prog');
// why cards
const cards=$$('.fh-wcard'),arc=$('#fhDialArc'),dn=$('#fhDialN');
if(cards.length){const n=cards.length;const wio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;cards.forEach((c,k)=>c.classList.toggle('on',k===i));if(dn)dn.textContent='0'+(i+1);if(arc)arc.style.strokeDashoffset=100-(i+1)*(100/n)}}),{rootMargin:'-45% 0px -45% 0px'});cards.forEach(c=>wio.observe(c))}
// journey
const jr=$('#evaluation'),jt=$('#fhJt'),js=$$('.fh-js'),jn=$('#fhJn'),jb=$('#fhJb');
const mob=()=>innerWidth<=1100;
// carousel
const car=$('#fhCar');
if(car){const step=()=>car.querySelector('.fh-tc').offsetWidth+20;
$('#fhNext').onclick=()=>car.scrollBy({left:step(),behavior:RM?'auto':'smooth'});$('#fhPrev').onclick=()=>car.scrollBy({left:-step(),behavior:RM?'auto':'smooth'});
let drag=null;car.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,s:car.scrollLeft};car.style.scrollSnapType='none';car.setPointerCapture(e.pointerId)});car.addEventListener('pointermove',e=>{if(drag)car.scrollLeft=drag.s-(e.clientX-drag.x)});const end=()=>{if(!drag)return;drag=null;car.style.scrollSnapType=''};car.addEventListener('pointerup',end);car.addEventListener('pointercancel',end)}
// spotlight toggle
const azb=$$('.fh-az-tg button'),aza=$('.fh-az-art');
if(azb.length){const set=b=>{azb.forEach(x=>x.setAttribute('aria-selected',x===b));if(aza)aza.dataset.a=b.dataset.a;$$('#fhAzP [data-a]').forEach(p=>p.hidden=p.dataset.a!==b.dataset.a)};azb.forEach(b=>b.onclick=()=>set(b));set(azb[0])}
// timeline
const tlw=$('.fh-tl');
if(tlw){const S=JSON.parse(tlw.dataset.stages),unit=tlw.dataset.unit||'Day',max=+tlw.dataset.max,min=+(tlw.dataset.min||1);
const tl=$('#fhTl'),tf=$('#fhTlF'),td=$('#fhTlD'),ts=$('#fhTlS');tl.min=min;tl.max=max;tl.value=min;
const lab=d=>tlw.dataset.labels?JSON.parse(tlw.dataset.labels)[d]||unit+' '+d:unit+' '+d;
const tshow=()=>{const d=+tl.value;tf.style.width=((d-min)/(max-min)*100)+'%';td.textContent=lab(d);let s=S[0][1];S.forEach(x=>{if(d>=x[0])s=x[1]});ts.textContent=s};tl.addEventListener('input',tshow);tshow();
let ta=null;new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!RM){o.disconnect();let d=min;const stop=S[S.length-1][0];ta=setInterval(()=>{d+=Math.max(1,Math.round((max-min)/90));if(d>=stop){d=stop;clearInterval(ta)}tl.value=d;tshow()},28)}},{threshold:.6}).observe(tl);
tl.addEventListener('pointerdown',()=>clearInterval(ta))}
// frame
let tick=false;
const frame=()=>{tick=false;const y=scrollY;hdr&&hdr.classList.toggle('s',y>20);if(prog)prog.style.transform='scaleX('+(y/(document.documentElement.scrollHeight-innerHeight))+')';
 if(jr&&!mob()&&!RM){const r=jr.getBoundingClientRect(),p=clamp(-r.top/(jr.offsetHeight-innerHeight)),max=jt.scrollWidth-innerWidth;jt.style.transform='translateX('+(-p*Math.max(0,max))+'px)';const i=Math.min(js.length-1,Math.floor(p*js.length));js.forEach((c,k)=>c.classList.toggle('on',k===i));jn.textContent='0'+(i+1);jb.style.width=(p*100)+'%'}};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
if(!RM&&matchMedia('(pointer:fine)').matches){$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')})}
})();
(()=>{const $=window.$,$$=window.$$,RM=window.RM;
// decoder
const P=[
 ['conc','Concentration','How many sperm in each millilitre','million/mL',16,100,'Oligozoospermia','A low concentration. It is common and often has a treatable cause.'],
 ['total','Total sperm number','All the sperm in one ejaculate','million',39,250,'Low total count','Fewer sperm overall. Volume and concentration together explain why.'],
 ['prog','Progressive motility','Sperm that swim forward','%',30,80,'Asthenozoospermia','Reduced forward movement. Heat, smoking, infection and varicocele can all play a part.'],
 ['morph','Normal forms','Sperm with a typical shape','%',4,20,'Teratozoospermia','Fewer normally shaped sperm. On its own it is a weak predictor, so the doctor reads it with the rest.'],
 ['vol','Semen volume','The amount of fluid','mL',1.4,6,'Hypospermia','A low volume. It can come from an incomplete sample, a blockage or retrograde ejaculation.'],
 ['vit','Vitality','Sperm that are alive','%',54,100,'Necrozoospermia','Many sperm are not alive. A repeat test and a careful history come next.']];
const tabs=$('#fhDecTabs'),rg=$('#fhRange'),pan=$('.fh-dec-panel');let cur=0;
tabs.replaceChildren();
P.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',i===0);b.innerHTML='<b>'+p[1]+'</b><small>'+p[2]+'</small><em>'+p[4]+' '+p[3]+'</em>';b.onclick=()=>setP(i);b.onkeydown=e=>{const m={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(m){e.preventDefault();const j=(i+m+P.length)%P.length;tabs.children[j].focus();setP(j)}};tabs.append(b)});
const show=()=>{const p=P[cur],v=+rg.value,lo=v<p[4];$('#fhDv').textContent=p[0]==='vol'?v.toFixed(1):v;$('#fhGf').style.width=(v/p[5]*100)+'%';$('#fhGf').classList.toggle('lo',lo);const vb=$('#fhVerd');vb.classList.toggle('lo',lo);vb.innerHTML=lo?'<b>Below the WHO lower limit.</b> The term is '+p[6].toLowerCase()+'. '+p[7]:'<b>At or above the WHO lower limit.</b> This measure is within the reference range. The doctor still reads it alongside the others.'};
const setP=i=>{cur=i;const p=P[i];[...tabs.children].forEach((b,k)=>b.setAttribute('aria-selected',k===i));pan.classList.add('sw');setTimeout(()=>{$('#fhDk').textContent=p[1];$('#fhDt').textContent=p[2];$('#fhDu').textContent=p[3];$('#fhDref').textContent=p[4];rg.max=p[5];rg.step=p[0]==='vol'?0.1:1;rg.value=p[4];$('#fhGr').style.left=(p[4]/p[5]*100)+'%';show();pan.classList.remove('sw')},RM?0:200)};
rg.addEventListener('input',show);setP(0);
})();