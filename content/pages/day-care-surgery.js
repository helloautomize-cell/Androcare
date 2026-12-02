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
const T=[['Conventional','Removed, edges stitched',{quick:1,look:2,keep:0,stitch:0},'Fine dissolving stitches'],
['Stapler','Removed with a single-use device',{quick:3,look:2,keep:0,stitch:2},'Small staples that fall off'],
['Cosmetic','Removed with a planned cut line',{quick:1,look:3,keep:0,stitch:0},'Fine dissolving stitches'],
['Prepucioplasty','Tight ring widened, foreskin kept',{quick:2,look:2,keep:3,stitch:1},'A few small stitches']];
const O=[['all','Show all'],['quick','A quick procedure'],['look','The best appearance'],['keep','Keeping my foreskin'],['stitch','Fewer stitches to care for']];
const lab={quick:'Speed',look:'Appearance',keep:'Keeps foreskin',stitch:'Fewer stitches'};
const og=$('#fhChO'),gg=$('#fhChG');let cur='all';
og.replaceChildren();gg.replaceChildren();
O.forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o[1];b.setAttribute('aria-pressed',o[0]==='all');b.onclick=()=>{cur=o[0];[...og.children].forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};og.append(b)});
T.forEach((t,i)=>{const c=document.createElement('article');c.className='fh-chc';c.innerHTML='<span class="fh-chr">Best match</span><h3>'+t[0]+'</h3><p>'+t[1]+'</p>'+Object.keys(lab).map(k=>'<div class="fh-chm" data-k="'+k+'"><span>'+lab[k]+'</span><i>'+[0,1,2].map(n=>'<b class="'+(n<t[2][k]?'on':'')+'"></b>').join('')+'</i></div>').join('')+'<small>'+t[3]+'</small>';gg.append(c)});
const draw=()=>{const cs=[...gg.children];let best=-1,bi=-1;T.forEach((t,i)=>{if(cur!=='all'&&t[2][cur]>best){best=t[2][cur];bi=i}});
 cs.forEach((c,i)=>{const sc=cur==='all'?3:T[i][2][cur];c.classList.toggle('best',i===bi);c.classList.toggle('dim',cur!=='all'&&sc<best-1);c.style.order=cur==='all'?i:-T[i][2][cur];c.querySelectorAll('.fh-chm').forEach(m=>m.classList.toggle('hl',m.dataset.k===cur))})};
draw()})();