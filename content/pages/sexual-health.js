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
(()=>{const $=window.$,RM=window.RM;
const Q=[['How sure are you that you can get and keep an erection?',['Very low','Low','Moderate','High','Very high']],
['When you had erections with sexual stimulation, how often were they hard enough for penetration?',['Almost never','A few times','Sometimes, about half','Most times','Almost always']],
['During intercourse, how often could you keep the erection after penetration?',['Almost never','A few times','Sometimes, about half','Most times','Almost always']],
['During intercourse, how difficult was it to keep the erection until the end?',['Extremely difficult','Very difficult','Difficult','Slightly difficult','Not difficult']],
['When you attempted intercourse, how often was it satisfying for you?',['Almost never','A few times','Sometimes, about half','Most times','Almost always']]];
const R=[[22,'No sign of erection difficulty','Your answers fall in the range doctors consider normal. If something else worries you, such as timing or desire, the doctor is happy to talk it through.'],
[17,'Mild difficulty','A mild pattern that often responds to simple changes and treating the cause. A consultation can confirm what is behind it.'],
[12,'Mild to moderate difficulty','A pattern worth checking. Blood flow, hormones and stress are the usual suspects, and all are treatable.'],
[8,'Moderate difficulty','A clear pattern. An evaluation including blood tests is recommended, and effective treatments are available.'],
[5,'Severe difficulty','A strong pattern that deserves a proper evaluation soon, including a heart health check. Every stage has a treatment.']];
const body=$('#fhQzBody'),res=$('#fhQzRes'),N=$('#fhQzN'),B=$('#fhQzB');let a=[],i=0;
const show=()=>{N.textContent='Question '+(i+1)+' of 5';B.style.width=(i/5*100)+'%';body.classList.add('sw');
 setTimeout(()=>{body.innerHTML='<h3>'+Q[i][0]+'</h3><div class="fh-qz-opts">'+Q[i][1].map((o,k)=>'<button type="button" data-v="'+(k+1)+'"><i>'+(k+1)+'</i>'+o+'</button>').join('')+'</div>'+(i?'<button type="button" class="fh-qz-back">Back</button>':'');
 body.querySelectorAll('.fh-qz-opts button').forEach(b=>b.onclick=()=>{a[i]=+b.dataset.v;b.classList.add('pick');setTimeout(()=>{i++;i<5?show():done()},RM?0:260)});
 const bk=body.querySelector('.fh-qz-back');if(bk)bk.onclick=()=>{i--;show()};body.classList.remove('sw')},RM?0:180)};
const done=()=>{const s=a.reduce((x,y)=>x+y,0),r=R.find(x=>s>=x[0]);N.textContent='Your result';B.style.width='100%';body.hidden=true;res.hidden=false;$('#fhQzT').textContent=r[1];$('#fhQzD').textContent=r[2];
 let v=0;const arc=$('#fhQzArc'),S=$('#fhQzS');const t=setInterval(()=>{v++;S.textContent=v;arc.style.strokeDashoffset=100-v/25*100;if(v>=s)clearInterval(t)},RM?0:40)};
$('#fhQzAgain').onclick=()=>{a=[];i=0;res.hidden=true;body.hidden=false;show()};
show()})();