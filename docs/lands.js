// ===== 国ごとの舞台: 共通の道具 =====
// LAND.v は大技や強い揺れで 1 になり、3秒ほどで 0 に戻る。舞台の見どころが、それに反応して動く
const LAND={v:0,lt:0,force:0};
const hot=()=>Math.max(LAND.force,LAND.v)*(FX.calm?.5:1);
{const s0=FX.shake;FX.shake=function(v){if(v>=20)LAND.v=1;return s0.call(this,v)};
 const d0=drawStage;drawStage=function(g,VW,VH,GY,t){const q=performance.now()/1000;LAND.v=Math.max(0,LAND.v-Math.min(.1,Math.max(0,q-LAND.lt))/3.2);LAND.lt=q;d0(g,VW,VH,GY,t)}}
// 下絵と同じ座標(横0〜2000、地面700)で動くものを描く
const onL=(g,VW,GY,p,q,f)=>{const z=cam.z/.95,k=(1+(z-1)*q)*Math.max(1,VW/1500);g.save();g.translate(VW/2-cam.x*p*k,GY);g.scale(k,k);g.translate(-1000,-700);f(g);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over'};
const onF=(g,VW,GY,f)=>onL(g,VW,GY,.18,.35,f),onM=(g,VW,GY,f)=>onL(g,VW,GY,.45,.6,f),onS=(g,VW,GY,f)=>onL(g,VW,GY,.05,.1,f);
const SPR={},spr=(k,w,h,f)=>SPR[k]||(SPR[k]=(()=>{const c=TEX.mk(w,h);f(c.getContext('2d'),w,h);return c})());
const lin=(g,x0,y0,x1,y1,...s)=>{const G=g.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,c])=>G.addColorStop(o,c));return G};
const rgba=(c,a)=>{const [r,q,b]=hex(c);return`rgba(${r},${q},${b},${a})`};
// 左から光の当たる柱・箱
const bx=(g,x,y,w,h,c,l='#fff0d0',d='#0a0410')=>{g.fillStyle=lin(g,x,0,x+w,0,[0,mix(c,l,.12)],[.16,mix(c,l,.38)],[.42,c],[1,mix(c,d,.55)]);g.fillRect(x,y,w,h)};
const pg=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.closePath();g.fill()};
const ln=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()};
const disc=(g,c,x,y,r,ry=r)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,ry,0,0,TAU);g.fill()};
const wins=(g,x,y,w,h,sx,sy,ww,wh,cs,r,p=.6)=>{for(let a=x;a<x+w-ww;a+=sx)for(let b=y;b<y+h-wh;b+=sy)if(r()<p){g.fillStyle=cs[r()*cs.length|0];g.globalAlpha=.45+r()*.55;g.fillRect(a,b,ww,wh)}g.globalAlpha=1};
// なめらかな稜線
const ridge=(g,c,base,f,W=2000,H=900)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=10)g.lineTo(x,base-f(x));g.lineTo(W,H);g.fill()};
const mist=(g,VW,y,n,c,a,t,v=18)=>{g.fillStyle=c;for(let i=0;i<n;i++){g.globalAlpha=a;g.beginPath();g.ellipse(((i*420+t*(v+i*3)-cam.x*.3)%(VW+1000)+VW+1000)%(VW+1000)-500,y-i*26,430,30+i*3,0,0,TAU);g.fill()}g.globalAlpha=1};
const glint=(g,x0,x1,y0,y1,c,t,n=50)=>{g.fillStyle=c;for(let i=0;i<n;i++){const d=sr(i+3);g.globalAlpha=Math.abs(Math.sin(t*1.8+i*1.7))*.75;g.fillRect(x0+sr(i)*(x1-x0),y0+d*d*(y1-y0),14+d*46,1.4+d*2.4)}g.globalAlpha=1};
const boomFw=(g,x,y,s,q,c)=>{if(q<=0||q>=1)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);const e=1-(1-q)**3;gl(g,c,0,0,s*(.5+e*.6),(1-q)*.7);g.lineCap='round';for(let k=0;k<2;k++){g.strokeStyle=k?'#ffffff':c;g.lineWidth=k?1.6:4;g.globalAlpha=(1-q)*(k?.9:.75);g.beginPath();for(let i=0;i<26;i++){const a=i/26*TAU,r=s*e*(i%2?1:.68),dy=q*q*s*.35;g.moveTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72+dy*.7);g.lineTo(Math.cos(a)*r,Math.sin(a)*r+dy)}g.stroke()}g.restore()};
// 次々に上がる花火(n個を時間差で)
const fworks=(g,t,n,x0,x1,y0,y1,cs,s=150,v=.45)=>{for(let i=0;i<n;i++){const p=t*v+i*.37,k=Math.floor(p),q=p-k,a=sr(k*7+i*13),b=sr(k*11+i*5+3);boomFw(g,x0+a*(x1-x0),y0+b*(y1-y0),s*(.7+sr(k+i*3)*.6),q,cs[(k+i)%cs.length])}};
const bolt=(g,x0,y0,x1,y1,s,c,w)=>{const p=[[x0,y0]];for(let i=1;i<9;i++)p.push([lerp(x0,x1,i/9)+(sr(s+i)-.5)*90,lerp(y0,y1,i/9)+(sr(s+i+20)-.5)*18]);p.push([x1,y1]);g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';for(const [q,k,a] of[[c,4,.3],[c,1.6,.7],['#ffffff',.6,1]]){g.strokeStyle=q;g.lineWidth=w*k;g.globalAlpha*=1;const A=g.globalAlpha;g.globalAlpha=A*a;g.beginPath();p.forEach(e=>g.lineTo(...e));g.moveTo(...p[4]);g.lineTo(p[4][0]+(sr(s)-.5)*160,p[4][1]+90);g.stroke();g.globalAlpha=A}g.restore()};
// ときどき落ちる雷。強い光は短く、ちらつかせない
const thunder=(g,t,x0,x1,y0,y1,c,every=3.4)=>{const e=every/(1+hot()*2.2),k=Math.floor(t/e),q=(t/e-k)*e;if(q>.5)return;g.save();g.globalAlpha=(1-q/.5)*(FX.calm?.35:.95);const x=x0+sr(k*3+5)*(x1-x0);bolt(g,x,y0,x+(sr(k*5)-.5)*220,y1,k*7,c,5);gl(g,c,x,y0+40,330,(1-q/.5)*(FX.calm?.2:.6));g.restore()};
const palmT=(g,x,y,h,lean,s,t,c1='#2a1a18',c2='#1a4a2a',c3='#4a8a3a')=>{const w=Math.sin(t*1.1+x)*10,X=x+lean+w,Y=y-h;g.lineCap='round';for(const [c,k] of[[c1,1],[mix(c1,'#ffd8a0',.35),.35]]){g.strokeStyle=c;g.lineWidth=20*s*k;g.beginPath();g.moveTo(x-(k<1?5*s:0),y);g.quadraticCurveTo(x+lean*.2-(k<1?5*s:0),y-h*.6,X,Y);g.stroke()}
  for(let i=0;i<11;i++){const a=-3.5+i*.4+Math.sin(t*1.6+i)*.05,l=150*s*(1-.15*Math.abs(i-5)/5),ex=X+Math.cos(a)*l,ey=Y+Math.sin(a)*l*.62+38*s;g.strokeStyle=i%2?c2:c3;g.lineWidth=5*s;g.beginPath();g.moveTo(X,Y);const mx=X+Math.cos(a)*l*.55,my=Y+Math.sin(a)*l*.75-26*s;g.quadraticCurveTo(mx,my,ex,ey);g.stroke();g.lineWidth=3*s;g.beginPath();for(let q=1;q<10;q++){const u=q/10,px=(1-u)*(1-u)*X+2*u*(1-u)*mx+u*u*ex,py=(1-u)*(1-u)*Y+2*u*(1-u)*my+u*u*ey,L=(1-u*.6)*34*s;g.moveTo(px,py);g.lineTo(px+Math.cos(a)*10*s-6*s,py+L);g.moveTo(px,py);g.lineTo(px+Math.cos(a)*14*s+8*s,py+L*.8)}g.stroke()}for(let i=0;i<3;i++)disc(g,'#4a2a18',X-10*s+i*10*s,Y+12*s,8*s)};
const birds=(g,VW,t,n,y,c,s=1)=>{g.strokeStyle=c;g.lineWidth=3*s;g.lineCap='round';for(let i=0;i<n;i++){const X=((i*57*s+(i%3)*18+t*(60+i%4*6)-cam.x*.2)%(VW+400)+VW+400)%(VW+400)-200,Y=y+Math.abs(i%9-4)*12*s+Math.sin(t+i)*8,f=Math.sin(t*8+i*1.3)*9*s;g.beginPath();g.moveTo(X-16*s,Y-f);g.quadraticCurveTo(X-6*s,Y-5*s,X,Y);g.quadraticCurveTo(X+6*s,Y-5*s,X+16*s,Y-f);g.stroke()}};
const petalsF=(g,VW,VH,t,n,cs,o={})=>fall(g,VW,VH,t,n+(hot()*n*.8|0),{v:o.v||70,w:o.w??-90,s:o.s||44,d:(x,y,r,i)=>{g.save();g.translate(x,y);g.rotate(t*(1+r)+i);g.scale(1,.35+.65*Math.abs(Math.sin(t*2.2+i)));g.fillStyle=cs[i%cs.length];const z=o.z||1;g.beginPath();g.ellipse(0,0,(7+r*6)*z,(4+r*3)*z,0,0,TAU);g.fill();g.restore()}});
// 舞台の登録
const land=(id,st,o,who)=>{ST[id]=st;XL[id]={far:o.far,mid:o.mid};SKY[id]=o.sky||(()=>{});LIGHT[id]=o.light||(()=>{});if(o.near)NEARS[id]=o.near;FRONT[id]=o.front||(()=>{});FLOOR[id]=o.floor||{refl:0};for(const w of who||[])CHARS[w].stage=id};
