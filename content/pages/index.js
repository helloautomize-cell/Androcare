(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(RM)addEventListener('DOMContentLoaded',()=>document.querySelectorAll('svg').forEach(v=>v.pauseAnimations&&v.pauseAnimations()));
const root=document.documentElement;
if(!RM)root.classList.add('js');
const visualLoad=()=>{if(visualLoad.done)return;visualLoad.done=true;fetch('/fragments/index-visuals.json').then(r=>r.json()).then(f=>$$('[data-frag]').forEach(el=>{el.innerHTML=f[el.dataset.frag]||''})).catch(()=>{})};
if(!RM&&matchMedia('(min-width:761px)').matches){const lv=()=>visualLoad();if('requestIdleCallback' in window)requestIdleCallback(lv,{timeout:2200});else setTimeout(lv,900)}

const lazySecs=$$('main section:not(.hB)'),markLazy=el=>el.classList.add('lazy-on');
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){markLazy(e.target);lio.unobserve(e.target)}}),{rootMargin:'90% 0px'});
lazySecs.forEach(el=>lio.observe(el));
const revealAllLazy=()=>lazySecs.forEach(markLazy);addEventListener('focusin',revealAllLazy,{once:true});addEventListener('keydown',revealAllLazy,{once:true});addEventListener('touchstart',revealAllLazy,{once:true,passive:true});
let lazyI=0;const revealLazy=()=>{if(lazyI<lazySecs.length)markLazy(lazySecs[lazyI++]);if(lazyI<lazySecs.length)setTimeout(()=>(window.requestIdleCallback||setTimeout)(revealLazy,window.requestIdleCallback?{timeout:900}:100),700)};
setTimeout(()=>(window.requestIdleCallback||setTimeout)(revealLazy,window.requestIdleCallback?{timeout:1200}:150),3600);
// split statement into words (text stays real)
const say=$('#say');
(function split(el){[...el.childNodes].forEach(n=>{if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)});n.replaceWith(f)}else{n.classList.add('w')}})})(say);
const words=$$('#say .w');
// hero intro
requestAnimationFrame(()=>setTimeout(()=>$('#hero').classList.add('ready'),60));
// text size
$('#tsA').onclick=()=>document.body.classList.remove('big');$('#tsB').onclick=()=>document.body.classList.add('big');
// reveals
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.tile').forEach(e=>io.observe(e));
// counters + ring
const fmt=n=>n.toLocaleString('en-IN');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.to,plus=el.hasAttribute('data-plus');if(RM)return;let s;const f=t=>{s??=t;const p=Math.min((t-s)/1600,1),v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=fmt(v)+(plus?'+':'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
$$('[data-to]').forEach(e=>cio.observe(e));

// week today
$$('#week > div')[(new Date().getDay()+6)%7]?.classList.add('td');
// microscope dots
const chaps=$$('.chap'),ills=$$('.ill'),mdots=$('#mdots'),pills=[['Head carries the DNA','Tail moves it forward','10 µm','sperm'],['Coiled tubes make sperm','Testosterone cells','1 cm','testis'],['Enlarged veins','Testis below','1 cm','veins'],['Fine tubes carry sperm','A blockage','1 mm','tubes'],['Pituitary signal','Testes respond','not to scale','signal'],['Healthy vessels','Steady blood flow','not to scale','flow']];
mdots.replaceChildren();
chaps.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Chapter '+(i+1));b.innerHTML='<i></i>';b.onclick=()=>{if(mob()||RM)setCh(i);else{const m=$('#microscope'),r=m.getBoundingClientRect();scrollTo({top:scrollY+r.top+(m.offsetHeight-innerHeight)*(i+.5)/6,behavior:'smooth'})}};mdots.append(b)});
let cur=-1;function setCh(i){if(i===cur)return;cur=i;chaps.forEach((c,k)=>c.classList.toggle('on',k===i));$$('.ill').forEach((c,k)=>c.classList.toggle('on',k===i));$$('#mdots button').forEach((b,k)=>b.setAttribute('aria-current',k===i));$('#pA').textContent=pills[i][0];$('#pB').textContent=pills[i][1];$('#scl').textContent=pills[i][2];$('#ghost').textContent=pills[i][3]}
setCh(0);
const mob=()=>innerWidth<=1100;
const t0=Date.now();setInterval(()=>{$('#spc').textContent=fmt(Math.round((Date.now()-t0)/1000*1500))},200);
// magnetic + tilt + spotlight + cursor + parallax
if(!RM&&matchMedia('(pointer:fine)').matches){
  $$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
  $$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.transform=`perspective(900px) rotateX(${(.5-y)*7}deg) rotateY(${(x-.5)*9}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
  const cu=$('#cursor');let cx=0,cy=0,tx=0,ty=0;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});(function loop(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;cu.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
  $('#hero').addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('.fc[data-depth]').forEach(c=>{const d=+c.dataset.depth;c.style.translate=`${x*d}px ${y*d}px`});const sl=$('.sealH');if(sl)sl.style.translate=`${x*-14}px ${y*-10}px`});
}
const vs=$$('.vstep'),vr=$$('#vrail li'),vrail=$('#vrail');let vi=0;
const vpin=()=>!RM&&matchMedia('(min-width:901px) and (min-height:621px)').matches;
function setV(i){if(i===vi)return;vi=i;vs.forEach((s,k)=>s.classList.toggle('on',k===i));vr.forEach((l,k)=>{l.classList.toggle('cur',k===i);l.classList.toggle('done',k<i)})}
if(!vpin()){vs.forEach(s=>s.classList.add('static'));if(RM)vs.forEach(s=>s.classList.add('on'));else{const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');vio.unobserve(e.target)}}),{threshold:.3});vs.forEach(s=>vio.observe(s))}}
const splitOne=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement('span');s.className='sw';[...w].forEach(ch=>{const k=document.createElement('span');k.className='ch';k.style.setProperty('--i',i++);k.textContent=ch;s.append(k)});f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(el)};
let rio;
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sio.unobserve(e.target);splitOne(e.target);rio.observe(e.target)}}),{rootMargin:'320px 0px'});
$$('.split').forEach(e=>sio.observe(e));
rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.dframe,.dport,.pph,.ptile,.xA,.xD,#moments').forEach(e=>rio.observe(e));
// concerns
{const Q=[['01 · Fertility','We\'re trying for a baby','About half of couples who struggle to conceive have a male factor. It is common, and it is often treatable.','A low count, poor movement or a varicocele','A semen analysis and an examination','male infertility','/male-infertility/','i-baby'],
['02 · Sexual health','Erection problems','Often linked to blood flow, hormones or stress. The cause comes first, then the treatment.','Blood flow, hormones, stress or a medicine side effect','A private conversation, an examination and blood tests','erection problems','/sexual-health/','i-heart'],
['03 · Sexual health','Early or delayed ejaculation','Very common, and very treatable. The first visit is simply a conversation.','A pattern with a clear and treatable cause','A private conversation with the doctor','ejaculation problems','/sexual-health/','i-zap'],
['04 · Microsurgery','Swollen veins or a dull ache','Often a varicocele, enlarged veins above the testis. Many need no surgery at all.','A varicocele','An examination and a scrotal Doppler','varicocele','/microsurgery/','i-act'],
['05 · Day-care surgery','Foreskin problems','Tightness or repeated infections. Stapler, cosmetic and foreskin-saving options are all available.','A tight foreskin or repeated infections','An examination, then a choice of techniques','circumcision','/day-care-surgery/','i-cut'],
['06 · Men\'s health','Prostate or pelvic pain','A dedicated prostatitis clinic for pain that keeps coming back.','Prostatitis or long-standing pelvic pain','A detailed history and an examination','prostate or pelvic pain','#svc-men','i-drop'],
['07 · Hormones','Low energy or desire','Could be low testosterone, though sleep, weight and stress matter too.','Low testosterone, or something simpler','A morning blood test','low testosterone','#svc-men','i-sun'],
['08 · Puberty clinic','A concern about my son','Questions about puberty and growth, handled gently, with a parent in the room.','Normal variation, or something worth a closer look','A consultation at the puberty clinic','the puberty clinic','#svc-men','i-users']];
const btns=$$('#qlist button'),pan=$('#qpanel'),wrap=$('.qwrap');let qi=0,qt=null,manual=false;btns.forEach(b=>{b.querySelectorAll('.qprog').forEach(x=>x.remove());const s=document.createElement('span');s.className='qprog';b.append(s)});
const setQ=i=>{qi=i;btns.forEach((b,k)=>b.setAttribute('aria-selected',k===i));pan.classList.add('sw');pan.classList.remove('go');setTimeout(()=>{const d=Q[i];$('#qK').textContent=d[0];$('#qT').textContent=d[1];$('#qD').textContent=d[2];$('#qO').textContent=d[3];$('#qF').textContent=d[4];const w=$('#qW');w.dataset.wa=d[5];w.href='https://wa.me/918332850090?text='+encodeURIComponent('Hello Androcare, I would like to ask about '+d[5]+'.');w.target='_blank';w.rel='noopener';$('#qL').href=d[6];$$('.qsc').forEach((x,k)=>x.classList.toggle('on',k===i));pan.classList.remove('sw');requestAnimationFrame(()=>pan.classList.add('go'))},RM?0:260)};
const tick=()=>{clearTimeout(qt);if(manual||RM)return;qt=setTimeout(()=>{if(!wrap.classList.contains('paused'))setQ((qi+1)%Q.length);tick()},6000)};
btns.forEach((b,k)=>{b.onclick=()=>{manual=true;wrap.classList.add('manual');clearTimeout(qt);setQ(k)};b.onkeydown=e=>{const m={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(m){e.preventDefault();const j=(k+m+btns.length)%btns.length;btns[j].focus();btns[j].click()}}});
wrap.addEventListener('mouseenter',()=>wrap.classList.add('paused'));wrap.addEventListener('mouseleave',()=>wrap.classList.remove('paused'));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setQ(0);tick()}},{threshold:.35}).observe(wrap);if(RM)wrap.classList.add('manual')}
// procedure explorer
{const rows=$$('#xRows button'),A=$('#xA'),N=$('#xN'),ring=$('#xRing'),P=$('#xP');let xi=0,xt=null,man=false,anim=null;
const g=$('.xticks');g.replaceChildren();for(let k=0;k<60;k++){const a=k*6*Math.PI/180,r1=92,r2=k%5?96:99;const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',100+r1*Math.sin(a));l.setAttribute('y1',100-r1*Math.cos(a));l.setAttribute('x2',100+r2*Math.sin(a));l.setAttribute('y2',100-r2*Math.cos(a));g.append(l)}
const count=(to,plus)=>{cancelAnimationFrame(anim);if(RM){N.textContent=fmt(to)+(plus?'+':'');return}const from=parseInt(N.textContent.replace(/\D/g,''))||0;let s;const f=t=>{s??=t;const p=Math.min((t-s)/900,1),v=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));N.textContent=fmt(v)+(plus?'+':'');if(p<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)};
const setX=i=>{xi=i;const b=rows[i],n=+b.dataset.n,pct=Math.round(n/6000*100);rows.forEach((r,k)=>r.setAttribute('aria-selected',k===i));A.classList.add('sw');count(n,b.hasAttribute('data-plus'));ring.style.strokeDashoffset=100-pct;P.textContent=pct+'%';setTimeout(()=>{$('#xL').textContent=b.dataset.l;$('#xD').textContent=b.dataset.d;A.classList.remove('sw')},RM?0:220)};
const tk=()=>{clearTimeout(xt);if(man||RM)return;xt=setTimeout(()=>{if(!A.matches(':hover'))setX((xi+1)%rows.length);tk()},4500)};
rows.forEach((b,k)=>b.onclick=()=>{man=true;clearTimeout(xt);setX(k)});
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();if(!RM)N.textContent='0+';setX(0);tk()}},{threshold:.35}).observe(A)}
// patient dots
{const d=$('#xDots');d.replaceChildren();for(let k=0;k<60;k++){const i=document.createElement('i');i.title=fmt((k+1)*1000)+' patients';d.append(i)}const ds=[...d.children];new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();ds.forEach((x,k)=>RM?x.classList.add('on'):setTimeout(()=>x.classList.add('on'),k*28))}},{threshold:.4}).observe(d)}
// lab tabs
{const bs=$$('#labt button'),D=$('#labd');bs.forEach(b=>{const go=()=>{if(b.getAttribute('aria-selected')==='true')return;bs.forEach(x=>x.setAttribute('aria-selected',x===b));D.classList.add('sw');setTimeout(()=>{D.textContent=b.dataset.d;D.classList.remove('sw')},RM?0:200)};b.onclick=go;b.onmouseenter=go})}
// moments stack
{const M=$('#moments'),figs=$$('#mstack .mo'),bars=$$('#mobar i'),tx=$('.motext');let mi=0,mt=null;const n=figs.length;
const lay=()=>figs.forEach((f,k)=>f.dataset.p=(k-mi+n)%n);
const setM=(i,dir=1)=>{const prev=figs[mi];if(dir>0&&!RM){prev.classList.add('out');setTimeout(()=>prev.classList.remove('out'),700)}mi=(i+n)%n;lay();tx.classList.add('sw');bars.forEach((b,k)=>{b.classList.toggle('done',k<mi);b.classList.remove('cur')});void M.offsetWidth;bars[mi].classList.add('cur');setTimeout(()=>{$('#moN').textContent=String(mi+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');$('#moT').textContent=figs[mi].dataset.t;$('#moS').textContent=figs[mi].dataset.s;tx.classList.remove('sw')},RM?0:250)};
const auto=()=>{clearInterval(mt);if(RM)return;mt=setInterval(()=>{if(!M.classList.contains('paused'))setM(mi+1)},5000)};
$('#moNext').onclick=()=>{setM(mi+1);auto()};$('#moPrev').onclick=()=>{setM(mi-1,-1);auto()};figs.forEach(f=>f.onclick=()=>{setM(mi+1);auto()});
M.addEventListener('mouseenter',()=>M.classList.add('paused'));M.addEventListener('mouseleave',()=>M.classList.remove('paused'));
lay();bars[0].classList.add('cur');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();auto()}},{threshold:.3}).observe(M)}
// clinic parallax
{const ph=$$('.pph');if(!RM){const par=()=>{ph.forEach(p=>{if(!p.classList.contains('in'))return;const r=p.getBoundingClientRect(),c=(r.top+r.height/2-innerHeight/2)/innerHeight;p.style.setProperty('--py',(c*-40).toFixed(1)+'px')})};ph.forEach(p=>p.addEventListener('transitionend',e=>{if(e.propertyName==='transform'&&e.target===p.querySelector('img'))p.classList.add('settled')}));addEventListener('scroll',()=>requestAnimationFrame(par),{passive:true})}}

{const wall=$('#rcWall'),line=$('#rcLine'),cards=$$('#rcWall .rc-c'),fb=$$('.rc-filt button'),pips=$$('.rc-pips span');
const cols={};const yrs=[];for(let y=2010;y<=2025;y++)yrs.push(String(y));yrs.push('gov');
line.replaceChildren();
yrs.forEach(y=>{const c=document.createElement('div');c.className='rc-yc';c.dataset.y=y;const l=document.createElement('span');l.textContent=y==='gov'?'Gov.':"'"+y.slice(2);if(y==='2010'||y==='2025')l.textContent=y;c.append(l);line.append(c);cols[y]=c});
let k=0;const dots=[];
cards.forEach((c,i)=>{c.style.setProperty('--k',i);if(c.classList.contains('rc-lead'))return;c._d=[];c.dataset.y.split(' ').forEach(y=>{const col=cols[y];if(!col)return;const d=document.createElement('i');d.className='rc-dot';d.style.setProperty('--k',k++);d._c=c;d.title=(c.querySelector('h3')||{}).textContent||'';col.append(d);col.classList.add('has');c._d.push(d);dots.push(d)})});
const lead=$('.rc-lead');if(lead)lead._d=dots.filter(d=>/Hall of Fame/.test(d.title));
const hot=(c,on)=>{c.classList.toggle('hot',on);const ys=c.dataset.y.split(' ');(c._d||[]).forEach(d=>{d.classList.toggle('hot',on);d.parentNode.classList.toggle('hot',on)});if(c===lead||/Hall of Fame/.test(c.textContent))pips.forEach(p=>{if(ys.includes(p.textContent.slice(0,4)))p.classList.toggle('hot',on)})};
cards.forEach(c=>{c.addEventListener('mouseenter',()=>hot(c,true));c.addEventListener('mouseleave',()=>hot(c,false));c.addEventListener('focusin',()=>hot(c,true));c.addEventListener('focusout',()=>hot(c,false))});
dots.forEach(d=>{d.addEventListener('mouseenter',()=>hot(d._c,true));d.addEventListener('mouseleave',()=>hot(d._c,false));d.addEventListener('click',()=>d._c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'}))});
fb.forEach(b=>b.onclick=()=>{const f=b.dataset.f;fb.forEach(x=>x.setAttribute('aria-pressed',x===b));wall.classList.toggle('filt',f!=='all');cards.forEach(c=>c.classList.toggle('off',f!=='all'&&c.dataset.c!==f));dots.forEach(d=>d.classList.toggle('dim',f!=='all'&&d._c.dataset.c!==f))});
if(!RM&&matchMedia('(pointer:fine)').matches)cards.forEach(c=>{c.addEventListener('pointermove',e=>{if(!wall.classList.contains('done'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.setProperty('--ry',(x*8).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*8).toFixed(2)+'deg')});c.addEventListener('pointerleave',()=>c.classList.remove('tilt'))});
const nums=$$('.rc-nums b[data-rc]');
new IntersectionObserver((es,o)=>{es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);e.target.classList.add('in');if(e.target===wall)setTimeout(()=>wall.classList.add('done'),RM?0:1900)})},{rootMargin:'0px 0px -10% 0px'}).observe(wall);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();line.classList.add('in');nums.forEach(n=>{const to=+n.dataset.rc;if(RM||to>999)return;let s;const f=t=>{s??=t;const p=Math.min((t-s)/1100,1);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};n.textContent='0';requestAnimationFrame(f)})}},{threshold:.3}).observe(line)}
{const seg=$('.bp-seg'),mb=$$('.bp-seg button'),its=$$('#bpList .bp-it'),pass=$('#bpPass'),st=$('#bpStamps'),arc=$('#bpArc'),N=$('#bpN'),Of=$('#bpOf'),cta=$('#bpCta'),ctaT=$('#bpCtaT'),ty=$('#bpType');
let S={m:'fert',d:{},day:null};try{const v=JSON.parse(localStorage.getItem('acPrep')||'null');if(v&&v.m)S=Object.assign(S,v)}catch(e){}
const save=()=>{try{localStorage.setItem('acPrep',JSON.stringify(S))}catch(e){}};
const vis=()=>its.filter(i=>i.dataset.for==='all'||i.dataset.for===S.m);
let wasReady=false;
const render=(anim)=>{mb.forEach(b=>b.setAttribute('aria-checked',b.dataset.m===S.m));seg.dataset.m=S.m;
  its.forEach(i=>{const show=i.dataset.for==='all'||i.dataset.for===S.m;if(show&&i.hidden&&anim&&!RM){i.hidden=false;i.classList.add('enter');requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.remove('enter')))}else i.hidden=!show;const on=!!S.d[i.dataset.k];i.classList.toggle('on',on);i.querySelector('.bp-row').setAttribute('aria-checked',on)});
  const v=vis(),n=v.filter(i=>S.d[i.dataset.k]).length,all=n===v.length;
  st.innerHTML='';v.forEach(i=>{const li=document.createElement('li');li.className=S.d[i.dataset.k]?'on':'';li.innerHTML='<i>✓</i>';li.append(i.querySelector('.bp-tx b').textContent);st.append(li)});
  N.textContent=n;Of.textContent='of '+v.length+' ready';arc.style.strokeDashoffset=100-Math.round(n/v.length*100);
  const t=S.m==='fert'?'Fertility visit':'General visit';if(ty.textContent!==t){ty.classList.add('sw');setTimeout(()=>{ty.textContent=t;ty.classList.remove('sw')},RM?0:250)}
  pass.classList.toggle('ready',all);if(all&&!wasReady&&anim){pass.classList.remove('pop');void pass.offsetWidth;pass.classList.add('pop')}wasReady=all;
  ctaT.textContent=all?'I am ready. Book now':'Book on WhatsApp';
  cta.href='https://wa.me/918332850090?text='+encodeURIComponent('Hello Androcare, I would like to book a '+(S.m==='fert'?'fertility visit':'visit')+'.'+(S.day&&S.m==='fert'?' I am planning the semen test for '+fd(new Date(S.day))+'.':''))};
const fd=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
mb.forEach(b=>{b.onclick=()=>{if(S.m===b.dataset.m)return;S.m=b.dataset.m;save();render(true)};b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const o=mb.find(x=>x!==b);o.focus();o.click()}}});
its.forEach(i=>i.querySelector('.bp-row').onclick=()=>{S.d[i.dataset.k]=!S.d[i.dataset.k];save();render(true)});
// abstinence window
const days=$('#bpDays'),strip=$('#bpStrip'),out=$('#bpOut'),t0=new Date();t0.setHours(0,0,0,0);
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const pick=(d,anim)=>{S.day=d.getTime();[...days.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-checked',+b.dataset.t===S.day));strip.classList.remove('go');strip.innerHTML='';
  for(let x=-5;x<=0;x++){const s=document.createElement('span'),dd=add(d,x);s.style.setProperty('--x',x+5);s.className=x<=-2?'ok':x===0?'t':'';s.innerHTML=(x===0?'Test':x===-1?'Wait':'OK')+'<br>'+dd.toLocaleDateString('en-GB',{day:'numeric',month:'short'});strip.append(s)}
  requestAnimationFrame(()=>requestAnimationFrame(()=>strip.classList.add('go')));
  out.innerHTML='Last ejaculation between <b>'+fd(add(d,-5))+'</b> and <b>'+fd(add(d,-2))+'</b>, then nothing until the test.<small>The team confirms the exact window when you book.</small>';
  if(anim){S.d.win=true;save();render(true)}};
days.replaceChildren();
for(let n=1;n<=7;n++){const d=add(t0,n),b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.t=d.getTime();b.setAttribute('aria-checked','false');b.setAttribute('aria-label',fd(d));b.innerHTML=d.toLocaleDateString('en-GB',{weekday:'short'})+'<b>'+d.getDate()+'</b>';b.onclick=()=>pick(d,true);days.append(b)}
const saved=S.day&&[...days.querySelectorAll('button')].find(b=>+b.dataset.t===S.day);if(saved)pick(new Date(S.day),false);else S.day=null;
render(false)}

if(RM)$$('.lens svg').forEach(x=>x.pauseAnimations&&x.pauseAnimations());
// scroll engine
const hdr=$('#hdr'),prog=$('#prog'),jt=$('#jtrack'),jbar=$('#jbar'),jc=$('#jcount'),journey=$('#journey'),micro=$('#microscope'),lens=$('#lens'),tl=$('#tl2'),tlline=$('#tlline'),stops=$$('.stp'),svcs=$$('.svc');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function prog01(el){const r=el.getBoundingClientRect();return clamp(-r.top/(el.offsetHeight-innerHeight))}
let ticking=false;
const nearSet=new Set();
const nearIO=new IntersectionObserver(es=>es.forEach(e=>nearSet[e.isIntersecting?'add':'delete'](e.target)),{rootMargin:'120% 0px 120% 0px'});
[say,journey,micro,tl,svcs[0]?.parentElement].filter(Boolean).forEach(el=>nearIO.observe(el));
const near=el=>nearSet.has(el);
function frame(){ticking=false;const h=root.scrollHeight-innerHeight;
  hdr.classList.toggle('s',scrollY>60);prog.style.transform=`scaleX(${scrollY/h})`;
  // statement words
  if(near(say)){const sr=say.getBoundingClientRect(),sp=clamp((innerHeight*.85-sr.top)/(sr.height+innerHeight*.35));const lit=Math.round(sp*words.length);words.forEach((w,i)=>w.classList.toggle('on',RM||i<lit))}
  if(RM)return;
  // journey horizontal
  if(vpin()&&near(journey)){const p=prog01(journey);vrail.style.setProperty('--vp',p);setV(Math.min(5,Math.floor(p*6)))}
  // microscope
  if(!mob()&&near(micro)){const p=prog01(micro);setCh(Math.min(5,Math.floor(p*6)));lens.style.transform=`scale(${.82+Math.min(p*4,1)*.18}) rotate(${p*40}deg)`}
  // timeline
  if(near(tl)){const r=tl.getBoundingClientRect(),p=clamp((innerHeight*.8-r.top)/(innerHeight*.5));tlline.style.strokeDashoffset=1-p;stops.forEach((s,i)=>s.classList.toggle('on',p>=i/(stops.length-1)-.02))}
  // service stack scale
  if(innerWidth>760&&near(svcs[0]?.parentElement))svcs.forEach((s,i)=>{const n=svcs[i+1];if(!n){s.style.transform='';return}const nr=n.getBoundingClientRect(),sr2=s.getBoundingClientRect(),d=clamp((sr2.bottom-nr.top)/sr2.height);s.style.transform=`scale(${1-d*.06})`;s.style.filter=`brightness(${1-d*.25})`});
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
// whatsapp prefill
$$('[data-wa]').forEach(a=>{a.href='https://wa.me/918332850090?text='+encodeURIComponent('Hello Androcare, I would like to ask about '+a.dataset.wa+'.');a.target='_blank';a.rel='noopener'});
})();
// Home hero: entrance reveal, word-by-word headline, scroll and pointer parallax. Respects prefers-reduced-motion.
(()=>{const s=document.getElementById('hero');if(!s)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
s.querySelectorAll('h1 .w').forEach((w,i)=>w.style.transitionDelay=(.15+i*.09)+'s');
requestAnimationFrame(()=>setTimeout(()=>s.classList.add('ready'),60));

if(RM)return;
const img=document.getElementById('hBimg');
addEventListener('scroll',()=>{const y=scrollY;if(y>innerHeight*1.2)return;img.style.transform=`translateY(${y*-.07}px)`},{passive:true});
if(matchMedia('(pointer:fine)').matches){s.addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;img.parentElement.style.transform=`translate(${x*-10}px,${y*-6}px)`})}
})();
