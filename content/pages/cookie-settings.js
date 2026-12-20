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
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.sp-up,.sp-lr').forEach(el=>io.observe(el));
// counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const n=+e.target.dataset.n;if(RM){e.target.textContent=n.toLocaleString('en-IN');return}
 const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-p,3)));e.target.textContent=v.toLocaleString('en-IN');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$('[data-n]').forEach(el=>cio.observe(el));
// chapter tabs scrollspy
const tabs=$$('#spTabs a'),secs=tabs.map(a=>document.querySelector(a.getAttribute('href')));
// timeline
const tl=$('#spTl'),fill=$('#spTlFill'),ms=$$('.sp-ms');
const onScroll=()=>{let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
 tabs.forEach((a,i)=>a.classList.toggle('on',i===cur));
 const on=tabs[cur];if(on){const box=on.parentElement;const l=on.offsetLeft-box.clientWidth/2+on.clientWidth/2;if(Math.abs(box.scrollLeft-l)>30)box.scrollTo({left:l,behavior:RM?'auto':'smooth'})}
 if(tl){const r=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));fill.style.strokeDashoffset=100-p*100;
  ms.forEach(m=>m.classList.toggle('on',m.getBoundingClientRect().top<innerHeight*.62))}};
let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{onScroll();tk=0})}},{passive:true});onScroll();
// awards filter by year
const aw=$('#spAw'),yb=$$('#spYears button'),cards=$$('#spAw .sp-a');
yb.forEach(b=>b.onclick=()=>{yb.forEach(x=>x.setAttribute('aria-pressed',x===b));const y=b.dataset.y;
 if(y==='all'){aw.classList.remove('f');cards.forEach(c=>c.classList.remove('hit'));return}
 aw.classList.add('f');let first=null;cards.forEach(c=>{const hit=c.dataset.y.split(' ').some(v=>v===y||(y==='2017'&&(v==='2017')));c.classList.toggle('hit',hit);if(hit&&!first)first=c});
 if(first){const r=first.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)first.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}});
