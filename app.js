(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
 e.target.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n;let i=0;const t=setInterval(()=>{c.textContent=++i;if(i>=n)clearInterval(t)},Math.max(35,1500/n))})}}),{threshold:.18});
all('.reveal').forEach(e=>io.observe(e));
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
// faíscas no hero
const sp=$('#sparks'),sx=sp.getContext('2d');let P=[];
function rs(){sp.width=sp.offsetWidth;sp.height=sp.offsetHeight;P=Array.from({length:70},()=>({x:Math.random()*sp.width,y:Math.random()*sp.height,r:Math.random()*2+.5,v:Math.random()*.5+.15,h:Math.random()<.5?32:322}))}
rs();addEventListener('resize',rs);
(function a(){sx.clearRect(0,0,sp.width,sp.height);P.forEach(p=>{p.y-=p.v;if(p.y<-5){p.y=sp.height+5;p.x=Math.random()*sp.width}sx.fillStyle=`hsla(${p.h},95%,65%,${.35+.4*Math.sin(p.y/40)})`;sx.beginPath();sx.arc(p.x,p.y,p.r,0,7);sx.fill()});requestAnimationFrame(a)})();
// inércia -> movimento (partículas aceleram conforme a rolagem)
const ic=$('#inertia'),ix=ic.getContext('2d');let D=[],prog=0;
function ri(){ic.width=ic.offsetWidth;ic.height=ic.offsetHeight;D=Array.from({length:90},()=>({x:Math.random()*ic.width,y:Math.random()*ic.height,r:Math.random()*3+1.5,a:Math.random()*6.28,c:['#f7931e','#e0309a','#7b2fbe'][Math.random()*3|0]}))}
ri();addEventListener('resize',ri);
addEventListener('scroll',()=>{const r=$('#oque').getBoundingClientRect();prog=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.6)))},{passive:true});
(function b(){ix.clearRect(0,0,ic.width,ic.height);const sp=Math.max(0,prog-.15)*4;D.forEach(d=>{d.x+=Math.cos(d.a)*sp;d.y+=Math.sin(d.a)*sp;d.a+=.01*sp;if(d.x<0)d.x=ic.width;if(d.x>ic.width)d.x=0;if(d.y<0)d.y=ic.height;if(d.y>ic.height)d.y=0;ix.globalAlpha=.55;ix.fillStyle=d.c;ix.shadowColor=d.c;ix.shadowBlur=14;ix.beginPath();ix.arc(d.x,d.y,d.r,0,7);ix.fill();if(sp>.5){ix.globalAlpha=.25;ix.strokeStyle=d.c;ix.lineWidth=d.r;ix.beginPath();ix.moveTo(d.x,d.y);ix.lineTo(d.x-Math.cos(d.a)*sp*7,d.y-Math.sin(d.a)*sp*7);ix.stroke()}});requestAnimationFrame(b)})();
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