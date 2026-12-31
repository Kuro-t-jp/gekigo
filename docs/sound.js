// ===== 音楽と効果音の拡張(録音素材は使わず、その場で合成) =====
{
const S=SND, SC={min:[0,2,3,5,7,8,10],har:[0,2,3,5,7,8,11],dor:[0,2,3,5,7,9,10],phr:[0,1,4,5,7,8,10],maj:[0,2,4,5,7,9,11],lyd:[0,2,4,6,7,9,11],pen:[0,3,5,7,10],yo:[0,2,5,7,9],miy:[0,1,5,7,8],who:[0,2,4,6,8,10],loc:[0,1,3,5,6,8,10]};
// 立ち上がり・こもり具合を持つ音色
S.v=function(t,d,f,vol,o={}){const A=this.ac,g=A.createGain(),q=A.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(o.cut||3000,t);if(o.cut2)q.frequency.exponentialRampToValueAtTime(o.cut2,t+d);q.Q.value=o.q||1;const a=o.a||.005;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.001,t+d);q.connect(g).connect(o.out||this.mu);for(const c of o.det||[0]){const s=A.createOscillator();s.type=o.ty||'sawtooth';s.frequency.value=f;s.detune.value=c;if(o.vib){const l=A.createOscillator(),lg=A.createGain();l.frequency.value=5.6;lg.gain.value=o.vib;l.connect(lg).connect(s.detune);l.start(t+.08);l.stop(t+d+.05)}s.connect(q);s.start(t);s.stop(t+d+.05)}};
const INS={
  lead:(t,d,f,v)=>S.v(t,d,f,v*.34,{det:[-9,9],cut:4200,cut2:1400,vib:14}),
  square:(t,d,f,v)=>S.v(t,d,f,v*.26,{ty:'square',cut:3600,vib:10}),
  pluck:(t,d,f,v)=>{S.v(t,.34,f,v*.75,{ty:'triangle',cut:5200,cut2:700});S.v(t,.1,f*2,v*.24,{ty:'sawtooth',cut:6000,cut2:900});S.n(t,.02,3800,v*.3,2,'bandpass',0,S.mu)},
  flute:(t,d,f,v)=>{S.v(t,d*1.1,f,v*.6,{ty:'sine',a:.03,vib:22});S.n(t,d*.5,f*2,v*.07,6,'bandpass',0,S.mu)},
  bell:(t,d,f,v)=>{S.v(t,.9,f,v*.42,{ty:'sine'});S.v(t,.5,f*2.76,v*.16,{ty:'sine',cut:9000});S.v(t,.25,f*5.4,v*.07,{ty:'sine',cut:12000})},
  organ:(t,d,f,v)=>{for(const [m,a] of[[1,.3],[2,.2],[3,.12],[4,.09]])S.v(t,d*1.05,f*m,v*a,{ty:'sine',a:.012,cut:7000})},
  brass:(t,d,f,v)=>S.v(t,d*1.05,f,v*.4,{det:[-6,5],a:.035,cut:900,cut2:3000,q:2}),
  guitar:(t,d,f,v)=>{for(const m of[1,1.4983])S.v(t,d,f*m,v*.3,{det:[-7,7],cut:2600,cut2:1100,q:3})}
};
// 太鼓の譜: o 低い太鼓  x 小太鼓  t 中太鼓  T 和太鼓  c 拍手  h/H 高い金物
const DR={o:t=>S.o(t,.16,155,40,1.5,'sine',S.mu),x:t=>{S.n(t,.15,1900,1.3,.6,'bandpass',0,S.mu);S.o(t,.1,240,120,.7,'triangle',S.mu)},t:t=>S.o(t,.2,210,85,1.1,'sine',S.mu),T:t=>{S.o(t,.42,110,46,1.7,'sine',S.mu);S.n(t,.07,420,.9,.8,'lowpass',0,S.mu)},c:t=>{for(const q of[0,.012,.026])S.n(t+q,.06,1500,.8,1.2,'bandpass',0,S.mu)},h:t=>S.n(t,.03,8600,.38,.8,'highpass',0,S.mu),H:t=>S.n(t,.13,7600,.46,.8,'highpass',0,S.mu),k:t=>S.n(t,.05,2600,.6,7,'bandpass',0,S.mu)};
// 旋律は音階の何番目か(. は休み、- は伸ばす)。1行16マス、A→A→B→Cの順
const T={
 title:{b:112,k:-3,s:'min',r:[0,5,3,4],i:'brass',p:'organ',d:['o...x..oo...x...','T.......T..T....'],bs:'0..0..0.0..0..0.',m:['0...4...3.2.0...','5...4...2-......','7...6.5.4...2...','4-..5.4.2-......']},
 omen:{b:92,k:-3,s:'har',r:[0,0,5,4],i:'organ',p:'bell',d:['T.......T.......','............k...'],bs:'0.......0.......',m:['0-......2-..1...','0-......4-......','7-....6.4-......','5-..4...2-..1...']},
 op:{b:150,k:-3,s:'min',r:[0,5,6,0],i:'lead',p:'brass',d:['o..ox.o.o.ooxoxx','h.hHh.hHh.hHh.hH','T.......T.....T.'],bs:'00.00.0.00.00.00',m:['7.7.7-..6.7.9-..','7.6.4...4.6.7-..','9.9.9-..7.9.11-..','9.7.6.7.4-......'],ar:1},
 map:{b:124,k:2,s:'maj',r:[0,5,3,4],i:'flute',p:'bell',d:['o..hx..ho.ohx..h','....k..k....k.k.'],bs:'0...0.0.4...4.0.',m:['0.2.4...5.4.2...','4.5.7...4-......','7.6.5.4.5.2.....','2.3.4.2.0-......']},
 dojo:{b:100,k:0,s:'yo',r:[0,0,3,0],i:'flute',p:'pluck',d:['T.......T...T...','....k.......k.k.'],bs:'0.......0.......',m:['0...2.3.4-......','4.3.2...0-......','5...4.3.2.3.....','2...0-..........']},
 wa:{b:148,k:2,s:'miy',r:[0,0,3,2],i:'pluck',p:'flute',d:['T..T..T.T..TT.TT','..k...k...k.k...'],bs:'0..00.0.0..0.00.',m:['0.0.1.2.3-..2.1.','0.3.4.3.2.1.0-..','5.5.4.3.4-..3.2.','3.2.1.0.1.0.....']},
 rock:{b:156,k:-2,s:'min',r:[0,5,6,0],i:'lead',p:'guitar',d:['o..ox..oo.o.x...','h.h.h.h.h.h.h.hH'],bs:'00.00.0.00.00.00',m:['0.0.4.4.3.2.3-..','4.3.2.0.2-..0...','7.7.6.4.5-..4.2.','4.5.6.4.7-......']},
 electro:{b:138,k:0,s:'dor',r:[0,3,5,4],i:'square',p:'bell',d:['o...o...o...o...','..H...H...H.c.H.'],bs:'..0...0...0...00',m:['0.4.2.4.7.4.2.4.','1.4.3.4.6.4.3.4.','7..6..4.5..4..2.','4.4.5.4.7...9...'],ar:1},
 heavy:{b:168,k:-5,s:'phr',r:[0,1,0,5],i:'brass',p:'guitar',d:['oo.ox..oo.ooxo.o','h...h...h...h...'],bs:'0000.00.0000.0.0',m:['0...1...0.0.1.2.','3-..2...1-..0...','4...5...4.4.3.2.','1.0.1.2.1-..0...']},
 desert:{b:142,k:2,s:'phr',r:[0,0,1,0],i:'flute',p:'pluck',d:['T.kT..k.T.kT.kk.','..h..h..h..h..h.'],bs:'0..0.0..0..0.0.0',m:['0.1.2.1.0.1.2.3.','4-..3.2.1.2.1.0.','4.5.4.3.2.3.4.5.','4.3.2.1.0-......']},
 sea:{b:160,k:0,s:'dor',r:[0,6,3,4],i:'lead',p:'organ',d:['o..x..o..x..o.x.','h..h..h..h..h.h.'],bs:'0..4..0..4..0.4.',m:['0.2.4..4.4.3.2..','3.4.5..4.2.0....','7..7..6.5..4..2.','4.3.2.1.0-......']},
 crystal:{b:150,k:5,s:'min',r:[0,5,2,6],i:'bell',p:'flute',d:['o.....x.o..o..x.','h.hhh.hhh.hhh.hh'],bs:'0...0...0...0...',m:['7.4.2.4.7.4.9.4.','7.4.2.4.6.4.2.4.','8.5.3.5.8.5.7.5.','6.4.1.4.6.8.9.11.'],ar:1},
 grave:{b:134,k:-1,s:'har',r:[0,3,4,0],i:'organ',p:'bell',d:['o..o....x..o....','k.....k.....k...'],bs:'0...0.0.0...6...',m:['0...2...4...6...','7-..6...4-..2...','5.4.3.2.3.4.5...','6.4.2.1.0-......']},
 holy:{b:152,k:0,s:'lyd',r:[0,1,4,0],i:'brass',p:'organ',d:['o..ox...o.o.x..x','H...H...H...H...'],bs:'0..0..4.0..0..4.',m:['0...4...7...6.4.','5-..4...3-..4...','7...8.7.6...4...','5.6.7.8.9-......']},
 gallop:{b:164,k:-3,s:'pen',r:[0,3,4,0],i:'lead',p:'pluck',d:['T.TTx.TTT.TTx.TT','h.h.h.h.h.h.h.h.'],bs:'0.000.000.000.00',m:['0.2.3.4.5-..4.3.','4-..3.2.0-......','5.5.6.5.4-..3.4.','3.2.1.2.0-......']},
 boss:{b:174,k:-4,s:'loc',r:[0,1,0,4],i:'organ',p:'guitar',d:['oo.oxo.ooo.oxoxx','hHh.hHh.hHh.hHhH'],bs:'00000.0000000.01',m:['0.0.1.0.3.0.4.3.','1.1.0.1.4-..3...','7.6.5.4.5.4.3.1.','0.3.4.6.7-..8...'],ar:1},
 seven:{b:170,k:-1,s:'dor',r:[0,3,5,4],i:'brass',p:'lead',d:['o.oxo..xo.oxo.xx','hHh.hHh.hHh.hHhH'],bs:'0.00.04.0.00.044',m:['0..4..7-..6.5.4.','5..4..2..4..0-..','7..9..11-.9.7.6.','7.6.5.4.5.6.7-..'],ar:1},
 maestro:{b:144,k:-2,s:'har',r:[0,3,4,0],i:'organ',p:'brass',d:['o..o..x.o.o.x.xx','k...k...k...k.kk'],bs:'0.0.4.0.0.0.4.44',m:['4.4.4.2-......0.','3.3.3.1-........','4.5.7.6.5.4.3.2.','7.6.5.4.5.4.2.0.'],ar:1},
 dakar:{b:138,k:-2,s:'pen',r:[0,2,1,0],i:'pluck',p:'flute',d:['T.tT.tT.TtT.tTtt','o..o..o.o..o.oo.'],bs:'0..0..2.0..0..3.',m:['4.2.3.1.2..0..1.','5.4.2.4.5-..4...','7.5.4.5.2.4.1.2.','3.1.2.0.1..0....'],ar:1},
 wald:{b:148,k:0,s:'maj',r:[0,3,4,0],i:'organ',p:'pluck',d:['o...x...o...x.x.','..h...h...h...hh'],bs:'0...4...0...4.5.',m:['4.4.2.4.7-..4...','5.5.3.5.7-..5...','6.5.4.3.4.5.6...','7.4.2.4.0-......'],ar:1},
 samba:{b:164,k:2,s:'maj',r:[0,3,4,0],i:'flute',p:'pluck',d:['T..tT.t.T.ttT.t.','khkkhkkhkhkkhkkh'],bs:'0..00..04..44..0',m:['4.4.5.4.2..4.2..','5.5.6.5.4..2.4-.','7..7.6.5.4.5.6..','5.4.2.4.0-..2.4.'],ar:1},
 neva:{b:140,k:-1,s:'har',r:[0,3,4,0],i:'pluck',p:'organ',d:['o.x.o.x.o.x.o.xx','..k...k...k...k.'],bs:'0.4.0.4.0.4.0.44',m:['0.0.2.4.3-..2.1.','2.2.4.7.4-......','7.7.6.5.4.4.3.2.','1.2.3.1.0-..0...'],ar:1},
 diner:{b:166,k:-2,s:'dor',r:[0,3,4,0],i:'guitar',p:'organ',d:['o..xo.o.x..xo.x.','h.hh.hh.h.hh.hhH'],bs:'0.02.40.45.42.02',m:['0..2.34-..3.2.0.','0..2.34..6.4-...','7..7.65..4.2.3.4','4.3.2.0.0-..4.0.'],ar:1},
 mancha:{b:154,k:-1,s:'phr',r:[0,5,1,0],i:'pluck',p:'guitar',d:['T..c.cT.c.T.c.cc','o.kk.kk.o.kk.k.k'],bs:'0..0.0.0.4..0.0.',m:['4.3.2.1.0-..1.2.','3.2.1.0.1-..0...','7.7.6.5.4-..5.4.','3.4.3.2.1.1.0-..'],ar:1},
 fest:{b:158,k:2,s:'yo',r:[0,3,4,0],i:'flute',p:'pluck',d:['T..T.TT.T..TT.TT','k.k.c.k.k.k.c.kk'],bs:'0..0.0..0..0.00.',m:['4.4.5.7-..5.4.2.','4.5.4.2.0-..2...','7.7.9.7.5.4.5.7.','4.2.4.5.4.2.0-..'],ar:1},
 sino:{b:156,k:1,s:'yo',r:[0,3,4,0],i:'pluck',p:'flute',d:['T..T.T..T.T.T.TT','k.k.c.k.k.k.c.kk'],bs:'0..0.0.4..0.0.4.',m:['4.4.5.7.5.4.2.4.','5.4.2.0.2-..0...','7.7.9.7.5.4.5.7.','4.5.4.2.0-..2...'],ar:1},
 siam:{b:146,k:-2,s:'pen',r:[0,3,2,0],i:'bell',p:'pluck',d:['T..t.T..T.tt.T.t','k.kk.k.kk.kk.k.k'],bs:'0...0.3.0...4.0.',m:['4.3.4.5.4.3.2.3.','5.4.5.7.5-..4...','7.5.7.8.7.5.4.5.','4.3.2.1.0-..2...'],ar:1},
 clock:{b:140,k:-1,s:'har',r:[0,3,4,0],i:'bell',p:'organ',d:['o...x...o...x.x.','k.h.k.h.k.h.k.hk'],bs:'0...4...0...4...',m:['4.7.4.2.4.7.4.2.','3.5.3.1.4-..2...','7.9.7.4.7.9.8.6.','4.6.4.1.0-..4...'],ar:1},
 saga:{b:158,k:-4,s:'dor',r:[0,6,3,0],i:'brass',p:'lead',d:['T..T..T.T..TT.TT','..h...h...h...hh'],bs:'0.00.00.0.00.004',m:['0..4..4-..3.4.5.','4..3..2..0..2-..','7..7..6..4..5.6.','4.3.2.3.0-......'],ar:1},
 musette:{b:152,k:2,s:'har',r:[0,3,4,0],i:'organ',p:'pluck',d:['o..x..x.o..x..x.','k..h..h.k..h..h.'],bs:'0..4..4.0..4..4.',m:['4.3.4.7.6.7.4-..','5.4.5.7.5.3.2-..','9.8.7.8.7.5.4.3.','4.6.5.4.2.1.0-..'],ar:1},
 fiesta:{b:160,k:0,s:'maj',r:[0,4,4,0],i:'brass',p:'guitar',d:['T..c..c.T..c.cc.','o..k.kk.o..k.kkk'],bs:'0..2..4.0..2.44.',m:['4.4.4.5.4.2.4-..','6.6.6.7.6.4.5-..','8.7.6.5.6.7.8-..','7.6.5.4.2.1.0-..'],ar:1},
 last:{b:182,k:-6,s:'who',r:[0,2,1,3],i:'lead',p:'organ',d:['oo.oxo.oxoo.xoxx','h.hhH.hhh.hhH.hH'],bs:'0.00.00.0.00.000',m:['0..3..0..4..3...','5..4..3..2..1.0.','7.5.3.7.5.3.8.6.','9..8..7..5..3.1.'],ar:1}
};
const MAP={city:'rock',live:'electro',temple:'wa',bamboo:'wa',volcano:'heavy',desert:'desert',sea:'sea',ice:'crystal',space:'crystal',grave:'grave',heaven:'holy',steppe:'gallop',storm:'rock',library:'boss',abyss:'grave',void:'last',babel:'seven',opera:'maestro',fort:'heavy',mancha:'mancha',diner:'diner',praia:'samba',wald:'wald',dakar:'dakar',neva:'neva',hanabi:'fest',kyoto:'wa',shanghai:'sino',taiwan:'sino',guilin:'sino',singapore:'electro',mongol:'gallop',siam:'siam',seoul:'electro',cairo:'desert',athens:'holy',prague:'clock',london:'grave',oslo:'saga',petro:'neva',paris:'musette',newyork:'rock',chicago:'diner',la:'electro',atacama:'crystal',hawaii:'heavy',iceland:'heavy',rio:'samba',mexico:'fiesta',savanna:'dakar'};
S.track=function(n){if(!this.ac||!this.bgm){this.run=false;return}if(this.run&&this.cur===n)return;this.cur=n;this.tr=T[n];this.st=0;this.run=true;this.nt=this.ac.currentTime+.08};
S.play=function(boss,v){const n=boss&&!['library','void','babel','opera','fort'].includes(STAGE.id)?'boss':MAP[STAGE.id]||'rock';this.cur='';this.track(n)};
const at=(l,i)=>l[i%l.length];
S.tick=function(){const A=this.ac;if(!A||!this.run||!this.bgm||!this.tr)return;if(this.nt<A.currentTime)this.nt=A.currentTime+.03;const R0=this.tr,hot=B&&B.combo>=6,low=A&&typeof B?.php==='number'&&B.php>0&&B.php<=30,sp=60/(R0.b*(low?1.08:1))/4,sc=SC[R0.s],deg=(n,o=0)=>{const l=sc.length,k=((n%l)+l)%l;return 110*2**((sc[k]+12*(Math.floor(n/l)+o)+R0.k)/12)};
  while(this.nt<A.currentTime+.14){const s=this.st,t=this.nt,i=s&15,bar=s>>4,root=R0.r[bar%4],sec=(bar>>2)%4,line=[0,1,2,3][bar%4];
    this.dg=deg;this.rt=root;this.sl=sc.length;this.sp=sp;const HM=this.hm||this.mu,M0=this.mu;
    const d=R0.d[0][i],e=R0.d[1][i];if(bar%8===7&&i>=12)DR.t(t);else{DR[d]?.(t)}if(sec>0||bar>1)DR[e]?.(t);if(low&&i%2)DR.h(t);if(bar%8===0&&i===0)this.n(t,.8,6500,.5,.5,'highpass',0,this.mu);
    const b=R0.bs[i];if(b!=='.')this.v(t,sp*1.1,deg(root+ +b,b>3?-1:0)/(deg(0)>150?2:1),.62,{ty:'sawtooth',cut:700,cut2:260,q:4});
    // 伴奏の和音と、旋律。4つの部分で担当を替えて単調さを避ける
    if(i%8===0)for(const q of[0,2,4])this.v(t,sp*7.5,deg(root+q,1),.085,{ty:'triangle',a:.05,det:[-5,5],cut:2200,out:HM});
    if(R0.ar||hot){const q=[0,2,4,7,4,2,4,7][i%8];if(i%2===0||hot)this.v(t,sp*1.2,deg(root+q,2),.1,{ty:'square',cut:2600,cut2:900,out:HM})}
    const cells=(R0.m[line].match(/\d+|./g)||[]),M=[];for(const c of cells)M.push(c);const c=M[i];if(c!==undefined&&/\d/.test(c)&&!(sec===0&&bar<2)){let len=1;while(i+len<M.length&&(M[i+len]==='.'||M[i+len]==='-')&&len<(M[i+1]==='-'?8:3))len++;const ins=INS[sec===2?R0.p:R0.i],oct=sec===3?1:0;this.mu=this.ml||M0;ins(t,sp*len*.95,deg(+c,1+(sec===2&&R0.p==='guitar'?-1:oct&&R0.i!=='flute'&&R0.i!=='bell'?0:0)),1);if(sec===3)INS[R0.p==='guitar'?'square':R0.p](t,sp*len*.9,deg(+c+2,1),.5);this.mu=M0}
    this.st++;this.nt+=sp}};

