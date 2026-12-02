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
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// reveals
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.tp-up,.tp-fig,.tp-chart,.tp-mx,.tp-cal').forEach(el=>io.observe(el));
// scrollspy + ring
const links=$$('#tpToc a'),secs=links.map(a=>document.querySelector(a.getAttribute('href'))),art=$('.tp-article'),ring=$('#tpRing'),pct=$('#tpPct');
const spy=()=>{let cur=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.35)cur=i});
 links.forEach((a,i)=>a.classList.toggle('on',i===cur));
 const on=links[cur];if(on&&innerWidth<=1100){const ol=on.closest('ol');const l=on.offsetLeft-ol.clientWidth/2+on.clientWidth/2;if(Math.abs(ol.scrollLeft-l)>30)ol.scrollTo({left:l,behavior:RM?'auto':'smooth'})}
 if(art){const r=art.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height));ring.style.strokeDashoffset=100-p*100;pct.textContent=Math.round(p*100)+'%'}};
let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{spy();tk=0})}},{passive:true});spy();
// hotspots
const cap=$('#tpWhatCap');$$('.tp-hs').forEach(b=>b.onclick=()=>{$$('.tp-hs').forEach(x=>x.classList.toggle('on',x===b));cap.textContent=b.dataset.t});
// tick list
const tb=$$('#tpTick button'),tn=$('#tpTickN'),tt=$('#tpTickT');
const tick=()=>{const n=tb.filter(b=>b.getAttribute('aria-pressed')==='true').length;tn.textContent=n+' of 6';
 tt.textContent=n===0?'Tick what applies to you.':n<3?'Worth mentioning at a routine visit. An examination will show whether a varicocele is there.':'Worth an examination and a scrotal Doppler. Most men need only one visit to know whether treatment would help.'};
tb.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');tick()});
// fit
const fo=$$('#tpFit .tp-fit-opts button'),cy=$('.tp-col.yes'),cn=$('.tp-col.no'),out=$('#tpFitOut');
fo.forEach(b=>b.onclick=()=>{fo.forEach(x=>x.classList.toggle('on',x===b));const col=b.dataset.v==='yes'?cy:cn;
 [cy,cn].forEach(c=>{c.classList.toggle('act',c===col);c.querySelectorAll('.tp-chipin').forEach(x=>x.remove())});
 const ch=document.createElement('div');ch.className='tp-chipin';ch.textContent=b.textContent;col.append(ch);out.textContent=b.dataset.t});
// procedure steps
const pin=$('#tpProc'),steps=$$('.tp-step');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){steps.forEach(s=>s.classList.toggle('on',s===e.target));pin.dataset.s=e.target.dataset.s}}),{rootMargin:'-45% 0px -45% 0px'});
steps.forEach(s=>sio.observe(s));
// sort
const mx=$('#tpMx');$$('#tpSort button').forEach(b=>b.onclick=()=>{$$('#tpSort button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const rows=[...mx.querySelectorAll('.tp-mr:not(.tp-mh)')];const first=new Map(rows.map(r=>[r,r.getBoundingClientRect().top]));
 rows.sort((a,c)=>a.dataset[b.dataset.k]-c.dataset[b.dataset.k]).forEach(r=>mx.append(r));
 if(!RM)rows.forEach(r=>{const d=first.get(r)-r.getBoundingClientRect().top;if(d){r.style.transition='none';r.style.transform='translateY('+d+'px)';requestAnimationFrame(()=>{r.style.transition='';r.style.transform=''})}})});
// calendar
const C={1:'Home the same day. Rest, wear the scrotal support and take pain relief regularly.',2:'Swelling and bruising are normal. Ten minutes of ice over a cloth helps.',3:'Short walks around the house. Keep the dressing dry.',4:'Most men need less pain relief from now.',5:'Many men return to desk work between day 5 and day 7.',7:'Wound check at the clinic. Showering is usually fine.',10:'Bruising fading. Keep wearing support during the day.',14:'Light exercise can usually restart if the wound is comfortable, as your surgeon advises.',21:'Most swelling has settled. Heavier lifting may be allowed after review.',28:'Back to normal routine for most men. The semen test comes at three to four months.'};
const g=$('#tpCalG'),cd=$('#tpCalD'),ct=$('#tpCalT');
const note=d=>{let k=d;while(k>0&&!C[k])k--;return C[d]?C[d]:'Continuing to heal. '+(C[k]||'')};
g.replaceChildren();
for(let d=1;d<=28;d++){const b=document.createElement('button');b.type='button';b.textContent=d;if(C[d])b.className='m';b.style.transitionDelay=(RM?0:d*18)+'ms';
 b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cd.textContent='Day '+d;ct.textContent=note(d)};g.append(b)}
g.firstChild.click();
})();
(()=>{const c=document.getElementById('tpCal');if(!c)return;new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(()=>c.querySelectorAll('.tp-cal-g button').forEach(b=>b.style.transitionDelay=''),1400)}}).observe(c)})();