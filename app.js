(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
 e.target.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n;let i=0;const t=setInterval(()=>{c.textContent=(c.dataset.pre||'')+(++i);if(i>=n)clearInterval(t)},Math.max(35,1500/n))})}}),{threshold:.18});
all('.reveal').forEach(e=>io.observe(e));
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
// faíscas no hero
const sp=$('#sparks'),sx=sp.getContext('2d');let P=[];
function rs(){sp.width=sp.offsetWidth;sp.height=sp.offsetHeight;P=Array.from({length:70},()=>({x:Math.random()*sp.width,y:Math.random()*sp.height,r:Math.random()*2+.5,v:Math.random()*.5+.15,h:Math.random()<.5?32:322}))}
rs();addEventListener('resize',rs);
(function a(){sx.clearRect(0,0,sp.width,sp.height);P.forEach(p=>{p.y-=p.v;if(p.y<-5){p.y=sp.height+5;p.x=Math.random()*sp.width}sx.fillStyle=`hsla(${p.h},95%,65%,${.35+.4*Math.sin(p.y/40)})`;sx.beginPath();sx.arc(p.x,p.y,p.r,0,7);sx.fill()});requestAnimationFrame(a)})();
// galáxia: estrelas giram e aceleram conforme a rolagem
const ic=$('#inertia'),ix=ic.getContext('2d');let S=[],W=0,H=0,rot=0,vel=0,lastY=scrollY,sh=[];
function ri(){W=ic.width=ic.offsetWidth;H=ic.height=ic.offsetHeight;const R=Math.hypot(W,H)*.55;S=Array.from({length:520},()=>{const r=Math.pow(Math.random(),1.5)*R,arm=(Math.random()*3|0)*2.094;return{r,a:arm+r*.0045+(Math.random()-.5)*.7,z:Math.random()*1.6+.3,c:['#ffffff','#ffd9a8','#ff8ccf','#b58cff'][Math.random()*4|0],t:Math.random()*6.28,big:Math.random()<.05}})}
ri();addEventListener('resize',ri);
addEventListener('scroll',()=>{const d=Math.abs(scrollY-lastY);lastY=scrollY;vel=Math.min(.014,vel+d*.00008);if(d>40&&Math.random()<.2&&sh.length<2)sh.push({x:Math.random()*W,y:Math.random()*H*.5,l:0})},{passive:true});
function star(x,y,r){ix.beginPath();ix.moveTo(x,y-r*3);ix.quadraticCurveTo(x,y,x+r*3,y);ix.quadraticCurveTo(x,y,x,y+r*3);ix.quadraticCurveTo(x,y,x-r*3,y);ix.quadraticCurveTo(x,y,x,y-r*3);ix.fill()}
(function b(){ix.clearRect(0,0,W,H);vel*=.985;rot+=.00028+vel;const cx=W*.5,cy=H*.5,g=ix.createRadialGradient(cx,cy,0,cx,cy,Math.min(W,H)*.5);g.addColorStop(0,'#e0309a2e');g.addColorStop(.5,'#7b2fbe18');g.addColorStop(1,'transparent');ix.fillStyle=g;ix.fillRect(0,0,W,H);
 const now=performance.now()/1000;S.forEach(s=>{const a=s.a+rot*(1.6-Math.min(1.2,s.r/900));const x=cx+Math.cos(a)*s.r*1.15,y=cy+Math.sin(a)*s.r*.62;const tw=.6+.4*Math.abs(Math.sin(now*.7+s.t));ix.globalAlpha=tw*(s.big?.85:.6);ix.fillStyle=s.c;if(s.big){ix.shadowColor=s.c;ix.shadowBlur=9;star(x,y,s.z*1.6);ix.shadowBlur=0}else{ix.beginPath();ix.arc(x,y,s.z,0,7);ix.fill()}});
 ix.globalAlpha=1;sh=sh.filter(m=>{m.l+=7;m.x+=5;m.y+=2.7;const gr=ix.createLinearGradient(m.x,m.y,m.x-m.l*.9,m.y-m.l*.5);gr.addColorStop(0,'#ffffffcc');gr.addColorStop(1,'transparent');ix.strokeStyle=gr;ix.lineWidth=1.2;ix.globalAlpha=.55;ix.beginPath();ix.moveTo(m.x,m.y);ix.lineTo(m.x-m.l*.9,m.y-m.l*.5);ix.stroke();return m.l<200});
 requestAnimationFrame(b)})();
// texto cinético: palavras acendem conforme a rolagem
const KW=all('.kin');function kin(){KW.forEach(p=>{const r=p.getBoundingClientRect(),ws=[...p.querySelectorAll('.w')];const pr=Math.min(1,Math.max(0,(innerHeight*.88-r.top)/(r.height+innerHeight*.25)));const n=Math.round(pr*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))})}
addEventListener('scroll',kin,{passive:true});addEventListener('resize',kin);kin();
// depoimentos (YouTube quando data-yt tiver o ID; senão, vídeo leve do próprio site)
const pl=$('#player'),who=$('#who');
function show(b){all('#thumbs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const n=b.dataset.v,yt=b.dataset.yt;
 if(yt){pl.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1&cc_load_policy=1&hl=pt${b.dataset.start?`&start=${b.dataset.start}&end=${b.dataset.end}`:''}" title="${b.dataset.name}" allow="accelerometer;autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen loading="lazy"></iframe>`}
 else{pl.innerHTML=`<video id="vid" controls playsinline preload="none" poster="video/${n}.jpg" src="video/${n}.mp4"><track kind="captions" srclang="pt" label="Português" src="video/${n}.vtt" default></video>`;const v=$('#vid');if(b.dataset.auto){v.load();v.play().catch(()=>{})}}
 who.innerHTML=`<b>${b.dataset.name}</b><span>"${b.dataset.q}"</span>`}
all('#thumbs button').forEach(b=>b.onclick=()=>{b.dataset.auto=1;show(b)});
show($('#thumbs .on'));
})();