// --- 効果音 ---
let li=0,le=0;
S.hit=function(w=1){this.p(t=>{if(t-li<.022)return;li=t;const r=Math.random()*4|0,u=.9+Math.random()*.25;
  this.n(t,.045,[3400,2600,4200,3000][r],.55,.7);this.n(t,.12+.08*w,[900,700,1200,520][r]*u,.7*Math.min(1.2,w),.8,'lowpass',150);this.o(t,.15+.1*w,[190,230,165,280][r]*u,42,.85*Math.min(1.1,w));
  if(r===2)this.o(t,.07,900*u,220,.2,'square');if(r===3)this.n(t+.018,.06,1700,.4,1.4);
  if(w>=1){this.o(t,.5,95,28,.9);this.n(t+.02,.4,1600,.32,.5,'bandpass',200)}if(w>=1.6){this.o(t+.03,.9,70,22,1);this.n(t+.04,.8,700,.5,.4,'lowpass',60);this.o(t,.16,1600,90,.22,'sawtooth')}})};
const E={
 fire(t,p){S.n(t,.35,500,.4*p,.8,'bandpass',2200);for(let i=0;i<4;i++)S.n(t+i*.03,.02,5200,.22,2)},
 thunder(t,p){for(let i=0;i<4;i++)S.o(t+i*.022,.05,2400-i*300,180,.16*p,'sawtooth');S.n(t,.3,6000,.3*p,.5,'highpass')},
 rock(t,p){S.n(t,.5,300,.8*p,.6,'lowpass',70);S.n(t+.05,.16,900,.35,1.4)},
 shadow(t,p){S.n(t,.22,3200,.25*p,3,'bandpass',500);S.o(t,.2,520,130,.14,'triangle')},
 beast(t,p){S.o(t,.28,150,70,.3*p,'sawtooth');S.n(t,.12,2400,.4,1.6,'bandpass',900)},
 steel(t,p){for(const f of[1240,1870,2960])S.o(t,.34,f,f*.98,.11*p,'square');S.n(t,.04,6500,.3)},
 ice(t,p){[2093,2637,3136,4186].forEach((f,i)=>S.o(t+i*.02,.3,f,f,.09*p));S.n(t,.12,8000,.25,.8,'highpass')},
 wind(t,p){S.n(t,.34,900,.4*p,2.4,'bandpass',4200)},
 word(t,p){[523,659,784].forEach((f,i)=>S.o(t+i*.03,.16,f,f*.5,.12*p,'square'))},
 water(t,p){S.n(t,.36,1500,.45*p,1,'bandpass',300);for(let i=0;i<3;i++)S.o(t+i*.04,.07,420+i*190,900+i*240,.12)},
 flower(t,p){[1319,1568,1976].forEach((f,i)=>S.o(t+i*.035,.22,f,f,.08*p,'triangle'));S.n(t,.18,5000,.14,1)},
 sound(t,p){[110,220,277,330].forEach(f=>S.v(t,.4,f,.13*p,{out:S.m,det:[-10,10],cut:3400}))},
 star(t,p){for(let i=0;i<5;i++)S.o(t+i*.028,.2,1568*2**(i*.18),1568*2**(i*.18),.07*p)},
 palm(t,p){S.n(t,.05,1500,.9*p,1.1);S.n(t+.01,.09,700,.5,.8)},
 gear(t,p){for(let i=0;i<4;i++)S.n(t+i*.035,.02,3600+i*400,.4*p,8)},
 soul(t,p){S.o(t,.6,330,208,.13*p,'sine');S.o(t,.6,337,196,.13*p,'sine');S.n(t,.4,1200,.12,4)},
 light(t,p){[1047,1319,1568,2093].forEach(f=>S.o(t,.55,f,f,.07*p))},
 void(t,p){S.o(t,.4,60,240,.4*p,'sawtooth');S.n(t,.24,300,.35,1,'bandpass',5200)},
 blade(t,p){S.n(t,.14,7200,.35*p,2.4,'bandpass',3000);S.o(t,.4,3520,3400,.09*p,'triangle')},
 sand(t,p){S.n(t,.4,2600,.42*p,.7,'bandpass',900)}
};
for(const k in EL){const f=EL[k];EL[k]=(x,y,p=1)=>{f(x,y,p);S.p(t=>{if(t-le<.05)return;le=t;E[k]?.(t,Math.min(1.2,.5+p*.5))})}}
S.whoosh=function(){this.p(t=>{const r=Math.random();this.n(t,.1+r*.08,500+r*600,.2,1.6,'bandpass',2200+r*1800)})};
S.fire=function(){this.p(t=>{const r=Math.random();this.n(t,.4,260+r*200,.45,.9,'bandpass',1600+r*1200);this.o(t,.32,100+r*70,480+r*200,.22,r>.5?'sawtooth':'square')})};
S.gong=function(){this.p(t=>{for(const [f,v] of[[98,.5],[147,.3],[233,.22],[311,.16],[466,.1]])this.o(t,2.2,f,f*.985,v);this.n(t,.5,900,.35,.6,'bandpass',300)})};
S.cheer=function(v=1){this.p(t=>{for(let i=0;i<4;i++)this.n(t+i*.07,1.1,900+i*260,.12*v,1.6,'bandpass',1500+i*200)})};
S.zoom=function(){this.p(t=>{this.n(t,.09,5200,.6,.6,'bandpass',600);this.o(t,.42,62,30,1.1);this.o(t+.02,.3,880,110,.2,'sawtooth')})};
const seq=(l,d,ty,v)=>S.p(t=>l.forEach(([f,at,len=1])=>{const q=261.6*2**(f/12);S.v(t+at*d,d*len*1.3,q,v,{ty,out:S.m,det:[-6,6],cut:4200});S.v(t+at*d,d*len,q/2,v*.6,{ty:'triangle',out:S.m})}));
S.fanfare=()=>seq([[7,0],[7,.66],[7,1.33],[12,2,2],[10,4],[12,5],[14,6],[16,7,4]],.105,'sawtooth',.16);
S.lose=()=>seq([[7,0,2],[5,2,2],[3,4,2],[-1,6,4]],.17,'triangle',.3);
S.learn=()=>seq([[12,0],[16,1],[19,2],[24,3,4]],.07,'triangle',.24);
}