// hover a card highlights its year pill
cards.forEach(c=>{c.addEventListener('mouseenter',()=>{const ys=c.dataset.y.split(' ');yb.forEach(b=>b.classList.toggle('pk',ys.includes(b.dataset.y)))});c.addEventListener('mouseleave',()=>yb.forEach(b=>b.classList.remove('pk')))});
})();
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
// portrait parallax
const port=document.getElementById('spPort');if(port&&fine&&!RM){const h=port.closest('.sp-hero');h.addEventListener('mousemove',e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;port.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*6}deg) translate(${x*10}px,${y*8}px)`});h.addEventListener('mouseleave',()=>port.style.transform='')}
// awards spotlight + tilt
const rec=document.getElementById('recognition');if(rec&&fine&&!RM){rec.addEventListener('mousemove',e=>{const r=rec.getBoundingClientRect();rec.style.setProperty('--mx',(e.clientX-r.left)+'px');rec.style.setProperty('--my',(e.clientY-r.top)+'px')});
 rec.querySelectorAll('.sp-a').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>c.style.transform='')})}
// microscope lens
const mag=document.querySelector('#spMag .sp-mag-in');if(!mag)return;const btns=[...document.querySelectorAll('.sp-mbtns button')];
let cx=50,cy=50,tx=50,ty=50,idle=true,t0=performance.now(),hold=0;
const size=()=>{const w=mag.getBoundingClientRect().width;mag.style.setProperty('--lw',(w*.34)+'px');mag.style.setProperty('--r',(w*.17/1.7)+'px')};size();addEventListener('resize',size);
const em=mag.querySelector('.sp-mlab'),S=[[56,76.8,'Testicular artery: kept'],[79.7,51.6,'Vas deferens: untouched'],[18,50,'Lymphatic channel: spared'],[35.7,82.1,'Lymphatic channel: spared'],[71.7,68.9,'Lymphatic channel: spared'],[66.3,83.7,'Lymphatic channel: spared'],[53,16.3,'Lymphatic channel: spared'],[29.2,43.4,'Dilated vein: tied'],[45.3,33.7,'Dilated vein: tied'],[43,62.6,'Dilated vein: tied'],[61,49.5,'Dilated vein: tied'],[25,68.9,'Dilated vein: tied'],[74.7,28.9,'Dilated vein: tied'],[34.2,21,'Dilated vein: tied']];let lab='';
const set=()=>{mag.style.setProperty('--x',cx+'%');mag.style.setProperty('--y',cy+'%');let best=null,bd=7;S.forEach(q=>{const d=Math.hypot(q[0]-cx,(q[1]-cy)*.63);if(d<bd){bd=d;best=q[2]}});const L=best||'Magnified view';if(L!==lab){lab=L;em.textContent=L;em.classList.toggle('hl',!!best)}};
const pt=e=>{const s=mag.getBoundingClientRect();tx=Math.max(5,Math.min(95,(e.clientX-s.left)/s.width*100));ty=Math.max(5,Math.min(95,(e.clientY-s.top)/s.height*100));idle=false;btns.forEach(b=>b.classList.remove('on'))};
mag.addEventListener('pointermove',pt);mag.addEventListener('pointerdown',pt);mag.addEventListener('pointerleave',()=>{hold=performance.now()+2500;idle=true});
btns.forEach(b=>b.onclick=()=>{tx=+b.dataset.x;ty=+b.dataset.y;idle=true;hold=performance.now()+5000;btns.forEach(x=>x.classList.toggle('on',x===b))});
if(RM){set();return}
let vis=false;new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(mag);
const loop=t=>{if(vis){if(idle&&t>hold){const k=(t-t0)/1000;tx=50+30*Math.sin(k*.45);ty=52+26*Math.sin(k*.7+1)}cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;set()}requestAnimationFrame(loop)};requestAnimationFrame(loop)})();

(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// interactive steps with autoplay
$$('[data-steps]').forEach(w=>{const bs=$$('.sx-stb',w),ps=$$('.sx-stp',w);let i=0,t0=0,auto=!RM,vis=false;
 const go=n=>{i=n;bs.forEach((b,k)=>{b.setAttribute('aria-selected',k===n);b.tabIndex=k===n?0:-1;$('i',b).style.width='0'});ps.forEach((p,k)=>p.classList.toggle('on',k===n));t0=performance.now()};
 bs.forEach((b,k)=>{b.onclick=()=>{auto=false;go(k)};b.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();auto=false;go((i+1)%bs.length);bs[i].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();auto=false;go((i-1+bs.length)%bs.length);bs[i].focus()}}});
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)t0=performance.now()},{threshold:.3}).observe(w);
 const D=6500;const tick=t=>{if(auto&&vis){const p=Math.min(1,(t-t0)/D);$('i',bs[i]).style.width=p*100+'%';if(p>=1)go((i+1)%bs.length)}requestAnimationFrame(tick)};go(0);requestAnimationFrame(tick)});
// checklist with ring
$$('[data-check]').forEach(w=>{const key='ac-ck-'+w.dataset.check,ins=$$('input',w),ring=$('.sx-ring'),fg=ring&&$('.fg',ring),num=ring&&$('b',ring),msg=ring&&$('p',ring);
 const saved=store.get(key)||[];ins.forEach((x,k)=>x.checked=!!saved[k]);
 const up=()=>{const n=ins.filter(x=>x.checked).length,T=ins.length;if(fg)fg.style.strokeDashoffset=377-377*n/T;if(num)num.textContent=n+'/'+T;if(ring)ring.classList.toggle('done',n===T);if(msg)msg.textContent=n===T?'All set. See you at the clinic.':n?'Good progress. Tick the rest as you pack.':'Tick each item as you pack. Your ticks stay on this device.';store.set(key,ins.map(x=>x.checked))};
 ins.forEach(x=>x.onchange=up);up()});
// faq search + chips
const q=$('#sxQ');if(q){const items=$$('.fh-q'),groups=$$('.sx-fg'),chips=$$('.sx-chips button'),cnt=$('#sxCount'),empty=$('.sx-empty');let cat='all';
 items.forEach(it=>{it._s=$('summary',it).innerHTML;it._p=$('p',it).innerHTML});
 chips.forEach(c=>{const n=c.dataset.cat==='all'?items.length:items.filter(i=>i.closest('.sx-fg').dataset.cat===c.dataset.cat).length;const em=$('em',c);if(em)em.textContent=n});
 const esc=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
 const run=()=>{const v=q.value.trim().toLowerCase(),re=v.length>1?new RegExp('('+esc(v)+')(?![^<]*>)','gi'):null;let shown=0;
  items.forEach(it=>{const g=it.closest('.sx-fg').dataset.cat,txt=(it._s+' '+it._p).replace(/<[^>]+>/g,' ').toLowerCase();const ok=(cat==='all'||g===cat)&&(!v||txt.includes(v));it.hidden=!ok;
   $('summary',it).innerHTML=re?it._s.replace(re,'<mark class="sx-hl">$1</mark>'):it._s;$('p',it).innerHTML=re?it._p.replace(re,'<mark class="sx-hl">$1</mark>'):it._p;if(ok){shown++;if(v.length>2)it.open=true}});
  groups.forEach(g=>g.hidden=!$$('.fh-q',g).some(i=>!i.hidden));if(cnt)cnt.textContent=shown+' of '+items.length+' questions';if(empty)empty.classList.toggle('on',!shown)};
 q.addEventListener('input',run);chips.forEach(c=>c.onclick=()=>{cat=c.dataset.cat;chips.forEach(x=>x.setAttribute('aria-pressed',x===c));run()});
 const ex=$('#sxExpand');if(ex)ex.onclick=()=>{const open=ex.dataset.o!=='1';items.forEach(i=>{if(!i.hidden)i.open=open});ex.dataset.o=open?'1':'0';ex.textContent=open?'Collapse all':'Expand all'};run()}
// whatsapp message builder
const bf=$('#sxBuild');if(bf){const out=$('#sxOut'),go=$('#sxGo');const up=()=>{const g=n=>{const x=bf.querySelector('input[name="'+n+'"]:checked');return x?x.value:''};const r=g('r'),d=g('d'),t=g('t'),l=g('l');
 let m='Hello Androcare, I would like to book a consultation with Dr. Rahul Reddy.';if(r)m+=' Reason: '+r+'.';if(d||t)m+=' Preferred time: '+[d,t].filter(Boolean).join(', ')+'.';if(l)m+=' Language: '+l+'.';
 out.textContent=m;go.href='https://wa.me/918332850090?text='+encodeURIComponent(m)};bf.addEventListener('change',up);up()}
// phone chat sequence
$$('.sx-phone[data-seq]').forEach(ph=>{const ms=$$('.sx-msg',ph),ty=$('.sx-typing',ph);if(RM){ms.forEach(m=>m.classList.add('in'));return}let run=false;
 const w=n=>new Promise(r=>setTimeout(r,n));
 const play=async()=>{if(run)return;run=true;for(;;){ms.forEach(m=>m.classList.remove('in'));await w(600);for(const m of ms){if(m.classList.contains('th')&&ty){m.parentNode.insertBefore(ty,m);ty.classList.add('on');await w(1300);ty.classList.remove('on')}m.classList.add('in');await w(900)}await w(5000)}};
 new IntersectionObserver(es=>{if(es[0].isIntersecting)play()},{threshold:.3}).observe(ph)});
// legal toc spy
const toc=$$('.sx-toc a');if(toc.length){const secs=toc.map(a=>document.querySelector(a.getAttribute('href')));const f=()=>{let c=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.35)c=i});toc.forEach((a,i)=>a.classList.toggle('on',i===c))};addEventListener('scroll',f,{passive:true});f()}
})();
// consent preferences panel
(function(){
function ls(){try{return localStorage}catch(e){return null}}
function read(){try{var s=ls();if(!s)return{};var v=s.getItem('ac-consent');return v?JSON.parse(v):{}}catch(e){return{}}}
function write(o){try{var s=ls();if(s)s.setItem('ac-consent',JSON.stringify(o))}catch(e){}}
var pref=document.getElementById('acPref'),ana=document.getElementById('acAna'),msg=document.getElementById('acMsg');
if(!pref)return;
var cur=read();
pref.checked=cur.preferences!==false;
ana.checked=cur.analytics===true;
function say(t){if(msg){msg.textContent=t;setTimeout(function(){msg.textContent=''},3000)}}
function dropGa(){try{document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')===0){var h=location.hostname.split('.');for(var i=0;i<h.length;i++){var d=h.slice(i).join('.');document.cookie=n+'=;Max-Age=0;path=/;domain=.'+d;}document.cookie=n+'=;Max-Age=0;path=/';}})}catch(e){}}
function save(p,a){var was=read().analytics===true;write({preferences:p,analytics:a,ts:Date.now()});try{window.dispatchEvent(new Event('ac-consent-change'))}catch(e){}if(!a){dropGa();if(was){say('Saved. Analytics is off from your next page.');return}}say('Saved on this device.')}
var b;
if(b=document.getElementById('acSave'))b.addEventListener('click',function(){save(pref.checked,ana.checked)});
if(b=document.getElementById('acAccept'))b.addEventListener('click',function(){pref.checked=true;ana.checked=true;save(true,true)});
if(b=document.getElementById('acReject'))b.addEventListener('click',function(){pref.checked=false;ana.checked=false;save(false,false)});
if(b=document.getElementById('acClear'))b.addEventListener('click',function(){try{var s=ls();if(s){var ks=[];for(var i=0;i<s.length;i++){var k=s.key(i);if(k&&(k.indexOf('ac-')===0||k.indexOf('androcare')===0))ks.push(k)}ks.forEach(function(k){s.removeItem(k)})}}catch(e){}dropGa();pref.checked=true;ana.checked=false;say('Cleared. Reloading.');setTimeout(function(){location.reload()},800)});
})();
