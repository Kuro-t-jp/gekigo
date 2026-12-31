const XL={};
// ===== 効果: 粒子・閃光・カメラ・舞台・音 =====
const R=(a,b)=>a+Math.random()*(b-a), TAU=Math.PI*2;
const cam={x:0,y:0,z:.95,tx:0,ty:0,tz:.95,sh:0,kick:0};
const FX={
  list:[],calm:false,stop:0,slow:1,slowT:0,white:0,inv:0,lines:0,linesC:'#fff',dark:0,cracks:[],
  add(o){if(this.list.length<520)this.list.push(Object.assign({t:0,vx:0,vy:0,g:0,dr:1,a:1},o))},
  shake(v){cam.sh=Math.max(cam.sh,this.calm?v*.25:v)},
  hitstop(s){this.stop=Math.max(this.stop,s)},
  slowmo(f,s){this.slow=f;this.slowT=s},
  flash(v=.8){this.white=Math.max(this.white,this.calm?v*.15:v)},
  lt:0,lx:0,lc:'#fff',tilt:0,scr:[],
  zt:0,zx:0,it:0,
  // 大きな一撃: 寄りと一瞬の反転(反転は間をあける)
  impact(x){this.zt=.3;this.zx=x;this.lines=Math.max(this.lines,.5);const n=performance.now();if(!this.calm&&n-this.it>1100){this.it=n;this.inv=.045}},
  wall(x,y){this.shake(26);this.hitstop(.09);this.tilt=(x>0?1:-1)*.035;for(let i=0;i<16;i++)this.add({k:'rock',x,y:-y+R(-60,60),vx:-Math.sign(x)*R(100,700),vy:R(-600,100),g:2000,s:R(6,17),rot:R(0,6),vr:R(-12,12),life:R(.5,1),c:STAGE.rock});this.add({k:'ring',x,y:-y,s:30,e:300,life:.35,c:'#ffffff',w:18});this.scr.push({x,y:-y,a:1,p:Array.from({length:11},(_,i)=>{const a=i/11*TAU+R(-.2,.2),l=R(60,170);return[[Math.cos(a)*l*.4+R(-14,14),Math.sin(a)*l*.4+R(-14,14)],[Math.cos(a+R(-.2,.2))*l,Math.sin(a)*l]]})})},
  dust(x,y,n){for(let i=0;i<n;i++)this.add({k:'puff',x:x+R(-30,30),y:-R(0,12),vx:R(-190,190),vy:R(-90,-10),dr:.94,s:R(14,34),life:R(.3,.65),c:STAGE.dust})},
  spark(x,y,c,pw=1,dir=1){this.lt=.18+.12*pw;this.lx=x;this.lc=c;if(pw>=1){this.tilt=dir*.012*pw;for(let i=0;i<7;i++)this.add({k:'line',x,y,vx:dir*R(100,600),vy:R(-700,-100),g:1900,s:3,life:R(.3,.6),c:'#e8f8ff'})}
    this.add({k:'star',x,y,s:58+44*pw,life:.13+.03*pw,rot:R(0,6),c});
    this.add({k:'glow',x,y,s:150+110*pw,life:.2,c});
    this.add({k:'ring',x,y,s:40,e:150+120*pw,life:.26+.06*pw,c,w:16*pw});
    const n=Math.round((13+13*pw)*(this.calm?.6:1));
    for(let i=0;i<n;i++){const a=R(-1.25,1.25)+(dir<0?Math.PI:0)+(i%4?0:R(0,6)),v=R(320,1250)*(.7+pw*.4);this.add({k:'line',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:.9,g:900,s:R(2,5.5),life:R(.16,.5),c:i%3?c:'#fff4cf'})}
    if(pw>1)for(let i=0;i<7;i++)this.add({k:'rock',x:x+R(-30,30),y:-4,vx:R(-420,420),vy:R(-900,-300),g:2000,s:R(5,15),rot:R(0,6),vr:R(-12,12),life:R(.5,1),c:STAGE.rock});
  },
  slash(x,y,c,rot,s=190){this.add({k:'slash',x,y,rot,s,life:.17,c})},
  guard(x,y){this.add({k:'hexa',x,y,s:120,life:.3,c:'#7fe0ff'});this.add({k:'glow',x,y,s:240,life:.2,c:'#5ad0ff'})},
  bolt(x,y0,y1,c){const p=[[x,y0]];const n=9;for(let i=1;i<=n;i++)p.push([x+R(-42,42)*(i<n?1:.2),lerp(y0,y1,i/n)]);this.add({k:'bolt',p,life:.2,c,x,y:y1})},
  num(x,y,v,c,s){this.add({k:'num',x:x+R(-24,24),y,vx:R(-30,60),vy:-300,g:620,s,v,life:.75,c})},
  word(x,y,v,c){this.add({k:'num',x,y,vx:0,vy:-120,g:80,s:44,v,life:.9,c})},
  crack(x){this.cracks.push({x,a:1,p:Array.from({length:9},(_,i)=>{const a=i/9*TAU+R(-.2,.2),l=R(70,190);return[[Math.cos(a)*l*.45+R(-12,12),Math.sin(a)*l*.1],[Math.cos(a+R(-.2,.2))*l,Math.sin(a)*l*.2]]})});if(this.cracks.length>5)this.cracks.shift()},
  update(dt,rt){this.zt=Math.max(0,this.zt-rt);this.lt=Math.max(0,this.lt-rt*1.6);this.tilt*=Math.exp(-8*rt);for(const c of this.scr)c.a-=rt*.9;this.scr=this.scr.filter(c=>c.a>0);
    for(const o of this.list){o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=o.g*dt;const d=o.dr**(dt*60);o.vx*=d;o.vy*=d;if(o.vr)o.rot+=o.vr*dt;if(o.k==='rock'&&o.y>0){o.y=0;o.vy*=-.4;o.vx*=.6}}
    this.list=this.list.filter(o=>o.t<o.life);
    this.white=Math.max(0,this.white-rt*5);this.inv=Math.max(0,this.inv-rt);this.lines=Math.max(0,this.lines-rt*2.2);for(const c of this.cracks)c.a-=dt*.12;this.cracks=this.cracks.filter(c=>c.a>0);
    if(this.slowT>0){this.slowT-=rt;if(this.slowT<=0)this.slow=1}
  },
  drawScr(g){for(const c of this.scr){g.save();g.translate(c.x,c.y);g.globalAlpha=c.a;for(const [col,w] of[['#000000',5],['#ffffff',2]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(const [a,b] of c.p){g.moveTo(0,0);g.lineTo(...a);g.lineTo(...b)}g.stroke()}g.restore()}},
  drawCracks(g){g.lineCap='round';for(const c of this.cracks){g.save();g.translate(c.x,14);g.globalAlpha=clamp(c.a*1.5,0,1);for(const [col,w] of[['#12060a',7],[STAGE.glow,2]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(const [a,b] of c.p){g.moveTo(0,0);g.lineTo(...a);g.lineTo(...b)}g.stroke()}g.restore()}},
  draw(g,bk){if(bk&&globalThis.capRing)capRing(this.list);
    // 文字はいちばん手前に描く
    for(const tp of bk?[0]:[0,1])for(const o of this.list){if(!!o.back!==!!bk||o.hid||!bk&&+isTxt(o.k)!==tp)continue;const u=o.t/o.life,i=1-u;g.save();if(o.ox||o.oy)g.translate(o.ox||0,o.oy||0);
      if(!['puff','rock','num'].includes(o.k))g.globalCompositeOperation='lighter';
      switch(o.k){
        case'glow':{const s=o.s*(.7+u*.6);g.globalAlpha=i*.58;g.drawImage(glow(o.c),o.x-s,o.y-s,s*2,s*2);break}
        case'line':{g.globalAlpha=i;g.strokeStyle=o.c;g.lineWidth=o.s*i+1;g.lineCap='round';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x-o.vx*.035,o.y-o.vy*.035);g.stroke();break}
        case'ember':{g.globalAlpha=i;g.fillStyle=o.c;g.beginPath();g.arc(o.x+Math.sin(o.t*6+o.s)*8,o.y,o.s*i+.6,0,TAU);g.fill();break}
        case'star':{g.translate(o.x,o.y);g.rotate(o.rot);for(const [c,m] of[[o.c,1],['#fffbe8',.62]]){const s=o.s*m*(.55+u*.75);g.globalAlpha=i;g.fillStyle=c;g.beginPath();for(let q=0;q<16;q++){const r=q%2?s*.3:s*(q%4?.75:1.35),a=q/16*TAU;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()}break}
        case'ring':{const r=lerp(o.s,o.e,1-i**3);g.globalAlpha=i;g.strokeStyle=o.c;g.lineWidth=o.w*i+1;g.beginPath();g.ellipse(o.x,o.y,r*(o.flat?1:.72),r*(o.flat?.18:1),0,0,TAU);g.stroke();break}
        case'slash':{g.translate(o.x,o.y);g.rotate(o.rot);g.globalAlpha=i;const s=o.s*(.8+u*.5);for(const [c,h] of[[o.c,.2],['#ffffff',.09]]){g.fillStyle=c;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s*h*i-s*.12,s,0);g.quadraticCurveTo(0,s*h*i-s*.12,-s,0);g.fill()}break}
        case'hexa':{g.translate(o.x,o.y);g.scale(.6,1);g.globalAlpha=i;g.strokeStyle=o.c;for(const m of[.6,.85,1.1]){g.lineWidth=7*i;g.beginPath();for(let q=0;q<7;q++)g.lineTo(Math.cos(q/6*TAU)*o.s*m,Math.sin(q/6*TAU)*o.s*m);g.stroke()}break}
        case'bolt':{for(const [c,w] of[[o.c,20],['#ffffff',6]]){g.globalAlpha=i*(w>9?.6:1);g.strokeStyle=c;g.lineWidth=w*i;g.lineJoin='round';g.beginPath();o.p.forEach(q=>g.lineTo(...q));g.stroke()}break}
        case'puff':{g.globalAlpha=i*.5;g.fillStyle=o.c;g.beginPath();g.arc(o.x,o.y,o.s*(.5+u),0,TAU);g.fill();break}
        case'rock':{g.translate(o.x,o.y);g.rotate(o.rot);g.globalAlpha=Math.min(1,i*3);g.fillStyle=o.c;g.strokeStyle='#12060a';g.lineWidth=3;g.beginPath();g.moveTo(-o.s,0);g.lineTo(-o.s*.3,-o.s*.9);g.lineTo(o.s,-o.s*.3);g.lineTo(o.s*.5,o.s*.8);g.closePath();g.stroke();g.fill();break}
        case'num':{const s=o.s*Math.min(o.s>=44?1.1:9,u<.12?1+(.12-u)*8:1);g.globalAlpha=Math.min(1,i*2.4);g.font=`${s}px "Dela Gothic One","Hiragino Kaku Gothic StdN",sans-serif`;g.textAlign='center';g.lineJoin='round';g.strokeStyle='#17070d';g.lineWidth=s*.24;g.strokeText(o.v,o.x,o.y);g.fillStyle=o.c;g.fillText(o.v,o.x,o.y);break}
        default:PROP[o.k]?.(g,o,u,i)
      }g.restore()}
  }
};
const glowC={};
function glow(c){if(glowC[c])return glowC[c];const v=document.createElement('canvas');v.width=v.height=128;const g=v.getContext('2d'),G=g.createRadialGradient(64,64,0,64,64,64),[r,q,b]=hex(c);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(.18,`rgba(${r},${q},${b},.75)`);G.addColorStop(.5,`rgba(${r},${q},${b},.22)`);G.addColorStop(1,`rgba(${r},${q},${b},0)`);g.fillStyle=G;g.fillRect(0,0,128,128);return glowC[c]=v}

// ===== 舞台 =====
const ST={
  city:{sky:['#1b0f3a','#a02350','#ff7a3a'],far:'#5e1c4c',mid:'#2c0e30',floor:['#4a2238','#1a0a18'],line:'#ff9a4a',dust:'#c09080',rock:'#6a4a58',glow:'#ff8a3a',em:'#ffb060',sun:'#ffd080'},
  temple:{sky:['#0c2a3c','#2a7a7a','#f2d08a'],far:'#246068',mid:'#0f3036',floor:['#5a6a58','#16241e'],line:'#e0d8a0',dust:'#c8c8a8',rock:'#7a8470',glow:'#ffe08a',em:'#ffb8c8',sun:'#fff2c8'},
  volcano:{sky:['#1a0508','#6a0f10','#ff5a14'],far:'#4a1010',mid:'#200608',floor:['#4a1c14','#140406'],line:'#ff5a14',dust:'#906050',rock:'#4a2a24',glow:'#ff6a1a',em:'#ff8a2a',sun:'#ff9a3a'},
  storm:{sky:['#0a1424','#24486a','#8ac0d0'],far:'#1c3850',mid:'#0a1828',floor:['#4a5a6a','#101a26'],line:'#9ae0ff',dust:'#a0b8c8',rock:'#5a6a7a',glow:'#8ae0ff',em:'#c0f0ff',sun:'#e0f8ff'},
  ice:{sky:['#0c1c40','#3a6aa8','#d8f0ff'],far:'#6a94c0',mid:'#2a4a7a',floor:['#a8d0e8','#2a4a70'],line:'#ffffff',dust:'#e8f8ff',rock:'#b8e0f4',glow:'#a0f0ff',em:'#ffffff',sun:'#ffffff'},
  bamboo:{sky:['#1c3010','#7a9a20','#fff0a0'],far:'#7a9438',mid:'#1e3a14',floor:['#8a8a4a','#2a3214'],line:'#f0f0a0',dust:'#d8d8a0',rock:'#8a7a4a',glow:'#f0ff70',em:'#c8f060',sun:'#fffce0'},
  desert:{sky:['#2a5aa0','#e8a860','#ffe8b0'],far:'#d89a5a',mid:'#a8683a',floor:['#e8c080','#a8703a'],line:'#fff0c0',dust:'#f0d8a0',rock:'#b88a50',glow:'#ffd070',em:'#ffe8b0',sun:'#fff8d8'},
  steppe:{sky:['#1a4a9a','#6ab0e0','#e8f4d8'],far:'#5a8a8a',mid:'#4a7a3a',floor:['#8aa850','#3a5a24'],line:'#e8f8b0',dust:'#d8d0a0',rock:'#7a7050',glow:'#fff0a0',em:'#ffffff',sun:'#fffce0'},
  abyss:{sky:['#021024','#04406a','#0a90a0'],far:'#06405a',mid:'#031a30',floor:['#1a6a7a','#02101e'],line:'#5af0e0',dust:'#a0e8e8',rock:'#2a6a70',glow:'#40f0e0',em:'#a0fff0',sun:'#7af8ff'},
  library:{sky:['#120208','#4a0818','#a0182a'],far:'#3c0a18',mid:'#1c040c',floor:['#5a1424','#160308'],line:'#ffd060',dust:'#b08080',rock:'#6a3a3a',glow:'#ffd060',em:'#ffd880',sun:'#ff6a5a'}
};
let STAGE=ST.city, layers={};const SC_=[];
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
const SC2={};
function setStage(id){if(SC2[id]){STAGE=ST[id];layers=SC2[id];FX.scr=[];return}layers={};
  SC_.length=0;
  STAGE=ST[id];STAGE.id=id;const W=2000,H=900,G=700,mk=f=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'));return c},r=rng(id.length*977+7),S=STAGE;
  const sil=(g,c,pts)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);pts.forEach(p=>g.lineTo(...p));g.lineTo(W,H);g.fill()};
  const mount=(g,c,base,amp,n)=>{const p=[[0,base]];for(let i=1;i<=n;i++)p.push([i*W/n,base-(i%2?amp*(.6+r()*.6):amp*r()*.3)]);sil(g,c,p);return p};
  layers.far=mk(g=>{
    if(XL[id])XL[id].far(g,S,W,H,G,r,mount);else if(id==='city'){for(let i=0,x=0;x<W;i++){const w=60+r()*110,h=180+r()*330;g.fillStyle=mix(S.far,'#ff8a50',r()*.18);g.fillRect(x,G-h,w,h+200);if(r()>.6)g.fillRect(x+w/2-3,G-h-70,6,70);g.fillStyle='#ffc470';for(let a=x+10;a<x+w-12;a+=16)for(let b=G-h+16;b<G;b+=24)if(r()>.62){g.globalAlpha=.25+r()*.5;g.fillRect(a,b,8,11)}g.globalAlpha=1;x+=w+4}}
    else if(id==='volcano'){mount(g,S.far,G-40,220,12);g.fillStyle=mix(S.far,'#000000',.2);g.beginPath();g.moveTo(640,G);g.lineTo(920,190);g.lineTo(960,214);g.lineTo(1040,206);g.lineTo(1080,186);g.lineTo(1400,G);g.fill();
      g.strokeStyle='#ff8a2a';g.lineWidth=16;g.lineJoin='round';for(const p of[[[1000,206],[985,300],[1030,390],[990,520],[1050,G]],[[1040,206],[1090,330],[1130,420],[1190,G]],[[950,214],[900,340],[840,480]]]){g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()}g.strokeStyle='#ffe080';g.lineWidth=5;g.beginPath();[[1000,206],[985,300],[1030,390],[990,520],[1050,G]].forEach(q=>g.lineTo(...q));g.stroke()}
    else if(id==='library'){for(let x=0;x<W;x+=210){g.fillStyle=S.far;g.fillRect(x,60,190,G);for(let y=90;y<G;y+=92){g.fillStyle=mix(S.far,'#000000',.55);g.fillRect(x+12,y,166,78);for(let b=x+16;b<x+170;){const w=8+r()*15,h=48+r()*26;g.fillStyle=['#8a2a30','#a8843a','#5a2a4a','#7a3a22','#38304a'][r()*5|0];g.fillRect(b,y+78-h,w,h);g.fillStyle='rgba(255,220,140,.35)';g.fillRect(b+2,y+78-h+8,w-4,3);b+=w+2}}}}
    else{mount(g,mix(S.far,S.sky[2],.35),G-90,260,9);mount(g,S.far,G-20,200,14)}
  });
  FX.scr=[];
  layers.mid=mk(g=>{g.fillStyle=S.mid;
    if(XL[id])XL[id].mid(g,S,W,H,G,r,mount);else if(id==='city'){for(let i=0,x=-20;x<W;i++){const w=170+r()*120,h=170+r()*120;g.fillStyle=S.mid;g.fillRect(x,G-h,w,h+200);g.fillStyle=mix(S.mid,'#ff8a50',.25);g.fillRect(x,G-h,w,8);const sw=46,sh=110+r()*40,c=['#ff4a5a','#ffc21a','#3ad0c8'][i%3];g.fillStyle=c;g.fillRect(x+w-20,G-h+24,sw,sh);g.fillStyle='#1c0a18';g.fillRect(x+w-15,G-h+29,sw-10,sh-10);g.fillStyle=c;g.font='bold 30px "Hiragino Sans","Noto Sans CJK JP",sans-serif';g.textAlign='center';[...['英単語','熟語','文法'][i%3]].forEach((z,q)=>g.fillText(z,x+w-20+sw/2,G-h+62+q*34));
        g.fillStyle='#ff9a50';for(let q=0;q<4;q++)if(r()>.3){g.globalAlpha=.75;g.fillRect(x+16+q*32,G-70,22,40)}g.globalAlpha=1;x+=w+50}}
    else if(id==='temple'){const T=(x,k)=>{g.save();g.translate(x,G+10);g.scale(k,k);g.fillStyle=S.mid;for(let i=0;i<4;i++){const y=-i*95,w=170-i*24;g.fillRect(-w*.62,y-95,w*1.24,95);g.beginPath();g.moveTo(-w-40,y-76);g.quadraticCurveTo(-w*.6,y-92,-w*.5,y-128);g.lineTo(w*.5,y-128);g.quadraticCurveTo(w*.6,y-92,w+40,y-76);g.lineTo(w,y-68);g.lineTo(-w,y-68);g.fill();g.fillStyle='#ffd070';g.fillRect(-w*.35,y-54,w*.2,30);g.fillRect(w*.12,y-54,w*.2,30);g.fillStyle=S.mid}g.fillRect(-4,-470,8,80);g.restore()};T(420,.95);T(1580,1.1);
      g.fillStyle='#b8402c';g.fillRect(880,G-250,26,260);g.fillRect(1094,G-250,26,260);g.fillRect(840,G-214,320,20);g.beginPath();g.moveTo(810,G-280);g.quadraticCurveTo(1000,G-256,1190,G-280);g.lineTo(1180,G-246);g.lineTo(820,G-246);g.fill();
      for(let i=0;i<130;i++){g.fillStyle=mix('#f0a0b0','#c85a78',r());g.beginPath();g.arc((i%2?140:1240)+r()*190,G-190-r()*150,14+r()*22,0,TAU);g.fill()}}
    else if(id==='volcano'){for(let i=0;i<15;i++){const x=i*140+r()*70,h=110+r()*230;g.fillStyle=S.mid;g.beginPath();g.moveTo(x-60,G+20);g.lineTo(x-18,G-h*.7);g.lineTo(x+4,G-h);g.lineTo(x+26,G-h*.6);g.lineTo(x+70,G+20);g.fill();g.fillStyle='#a02a12';g.beginPath();g.moveTo(x+4,G-h);g.lineTo(x+26,G-h*.6);g.lineTo(x+46,G-h*.25);g.lineTo(x+14,G-h*.4);g.fill()}}
    else if(id==='ice'){for(let i=0;i<20;i++){const x=i*104+r()*60,h=90+r()*250,w=26+r()*34,l=(r()-.5)*70;g.fillStyle=mix(S.mid,'#a0e0ff',r()*.3);g.beginPath();g.moveTo(x-w,G+20);g.lineTo(x-w*.7+l*.7,G-h*.7);g.lineTo(x+l,G-h);g.lineTo(x+w*.7+l*.7,G-h*.66);g.lineTo(x+w,G+20);g.fill();g.fillStyle='#c8f4ff';g.globalAlpha=.55;g.beginPath();g.moveTo(x-w*.7+l*.7,G-h*.7);g.lineTo(x+l,G-h);g.lineTo(x-w*.1+l*.4,G-h*.5);g.lineTo(x-w*.5,G);g.fill();g.globalAlpha=1}}
    else if(id==='bamboo'){for(let i=0;i<34;i++){const x=i*60+r()*36,w=12+r()*16,c=mix(S.mid,'#8ab030',r()*.45);if(x>820&&x<1180&&r()>.3)continue;g.fillStyle=c;g.fillRect(x,0,w,G+20);g.fillStyle=mix(c,'#000000',.4);for(let y=20+r()*50;y<G;y+=78){g.fillRect(x-2,y,w+4,5);if(r()>.5){g.save();g.translate(x+w/2,y);for(let q=0;q<4;q++){g.rotate(.5);g.fillStyle=mix('#4a7a1a','#a0c840',r());g.beginPath();g.ellipse(38,0,34,6,0,0,TAU);g.fill()}g.restore();g.fillStyle=mix(c,'#000000',.4)}}g.fillStyle='#e8ffa0';g.globalAlpha=.3;g.fillRect(x+2,0,3,G);g.globalAlpha=1}}
    else if(id==='storm'){for(const x of[260,700,1300,1740]){g.fillStyle=S.mid;g.fillRect(x-34,G-440,68,460);g.fillRect(x-54,G-460,108,26);g.fillRect(x-54,G-20,108,40);g.fillStyle=mix(S.mid,'#8ac0d0',.35);g.fillRect(x-30,G-430,12,410);g.fillStyle='#9ae8ff';g.beginPath();g.arc(x,G-490,20,0,TAU);g.fill()}g.strokeStyle=S.mid;g.lineWidth=10;for(let i=0;i<3;i++){g.beginPath();g.moveTo([260,700,1300][i],G-440);g.quadraticCurveTo([480,1000,1520][i],G-300,[700,1300,1740][i],G-440);g.stroke()}}
    else{for(const x of[180,600,1400,1820]){g.fillStyle=S.mid;g.fillRect(x-44,0,88,H);g.fillStyle='#8a6a2a';g.fillRect(x-56,G-40,112,50);g.fillRect(x-56,70,112,22);g.fillStyle=mix(S.mid,'#ff6a5a',.25);g.fillRect(x-36,92,14,G-130);g.fillStyle='#ffb040';g.beginPath();g.moveTo(x-16,G-260);g.quadraticCurveTo(x-20,G-300,x,G-330);g.quadraticCurveTo(x+20,G-300,x+16,G-260);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.ellipse(x,G-272,8,16,0,0,TAU);g.fill();g.fillStyle='#8a6a2a';g.fillRect(x-22,G-260,44,14)}
      g.fillStyle='#2a0610';g.fillRect(870,G-330,260,350);g.fillStyle='#8a6a2a';g.beginPath();g.moveTo(860,G-310);g.lineTo(1000,G-470);g.lineTo(1140,G-310);g.fill();g.fillStyle='#d8283c';g.beginPath();g.arc(1000,G-370,30,0,TAU);g.fill();g.fillStyle='#ffd060';g.fillRect(994,G-394,12,48)}
  });
  const S0=STAGE,hz=S0.sky[2];TEX.age(layers.far,hz,S0.tx??.7,S0.fb??3);TEX.age(layers.mid,hz,S0.tx??.72,0);layers.floor=TEX.floor(S0);layers.cl=TEX.tint(TEX.cl,mix(S0.sky[0],S0.sky[1],.45),mix(S0.sky[2],'#ffffff',.35));
  SC2[id]=layers;const ks=Object.keys(SC2);if(ks.length>5)delete SC2[ks[0]===id?ks[1]:ks[0]]
}
// ===== 音 (すべてその場で合成) =====
const SND={
  ac:null,on:true,bgm:true,voice:true,
  init(){if(this.ac){this.ac.resume?.();return}try{const A=this.ac=new(window.AudioContext||window.webkitAudioContext)();const cp=A.createDynamicsCompressor();cp.connect(A.destination);this.m=A.createGain();this.m.gain.value=.75;this.m.connect(cp);this.mu=A.createGain();this.mu.gain.value=.2;this.mu.connect(cp);
    const b=this.nb=A.createBuffer(1,A.sampleRate,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;A.resume?.()}catch(e){this.ac=null}},
  n(t,d,f,v,q=1,ty='bandpass',f2,out){const A=this.ac,s=A.createBufferSource(),F=A.createBiquadFilter(),g=A.createGain();s.buffer=this.nb;F.type=ty;F.Q.value=q;F.frequency.setValueAtTime(f,t);if(f2)F.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(F).connect(g).connect(out||this.m);s.start(t,Math.random()*.5,d+.02)},
  o(t,d,f,f2,v,ty='sine',out){const A=this.ac,s=A.createOscillator(),g=A.createGain();s.type=ty;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(Math.max(f2,1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(out||this.m);s.start(t);s.stop(t+d+.02)},
  p(f){if(this.ac&&this.on)f(this.ac.currentTime)},
  hit(w=1){this.p(t=>{this.n(t,.05,3400,.6,.7);this.n(t,.13+.08*w,900,.75*Math.min(1.2,w),.8,'lowpass',160);this.o(t,.16+.1*w,190,42,.9*Math.min(1.1,w));if(w>1){this.o(t,.5,95,28,.9);this.n(t+.02,.4,1600,.35,.5,'bandpass',200)}})},
  whoosh(){this.p(t=>this.n(t,.14,700,.22,1.4,'bandpass',2600))},
  thud(){this.p(t=>{this.o(t,.22,110,32,.8);this.n(t,.16,420,.4,.6,'lowpass')})},
  guard(){this.p(t=>{this.o(t,.3,1900,1500,.22,'square');this.o(t,.4,2870,2500,.18);this.n(t,.08,5000,.4)})},
  fire(){this.p(t=>{this.n(t,.5,300,.5,.9,'bandpass',1900);this.o(t,.4,120,520,.25,'sawtooth')})},
  super(){this.p(t=>{this.o(t,.9,70,900,.28,'sawtooth');this.o(t,.9,105,1350,.2,'square');this.n(t,.95,400,.35,.7,'bandpass',6000);this.o(t+.92,1,130,26,1)})},
  ok(c){this.p(t=>{const f=660*2**(Math.min(c,12)/12);this.o(t,.12,f,f,.16,'triangle');this.o(t+.06,.2,f*1.5,f*1.5,.15,'triangle')})},
  ng(){this.p(t=>{this.o(t,.28,190,110,.24,'square');this.o(t,.28,201,117,.2,'sawtooth')})},
  key(i){this.p(t=>{const f=440*2**((i*2)/12);this.o(t,.1,f,f,.12,'square')})},
  move(){this.p(t=>this.o(t,.05,900,1200,.08,'square'))},
  ko(){this.p(t=>{this.o(t,1.6,150,20,1);this.n(t,1.3,2600,.8,.4,'lowpass',90);this.o(t,1.2,400,40,.3,'sawtooth')})},
  say(w){if(!this.voice||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.95;const v=speechSynthesis.getVoices().filter(v=>/^en[-_]US/.test(v.lang));u.voice=v.find(v=>/Samantha|Ava|Alex|Google US/.test(v.name))||v[0]||null;speechSynthesis.speak(u)}catch(e){}},
  // 戦闘曲: 4小節の進行を16分音符で刻む
  st:0,nt:0,run:false,
  play(boss,v=0){this.boss=boss;this.v=v;this.st=0;this.run=true;if(this.ac)this.nt=this.ac.currentTime+.08},
  tick(){const A=this.ac;if(!A||!this.run||!this.bgm)return;if(this.nt<A.currentTime)this.nt=A.currentTime+.03;const sp=60/(this.boss?168:146+this.v*6)/4;
    while(this.nt<A.currentTime+.14){const s=this.st,t=this.nt,b=(s>>4)%4,i=s&15,root=(this.boss?[0,1,0,-2]:[[0,-4,-2,3],[0,3,-2,-5],[-4,-2,0,0],[0,-2,-4,-5]][this.v%4])[b],f=n=>110*2**((n+root)/12),M=this.mu;
      if(i%4===0||i===14)this.o(t,.15,150,42,1.5,'sine',M);if(i===4||i===12){this.n(t,.15,1900,1.3,.6,'bandpass',0,M);this.o(t,.1,240,120,.7,'triangle',M)}this.n(t,i%4===2?.09:.03,8500,.4,.8,'highpass',0,M);
      if(i%4!==0)this.o(t,sp*.9,f(i%8===6?0:-12),f(i%8===6?0:-12),.65,'sawtooth',M);
      const mel=!this.boss&&this.v%2?((s>>6)%2?[12,15,,12,,19,,17,15,,12,,15,17,,]:[7,,12,,15,,12,,10,,12,15,,,12,]):(s>>6)%2?[12,,15,,19,,,17,,15,,12,,10,12,]:[12,12,,7,,12,,15,17,,15,,12,,10,];if(mel[i]!==undefined){this.o(t,sp*1.9,f(mel[i]+12),f(mel[i]+12),.32,'square',M);this.o(t,sp*1.9,f(mel[i]+12)*1.006,f(mel[i]+12)*1.006,.26,'sawtooth',M)}
      this.st++;this.nt+=sp}}
};
