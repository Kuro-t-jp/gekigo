// ===== 動く舞台: 空 → 遠景 → 光 → 中景 → 観客 → 床(映り込み) → 手前 =====
const seedR=Array.from({length:200},(_,i)=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)});
const sr=i=>seedR[((i%200)+200)%200];
const cheer=()=>B&&typeof B.combo==='number'?Math.min(1,B.combo/8):.15;
function gl(g,c,x,y,s,a=1,sy=s){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(glow(c),x-s,y-sy,s*2,sy*2);g.restore()}
function crowd(g,VW,y,c,rim,t,k=1){const n=Math.ceil(VW/44)+4,off=((cam.x*.62)%44+44)%44,e=cheer();for(let row=0;row<2;row++){for(let i=-2;i<n;i++){const id=i+Math.floor(cam.x*.62/44)+row*61,r=sr(id),x=i*44-off+row*22+r*12,j=Math.abs(Math.sin(t*(5+r*4)+r*9))*(4+e*26),yy=y-30+row*22-j-r*14,s=(12+r*4)*k;
  g.fillStyle=row?c:mix(c,rim,.22);g.beginPath();g.arc(x,yy-30*k,s,0,TAU);g.fill();g.beginPath();g.ellipse(x,yy+16,s*1.75,38*k,0,0,TAU);g.fill();
  if(r>.5-e*.4){g.strokeStyle=g.fillStyle;g.lineWidth=8*k;g.lineCap='round';const w=Math.sin(t*9+r*20)*8;g.beginPath();g.moveTo(x-s*1.3,yy);g.lineTo(x-s*1.5+w,yy-54*k);if(r>.7){g.moveTo(x+s*1.3,yy);g.lineTo(x+s*1.5+w,yy-52*k)}g.stroke()}
  g.strokeStyle=rim;g.globalAlpha=.5;g.lineWidth=2;g.beginPath();g.arc(x,yy-30*k,s,-2.5,-.7);g.stroke();g.globalAlpha=1}}}
function fall(g,VW,VH,t,n,f){for(let i=0;i<n;i++){const r=sr(i),q=sr(i+50),v=f.v*(.6+q*.8),y=((r*VH*3+t*v)%(VH+80))-40,x=(((q*VW*4+t*(f.w||0)*(.5+r)+Math.sin(t*(1+r)+i)*f.s-cam.x*(.4+r*.5))%(VW+80))+VW+80)%(VW+80)-40;f.d(x,y,r,i)}}
const beamL=(g,c,x,y,a,len,w,al)=>{g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(a);const G=g.createLinearGradient(0,0,0,-len);G.addColorStop(0,c);G.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=al;g.fillStyle=G;g.beginPath();g.moveTo(-5,0);g.lineTo(-w,-len);g.lineTo(w,-len);g.lineTo(5,0);g.fill();g.restore()};

