const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const PAGES=[['index.html','Басты бет'],['drone.html','Дрон'],['sensors.html','Сенсорлар'],['mal.html','Мал'],['farm.html','Күнтізбе'],['ai.html','AI кеңесші'],['contact.html','Байланыс']];
function shell(){const p=location.pathname.split('/').pop()||'index.html';
document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap bar"><a class="logo" href="index.html"><i></i>AgTech</a><nav>${PAGES.map(([h,t])=>`<a href="${h}"${h==p?' class="on"':''}>${t}</a>`).join('')}</nav><a class="btn" href="contact.html">Хабарласу</a></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">AgTech · фермерге арналған ақылды егіншілік жүйесі · Алматы облысы · info@agtech.kz · <a href="contact.html" style="color:#f5c400">Байланыс</a></div></footer>`)}
const S={async get(k){try{const r=await fetch('api/data.php?k='+k);if(!r.ok)throw 0;return await r.json()}catch(e){return JSON.parse(localStorage.getItem('dl_'+k)||'null')}},
async set(k,v){localStorage.setItem('dl_'+k,JSON.stringify(v));try{await fetch('api/data.php?k='+k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)})}catch(e){}}};
const rnd=s=>()=>(s=Math.imul(s^s>>>15,1|s),s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296);
const MW=1400,MH=900;
function buildMap(seed=7){const c=document.createElement('canvas');c.width=MW;c.height=MH;const g=c.getContext('2d'),r=rnd(seed);
g.fillStyle='#a8925f';g.fillRect(0,0,MW,MH);
for(let n=0;n<9000;n++){g.fillStyle=r()>.5?'#9c8653':'#b8a370';g.fillRect(r()*MW,r()*MH,2,2)}
g.strokeStyle='#8f7a4a66';g.lineWidth=2;g.setLineDash([14,10]);
for(let i=1;i<4;i++){g.beginPath();g.moveTo(i*350-7,0);g.lineTo(i*350-7,MH);g.stroke()}
for(let j=1;j<3;j++){g.beginPath();g.moveTo(0,j*300-7);g.lineTo(MW,j*300-7);g.stroke()}g.setLineDash([]);
const pal=[['#78a23f','#69923a'],['#d1b13f','#bf9f30'],['#3f7d2e','#367026'],['#9db84e','#8ca740'],['#5e8f35','#4f7f2c']],P=[];
const names=['Бидай','Күнбағыс','Жүгері','Арпа','Сүрлем','Картоп','Жоңышқа','Қарақұмық'];
const speck=(x,y,w,h,a,b,n)=>{for(let i=0;i<n;i++){g.fillStyle=r()>.5?a:b;g.fillRect(x+r()*w,y+r()*h,2+r()*2,1+r()*2)}};
for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=i*350+14,y=j*300+14,w=322,h=272,k=j*4+i;
 let kind='field';if(k==11)kind='yard';else if(k==10)kind='pasture';else if(k==8)kind='pond';
 P.push({x,y,w,h,kind,name:kind=='field'?names[k%8]:kind});
 if(kind=='field'){const p=pal[k%5],hz=r()>.5;
  if(k==3){g.fillStyle='#b9a56b';g.fillRect(x,y,w,h);g.save();g.beginPath();g.arc(x+w/2,y+h/2,136,0,7);g.clip();g.fillStyle=p[0];g.fillRect(x,y,w,h);
   for(let q=14;q<140;q+=8){g.strokeStyle=p[1];g.lineWidth=4;g.beginPath();g.arc(x+w/2,y+h/2,q,0,7);g.stroke()}g.restore();speck(x,y,w,h,p[0],p[1],500)}
  else if(k==5){g.fillStyle='#8da650';g.fillRect(x,y,w,h);for(let q=0;q<5;q++){const gy=y+16+q*50;g.fillStyle='#00000035';g.fillRect(x+16,gy+7,290,40);g.fillStyle='#e6eee4';g.fillRect(x+12,gy,290,40);g.fillStyle='#b9cbb8';for(let l=0;l<290;l+=10)g.fillRect(x+12+l,gy,1.5,40);g.fillStyle='#ffffff90';g.fillRect(x+12,gy,290,6)}}
  else{g.fillStyle=p[0];g.fillRect(x,y,w,h);g.fillStyle=p[1];
   for(let s2=0;s2<(hz?h:w);s2+=8)hz?g.fillRect(x,y+s2,w,3):g.fillRect(x+s2,y,3,h);
   if(k==6){g.fillStyle='#d8c27a';g.fillRect(x,y,w,h);for(let s2=0;s2<h;s2+=8){g.fillStyle='#c9b268';g.fillRect(x,y+s2,w,3)}
    for(let b=0;b<14;b++){const bx=x+30+(b%5)*58,by=y+40+Math.floor(b/5)*80;g.fillStyle='#0004';g.beginPath();g.arc(bx+4,by+5,14,0,7);g.fill();g.fillStyle='#e7d28a';g.beginPath();g.arc(bx,by,14,0,7);g.fill();g.strokeStyle='#b99d4d';g.lineWidth=2;g.beginPath();g.arc(bx,by,8,0,7);g.stroke()}}
   const gd=g.createLinearGradient(x,y,x+w,y+h);gd.addColorStop(0,'#ffffff1a');gd.addColorStop(1,'#00000022');g.fillStyle=gd;g.fillRect(x,y,w,h);speck(x,y,w,h,p[0],p[1],700)}}
 if(kind=='pasture'){g.fillStyle='#8fb050';g.fillRect(x,y,w,h);speck(x,y,w,h,'#7ea043','#a0be5e',1300);g.fillStyle='#6a8f3c';g.beginPath();g.ellipse(x+80,y+200,50,30,0,0,7);g.fill()}
 if(kind=='pond'){g.fillStyle='#8fb050';g.fillRect(x,y,w,h);g.fillStyle='#c9bd8c';g.beginPath();g.ellipse(x+w/2,y+h/2,134,94,.3,0,7);g.fill();const wg=g.createRadialGradient(x+w/2,y+h/2,10,x+w/2,y+h/2,125);wg.addColorStop(0,'#3a8aa3');wg.addColorStop(1,'#2a6178');g.fillStyle=wg;g.beginPath();g.ellipse(x+w/2,y+h/2,125,85,.3,0,7);g.fill()}
 if(kind=='yard'){g.fillStyle='#a58d5a';g.fillRect(x,y,w,h);speck(x,y,w,h,'#94804f','#b59e69',500);
  [[20,20,120,50],[20,90,120,50],[160,20,60,120]].forEach(([a,b,cw,ch],n)=>{g.fillStyle='#00000040';g.fillRect(x+a+8,y+b+8,cw,ch);g.fillStyle=n==2?'#8d3b2e':'#b9492f';g.fillRect(x+a,y+b,cw,ch);g.fillStyle='#00000030';g.fillRect(x+a+cw/2,y+b,cw/2,ch);g.fillStyle='#ffffff25';g.fillRect(x+a,y+b,cw,4)});
  g.fillStyle='#0004';g.beginPath();g.arc(x+266,y+66,24,0,7);g.fill();const sg=g.createRadialGradient(x+258,y+54,2,x+260,y+60,24);sg.addColorStop(0,'#f2f2ee');sg.addColorStop(1,'#9aa0a0');g.fillStyle=sg;g.beginPath();g.arc(x+260,y+60,22,0,7);g.fill();
  g.strokeStyle='#e9e2c8';g.lineWidth=3;g.strokeRect(x+20,y+170,280,90)}
 g.strokeStyle='#2c5a2288';g.lineWidth=5;g.strokeRect(x,y,w,h)}
for(let n=0;n<160;n++){const i=r()*4|0,j=r()*3|0;let tx=i*350+(r()>.5?4:340)+r()*10,ty=j*300+14+r()*272;const rad=5+r()*8;
 g.fillStyle='#00000040';g.beginPath();g.arc(tx+4,ty+5,rad,0,7);g.fill();g.fillStyle=r()>.5?'#2c5a22':'#386b2a';g.beginPath();g.arc(tx,ty,rad,0,7);g.fill();g.fillStyle='#ffffff18';g.beginPath();g.arc(tx-2,ty-2,rad/2,0,7);g.fill()}
return{c,parcels:P}}
const tractor=(M,t)=>{const p=M.parcels[0],L=p.w-60,d=t*30;return{x:p.x+30+d%L,y:p.y+40+(Math.floor(d/L)%6)*38}};
function view(ctx,M,w,h,cx,cy,z,t,o={}){const vw=MW/z,vh=vw*h/w,sx=Math.max(0,Math.min(MW-vw,cx-vw/2)),sy=Math.max(0,Math.min(MH-vh,cy-vh/2)),k=w/vw;
ctx.save();ctx.filter=o.filter||'none';ctx.drawImage(M.c,sx,sy,vw,vh,0,0,w,h);ctx.filter='none';ctx.setTransform(k,0,0,k,-sx*k,-sy*k);
const T=tractor(M,t);ctx.fillStyle='#0003';ctx.fillRect(T.x-8,T.y-4,40,22);ctx.fillStyle='#e8e8d0';ctx.fillRect(T.x-34,T.y-2,28,14);ctx.fillStyle='#f5c400';ctx.fillRect(T.x-4,T.y,30,14);ctx.fillStyle='#17331f';ctx.fillRect(T.x+14,T.y+1,10,12);
ctx.fillStyle='#ffffff30';ctx.fillRect(T.x-40,T.y-24,6,60);
const pv=M.parcels[3],pcx=pv.x+pv.w/2,pcy=pv.y+pv.h/2,an=t*.35;ctx.strokeStyle='#e9f1f5';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(pcx,pcy);ctx.lineTo(pcx+Math.cos(an)*134,pcy+Math.sin(an)*134);ctx.stroke();ctx.fillStyle='#bfe4f5';ctx.beginPath();ctx.arc(pcx,pcy,5,0,7);ctx.fill();ctx.fillStyle='#bfe4f544';ctx.beginPath();ctx.moveTo(pcx+Math.cos(an)*134,pcy+Math.sin(an)*134);ctx.lineTo(pcx+Math.cos(an-.25)*100,pcy+Math.sin(an-.25)*100);ctx.lineTo(pcx+Math.cos(an-.25)*134,pcy+Math.sin(an-.25)*134);ctx.fill();
const pa=M.parcels[10],r=rnd(3);for(let i=0;i<16;i++){const bx=pa.x+30+r()*260,by=pa.y+30+r()*210,a=t*.25+i;ctx.fillStyle='#00000040';ctx.fillRect(bx+Math.sin(a)*14+2,by+Math.cos(a*.8)*10+2,9,5);ctx.fillStyle=i%3?'#f4f0e2':'#3a2c22';ctx.fillRect(bx+Math.sin(a)*14,by+Math.cos(a*.8)*10,9,5)}
const yd=M.parcels[11];for(let i=0;i<5;i++){ctx.fillStyle='#e9e2d0';ctx.fillRect(yd.x+40+i*45+Math.sin(t*.4+i)*6,yd.y+195+Math.cos(t*.3+i)*8,8,5)}
ctx.fillStyle='#00000018';[[300,250,300,170],[1000,500,360,200],[700,120,260,140]].forEach(([a,b,rx,ry],i)=>{ctx.beginPath();ctx.ellipse((a+t*14*(i+1))%1700-150,b,rx,ry,0,0,7);ctx.fill()});
ctx.restore();ctx.save();ctx.setTransform(1,0,0,1,0,0);
if(o.noise){for(let i=0;i<60;i++){ctx.fillStyle=`rgba(255,255,255,${Math.random()*.12})`;ctx.fillRect(Math.random()*w,Math.random()*h,2,1)}}
const gr=ctx.createRadialGradient(w/2,h/2,h*.4,w/2,h/2,w*.7);gr.addColorStop(0,'#0000');gr.addColorStop(1,'#0000009a');ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);ctx.restore()}
function loop(cv,fn){const g=cv.getContext('2d');let t0=performance.now();const f=n=>{fn(g,(n-t0)/1000,cv.width,cv.height);requestAnimationFrame(f)};requestAnimationFrame(f)}
const pad=n=>String(n).padStart(2,'0');
function clock(){const d=new Date();return`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`}
const ICON={drone:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M3 5h5M16 5h5M3 19h5M16 19h5M8 5l3 5M16 5l-3 5M8 19l3-5M16 19l-3-5"/></svg>',
pin:'<svg viewBox="0 0 24 24"><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
drop:'<svg viewBox="0 0 24 24"><path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/></svg>',
cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'};
document.addEventListener('DOMContentLoaded',async()=>{shell();window.page&&await window.page();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);const c=e.target.querySelector('[data-c]');if(c){const to=+c.dataset.c,sf=c.dataset.s||'',t0=performance.now(),f=n=>{const p=Math.min(1,(n-t0)/1400),v=Math.round(to*(1-Math.pow(1-p,3)));c.textContent=v.toLocaleString('ru-RU')+sf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}}),{threshold:.15});
$$('.card,.tile,.impact>div,.step,.panel,details').forEach(e=>{e.classList.add('rv');io.observe(e)})});

function chart(cv,labels,act,fc){const g=cv.getContext('2d'),w=cv.width,h=cv.height,mx=Math.max(...act,...fc)*1.15,x=i=>50+i*(w-80)/(labels.length-1),y=v=>h-40-v/mx*(h-70);
g.clearRect(0,0,w,h);g.font='12px sans-serif';g.fillStyle='#5d6a60';g.strokeStyle='#eee';g.lineWidth=1;
for(let i=0;i<5;i++){const yy=y(mx*i/4);g.beginPath();g.moveTo(50,yy);g.lineTo(w-30,yy);g.stroke();g.fillText((mx*i/4).toFixed(0),12,yy+4)}
labels.forEach((l,i)=>g.fillText(l,x(i)-10,h-15));
g.strokeStyle='#0f2b1a';g.lineWidth=3;g.beginPath();act.forEach((v,i)=>i?g.lineTo(x(i),y(v)):g.moveTo(x(i),y(v)));g.stroke();
g.strokeStyle='#e0a800';g.setLineDash([8,6]);g.beginPath();g.moveTo(x(act.length-1),y(act.at(-1)));fc.forEach((v,i)=>g.lineTo(x(act.length+i),y(v)));g.stroke();g.setLineDash([])}