const SKY={
  city(g,VW,VH,GY,t){const x=VW*.62-cam.x*.05,y=GY-250;gl(g,'#ff5a4a',x,y,430,.8);g.save();const G=g.createLinearGradient(0,y-150,0,y+150);G.addColorStop(0,'#fff0a0');G.addColorStop(.5,'#ff9a4a');G.addColorStop(1,'#ff2a6a');g.fillStyle=G;g.beginPath();g.arc(x,y,150,0,TAU);g.clip();g.fillRect(x-150,y-150,300,300);g.fillStyle=STAGE.sky[1];for(let i=0;i<7;i++)g.fillRect(x-150,y+14+i*20,300,3+i*2.2);g.restore();
    for(let i=0;i<46;i++){g.fillStyle='#fff';g.globalAlpha=(.3+.5*Math.abs(Math.sin(t*2+i)))*sr(i);g.fillRect(sr(i)*VW,sr(i+70)*GY*.4,2,2)}g.globalAlpha=1},
  temple(g,VW,VH,GY,t){const x=VW*.5-cam.x*.05,y=GY-310;gl(g,'#fff2c8',x,y,420,.85);g.fillStyle='#fff8dc';g.beginPath();g.arc(x,y,128,0,TAU);g.fill();g.fillStyle='#e8d8a8';g.globalAlpha=.5;for(const [a,b,r] of[[-40,-30,26],[30,20,38],[-20,56,18],[56,-46,14]]){g.beginPath();g.arc(x+a,y+b,r,0,TAU);g.fill()}g.globalAlpha=1},
  volcano(g,VW,VH,GY,t){for(let i=0;i<12;i++){const r=sr(i),y=GY-430-((t*26+i*52)%330),s=70+((t*26+i*52)%330)*.45;g.globalAlpha=.5;g.fillStyle=i%2?'#3a0c10':'#5a1410';g.beginPath();g.arc(VW/2-cam.x*.18+Math.sin(i*2+t*.3)*70+(GY-430-y)*.35,y,s,0,TAU);g.fill()}g.globalAlpha=1;gl(g,'#ff5a14',VW/2-cam.x*.18+10,GY-440,300,.7+.2*Math.sin(t*3))},
  storm(g,VW,VH,GY,t){const x=VW*.5-cam.x*.05;gl(g,'#8ae0ff',x,GY-300,440,.7);g.save();g.translate(x,GY-300);g.globalCompositeOperation='lighter';g.strokeStyle='#9ae8ff';for(let i=0;i<3;i++){g.globalAlpha=.5-i*.1;g.lineWidth=7-i;g.beginPath();g.ellipse(0,0,170+i*56,(170+i*56)*(.28+.1*i),t*.25*(i%2?-1:1)+i,0,TAU);g.stroke()}g.restore();
    for(let i=0;i<9;i++){const w=((i*260+t*(20+i*5))%(VW+800))-400,fl=Math.max(0,Math.sin(t*1.1+i*2.4)-.93)*9;g.fillStyle=mix('#1c3850','#d0f4ff',FX.calm?0:Math.min(.7,Math.round(fl*10)/10));g.globalAlpha=.75;for(let q=0;q<4;q++){g.beginPath();g.ellipse(w+q*76,60+i*20+sr(i+q)*20,96,34,0,0,TAU);g.fill()}}g.globalAlpha=1},
  ice(g,VW,VH,GY,t){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const c=['#30ffb0','#40b0ff','#c060ff'][k];for(let x=-20;x<VW+20;x+=16){const y=90+k*44+Math.sin(x*.006+t*.5+k*2)*52+Math.sin(x*.015-t*.7)*20,h=190+Math.sin(x*.02+t+k)*70,G=g.createLinearGradient(0,y,0,y+h);const [r,q,b]=hex(c);G.addColorStop(0,`rgba(${r},${q},${b},0)`);G.addColorStop(.2,`rgba(${r},${q},${b},.42)`);G.addColorStop(1,`rgba(${r},${q},${b},0)`);g.fillStyle=G;g.fillRect(x,y,17,h)}}g.restore();for(let i=0;i<50;i++){g.fillStyle='#fff';g.globalAlpha=Math.abs(Math.sin(t*1.5+i))*sr(i+3);g.fillRect(sr(i)*VW,sr(i+60)*GY*.5,2.5,2.5)}g.globalAlpha=1},
  bamboo(g,VW,VH,GY,t){gl(g,'#fff0a0',VW*.5-cam.x*.1,GY-330,520,1)},
  library(g,VW,VH,GY,t){gl(g,'#ff3a4a',VW*.5-cam.x*.1,GY-330,460,.8)}
};
const LIGHT={
  city(g,VW,VH,GY,t){for(let i=0;i<4;i++)beamL(g,['#ff7ab0','#7ad0ff','#ffd070','#ff7a5a'][i],VW*(.12+i*.26)-cam.x*.2,GY-120,Math.sin(t*.6+i*1.7)*.5,560,70,.34);
    const y=GY-226,x=((t*330)%(VW+2600))-1300;g.fillStyle='#1c0a22';g.fillRect(0,y+44,VW,16);for(let i=0;i<14;i++)g.fillRect(((i*150-cam.x*.3)%(VW+200)+VW+200)%(VW+200)-60,y+58,16,190);for(let c=0;c<5;c++){const X=x+c*186;g.fillStyle='#d8dce8';g.fillRect(X,y,178,44);g.fillStyle='#d8261c';g.fillRect(X,y+31,178,5);g.fillStyle='#ffe8a0';for(let w=0;w<6;w++)g.fillRect(X+10+w*28,y+8,19,16)}gl(g,'#ffe8a0',x+950,y+24,120,.8)},
  temple(g,VW,VH,GY,t){for(let i=0;i<5;i++){g.fillStyle='#d8f0e8';g.globalAlpha=.12;g.beginPath();g.ellipse(((i*420+t*18)%(VW+900))-450,GY-70-i*24,380,34,0,0,TAU);g.fill()}g.globalAlpha=1},
  volcano(g,VW,VH,GY,t){const vx=VW/2-cam.x*.18+10;for(let i=0;i<34;i++){const r=sr(i),q=(t*(.5+r*.4)+r*3)%1.7,vx2=(sr(i+20)-.5)*420,y=GY-460-(520*(.7+r*.6))*q+460*q*q,x=vx+vx2*q;gl(g,r>.5?'#ff8a1a':'#ffd040',x,y,9+r*15,Math.max(0,1-q*.55))}},
  storm(g,VW,VH,GY,t){for(let i=0;i<4;i++){const x=VW*(.13+i*.25)-cam.x*.3;g.save();g.translate(x,GY-430);g.fillStyle=i%2?'#1a5a8a':'#8a2a3a';g.beginPath();g.moveTo(-34,0);g.lineTo(34,0);for(let q=0;q<=8;q++)g.lineTo(34+Math.sin(t*3+q*.7+i)*q*1.8,q*24);g.lineTo(Math.sin(t*3+5.6+i)*14,168);for(let q=8;q>=0;q--)g.lineTo(-34+Math.sin(t*3+q*.7+i)*q*1.8,q*24);g.fill();g.fillStyle='#e8f8ff';g.globalAlpha=.8;g.beginPath();const o=Math.sin(t*3+2+i)*6;[[o+6,30],[o-14,76],[o+2,76],[o-8,124],[o+18,66],[o+2,66],[o+16,30]].forEach(p=>g.lineTo(...p));g.fill();g.restore()}},
  ice(g,VW,VH,GY,t){const x=VW*.5-cam.x*.22;g.fillStyle='#86b4dc';for(const [a,w,h] of[[-190,50,210],[-110,60,290],[0,84,400],[110,60,300],[190,50,220]]){g.beginPath();g.moveTo(x+a-w/2,GY);g.lineTo(x+a-w/2,GY-h*.7);g.lineTo(x+a,GY-h);g.lineTo(x+a+w/2,GY-h*.7);g.lineTo(x+a+w/2,GY);g.fill()}g.fillStyle='#d8f4ff';for(const [a,w,h] of[[-190,50,210],[-110,60,290],[0,84,400],[110,60,300],[190,50,220]]){g.beginPath();g.moveTo(x+a-w/2,GY);g.lineTo(x+a-w/2,GY-h*.7);g.lineTo(x+a,GY-h);g.lineTo(x+a-w*.1,GY-h*.66);g.lineTo(x+a-w*.12,GY);g.fill()}gl(g,'#a0f0ff',x,GY-230,60+Math.sin(t*2)*8,1,130)},
  bamboo(g,VW,VH,GY,t){g.save();g.globalCompositeOperation='lighter';g.fillStyle='#fff0a0';for(let i=0;i<8;i++){g.globalAlpha=.1+.06*Math.sin(t*.7+i*1.9);const x=VW*(.12+i*.13)-cam.x*.15;g.beginPath();g.moveTo(x+90,-20);g.lineTo(x+150+i*4,-20);g.lineTo(x-90,GY+30);g.lineTo(x-230,GY+30);g.fill()}g.restore();const x=VW*.5-cam.x*.2;g.fillStyle='#4a5a2a';g.fillRect(x-86,GY-300,172,320);g.fillStyle='#d8f4ec';g.fillRect(x-56,GY-290,112,300);g.fillStyle='#fff';for(let i=0;i<22;i++)g.fillRect(x-52+sr(i)*102,GY-290+((sr(i+9)*290+t*420)%280),3,34);for(let i=0;i<7;i++)gl(g,'#e8fff4',x-70+i*24,GY-8,46+Math.sin(t*5+i)*8,.35,22)},
  library(g,VW,VH,GY,t){const x=VW*.5-cam.x*.22,y=GY-350;g.save();g.globalCompositeOperation='lighter';PROP.circle(g,{x,y,t:t*.35,s:190,c:'#ffb040',flat:1},.5,.5);g.restore();for(let i=0;i<11;i++){const a=t*.32+i/11*TAU,z=Math.sin(a),X=x+Math.cos(a)*(330+sr(i)*90),Y=GY-300+z*46+Math.sin(t*1.7+i)*13-sr(i+7)*90;g.save();g.globalAlpha=.65+z*.3;g.translate(0,0);PROP.book(g,{x:X,y:Y,s:.26+z*.07,rot:Math.sin(t+i)*.5});g.restore()}}
};
const FRONT={
  city(g,VW,VH,GY,t){g.strokeStyle='#cfe0ff';g.globalAlpha=.3;g.lineWidth=1.6;g.beginPath();fall(g,VW,VH,t,90,{v:1500,w:-260,s:0,d:(x,y)=>{g.moveTo(x,y);g.lineTo(x-6,y+30)}});g.stroke();g.globalAlpha=1},
  temple(g,VW,VH,GY,t){fall(g,VW,VH,t,40,{v:70,w:-60,s:40,d:(x,y,r,i)=>{g.save();g.translate(x,y);g.rotate(t*(1+r)+i);g.scale(1,.4+.6*Math.abs(Math.sin(t*2+i)));g.fillStyle=r>.5?'#ffc8d4':'#ff9ab4';g.beginPath();g.ellipse(0,0,8+r*6,4+r*3,0,0,TAU);g.fill();g.restore()}})},
  volcano(g,VW,VH,GY,t){g.save();g.globalCompositeOperation='lighter';fall(g,VW,VH,-t,36,{v:-120,w:30,s:30,d:(x,y,r)=>{const Y=VH-y;g.fillStyle=r>.5?'#ff8a2a':'#ffd060';g.globalAlpha=.8*(y/VH);g.beginPath();g.arc(x,y,1.5+r*3,0,TAU);g.fill()}});g.restore()},
  storm(g,VW,VH,GY,t){g.strokeStyle='#d8f8ff';g.globalAlpha=.25;g.lineWidth=2;g.beginPath();fall(g,VW,VH,t,50,{v:900,w:-1100,s:0,d:(x,y)=>{g.moveTo(x,y);g.lineTo(x-34,y+26)}});g.stroke();g.globalAlpha=1},
  ice(g,VW,VH,GY,t){g.fillStyle='#fff';fall(g,VW,VH,t,80,{v:90,w:-90,s:26,d:(x,y,r)=>{g.globalAlpha=.4+r*.6;g.beginPath();g.arc(x,y,1.5+r*4,0,TAU);g.fill()}});g.globalAlpha=1},
  bamboo(g,VW,VH,GY,t){fall(g,VW,VH,t,32,{v:90,w:-120,s:50,d:(x,y,r,i)=>{g.save();g.translate(x,y);g.rotate(t*(1.4+r)+i);g.fillStyle=r>.5?'#c8e050':'#7aa020';g.beginPath();g.ellipse(0,0,14,3.5*Math.abs(Math.cos(t*3+i))+1,0,0,TAU);g.fill();g.restore()}})},
  library(g,VW,VH,GY,t){g.save();g.font='22px serif';g.textAlign='center';fall(g,VW,VH,t,26,{v:-46,w:10,s:40,d:()=>{}});for(let i=0;i<26;i++){const y=GY+40-((t*(24+sr(i)*40)+sr(i+5)*900)%(GY+60)),x=((sr(i+30)*VW*2-cam.x*.6)%VW+VW)%VW+Math.sin(t+i)*20;g.globalAlpha=.6*Math.sin(clamp(y/GY,0,1)*Math.PI);g.fillStyle='#ffd880';g.fillText('ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i],x,y)}g.restore()}
};
let id0='';
const NEARS={}; // 中景より手前で動くもの
const FLOOR={city:{refl:.42,crowd:1},temple:{refl:0,crowd:0,tile:1},volcano:{refl:.12,lava:1},storm:{refl:.22,crowd:1,tile:1},ice:{refl:.5},bamboo:{refl:0,stone:1},library:{refl:.18,carpet:1,tile:1}};
function drawStage(g,VW,VH,GY,t){
  const S=STAGE,id=S.id,FL=FLOOR[id],z=cam.z/.95,G=g.createLinearGradient(0,0,0,GY);G.addColorStop(0,S.sky[0]);G.addColorStop(.55,S.sky[1]);G.addColorStop(1,S.sky[2]);g.fillStyle=G;g.fillRect(-60,-60,VW+120,GY+64);
  SKY[id](g,VW,VH,GY,t);
  if(!S.nc&&!['library','live','space','void','abyss'].includes(id))for(const [y,h,v,a,k] of[[GY-560,330,9,.85,1.5],[GY-400,230,20,.6,1.1]]){const w=1500*k,o=((t*v+cam.x*.08*k)%w+w)%w;g.globalAlpha=a;for(let x=-o;x<VW+60;x+=w)g.drawImage(layers.cl,x,y,w+1,h);g.globalAlpha=1}
  const lay=(c,p,q)=>{const k=(1+(z-1)*q)*Math.max(1,VW/1500),w=2000*k,h=900*k;g.drawImage(c,VW/2-w/2-cam.x*p*k,GY-700*k,w,h);return[c,VW/2-w/2-cam.x*p*k,w,h,k]};
  lay(layers.far,.18,.35);
  let M=g.createLinearGradient(0,GY-330,0,GY);M.addColorStop(0,'rgba(0,0,0,0)');M.addColorStop(1,S.sky[2]);g.fillStyle=M;g.globalAlpha=.55;g.fillRect(-60,GY-330,VW+120,340);g.globalAlpha=1;
  LIGHT[id](g,VW,VH,GY,t);
  const [c,lx,lw,lh,lk]=lay(layers.mid,.45,.6);
  // 灯りのにじみ
  if(id==='city')for(let i=0;i<9;i++)gl(g,['#ff4a5a','#ffc21a','#3ad0c8'][i%3],lx+(200+i*230)*lk,GY-(170+sr(i)*70)*lk,150,.24+.08*Math.sin(t*(7+i))*(i%4===0?1:.2));
  if(id==='temple')for(let i=0;i<8;i++){const x=lx+(260+i*212)*lk,a=Math.sin(t*1.3+i)*.09;g.save();g.translate(x,GY-330);g.rotate(a);g.strokeStyle='#1a1410';g.lineWidth=2;g.beginPath();g.moveTo(0,-60);g.lineTo(0,0);g.stroke();gl(g,'#ff8a3a',0,24,96,.7);g.fillStyle='#ff6a3a';g.beginPath();g.ellipse(0,24,21,27,0,0,TAU);g.fill();g.fillStyle='#ffd080';g.beginPath();g.ellipse(0,26,12,18,0,0,TAU);g.fill();g.fillStyle='#2a1410';g.fillRect(-12,-5,24,6);g.fillRect(-12,48,24,6);g.restore()}
  if(id==='library')for(const x of[180,600,1400,1820])gl(g,'#ff9a30',lx+x*lk,GY-295*lk,150+Math.sin(t*11+x)*10,.7);
  if(id==='storm')for(const x of[260,700,1300,1740])gl(g,'#8ae8ff',lx+x*lk,GY-490*lk,84+Math.sin(t*5+x)*10,.9);
  if(id==='ice')for(let i=0;i<14;i++){const a=Math.max(0,Math.sin(t*2+i*2.7));gl(g,'#ffffff',lx+(100+i*140)*lk,GY-(80+sr(i)*180)*lk,26*a,a)}
  if(NEARS[id]){g.save();NEARS[id](g,VW,VH,GY,t);g.restore();g.globalAlpha=1}
  const gy=GY-34*cam.z,fx=(w,d)=>VW/2+(w-cam.x)*cam.z*(1+1.7*d),H=VH-gy;
  if(FL.crowd)crowd(g,VW,gy+8,S.mid,S.line,t);
  if(id==='volcano'){g.fillStyle='#ff5a14';g.fillRect(-60,gy-20,VW+120,24);g.fillStyle='#ffd040';for(let i=0;i<16;i++){const x=((i*110+t*60-cam.x*.7)%(VW+200)+VW+200)%(VW+200)-100;g.beginPath();g.ellipse(x,gy-10,46,4+sr(i)*4,0,0,TAU);g.fill()}for(let i=0;i<7;i++)gl(g,'#ff6a14',i*VW/6,gy-8,190,.35+.1*Math.sin(t*2+i),70)}
  // 床
  // 床: 模様を奥行きに合わせて細い帯ごとに拡大する
  g.fillStyle=S.floor[1];g.fillRect(-60,gy,VW+120,H+60);
  {const n=64,tw=512,wt=520,f=layers.floor;for(let i=0;i<n;i++){const d0=(i/n)**1.35*1.25,d1=((i+1)/n)**1.35*1.25,y0=gy+H*d0,y1=gy+H*d1;if(y0>VH+40)break;const sc=cam.z*(1+1.7*d0),w=wt*sc,v=(1-1/(1+1.7*d0))*1500%tw,sh=Math.max(1.5,Math.min(tw-v,(1/(1+1.7*d0)-1/(1+1.7*d1))*1500));let x=VW/2-cam.x*sc;x-=Math.ceil((x+60)/w)*w;for(;x<VW+60;x+=w)g.drawImage(f,0,v,tw,sh,x,y0,w+.6,y1-y0+.8)}}
  {const q=g.createLinearGradient(0,gy,0,VH);q.addColorStop(0,S.sky[2]);q.addColorStop(.3,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(6,0,10,.62)');g.globalAlpha=.5;g.fillStyle=q;g.fillRect(-60,gy,VW+120,H+60);g.globalAlpha=1}
  if(FL.refl){g.save();g.beginPath();g.rect(-60,gy,VW+120,H+60);g.clip();g.translate(0,gy*2);g.scale(1,-1);g.globalAlpha=FL.refl;const ty=GY-700*lk;g.drawImage(c,lx,ty,lw,lh);g.restore();g.save();g.globalCompositeOperation='lighter';g.globalAlpha=FL.refl*.55;const w=(id==='city'?VW*.62:VW*.5)-cam.x*.05;for(let i=0;i<9;i++){const y=gy+6+i*i*2.6;g.fillStyle=S.sun;g.beginPath();g.ellipse(w+Math.sin(t*2+i)*9,y,150-i*7,1.5+i*.6,0,0,TAU);g.fill()}g.restore()}
  if(FL.lava){g.save();g.lineJoin='round';for(const [q,w,a] of[['#ff4a10',11,.55+.2*Math.sin(t*2.2)],['#ffd050',3.5,.9]]){g.strokeStyle=q;g.lineWidth=w;g.globalAlpha=a;g.beginPath();for(let k=-5;k<6;k++){for(let i=0;i<=6;i++){const d=i/6,x=fx(k*150+(sr(k*9+i+60)-.5)*110,d),y=gy+H*d*d;i?g.lineTo(x,y):g.moveTo(x,y)}if(k<5){g.moveTo(fx(k*150+(sr(k*9+63)-.5)*110,.5),gy+H*.25);g.lineTo(fx(k*150+80,.6),gy+H*.33);g.lineTo(fx((k+1)*150+(sr((k+1)*9+63)-.5)*110,.5),gy+H*.25)}}g.stroke()}g.restore()}
  if(id==='city'){g.save();g.globalAlpha=.5;g.fillStyle='#ffd070';for(let i=-6;i<7;i++){g.beginPath();g.moveTo(fx(i*170,.42),gy+H*.4);g.lineTo(fx(i*170+90,.42),gy+H*.4);g.lineTo(fx(i*170+90,.5),gy+H*.46);g.lineTo(fx(i*170,.5),gy+H*.46);g.fill()}g.restore()}
  if(id==='ice'){g.save();g.strokeStyle='#ffffff';g.globalAlpha=.5;g.lineWidth=2;g.beginPath();for(let i=0;i<18;i++){const d=sr(i+12),w=(sr(i+33)-.5)*1400;g.moveTo(fx(w,d),gy+H*d);g.lineTo(fx(w+60,d),gy+H*d+7);g.lineTo(fx(w+110,d),gy+H*d-3)}g.stroke();g.restore()}
  g.fillStyle=S.line;g.globalAlpha=.85;g.fillRect(-60,gy,VW+120,2.5);g.globalAlpha=1;
  gl(g,S.glow,VW/2+(-cam.x)*cam.z*.5,gy+H*.25,Math.min(560,VW*.5),.26,H*.5);
}
// 超必殺のあいだだけ舞台を塗りかえる渦の背景
function drawBurst(g,VW,VH,GY,t){const b=FX.bg;if(!b||b.a<=0)return;const cx=VW/2,cy=GY-190,c=b.c;g.save();g.globalAlpha=Math.min(1,b.a*3);const G=g.createRadialGradient(cx,cy,20,cx,cy,VW*.7);G.addColorStop(0,mix(c,'#ffffff',.5));G.addColorStop(.25,c);G.addColorStop(.7,mix(c,'#08020c',.75));G.addColorStop(1,'#08020c');g.fillStyle=G;g.fillRect(-60,-60,VW+120,VH+120);
  g.globalCompositeOperation='lighter';g.translate(cx,cy);for(let k=0;k<3;k++){g.save();g.rotate(t*(k%2?-1.1:1.5)+k);g.fillStyle=k===1?'#ffffff':mix(c,'#ffffff',.25);g.globalAlpha=Math.min(1,b.a*3)*(k===1?.13:.2);g.beginPath();const n=11+k*4;for(let i=0;i<n;i++){const a=i/n*TAU,w=.05+sr(i+k*20)*.09;g.moveTo(Math.cos(a)*90,Math.sin(a)*90);g.quadraticCurveTo(Math.cos(a+.35)*520,Math.sin(a+.35)*520,Math.cos(a+.7-w)*1400,Math.sin(a+.7-w)*1400);g.lineTo(Math.cos(a+.7+w)*1400,Math.sin(a+.7+w)*1400);g.quadraticCurveTo(Math.cos(a+.35+w)*520,Math.sin(a+.35+w)*520,Math.cos(a)*90,Math.sin(a)*90)}g.fill();g.restore()}
  g.globalAlpha=Math.min(1,b.a*3)*.5;for(let i=0;i<5;i++){const a=t*(.7+i*.2)+i*1.3,s=380;g.drawImage(layers.cl,Math.cos(a)*300-s,Math.sin(a)*190-s*.4,s*2,s*.8)}g.restore();
  const F=g.createLinearGradient(0,GY-30,0,VH);F.addColorStop(0,mix(c,'#08020c',.4));F.addColorStop(1,'#08020c');g.globalAlpha=Math.min(1,b.a*3)*.75;g.fillStyle=F;g.fillRect(-60,GY-30,VW+120,VH);g.globalAlpha=1}
function drawFront(g,VW,VH,GY,t){FRONT[STAGE.id](g,VW,VH,GY,t);
  // 手前の影と四隅の落ち込み
  if(id0!==STAGE.id){id0=STAGE.id}
  const v=drawFront.v||(drawFront.v=(()=>{const c=document.createElement('canvas');c.width=256;c.height=144;const q=c.getContext('2d'),G=q.createRadialGradient(128,76,50,128,72,158);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(10,0,14,.72)');q.fillStyle=G;q.fillRect(0,0,256,144);return c})());g.drawImage(v,-60,-60,VW+120,VH+120)}
