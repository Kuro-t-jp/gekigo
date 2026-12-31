// ===== ボスの登場劇。opening.js の描画の道具を借りて、1戦ごとの短い物語を見せる =====
const STORY=h=>{const {g,W,H,E1,cl,bg,rays,strk,white,bust,txt,DF,env,WD}=h,t=h.t,hero=()=>env.hero(),hl=()=>env.look(),FW=()=>`『${(CHARS[hero()].pf||[])[2]||'word'}』`,cx=()=>W()/2;
  const UI='"M PLUS 1p","Hiragino Sans",sans-serif',P=(...a)=>{const q=new Path2D();a.forEach((p,i)=>i?(p.length>2?q.quadraticCurveTo(...p):q.lineTo(...p)):q.moveTo(...p));q.closePath();return q};
  const T=(v,x,y,s,c,al='center',st,w)=>{g.font=`${s}px ${DF}`;g.textAlign=al;g.textBaseline='middle';if(st){g.lineJoin='round';g.lineWidth=w||s*.22;g.strokeStyle=st;g.strokeText(v,x,y)}g.fillStyle=c;g.fillText(v,x,y)};
  const fcache={},ff=(L,pose,x,y,k,o={})=>{if(typeof L==='string')L=CHARS[L];const key=L.name+(L.top||''),f=fcache[key]||(fcache[key]=new Fighter(L,0,1));f.look=L;f.ph=t()+.3;f.pose=POSE.idle;const m=FP[pose];f.fr={v:m.q,m,face:o.face,w:o.w,seat:o.seat,an:AN[o.an||'breathe'],tn:o.tn??1};g.save();g.translate(x,y);const K=k/(o.raw?1:(L.k||1)**.75);g.scale(K,K);frontBody(g,f,o.al??1,null);g.restore();return f};
  const shade=(a,c='#04010a')=>{g.save();g.globalAlpha=a;g.fillStyle=c;g.fillRect(-60,-60,W()+120,H()+120);g.restore()};
  const sil=(L,pose,x,y,k,c='#05020a',o)=>{const id='s'+(L.name||L)+pose+c;let C=fcache[id];if(!C){C=fcache[id]=document.createElement('canvas');C.width=C.height=900;const G=C.getContext('2d'),Lk=typeof L==='string'?CHARS[L]:L,f=new Fighter({...Lk,ring2:0,halo:0,nb:1},0,1),m=FP[pose];f.ph=1;f.fr={v:m.q,m,tn:1,seat:o?.seat};G.translate(450,840);G.scale(1.75,1.75);frontBody(G,f,1,null);G.setTransform(1,0,0,1,0,0);G.globalCompositeOperation='source-in';G.fillStyle=c;G.fillRect(0,0,900,900)}const z=900*k;g.drawImage(C,x-z/2,y-z*.933,z,z)};
  // 地の文
  const nar=(q,a,d=99,y=.79)=>{g.save();const G=g.createLinearGradient(0,H()*.62,0,H());G.addColorStop(0,'rgba(4,1,10,0)');G.addColorStop(1,'rgba(4,1,10,.92)');g.fillStyle=G;g.fillRect(-60,H()*.62,W()+120,H()*.5);a.forEach((s,i)=>{const t0=.25+a.slice(0,i).reduce((n,x)=>n+x.length*.05+.35,0);g.globalAlpha=cl(t0,t0+.5,q)*(1-cl(d-.4,d,q));txt(s,cx(),H()*(y+i*.075)-(1-E1(cl(t0,t0+.5,q)))*-14,34,'#fff6e0',W()*.9)});g.restore()};
  const scene=(d,i,dr)=>({d,in:i,dr:(u,q)=>dr(q,u,d)});
  // 会話。話し手を明るく大きく、相手を暗く描く
  // 旅の相棒ポツ。インクの点に目がついた、小さな生きもの
  const potsu=(x,y,s,f='idle')=>{const q=t(),b=Math.sin(q*3)*s*.07,sq=1+Math.sin(q*6)*.03;g.save();if(f==='fade')g.globalAlpha=.42+.18*Math.sin(q*4);g.translate(x,y+b);g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.55;g.drawImage(glow('#ffe27a'),-s*2.1,-s*2.1,s*4.2,s*4.2);g.restore();g.scale(sq,2-sq);g.fillStyle='#17070d';g.strokeStyle='#ffe27a';g.lineWidth=s*.09;g.beginPath();g.moveTo(-s*.2,-s*.92);g.quadraticCurveTo(-s*.1,-s*1.5,s*.28,-s*1.62+b);g.quadraticCurveTo(s*.12,-s*1.25,s*.3,-s*.9);g.arc(0,0,s,-1.25,TAU-1.8);g.closePath();g.stroke();g.fill();const bl=q%3.4<.12&&f!=='happy';for(const k of[-1,1]){if(f==='happy'||bl){g.strokeStyle='#ffffff';g.lineWidth=s*.12;g.lineCap='round';g.beginPath();g.arc(k*s*.38,bl?-s*.1:s*.06,s*.2,bl?.3:Math.PI+.2,bl?2.84:TAU-.2);g.stroke()}else{g.fillStyle='#fff';g.beginPath();g.ellipse(k*s*.38,-s*.06,s*.24,s*.31,0,0,TAU);g.fill();g.fillStyle='#17070d';g.beginPath();g.arc(k*s*.36+s*.05,-s*.02,s*.13,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(k*s*.36+s*.09,-s*.09,s*.05,0,TAU);g.fill()}g.fillStyle='rgba(255,130,120,.75)';g.beginPath();g.ellipse(k*s*.62,s*.26,s*.15,s*.09,0,0,TAU);g.fill()}g.strokeStyle='#fff';g.lineWidth=s*.08;g.lineCap='round';g.beginPath();if(f==='happy'){g.fillStyle='#ff7a7a';g.arc(0,s*.28,s*.2,0,Math.PI);g.closePath();g.fill()}else if(f==='sad'||f==='fade')g.arc(0,s*.5,s*.15,Math.PI+.4,TAU-.4);else g.arc(0,s*.26,s*.13,.3,2.84);g.stroke();if(f==='sad'){g.fillStyle='#8ad8ff';g.beginPath();g.ellipse(s*.5,s*(.3+q*.6%1*.5),s*.08,s*.13,0,0,TAU);g.fill()}g.restore()};
  const say=(bgf,boss,who,text,o={})=>{const tx=()=>typeof text==='string'?text:text();return{get ty(){return tx().length*.042+.15},get d(){return o.d||this.ty+1.15+tx().length*.045},story:1,in(){o.in?.();SND.move()},dr(u,q){const L=tx().split('|'),ty=this.ty;bgf();const pp=who==='p',me=who==='h'||pp,BL=CHARS[boss||'zero'],HL=hl(),e=E1(cl(0,.22,q)),z=o.sk?R(-o.sk,o.sk):0;
     const B1=()=>{if(o.hide)return;const k=H()/(BL.seven===3?262:300)*(me?.94:1);ff(BL,o.pose||'stand',W()*.73+(me?26:0)-(me?0:(1-e)*-60)+z,H()*(BL.antler||BL.halo?.375:BL.crown||BL.horn||BL.hat?.355:.31)+262*k*(BL.k||1)**.25,k,{face:me?o.bf||'cold':o.f||'smirk',an:o.an})},H1=()=>{if(o.nohero)return;bust(g,HL,W()*.26-(me?(1-e)*60:26)+(me?z:0),H()*.4,H()/(me?255:275),1,t(),pp?'idle':me?o.f||'straight':'idle')};
     if(pp){B1();H1();shade(.6);potsu(W()*.5,H()*.36+(1-e)*60,H()*.13,o.f)}else if(me){B1();shade(.55);H1();if(o.pt)potsu(W()*.45,H()*.24,H()*.045)}else{H1();shade(.55);B1()}
     const x0=W()*.07,x1=W()*.93,y0=H()*.7,y1=H()*.915,c=pp?'#ffe27a':me?HL.glow:BL.glow;g.save();g.fillStyle='rgba(10,3,16,.93)';g.strokeStyle=c;g.lineWidth=5;const b=P([x0+18,y0],[x1+18,y0],[x1-18,y1],[x0-18,y1]);g.fill(b);g.stroke(b);const nx=pp?cx()-140:me?x0+30:x1-300,q2=P([nx,y0-30],[nx+280,y0-30],[nx+266,y0+14],[nx-14,y0+14]);g.fillStyle=c;g.fill(q2);g.strokeStyle='#12040c';g.lineWidth=4;g.stroke(q2);txt(o.nm||(pp?'ポツ':me?HL.name:BL.name),nx+132,y0-8,30,'#ffffff',250);
     let k=Math.floor(Math.max(0,q-.15)/.042);L.forEach((s,i)=>{const v=s.slice(0,Math.max(0,k));k-=s.length;if(v){g.font=`700 ${o.big||35}px ${UI}`;g.textAlign='left';g.textBaseline='middle';const w=g.measureText(s).width,z=Math.min(1,(x1-x0-80)/w);g.save();g.translate(x0+44+(o.sk?R(-1.5,1.5):0),(y0+y1)/2+(i-(L.length-1)/2)*50+4);g.scale(z,1);g.fillStyle=o.c||'#fffdf4';g.fillText(v,0,0);g.restore()}});if(q>ty&&Math.sin(t()*7)>0){g.fillStyle=c;g.fill(P([x1-52,y1-34],[x1-28,y1-34],[x1-40,y1-18]))}g.restore();o.fx?.(q)}}};
  // 名乗り。全身と肩書きと英語の一声
  const EL2={ousmane:'Come. Let the drums tell your story.',grete:'Precision is my middle name.',vito:'The whole world is my pitch!',valentina:'One throw is all I need.',jackson:'One knuckle sandwich, coming right up!',molino:'The sky belongs to dreamers!',taisa:'Not one step back!',maestro:'The whole world is my orchestra!',enma:'Burn! Every last word!',nereis:'Sink... into silence.',lexi:'Every word belongs to me!',zero:'You were never here.',riki:'Power is not force.',toki:'Your time is up.',yume:'Wake up... if you can.',makoto:'Only one of you is real.',moku:'Silence.',mikoto:'To live is a verb.',ai:'Love is the last word.'};
  const JA2={ousmane:'来い。おまえの物語は、太鼓が語る。',grete:'狂いなし。それが、わたしの流儀。',vito:'世界じゅうが、おれのピッチだ！',valentina:'一本で、十分よ。',jackson:'げんこつサンド一丁、すぐお持ちします！',molino:'空は、夢見る者のものだ！',taisa:'一歩も、退くな！',maestro:'この世界はすべて、私の楽団だ！',enma:'一語残らず、燃えろ！',nereis:'静けさに、沈みなさい。',lexi:'すべての言葉は、余のものだ！',zero:'おまえは、はじめから居なかった。',riki:'力とは、暴れることではない。',toki:'持ち時間は、おしまい。',yume:'起きられるなら、起きてごらん。',makoto:'本物のお前は、一人だけだ。',moku:'（……静かに。）',mikoto:'生きるとは、動くこと。',ai:'最後に残る言葉は、愛。'};
  const slam=(id,kick,pose,o={})=>({d:3.5,in(){SND.track(o.tr||'boss');SND.boomDrop();SND.gong();SND.super();if(o.g)SND.ann(o.g,{f:1,v:1});if(id!=='moku')setTimeout(()=>env.live()&&SND.ann('s_'+id,{f:1,v:1.1}),o.g?1150:620);env.shatter()},dr(u,q){const L=CHARS[id],c=L.glow,e=E1(cl(0,.3,q));bg(mix(c,'#ffffff',.2),mix(c,'#05010a',.86));rays(cx()+W()*.17,H()*.45,mix(c,'#ffffff',.55),22,.4,.3);strk(mix(c,'#ffffff',.6),1,18,.35,2600);
     g.save();g.globalAlpha=.22;T(L.seven?SKJ[id]:L.name[0],cx()+W()*.17,H()*.47,H()*1.05,'#ffffff');g.restore();const k=H()/(o.k||395)*(1+u*.07);ff(L,pose,W()*.68+(1-e)*500,H()*(o.y||.96),k,{face:o.face,seat:o.seat,an:o.an,w:o.w});if(o.ex)o.ex(q);
     g.save();g.translate(W()*.28-(1-e)*W()*.5,H()*.4);g.rotate(-.06);const z=q<.22?1+(.22-q)*6:1;g.scale(z,z);txt(kick,0,L.seven?-150:-120,38,'#ffffff',W()*.44);txt(L.name,0,0,L.name.length>4?88:L.seven?184:150,'#ffd23a',W()*.46);txt(L.en,0,L.seven?128:104,44,c,W()*.4);g.restore();
     g.save();g.globalAlpha=cl(.6,.9,q);const y=H()*.8;g.fillStyle='rgba(8,2,12,.85)';g.fillRect(-60,y-44,W()+120,98);txt(EL2[id],cx(),y-10,40,'#fffdf0',W()*.9);g.font=`700 22px ${UI}`;g.textAlign='center';g.fillStyle='#ffd878';g.fillText(JA2[id],cx(),y+32);g.restore();white(1-q*4)}});
  // --- 共通の絵 ---
  const page=(x,y,s,a,c='#f4ead0',burn)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(1,Math.cos(a*1.7)*.7+.35);g.fillStyle=c;g.fillRect(-s,-s*1.3,s*2,s*2.6);g.fillStyle='rgba(40,20,30,.55)';for(let i=0;i<5;i++)g.fillRect(-s*.7,-s+i*s*.45,s*(1.4-(i%3)*.3),s*.12);if(burn){g.globalCompositeOperation='lighter';g.fillStyle='#ff7a1a';g.fillRect(-s,s*.9,s*2,s*.5);g.fillStyle='#ffe070';g.fillRect(-s,s*1.1,s*2,s*.18)}g.restore()};
  const fl=(n,f)=>{for(let i=0;i<n;i++)f(sr(i*3+1),sr(i*7+20),i)};
  const drift=(n,v,f)=>fl(n,(a,b,i)=>f((a+t()*(.01+i%5*.006))%1*(W()+100)-50,((b+t()*v*(.6+i%4*.25))%1.1+1.1)%1.1*H()-20,i));

  // === 四天王の一: 焔魔 ===
  const crater=()=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,'#160407');G.addColorStop(.6,'#7a160a');G.addColorStop(1,'#ff8a1a');g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(glow('#ff4a0a'),cx()-W()*.6,H()*.45,W()*1.2,H()*.9);g.restore();g.fillStyle='#0c0306';g.fill(P([-60,H()*.42],[W()*.16,H()*.3],[W()*.3,H()*.56],[W()*.38,H()*.8],[W()*.1,H()+60],[-60,H()+60]));g.fill(P([W()+60,H()*.36],[W()*.86,H()*.26],[W()*.7,H()*.55],[W()*.62,H()*.8],[W()*.9,H()+60],[W()+60,H()+60]));drift(34,-.05,(x,y,i)=>{g.save();g.globalCompositeOperation='lighter';g.fillStyle=i%2?'#ff9a3a':'#ffe070';g.globalAlpha=.7;g.beginPath();g.arc(x,y,2+i%4,0,TAU);g.fill();g.restore()})};
  const enma=[
   scene(5.6,()=>{SND.track('omen');SND.amb('volcano')},(q,u)=>{crater();drift(26,.07,(x,y,i)=>page(x,y,11+i%5*3,t()*(.6+i%3*.3)+i,i%4?'#5a4a44':'#d8c8a8',i%3===0));nar(q,['アイスランド。火口に近づくほど、降る雪が黒くなっていく。','……雪ではない。燃やされた、本の灰だ。'],5.6)}),
   scene(4.6,()=>{SND.riser(3.6);SND.beat()},(q,u)=>{crater();const e=E1(cl(.3,3.6,q)),y=H()*(1.5-e*.42);g.save();g.translate(R(-e*4,e*4),0);const B0=y+H()*.15,he=B0-265*1.75*(CHARS.enma.k||1)*.95;sil('enma','open',cx(),B0,.95,'#0a0204');g.globalCompositeOperation='lighter';const s=(30+Math.sin(t()*11)*6)*cl(2,3,q);for(const k of[-1,1])g.drawImage(glow('#ffe060'),cx()+k*17*(CHARS.enma.k||1)-s,he-s,s*2,s*2);g.restore();g.fillStyle='#ff6a14';g.beginPath();g.moveTo(-60,H()+60);for(let i=0;i<=30;i++)g.lineTo(i/30*(W()+120)-60,H()*.86+Math.sin(i*.9+t()*3)*12);g.lineTo(W()+60,H()+60);g.fill();g.fillStyle='#ffd050';fl(14,(a,b,i)=>{g.beginPath();g.ellipse(a*W(),H()*(.9+b*.1),30+i*4,5,0,0,TAU);g.fill()});nar(q,['溶岩が、立ち上がる。'],4.6);white(q>4.2&&!FX.calm?.6:0)}),
   say(crater,'enma','enma','また一冊、よく燃えた。|今のは誰かの日記だ。名前から先に、灰になったぞ。',{f:'laugh',an:'laugh'}),
   say(crater,'enma','h','……日記には、その人の一日が書いてあった。|返してもらう。一語残らず。',{bf:'smirk'}),
   say(crater,'enma','enma','返せだと？ 灰から、どうやってだ！|お前の大事な言葉も、くべてやろうか！',{f:'grin',an:'shake',sk:2}),
   say(crater,'enma','h',()=>`${FW()}は、燃えない。|覚えているかぎり、何度でも書ける！`,{f:'roar',bf:'pain',sk:2}),
   slam('enma','四天王 其の一','flex',{an:'shake',face:'shout',tr:'boss'})];
  // === 四天王の二: ネレイス ===
  const deep=()=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,'#0a6a8a');G.addColorStop(.5,'#063a5a');G.addColorStop(1,'#010812');g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){g.globalAlpha=.09+.05*Math.sin(t()+i*2);g.fillStyle='#8af8ff';const x=W()*(.1+i*.14)+Math.sin(t()*.4+i)*40;g.fill(P([x,-40],[x+50,-40],[x+180,H()],[x-70,H()]))}g.restore();drift(30,-.06,(x,y,i)=>bub(x,y,4+i%7*3))};
  const bub=(x,y,r,s)=>{g.save();g.strokeStyle='rgba(210,250,255,.8)';g.lineWidth=2.4;g.fillStyle='rgba(140,230,255,.14)';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(x-r*.4,y-r*.45,r*.2,r*.1,-.7,0,TAU);g.fill();if(s)T(s,x,y,r*.5,'#e8fcff');g.restore()};
  const palace=()=>{deep();g.fillStyle='#04263a';for(const s of[-1,1])for(let i=0;i<3;i++)g.fillRect(cx()+s*(W()*.2+i*W()*.11)-24,H()*.2,48,H());g.fill(P([W()*.1,H()*.22],[cx(),H()*.03],[W()*.9,H()*.22]))};
  const nereis=[
   scene(5.4,()=>{SND.track('grave');SND.amb('abyss')},(q,u)=>{deep();const w=['wave','voice','song','whisper','laugh','hello'];fl(6,(a,b,i)=>{const k=cl(.5+i*.5,2+i*.5,q);if(k<=0)return;const x=W()*(.14+i*.145),y=H()*(.52-k*.3);if(k<.5)T(w[i],x,y,40,'#ffffff');else if(k<1)bub(x,y,56*k,w[i]);else{g.save();g.globalAlpha=Math.max(0,1-(q-2-i*.5)*3);g.strokeStyle='#fff';g.lineWidth=3;for(let z=0;z<8;z++){g.beginPath();g.moveTo(x+Math.cos(z*.785)*60,y+Math.sin(z*.785)*60);g.lineTo(x+Math.cos(z*.785)*84,y+Math.sin(z*.785)*84);g.stroke()}g.restore()}});nar(q,['南極海の底。ここでは、声がすべて泡になる。','笑い声も、「こんにちは」も、はじけて消えた。'],5.4)}),
   scene(4.4,()=>{SND.riser(3);setTimeout(()=>env.live()&&SND.back(),2100)},(q,u)=>{palace();const e=E1(cl(1.6,2.6,q)),x=cx(),y=H()*.84,s=H()/420;g.save();g.translate(x,y);g.scale(s,s);for(let i=-5;i<6;i++){g.save();g.translate(0,-60);g.rotate(i*(.04+e*.235));const f=P([-9,0],[-34,-190],[0,-222,34,-190],[9,0]);g.strokeStyle='#17070d';g.lineWidth=6;g.stroke(f);g.fillStyle=i%2?'#ffc8dc':'#fff0f6';g.fill(f);g.restore()}g.restore();if(e>.1){g.save();g.globalAlpha=e;ff('nereis','throne',x,y,H()/470,{seat:0,face:'cold'});g.restore();g.save();g.globalCompositeOperation='lighter';g.globalAlpha=e*.5;g.drawImage(glow('#40f0e0'),x-W()*.4,H()*.1,W()*.8,H()*.9);g.restore()}nar(q,['静寂の都の真ん中で、貝の玉座がひらいた。'],4.4)}),
   say(palace,'nereis','nereis','叫んでごらんなさい。|ここでは、どんな声も泡でしかないの。',{f:'cold'}),
   say(palace,'nereis','h','——————！ ————、——！！',{f:'roar',bf:'smirk',in(){SND.hush();for(let i=0;i<5;i++)setTimeout(()=>SND.land(),i*120)},fx(q){fl(16,(a,b,i)=>bub(W()*(.34+a*.2)+Math.sin(t()*3+i)*12,H()*(.5-((q*.35+b)%1)*.5),8+i%6*6))}}),
   say(palace,'nereis','nereis','ほらね。かわいそうに。|そのまま、忘れられておしまいなさい。',{f:'smirk'}),
   scene(4.4,()=>{SND.reso(4)},(q,u)=>{palace();bust(g,hl(),W()*.24,H()*.42,H()/270,1,t(),'point');const s=(CHARS[hero()].pf||[])[2]||'word',n=Math.floor(q*7);g.save();g.shadowColor='#ffe070';g.shadowBlur=30;T(s.slice(0,n),W()*.42,H()*.4,H()*.15,'#fff8d0','left');g.restore();nar(q,['声が出ないなら、書けばいい。','暗い海に、光の文字がともった。'],4.4)}),
   say(palace,'nereis','nereis','……文字を、光らせた？|いいわ。その光ごと、沈めてあげる！',{f:'shout',sk:2}),
   slam('nereis','四天王 其の二','throne',{seat:'shell',face:'cold',an:'breathe',ex:()=>drift(18,-.12,(x,y,i)=>bub(x,y,8+i%6*5))})];
  // === 四天王の三: 魔王レキシコン ===
  const lib=(v=20)=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,'#12020a');G.addColorStop(1,'#5a1424');g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);const C=['#8a1026','#1a4a7a','#c8902a','#2a6a3a','#5a2a7a','#a83a1a','#d8c8a8'];for(let l=0;l<3;l++){const s=[.55,.78,1.1][l],bw=26*s,rh=150*s,off=(t()*v*(l+1))%(bw*3500);g.globalAlpha=[.45,.7,1][l];for(let r=-1;r<H()/rh+1;r++){if(l===2&&r>0&&r<H()/rh-1)continue;const y=r*rh+l*30;g.fillStyle='#1c060c';g.fillRect(-60,y+rh-14*s,W()+120,14*s);for(let i=-1;i<W()/bw+2;i++){const k=((i-Math.floor(off/bw))*5+r*13+l*4+((i-Math.floor(off/bw))*(i-Math.floor(off/bw))%3)),h1=rh*(.62+((k%7+7)%7)*.035);g.fillStyle=C[(k%7+7)%7];g.fillRect(i*bw+off%bw,y+rh-14*s-h1,bw-2,h1);g.fillStyle='rgba(255,230,160,.55)';g.fillRect(i*bw+off%bw+3,y+rh-14*s-h1*.8,bw-8,3)}}}g.globalAlpha=1;shade(.35,'#14020a')};
  const openBook=(x,y,s,e,w,cut)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#17070d';g.fill(P([-212*e-8,-112],[0,-130],[212*e+8,-112],[212*e+8,132],[0,146],[-212*e-8,132]));for(const k of[-1,1]){g.fillStyle=k<0?'#f8ecc8':'#fff6dc';g.fill(P([0,-112],[k*110*e,-134,k*204*e,-104],[k*204*e,120],[k*110*e,96,0,126]));g.fillStyle='rgba(60,30,40,.4)';for(let i=0;i<8;i++)if(k<0||i>5||i<2)g.fillRect(k<0?-180*e:26,-80+i*24,150*e,4)}if(w&&e>.9){T(w,108,-6,w.length>8?34:42,'#2a0a14');if(cut>0){g.strokeStyle='#e0142a';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(16,8);g.lineTo(16+184*cut,-14);g.stroke()}}g.restore()};
  const lexi=[
   scene(5.4,()=>{SND.track('boss');SND.amb('library')},(q,u)=>{lib(140);nar(q,['サマルカンドの地下。棚は、どこまでも続いていた。','世界中から奪われた言葉が、ここに綴じられている。'],5.4)}),
   scene(5,()=>{SND.whoosh();setTimeout(()=>env.live()&&(SND.hit(1.4),SND.steal()),3000)},(q,u)=>{lib(30);fl(16,(a,b,i)=>{const e=E1(cl(i*.08,i*.08+1,q)),A=i/16*TAU+t()*.7,r=lerp(W()*.8,W()*(.3+i%3*.05),e);page(cx()+Math.cos(A)*r,H()*.42+Math.sin(A)*r*.42,20,A*2,['#8a1026','#1a4a7a','#c8902a'][i%3])});const e=E1(cl(1,1.9,q));if(q>1)openBook(cx(),H()*.41,H()/480*(1+u*.1),e,(CHARS[hero()].pf||[])[2],E1(cl(3,3.3,q)));if(q>3&&q<3.3&&!FX.calm)g.translate(R(-8,8),R(-8,8));nar(q,['一冊の本が、ひとりでに開く。','そこに書かれていたのは、いちばん好きな言葉だった。'],5)}),
   say(lib,'lexi','lexi','見よ。お前の好きな言葉だ。|……いま、線を引いた。もう余のものだぞ。',{f:'smirk'}),
   say(lib,'lexi','h','本に閉じ込めた言葉は、生きられない。|使う人がいて、はじめて言葉だ！',{f:'roar',bf:'cold'}),
   say(lib,'lexi','lexi','ハッ！ 使えば汚れる。使えば古びる。|余の書庫でこそ、言葉は永遠なのだ！',{f:'laugh',an:'laugh'}),
   say(lib,'lexi','h','古びても、間違えても、また使う。|それを「覚える」って言うんだ。',{bf:'pain'}),
   say(lib,'lexi','lexi','……口の減らぬ。ならばその口ごと、|余の辞書に綴じてくれるわ！！',{f:'shout',an:'shake',sk:3}),
   slam('lexi','四天王 其の三','throne',{seat:'books',face:'laugh',an:'laugh',k:460,ex:()=>drift(16,.09,(x,y,i)=>page(x,y,14+i%4*4,t()*(1+i%3*.4)+i))})];
  // === 四天王の頂点: 零 ===
  const nilo=()=>{g.fillStyle='#e8e4ea';g.fillRect(-60,-60,W()+120,H()+120);g.fillStyle='#08060c';g.fillRect(-60,H()*.56,W()+120,H()*.6);g.strokeStyle='#3a3440';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();const y=H()*(.58+i*i*.0034);g.moveTo(-60,y+Math.sin(t()+i)*2);g.lineTo(W()+60,y+Math.cos(t()+i)*2);g.stroke()}},dark=()=>{bg('#1a0610','#000000');fl(20,(a,b,i)=>{const k=Math.floor(t()*4)+i*7;if((k*.618)%1>.5)return;g.fillStyle=i%4?'#2a0814':'#ff2060';g.globalAlpha=.55;g.fillRect(((k*.38)%1)*W(),((k*.75)%1)*H(),60+(k*37)%240,4+k%5*4);g.globalAlpha=1})};
  const erase=(s,x,y,sz,k,c)=>{g.font=`${sz}px ${DF}`;const a=[...s],w=a.map(v=>g.measureText(v).width),W0=w.reduce((p,v)=>p+v,0);let X=x-W0/2;a.forEach((v,i)=>{const e=cl(i/a.length,(i+1)/a.length,k);if(e<1){g.save();g.globalAlpha=1-e;g.translate(X+w[i]/2+R(-e*9,e*9),y-e*30);T(v,0,0,sz,e?'#ff2060':c);g.restore()}else if(e===1&&k<1.4)for(let z=0;z<3;z++){g.fillStyle='#ff2060';g.globalAlpha=.4*(1.4-k);g.fillRect(X+R(0,w[i]),y+R(-sz/2,sz/2),5,5);g.globalAlpha=1}X+=w[i]})};
  const zero=[
   scene(5.2,()=>{SND.run=false;SND.cur='';SND.amb()},(q,u)=>{nilo();const s='どの陸からも、最も遠い場所。';erase(s.slice(0,Math.floor(q*9)),cx(),H()*.3,44,cl(2.4,4.4,q)*1.5,'#12060c');sil('zero','stand',cx(),H()*.6,.12+u*.05)}),
   scene(5.2,()=>{SND.riser(3);setTimeout(()=>env.live()&&(SND.steal(),SND.glass()),2300)},(q,u)=>{dark();const n=CHARS[hero()].name;if(q<2.3)T(n,cx(),H()*.4,H()*.26,'#fff6e0','center','#2a0814');else erase(n,cx(),H()*.4,H()*.26,(q-2.3)*1.1,'#fff6e0');nar(q,['最初に消されたのは、名前だった。',q>2.6?'ここに立っているのは、誰だったか。':''].filter(Boolean),5.2)}),
   say(dark,'zero','zero','…名前を、消した。|もう誰も、お前を呼べない。',{f:'cold'}),
   say(dark,'zero','h','……忘れたなら、覚え直す。|何度でも。そうやって、ここまで来た。',{nm:'　　　',bf:'cold'}),
   say(dark,'zero','zero','…無駄だ。おまえは一人だ。|一人の記憶は、いつか必ず消える。',{f:'smirk'}),
   {d:6,in(){SND.track('last');SND.reso(5);setTimeout(()=>env.live()&&SND.back(),700)},dr(u,q){const all=env.allies(),sv=env.rw()>=7,L=hl();bg('#ffe9a0','#7a2a14');rays(cx(),H()*.46,'#ffffff',26,.35,.3);g.save();all.forEach((k,i)=>{const n=all.length,e=E1(cl(i*.09,i*.09+.5,q));if(!e)return;const a=(i+.5)/n*Math.PI*2-1.57,rx=W()*(.27+i%3*.075),ry=H()*(.2+i%3*.075);g.globalAlpha=e;const c=CHARS[k];T(c.pf[2],cx()+Math.cos(a)*rx,H()*(sv?.44:.4)+Math.sin(a)*ry,26,'#fffdf0','center',mix(c.glow,'#2a0a14',.55),9)});g.restore();if(sv)SEVEN.forEach((k,i)=>{const e=E1(cl(1.8+i*.12,2.2+i*.12,q));g.save();g.globalAlpha=e;T(SKJ[k],W()*(.17+i*.11),H()*.13-(1-e)*80,72,'#ffffff','center',CHARS[k].glow,14);g.restore()});bust(g,L,cx()-20,H()*.42,H()/250,1,t(),'roar');nar(q,sv?['仲間の言葉が、七つの本物の言葉が、次々に名前を呼ぶ。','一人ぶんの記憶では、なかった。']:['出会った者たちの言葉が、次々に浮かび、名前を呼ぶ。','一人ぶんの記憶では、なかった。'],6);white(.8-q*3)}},
   say(dark,'zero','zero','…それは、なんだ。……まぶしい。|消さなければ。消さなければ……！',{f:'shout',an:'shake',sk:3}),
   say(dark,'zero','h',()=>env.rw()>=7?'おまえは「忘れられた言葉」のさびしさだ。|……もう大丈夫。おまえも、覚えて帰る！':'言葉は、消えない。|覚えている人が、いるかぎり！',{f:'roar',bf:'pain'}),
   slam('zero','四天王の頂点','point',{face:'cold',tr:'last',ex:q=>{if(!FX.calm&&q<.12){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(-60,-60,W()+120,H()+120);g.globalCompositeOperation='source-over'}}})];

  // === 言葉の塔 ===
  const tower=(n=0,f=0)=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,'#0c0a30');G.addColorStop(.6,'#6a3a86');G.addColorStop(1,'#ffc68a');g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);fl(60,(a,b,i)=>{g.fillStyle='#fff';g.globalAlpha=.3+.6*Math.abs(Math.sin(t()+i));g.fillRect(a*W(),b*H()*.6,2,2)});g.globalAlpha=1;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(glow('#ffe0a0'),cx()-H()*.7,-H()*.3,H()*1.4,H()*1.4);g.restore();for(let i=0;i<7;i++){const w=H()*(.62-i*.066),h1=H()*.115,y=H()*.93-i*h1,on=i<n,k=SEVEN[i];g.fillStyle='#17070d';g.fillRect(cx()-w/2-5,y-h1-5,w+10,h1+8);g.fillStyle=mix('#6a4a7a','#f0c890',i/7);g.fillRect(cx()-w/2,y-h1,w,h1);g.fillStyle='#ffe6a8';g.fillRect(cx()-w/2-10,y-h1-6,w+20,9);const m=Math.floor(w/44);for(let q=0;q<m;q++){const x=cx()-w/2+22+(q+.5-.5)*((w-44)/(m-1||1));g.fillStyle=on?CHARS[k].glow:'#2a1a3a';g.beginPath();g.arc(x,y-h1*.42,10,Math.PI,0);g.fill();g.fillRect(x-10,y-h1*.42,20,h1*.36)}if(on){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(glow(CHARS[k].glow),cx()-w*.6,y-h1*1.3,w*1.2,h1*1.7);g.restore();T(SKJ[k],cx()+w/2+42,y-h1/2,44,'#fff','center',CHARS[k].glow,9)}}fl(9,(a,b,i)=>{g.fillStyle=i%2?'#e8c0c8':'#fff0e0';g.globalAlpha=.8;g.beginPath();g.ellipse(((a+t()*.006*(1+i%3))%1.2)*W()-60,H()*(.88+b*.12),170,24,0,0,TAU);g.fill()});g.globalAlpha=1};
  const hall=(a='#ffe09a',b='#1a0c2a')=>()=>{bg(mix(a,b,.55),b);for(const s of[-1,1])for(let i=0;i<4;i++){const x=cx()+s*W()*(.16+i*.13),w=22+i*16;const G=g.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,mix(a,b,.75));G.addColorStop(.4,mix(a,b,.35));G.addColorStop(1,b);g.fillStyle=G;g.fillRect(x-w/2,-20,w,H()+40)}g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(glow(a),cx()-H()*.6,-H()*.1,H()*1.2,H()*1.2);g.restore()};
  const floorCard=(n,a,b)=>scene(1.9,()=>{SND.gong()},(q,u)=>{hall(a,b)();const e=E1(cl(0,.4,q));txt(`第${'一二三四五六七'[n-1]}の間`,cx(),H()*.44,92*(1.3-e*.3),'#fff6e0',W()*.8);g.fillStyle='#ffd23a';g.fillRect(cx()-W()*.22*e,H()*.55,W()*.44*e,5);for(let i=0;i<7;i++){g.globalAlpha=i<n?1:.25;T(SKJ[SEVEN[i]],cx()+(i-3)*74,H()*.65,42,i<n-1?'#ffd23a':'#ffffff');g.globalAlpha=1}white(.7-q*3)});
  const A=k=>CHARS[k].glow,Hk={};
  // 一: 力
  const hR=hall(A('riki'),'#1c0f08'),door=(o,sk=0)=>{hR();const w=W()*.2,x=cx()+R(-sk,sk);g.fillStyle='#ffe6a0';g.fillRect(x-w,H()*.06,w*2,H());for(const s of[-1,1]){g.fillStyle='#17070d';g.fillRect(x+(s<0?-w-6-w*o:-6+w*o),H()*.05,w+12,H());g.fillStyle='#8a6a48';g.fillRect(x+(s<0?-w-w*o:w*o),H()*.06,w,H());g.fillStyle='#5a4028';for(let i=0;i<4;i++)g.fillRect(x+(s<0?-w-w*o:w*o)+14,H()*(.1+i*.22),w-28,H()*.17);g.fillStyle='#ffd050';g.beginPath();g.arc(x+s*(26+w*o),H()*.55,17,0,TAU);g.fill()}};
  const riki=[floorCard(1,A('riki'),'#1c0f08'),
   scene(4.6,()=>{SND.track('heavy');for(let i=0;i<4;i++)setTimeout(()=>env.live()&&SND.land(),700+i*520)},(q,u)=>{door(0,q>.6&&q<3?2.5:0);bust(g,hl(),W()*.2+Math.max(0,Math.sin(q*6))*26*(q<3),H()*.46,H()/330,1,t(),'dash');nar(q,['山のように重い扉。押しても、引いても、びくともしない。'],4.6);if(q>1&&q<3)txt('ぬぬぬ……！',W()*.3+R(-3,3),H()*.17,52,'#fff6e0')}),
   scene(3.2,()=>{SND.thud();setTimeout(()=>env.live()&&SND.boomDrop(),900)},(q,u)=>{const e=EASE.out(cl(.9,2,q));door(e);if(e>0){sil('riki','stand',cx(),H()*1.02,.95*e+.05,'#1a0c04')}if(q<1.2){g.fillStyle='#b87a4c';g.strokeStyle='#17070d';g.lineWidth=6;const f=P([cx()-20,H()*.5],[cx()+90,H()*.49],[cx()+104,H()*.52,cx()+90,H()*.55],[cx()-20,H()*.55]);g.stroke(f);g.fill(f)}nar(q,['……内側から、指一本で開いた。'],3.2)}),
   say(hR,'riki','riki','おお、すまん。|引き戸なんだ、それ。',{f:'laugh',an:'laugh'}),
   say(hR,'riki','h','……。',{bf:'laugh'}),
   say(hR,'riki','riki','力とは、押すことではない。支えることだ。|おまえの言葉、おれに支えさせてみろ。',{f:'smile'}),
   slam('riki','リアルワードセブン 其の一','squat',{an:'shake',face:'grin',g:'g1',tr:'heavy',k:360})];
  // 二: 時
  const hT=()=>{hall(A('toki'),'#0c0e24')();for(let i=0;i<9;i++){const x=W()*((i*.381966+.05)%1),y=H()*(.1+(i*.27)%.5),r=34+i%4*16;g.save();g.translate(x,y);g.fillStyle='#17070d';g.beginPath();g.arc(0,0,r+7,0,TAU);g.fill();g.fillStyle='#fff4d0';g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.fillStyle='#2a1a30';for(let k=0;k<12;k++){g.save();g.rotate(k*.5236);g.fillRect(-1.5,-r+4,3,7);g.restore()}for(const [a,l] of[[3.67+.04,.5],[.733,.78]]){g.save();g.rotate(a);g.fillRect(-2.5,-r*l,5,r*l);g.restore()}g.restore()}};
  const loop=(n)=>say(hT,'toki','h','やっと、第二の間に着い——',{d:1.6-n*.28,hide:1,in(){SND.whoosh();if(n)SND.steal()},fx(q){if(n&&q<.25&&!FX.calm){g.save();g.globalAlpha=.6;for(let i=0;i<9;i++){g.fillStyle=i%2?'#fff':'#ffd870';g.fillRect(-60,R(0,H()),W()+120,R(2,12))}g.restore();txt('◀◀',cx(),H()*.2,90,'#ffffff')}}});
  const toki=[floorCard(2,A('toki'),'#0c0e24'),
   scene(3.8,()=>{SND.track('crystal')},(q,u)=>{hT();nar(q,['壁じゅうの時計が、七時七分で止まっている。'],3.8)}),loop(0),loop(1),loop(2),
   say(hT,'toki','toki','そのせりふ、四回目よ。|……ごめんなさい。面白くて、つい巻き戻したの。',{f:'smile'}),
   say(hT,'toki','h','ずっと、見てたのか……！？',{bf:'smile',f:'hitHi'}),
   say(hT,'toki','toki','ええ。あなたが間違えた回数も、|そのたび覚え直した時間も、ぜんぶ。',{f:'calm'}),
   say(hT,'toki','toki','だから教えて。その時間は、|ちゃんと、あなたの力になった？',{f:'smirk'}),
   slam('toki','リアルワードセブン 其の二','curtsy',{an:'tick',g:'g2',tr:'electro'})];
  // 三: 夢（にせの結末）
  const hY=()=>{bg('#e8c8ff','#3a2a7a');fl(12,(a,b,i)=>{g.fillStyle=i%2?'#ffffff':'#f8dcff';g.globalAlpha=.75;for(let z=0;z<4;z++){g.beginPath();g.arc(((a+t()*.012*(1+i%3))%1.2)*W()-60+z*46,H()*(.12+b*.9)+Math.sin(z*2+i)*12,34+z%2*18,0,TAU);g.fill()}});g.globalAlpha=1;fl(14,(a,b,i)=>{g.save();g.translate(a*W(),b*H()*.7);g.rotate(t()*.4+i);g.fillStyle='#fff0a0';g.beginPath();for(let z=0;z<10;z++){const r=z%2?6:14;g.lineTo(Math.cos(z*.628)*r,Math.sin(z*.628)*r)}g.fill();g.restore()})};
  const yume=[
   {d:4.6,in(){SND.run=false;SND.cur='';SND.amb();setTimeout(()=>env.live()&&SND.fanfare(),600)},dr(u,q){g.fillStyle='#f7ecd6';g.fillRect(-60,-60,W()+120,H()+120);g.save();g.globalAlpha=cl(.2,.8,q);T('おめでとうございます',cx(),H()*.3,58,'#17070d');g.globalAlpha=cl(1.2,1.7,q);T('世界に言葉が戻りました。',cx(),H()*.45,34,'#17070d');g.globalAlpha=cl(2.2,2.7,q);T('お　し　ま　い',cx(),H()*.63,64,'#c8202c');g.restore()}},
   scene(3.4,()=>{SND.track('title')},(q,u)=>{g.fillStyle='#0a0508';g.fillRect(-60,-60,W()+120,H()+120);const y=-q*H()*.17;[['制作','まくらのなか'],['音楽','ねいき'],['応援','ひつじ 1,204匹'],['協力','二度寝'],['主演',CHARS[hero()].name]].forEach(([a,b],i)=>{const Y=H()*.95+i*H()*.19+y*2;T(a,cx()-40,Y,26,'#a89a90','right');T(b,cx()+20,Y,34,'#ffffff','left')});if(q>2.4&&!FX.calm){g.translate(R(-6,6),R(-6,6))}}),
   {d:1.6,in(){SND.steal();SND.glass();env.shatter()},dr(u,q){hY();txt('……なんてね。',cx(),H()*.44,110,'#ffffff',W()*.8);white(1-q*3)}},
   say(hY,'yume','yume','ふわぁ……。いまの、よくできてたでしょ。|あなたの見たい夢、つくっておいたの。',{f:'calm',pose:'stand'}),
   say(hY,'yume','h','……ちょっと、泣きそうになった。',{bf:'laugh'}),
   say(hY,'yume','yume','起きてるのって、たいへんだもんね。|ずっと夢の中にいても、いいんだよ？',{f:'smile'}),
   say(hY,'yume','h',()=>`夢は、起きてからつかまえる。|${FW()}って言葉を、覚えたから！`,{f:'roar',bf:'sad'}),
   slam('yume','リアルワードセブン 其の三','med',{g:'g3',tr:'crystal',face:'wink',an:'float',k:330,y:.8})];
  // 四: 真（鏡の広間）
  const hM=()=>{bg('#fff8dc','#8a7a50');for(let i=0;i<7;i++){const x=W()*(i+.5)/7,w=W()*.1;g.fillStyle='#c89a30';g.fillRect(x-w/2-7,H()*.08-7,w+14,H()*.8);const G=g.createLinearGradient(x-w/2,0,x+w/2,H());G.addColorStop(0,'#eaf4ff');G.addColorStop(.45,'#9ab0d0');G.addColorStop(.5,'#ffffff');G.addColorStop(1,'#7a8ab0');g.fillStyle=G;g.fillRect(x-w/2,H()*.08,w,H()*.78)}};
  const makoto=[floorCard(4,A('makoto'),'#3a3018'),
   scene(6.2,()=>{SND.track('holy')},(q,u)=>{hM();const L=hl(),V=['ぼくが本物だ','ほんものは私','俺に決まってる','うそつきはどれ？','だまされないで'],n=5;for(let i=0;i<n;i++){const e=E1(cl(i*.25,i*.25+.4,q));if(!e)continue;g.save();g.globalAlpha=e;const x=W()*(.12+i*.19);bust(g,i===2?L:{...L,glow:'#a0b0c8'},x,H()*.46-(1-e)*60,H()/520,i%2?-1:1,t()+i*.2,['idle','straight','roar','cast','idle'][i]);const y=H()*(.13+i%2*.08);g.fillStyle='#fffdf4';g.strokeStyle='#17070d';g.lineWidth=4;g.font=`700 21px ${UI}`;const w=g.measureText(V[i]).width+30;g.beginPath();g.roundRect(x-w/2,y-20,w,40,14);g.fill();g.stroke();g.fillStyle='#17070d';g.textAlign='center';g.textBaseline='middle';g.fillText(V[i],x,y);g.restore()}nar(q,['鏡の広間。右も、左も、自分がいる。','全員が「自分こそ本物だ」と言い張った。'],6.2)}),
   say(hM,'makoto','makoto','姿は、いくらでも似せられる。|だから私は、見るのをやめた。',{f:'cold'}),
   say(hM,'makoto','makoto',()=>`問う。${FW()}とは、|お前にとって、何だ。`,{f:'cold'}),
   say(hM,'makoto','h','辞書の意味なら、すぐ言える。|……でも本当の意味は、まだ、探してる途中だ。',{bf:'cold'}),
   scene(2.6,()=>{SND.glass();setTimeout(()=>env.live()&&SND.glass(),260);env.shatter()},(q,u)=>{hM();shade(.5,'#fff8dc');bust(g,hl(),cx()-20,H()*.44,H()/235,1,t(),'straight');nar(q,['ひとりを残して、すべての鏡が砕けた。'],2.6)}),
   say(hM,'makoto','makoto','……偽りなし。|「知っている」と言わなかった者は、久しぶりだ。',{f:'smile'}),
   slam('makoto','リアルワードセブン 其の四','plant',{g:'g4',tr:'holy',face:'cold'})];
  // 五: 黙（音のない間）
  const hK=()=>{bg('#3a4258','#07080e');g.fillStyle='rgba(200,216,240,.1)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(cx(),H()*.86,W()*(.1+i*.09+((t()*.02)%.09)),H()*(.03+i*.026),0,0,TAU);g.strokeStyle='rgba(200,216,240,.25)';g.lineWidth=2;g.stroke()}};
  const board=(s,q)=>{const e=E1(cl(.3,.6,q));g.save();g.translate(W()*.73,H()*.5+(1-e)*300);g.rotate(-.05);g.fillStyle='#17070d';g.fillRect(-166,-66,332,132);g.fillStyle='#fff6dc';g.fillRect(-158,-58,316,116);T(s,0,2,Math.min(56,290/s.length),'#17070d');g.restore()};
  const moku=[floorCard(5,A('moku'),'#07080e'),
   scene(4,()=>{SND.run=false;SND.cur='';SND.hush()},(q,u)=>{hK();sil('moku','pray',cx(),H()*.93,.5,'#0a0b12');nar(q,['足音がしない。','息の音も、しない。'],4)}),
   say(hK,'moku','h','あの……。お寺の人、ですか？|ずいぶん静かですね。ここ。',{bf:'calm'}),
   say(hK,'moku','moku','…………。',{f:'calm',fx:q=>board('静かに',q)}),
   say(hK,'moku','h','あ、すみません。……えっと、戦いに来ました。|お名前だけでも、教えてもらえませんか。',{bf:'calm'}),
   say(hK,'moku','moku','…………。',{f:'calm',fx:q=>board('……黙。',q)}),
   say(hK,'moku','h','だまって、って意味ですか？　それとも、お名前？',{bf:'calm'}),
   say(hK,'moku','moku','…………（両方）',{f:'smile',fx:q=>board('両方',q)}),
   scene(3.4,()=>{SND.beat();setTimeout(()=>env.live()&&SND.beat(),900);setTimeout(()=>env.live()&&SND.beat(),1700)},(q,u)=>{hK();shade(.55);const r=(q*.9%1)*W()*.4;g.strokeStyle='#c8d8f0';g.globalAlpha=1-(q*.9%1);g.lineWidth=5;g.beginPath();g.arc(cx(),H()*.42,r,0,TAU);g.stroke();g.globalAlpha=1;nar(q,['黙って耳をすますと、聞こえた。','いままで覚えた言葉が、胸の中で鳴っている。'],3.4)}),
   slam('moku','リアルワードセブン 其の五','pray',{g:'g5',tr:'grave',face:'calm'})];
  // 六: 命
  const hL=(e=1)=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,mix('#5a5048','#8ae8ff',e));G.addColorStop(1,mix('#3a3028','#e8ffc8',e));g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);g.fillStyle=mix('#4a3c30','#3aa85a',e);g.beginPath();g.moveTo(-60,H()+60);for(let i=0;i<=20;i++)g.lineTo(i/20*(W()+120)-60,H()*.72+Math.sin(i*.8)*14);g.lineTo(W()+60,H()+60);g.fill();fl(44,(a,b,i)=>{const k=EASE.out(cl(i/60,i/60+.3,e)),x=a*W(),y=H()*(.74+b*.24);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle='#2a7a3a';g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(4,-18,Math.sin(t()*2+i)*4,-34);g.stroke();g.translate(Math.sin(t()*2+i)*4,-36);g.fillStyle=['#ff6a9a','#ffd23a','#ffffff','#c86aff'][i%4];for(let z=0;z<5;z++){g.beginPath();g.ellipse(Math.cos(z*1.257)*8,Math.sin(z*1.257)*8,7,5,z*1.257,0,TAU);g.fill()}g.fillStyle='#ffb020';g.beginPath();g.arc(0,0,4,0,TAU);g.fill();g.restore()})},hLf=()=>hL(1);
  const mikoto=[floorCard(6,A('mikoto'),'#0c2414'),
   scene(4,()=>{SND.track('desert')},(q,u)=>{hL(0);nar(q,['塔の中に、枯れた野原があった。','草一本、名前ひとつ、残っていない。'],4)}),
   scene(5,()=>{SND.track('title');for(let i=0;i<6;i++)setTimeout(()=>env.live()&&SND.count(i+1),500+i*480)},(q,u)=>{hL(cl(.4,3.6,q));const x=lerp(W()*1.05,W()*.6,E1(cl(0,3,q)));ff('mikoto','stand',x,H()*.9+Math.abs(Math.sin(q*5))*-8*(q<3),H()/430,{face:'smile',an:'sway'});nar(q,['裸足の人が、鼻歌まじりに歩いてくる。','足あとの形に、花が咲いた。'],5)}),
   say(hLf,'mikoto','mikoto','あらあら、やせちゃって。ちゃんと食べてる？|はい、おにぎり。戦う前に食べなさい。',{f:'smile'}),
   say(hLf,'mikoto','h','え、あ……いただきます。……おいしい。',{bf:'laugh'}),
   say(hLf,'mikoto','mikoto','でしょう？ 言葉もおんなじ。|一度にたくさんより、毎日ちょっとずつが、よく育つの。',{f:'smile'}),
   say(hLf,'mikoto','mikoto','さ、食後の運動よ。|手加減したら、承知しないからね！',{f:'shout',an:'shake'}),
   slam('mikoto','リアルワードセブン 其の六','hips',{k:440,g:'g6',tr:'gallop',face:'laugh',an:'laugh'})];
  // 七: 愛
  const hA=()=>{bg('#ffffff','#ffb8d0');drift(30,.04,(x,y,i)=>{g.save();g.translate(x,y);g.rotate(t()+i);g.fillStyle=i%2?'#ffffff':'#ff9ac0';g.globalAlpha=.8;g.beginPath();g.ellipse(0,0,12,5,0,0,TAU);g.fill();g.restore()})};
  const ai=[floorCard(7,A('ai'),'#4a1a34'),
   scene(5.4,()=>{SND.track('holy')},(q,u)=>{hA();const w=WD;w.forEach((o,i)=>{g.save();g.globalAlpha=.25+.2*Math.sin(t()+i);T(o.w,o.x*W(),((o.y-q*.02+1)%1)*H()*.66,o.s*.8,'#d84a7a');g.restore()});sil('ai','open',cx(),H()*.86,.55+u*.05,'#ffffff');nar(q,['塔のいちばん上は、白い部屋だった。','忘れられた言葉が、そっと拾い集められている。'],5.4)}),
   say(hA,'ai','ai','来てくれたのね。|ずっと、あなたの声が聞こえていたわ。',{f:'smile'}),
   say(hA,'ai','h','ここにある言葉は……|みんな、忘れられたもの？',{bf:'calm'}),
   say(hA,'ai','ai','ええ。言葉はね、忘れられると、さびしいの。|そのさびしさが集まって、零になった。',{f:'sad'}),
   say(hA,'ai','h','零が……忘れられた、言葉？',{bf:'sad',f:'hitHi'}),
   say(hA,'ai','ai','倒すだけでは、終わらない。あの子を、覚えて帰って。|……できるかどうか、わたしに見せて。',{f:'calm'}),
   {d:4,in(){SND.riser(3);SEVEN.slice(0,6).forEach((k,i)=>setTimeout(()=>env.live()&&SND.ann('g'+(i+1),{f:1,v:.8}),i*480))},dr(u,q){hA();shade(.25,'#7a1a44');SEVEN.slice(0,6).forEach((k,i)=>{const e=E1(cl(i*.48,i*.48+.35,q)),s=i%2?1:-1,j=i>>1;if(!e)return;g.save();g.globalAlpha=e;ff(k,['stand','hips','stand','cross','pray','hips'][i],cx()+s*W()*(.15+j*.125),H()*(.93-j*.03),H()/(560+j*30),{face:'smirk',al:e});g.restore()});ff('ai','open',cx(),H()*.94,H()/430,{face:'calm',an:'float'});nar(q,['六つの言葉が、彼女のうしろに立った。'],4)}},
   slam('ai','リアルワードセブン 其の七','heart',{g:'g7',tr:'last',face:'smile',an:'sway',k:450})];
  // === 塔が現れる ===
  const reveal=[
   scene(5.6,()=>{SND.track('omen');SND.riser(4.6);setTimeout(()=>env.live()&&SND.boomDrop(),2300)},(q,u)=>{bg('#101a40','#02030c');const m=h.map(),k=Math.max(W()/1224,H()/560)*(1+u*.35),[x,y]=mapXY(-33,8);g.save();g.translate(cx(),H()*.42);g.scale(k,k);g.translate(-lerp(612,x,E1(cl(.4,3,q))),-lerp(280,y,E1(cl(.4,3,q))));g.fillStyle='#8aa0c8';g.globalAlpha=.35;g.fill(m);g.globalAlpha=1;const e=E1(cl(2.2,3.6,q));if(e){g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffe9a8';g.globalAlpha=.7;g.fillRect(x-4*e,y-500,8*e,500);g.drawImage(glow('#ffe09a'),x-70*e,y-70*e,140*e,140*e);g.restore();g.fillStyle='#fff4d0';for(let i=0;i<7;i++)g.fillRect(x-(9-i),y-i*6*e,(9-i)*2,5)}g.restore();nar(q,['その夜、世界地図に、ないはずの塔が現れた。','海のまんなか。どの海図にも、名前がない。'],5.6);if(q>2.2&&q<2.5)white(.7)}),
   scene(5.2,()=>{for(let i=0;i<7;i++)setTimeout(()=>env.live()&&SND.count(i*2),900+i*420)},(q,u)=>{g.save();const z=1.25-u*.22;g.translate(cx(),H()*.6);g.scale(z,z);g.translate(-cx(),-H()*.6);tower(Math.floor(cl(.9,3.84,q)*7+.01));g.restore();nar(q,['言葉が生まれた、最初の日からそこに在る塔。','七つの窓に、ひとつずつ明かりがともる。'],5.2)}),
   ...SEVEN.map((k,i)=>({d:.72,in(){if(i===0)SND.track('op');SND.zoom();SND.hit(1);SND.ann('g'+(i+1),{f:1,v:1})},dr(u,q){const L=CHARS[k],c=L.glow,s=i%2?1:-1,e=E1(Math.min(1,u*5));bg(mix(c,'#ffffff',.25),mix(c,'#07020c',.8));strk(mix(c,'#ffffff',.6),s,26,.55);g.save();g.globalAlpha=.9;T(SKJ[k],cx()-s*W()*.2,H()*.46,H()*.62,'#ffffff','center',c,30);g.restore();sil(k,['cross','curtsy','med','plant','pray','hips','open'][i],cx()+s*W()*.2+s*(1-e)*400,H()*(i===2?.86:1.0),H()/880*(L.k||1)*(i===2?1.25:1),'#0a0410');txt(L.en,cx()-s*W()*.2,H()*.84,60,'#fff6e0',W()*.4);white(.8-u*6)}})),
   {d:4.4,in(){SND.boomDrop();SND.gong();SND.glass();SND.super();setTimeout(()=>env.live()&&SND.ann('seven',{f:1,v:1.1}),250);env.shatter()},dr(u,q){bg('#ffe9a0','#4a1a5a');rays(cx(),H()*.5,'#ffffff',30,.35,.25);SEVEN.forEach((k,i)=>{const o=[3,2,4,1,5,0,6][i],e=E1(cl(i*.06,i*.06+.35,q));g.save();g.globalAlpha=e;ff(k,['cross','hips','open','plant','pray','hips','open'][i],W()*(.11+o*.13),H()*(.98+(1-e)*.3-Math.abs(o-3)*-.0),H()/640,{al:e,face:'smirk'});g.restore()});g.save();g.translate(cx(),H()*.24);g.rotate(-.04);const z=q<.2?1+(.2-q)*9:1;g.scale(z,z);txt('REAL WORD SEVEN',0,-62,54,'#ffffff',W()*.8);txt('リアルワードセブン',0,26,108,'#ffd23a',W()*.92);g.restore();white(1-q*3.5)}},
   scene(5.4,()=>{},(q,u)=>{tower(7);nar(q,['零にさえ消せなかった、七つの本物の言葉。','彼らに認められた者だけが、最後の敵の前に立てるという。'],5.4)})];
  // === 七人に認められて ===
  const bless=[
   {d:5,in(){SND.track('holy');SEVEN.forEach((k,i)=>setTimeout(()=>env.live()&&SND.count(i*2),300+i*300))},dr(u,q){hA();rays(cx(),H()*.44,'#ffd23a',24,.3,.2);bust(g,hl(),cx()-20,H()*.44,H()/250,1,t(),'cast');SEVEN.forEach((k,i)=>{const e=EASE.io(cl(.3+i*.3,1.5+i*.3,q)),a=i/7*TAU-1.57,r=(1-e)*W()*.5,c=CHARS[k].glow;if(e>=1)return;g.save();g.globalCompositeOperation='lighter';const x=cx()+Math.cos(a)*r,y=H()*(.46+.12*e)+Math.sin(a)*r*.7;g.drawImage(glow(c),x-90,y-90,180,180);g.globalCompositeOperation='source-over';T(SKJ[k],x,y,84,'#fff','center',c,16);g.restore()});nar(q,['力、時、夢、真、黙、命、愛。','七つの言葉が、胸の中にともった。'],5)}},
   say(hA,'ai','ai','これで、あなたの言葉は、もう誰にも消せない。',{f:'smile'}),
   say(hA,'ai','ai','行って。零に会ったら、伝えて。|……「ちゃんと、覚えているよ」って。',{f:'calm'}),
   {d:4,in(){SND.boomDrop();SND.fanfare();SND.ann('seven',{f:1,v:1})},dr(u,q){bg('#ffe070','#a81a3a');rays(cx(),H()*.45,'#ffffff',28,.4,.3);ff(hl(),'guts',cx(),H()*.98,H()/400,{face:'shout'});g.save();g.translate(cx(),H()*.78);g.rotate(-.04);txt('七語の加護',0,0,120,'#ffd23a',W()*.86);g.restore();txt('すべての対戦で、威力がずっと7%上がる',cx(),H()*.9,30,'#ffffff',W()*.9);white(1-q*3)}}];
  // === 乱入: マエストロ ===
  const opera=(n=1)=>{bg('#5a1424','#0c0208');g.save();g.globalCompositeOperation='lighter';for(const s of[-1,1]){const x=cx()+s*W()*.34;g.globalAlpha=.3*n;const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,'#fff0c0');G.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=G;g.fill(P([x-20,-20],[x+20,-20],[cx()+s*30+190,H()],[cx()+s*30-190,H()]))}g.restore();for(const s of[-1,1])for(let i=0;i<5;i++){const x=cx()+s*(W()*.5-i*46+30);g.fillStyle=i%2?'#7a1024':'#a81a34';g.fill(P([x-26,-20],[x+26,-20],[x+26+s*14,H()*.5,x+26+s*30,H()+20],[x-26+s*30,H()+20],[x-26+s*14,H()*.5,x-26,-20]))}},op1=()=>opera();
  const maestro=[
   scene(4.8,()=>{SND.run=false;SND.cur='';SND.amb();for(let i=0;i<5;i++)setTimeout(()=>env.live()&&SND.cheer(.5+i*.15),400+i*640)},(q,u)=>{opera(cl(.5,1.5,q));for(let r=0;r<4;r++)for(let i=0;i<16;i++){const x=(i+.5+(r%2)*.5)/16.5*W(),y=H()*(.62+r*.1);g.fillStyle=mix('#7a1428','#14040a',.25+r*.2);g.beginPath();g.roundRect(x-26,y-34,52,70,16);g.fill()}nar(q,['旅の途中、だれもいない歌劇場に迷いこんだ。','客席は、からっぽ。なのに、拍手だけが鳴りやまない。'],4.8)}),
   scene(3.6,()=>{SND.hush();SND.riser(1.6);setTimeout(()=>env.live()&&(SND.gong(),SND.track('maestro')),1700)},(q,u)=>{opera(q>1.7?1:.15);sil('maestro','open',cx(),H()*1.0,.72,q>1.7?'#0a0408':'#1a0810');if(q>1.7){for(let l=0;l<5;l++){g.strokeStyle='#5affd0';g.lineWidth=3;g.beginPath();for(let x=-40;x<W()*Math.min(1,(q-1.7)*2)+40;x+=24)g.lineTo(x,H()*.34+l*18+Math.sin(x*.008+t()*4)*24);g.stroke()}white(.8-(q-1.7)*4)}nar(q,['指揮棒が、すっと上がる。','拍手が、一斉に止まった。'],3.6)}),
   say(op1,'maestro','maestro','聞いたか。今の拍手は、二万人ぶんの声だ。|うるさいのでな。譜面に閉じ込めて、音だけ使っている。',{f:'smirk'}),
   say(op1,'maestro','h','声は、楽器じゃない。|一人ひとりが、言いたくて言うものだ。',{bf:'cold'}),
   say(op1,'maestro','maestro','フハハハハ！ 言いたいことなど、誰が聞く！|世界は、私の棒の先だけを見ていればよい！',{f:'laugh',an:'laugh',sk:2}),
   say(op1,'maestro','h',()=>`じゃあ聞かせてやる。譜面にない音を。|${FW()}——これは、自分の声だ！`,{f:'roar',bf:'pain'}),
   say(op1,'maestro','maestro','……不協和音め。よかろう。|おまえの悲鳴を、最終楽章にしてやる！',{f:'shout',an:'shake',sk:3}),
   slam('maestro','闇の指揮者、乱入','open',{tr:'maestro',face:'laugh',an:'laugh',k:415})];
  // === 乱入: 鬼塚大佐 ===
  const fort=()=>{if(STAGE.id!=='fort')setStage('fort');cam.x=0;cam.z=.95;drawStage(g,W(),H(),H()*.8,t());g.globalAlpha=1;g.globalCompositeOperation='source-over';drift(18,.06,(x,y,i)=>{g.save();g.translate(x,y);g.rotate(t()+i);g.fillStyle=i%2?'#ffb0cc':'#ffe0ea';g.beginPath();g.ellipse(0,0,9,4,0,0,TAU);g.fill();g.restore()})};
  const taisa=[
   scene(4.8,()=>{SND.track('wa');SND.amb('temple')},q=>{fort();nar(q,['霧の岬に、地図から消えた古い砦があった。','守っている男は、たった一人。もう何十年も、門の前に立っている。'],4.8)}),
   scene(3.6,()=>{for(let i=0;i<5;i++)setTimeout(()=>env.live()&&SND.whoosh(),300+i*560)},(q,u)=>{fort();shade(.35);ff('taisa','raise',cx(),H()*.99,H()/430,{face:'cold'});if(q*1.8%1<.12){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(cx()-W()*.3,H()*.16);g.lineTo(cx()+W()*.3,H()*.6);g.stroke()}nar(q,['「九千九百九十八……九千九百九十九……」'],3.6)}),
   say(fort,'taisa','taisa','……一万。よし、朝の素振り、終わり。|おお、客人か。おはぎ、食うか。',{f:'smile'}),
   say(fort,'taisa','p','たべる！　……ぼく、口、小さいけど！',{f:'happy'}),
   say(fort,'taisa','h','あの、どうして、ずっとここに？',{f:'idle',bf:'calm'}),
   say(fort,'taisa','taisa','昔、この浜に、手紙が流れ着いた。|字はにじんで読めなんだ。最後の点だけが、くっきり残っておった。',{f:'calm'}),
   say(fort,'taisa','p','……点、だけ？',{f:'sad'}),
   say(fort,'taisa','taisa','差出人が取りに来るやもしれん。|だから、わしは退かぬ。退けば、その子が帰る場所を失う。',{f:'cold'}),
   say(fort,'taisa','taisa','さて、若いの。おぬしの言葉は、何があっても退かぬか！|この鬼塚が、試してくれるわ！',{f:'shout',an:'shake',sk:3}),
   slam('taisa','不屈の古武士、立ちはだかる','raise',{tr:'heavy',face:'shout',k:420})];
  // === 乱入: モリーノ ===
  const mancha=()=>{if(STAGE.id!=='mancha')setStage('mancha');cam.x=0;cam.z=.95;drawStage(g,W(),H(),H()*.8,t());g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  const molino=[
   scene(4.8,()=>{SND.track('map');SND.amb('steppe')},q=>{mancha();nar(q,['スペイン、ラ・マンチャ。白い風車の並ぶ丘。','道しるべの文字は消え、羽根の音だけが回っている。'],4.8)}),
   scene(3.4,()=>{SND.whoosh();setTimeout(()=>env.live()&&SND.whoosh(),500);setTimeout(()=>env.live()&&(SND.boomDrop(),env.shatter()),2100)},(q,u)=>{mancha();const e=cl(.3,2.1,q),x=lerp(-W()*.1,W()*.56,e),y=H()*(.18+.72*e*e)-(e<1?0:0);g.save();g.translate(x,y);g.rotate(e<1?e*9:0);if(e<1)ff('molino','star',0,H()*.16,H()/900,{face:'shout'});g.restore();if(e>=1){ff('molino','fours',W()*.56,H()*.88,H()/560,{face:'pain'});white(.7-(q-2.1)*3)}nar(q,['「いざ、覚悟！　巨人めぇぇぇ……！」'],3.4)}),
   say(mancha,'molino','p','……おちた。',{f:'idle'}),
   say(mancha,'molino','molino','はっはっは！　これで、ちょうど百回目だ！|諸君、見たか。今のが、文字を食う巨人だ。',{f:'laugh',an:'laugh'}),
   say(mancha,'molino','h','いや、今の、ただの風車じゃ……。|それ、『ドン・キホーテ』の話そのままだよ。',{f:'idle',bf:'smile'}),
   say(mancha,'molino','molino','そう、わが故郷ラ・マンチャの誇り！　……だが、その本が白紙になった。|風車のせいでないなら、誰のしわざだ？',{f:'calm'}),
   say(mancha,'molino','p','……それ、ほんとに、いるよ。|ことばを、けす、ひと。',{f:'sad'}),
   say(mancha,'molino','molino','……いるのか。巨人は、本当に。|オーレ！　ならば、私は間違っていなかった！',{f:'smile',an:'bounce'}),
   say(mancha,'molino','molino','では若者よ、まず私と飛べ！|空で交わした言葉だけは、誰にも食われぬ！',{f:'shout',an:'shake',sk:3}),
   slam('molino','スペインの空騎士、舞い降りる','raise',{tr:'mancha',face:'laugh',k:420})];
  // === 乱入: スタック・ジャクソン ===
  const diner=()=>{if(STAGE.id!=='diner')setStage('diner');cam.x=0;cam.z=.95;drawStage(g,W(),H(),H()*.8,t());g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  const jackson=[
   scene(4.8,()=>{SND.track('diner');SND.amb('steppe')},q=>{diner();nar(q,['アメリカ、砂漠の一本道。ネオンの灯る、小さな食堂。','店は満員。なのに、だれも何も食べていない。'],4.8)}),
   say(diner,'jackson','jackson','いらっしゃい！ ……と言いたいんだがな。|見てくれ。メニューが、まっ白なんだ。',{f:'calm'}),
   say(diner,'jackson','h','それで、みんな注文できないのか。',{f:'idle',bf:'sad'}),
   say(diner,'jackson','jackson','指をさしても、首をかしげても、伝わらない。|食いたいものが言えないってのは、腹より、胸にこたえるぜ。',{f:'sad'}),
   say(diner,'jackson','p','……ぼく。|ハンバーガー、ください。',{f:'happy'}),
   say(diner,'jackson','jackson','……！　今、なんて言った？|注文だ！ 三日ぶりの、ちゃんとした注文だぞ！',{f:'laugh',an:'bounce'}),
   say(diner,'jackson','jackson','よーし、特盛だ！　ただし、うちのは腹が減ってるほどうまい。|まずは一汗、つきあいな！',{f:'grin',an:'shake',sk:2}),
   slam('jackson','特盛バーガー闘士、開店','flex',{tr:'diner',face:'grin',k:400})];
  // === 乱入: ヴィト・ゴラッソ ===
  const setB=id=>()=>{if(STAGE.id!==id)setStage(id);cam.x=0;cam.z=.95;drawStage(g,W(),H(),H()*.8,t());g.globalAlpha=1;g.globalCompositeOperation='source-over'},praia=setB('praia'),neva=setB('neva');
  const vito=[
   scene(4.6,()=>{SND.track('samba');SND.amb('sea')},(q,u)=>{praia();const x=W()*(1.05-q*.24),y=H()*.78-Math.abs(Math.sin(q*4))*H()*.3;g.save();g.translate(x,y);BALL(g,H()*.045,-q*7);g.restore();nar(q,['ブラジル、リオデジャネイロの浜辺。','だれかの蹴ったボールが、足もとに転がってきた。'],4.6)}),
   say(praia,'vito','vito','おーい、そこの……ええと。|悪い、名前が出てこない。みんなの名前が、消えちまったんだ。',{f:'calm'}),
   say(praia,'vito','h','じゃあ、パスのときは、なんて呼んでるんだ？',{f:'idle',bf:'sad'}),
   say(praia,'vito','vito','「おい」とか、「そっち」とか。|……点を決めても、だれの名前も呼べない。それが一番、こたえる。',{f:'sad'}),
   say(praia,'vito','p','ぼく、ポツ。|……ぽーつ、って、よんで！',{f:'happy'}),
   say(praia,'vito','vito','ポツ！　いいぞ、ポツ！　ナイスパスだ！|ははっ、名前を呼ぶって、こんなに気持ちよかったんだな！',{f:'laugh',an:'bounce'}),
   say(praia,'vito','vito','よし、キックオフだ！|勝ったほうの名前を、浜じゅうで叫ぼうぜ！',{f:'shout',an:'shake',sk:2}),
   slam('vito','浜辺のサッカー闘士、キックオフ','open',{tr:'samba',face:'shout',k:420})];
  // === 乱入: ヴァレンティナ ===
  const valentina=[
   scene(4.8,()=>{SND.track('omen');SND.amb('ice')},q=>{neva();nar(q,['ロシアの冬。オーロラの下、雪の積もる広場。','すれちがう人は、だれもあいさつをしない。'],4.8)}),
   say(neva,'valentina','valentina','（深く、頭を下げている。）',{f:'calm',pose:'bow'}),
   say(neva,'valentina','h','……えっと。こんばんは？',{f:'idle',bf:'calm'}),
   say(neva,'valentina','valentina','……！　いま、「こんばんは」と言ったの？|その言葉を聞くのは、ひと月ぶりよ。',{f:'smile'}),
   say(neva,'valentina','valentina','道場の「礼」の字が消えた日から、町じゅうが黙ってしまった。|それでも、頭を下げることだけは、やめなかったの。',{f:'sad'}),
   say(neva,'valentina','p','……こんばんは！|こんばんは！　こんばんは！',{f:'happy'}),
   say(neva,'valentina','valentina','ふふ。……はい、こんばんは。|では、もう一つ思い出させて。「おねがいします」。',{f:'smile'}),
   say(neva,'valentina','h','——おねがいします！',{f:'roar',bf:'smirk'}),
   slam('valentina','雪原の柔道家、一礼','guts',{tr:'neva',face:'cold',k:420})];
  // === 乱入: グレーテ・ハンマーシュミット ===
  const wald=setB('wald');
  const grete=[
   scene(4.8,()=>{SND.track('map')},q=>{wald();nar(q,['ドイツ、黒い森のふもと。木組みの家が並ぶ町。','広場の時計は動いている。けれど、数字がない。'],4.8)}),
   say(wald,'grete','grete','あなた、そこの旅の人。|いま、何時だと思う？',{f:'calm'}),
   say(wald,'grete','h','ええと……夕方、くらい？',{f:'idle',bf:'calm'}),
   say(wald,'grete','grete','そう。みんな、そう言うの。「夕方くらい」。|おかげでパンは焦げるし、待ち合わせは永遠に終わらない。',{f:'sad'}),
   say(wald,'grete','grete','数字の消えた夜、わたしは一度だけ寝坊をした。|……だから、止められなかった。それが、くやしいの。',{f:'sad'}),
   say(wald,'grete','p','カッコー！　カッコー！|……ごじ！　いま、ごじ！',{f:'happy'}),
   say(wald,'grete','grete','……！　五時！　そうよ、五時だわ！|ふふ、いい鳩ね。うちの時計に、ほしいくらい。',{f:'smile',an:'bounce'}),
   say(wald,'grete','grete','では、五時ちょうど。仕事の時間よ。|あなたの言葉に狂いがないか、この金づちで確かめるわ！',{f:'shout',an:'shake',sk:3}),
   slam('grete','からくり職人、開戦の時刻','raise',{tr:'wald',face:'shout',k:420})];
  // === 乱入: ウスマン・ンジャイ ===
  const dakar=setB('dakar');
  const ousmane=[
   scene(4.8,()=>{SND.track('dakar')},q=>{dakar();nar(q,['セネガル。薔薇色の湖のほとり、砂の土俵。','太鼓は鳴っている。けれど、語り部は黙っている。'],4.8)}),
   say(dakar,'ousmane','ousmane','よく来た、旅の人。まず座れ。食え。|話は、腹がふくれてからだ。',{f:'smile'}),
   say(dakar,'ousmane','h','ありがとう。……語り部だって、聞いたけど。',{f:'idle',bf:'calm'}),
   say(dakar,'ousmane','ousmane','ああ。千年分の名前を、口から口へ伝えてきた家だ。|だが今朝、祖母が言った。「おまえの曾祖父の名が、出てこない」と。',{f:'sad'}),
   say(dakar,'ousmane','p','……なまえ、きえるの、こわい。|ぼくも、まえは、なまえ、なかった。',{f:'sad'}),
   say(dakar,'ousmane','ousmane','そうか、小さいの。では、今夜の物語はおまえから始めよう。|「ポツ、という名の、勇ましい点がいた」。',{f:'calm'}),
   say(dakar,'ousmane','p','……！　ぼくの、おはなし！',{f:'happy'}),
   say(dakar,'ousmane','ousmane','物語には、山場がいる。|さあ、組もう！　太鼓が、おまえたちを覚えているうちに！',{f:'grin',an:'shake',sk:3}),
   slam('ousmane','太鼓と相撲の語り部、土俵入り','flex',{tr:'dakar',face:'grin',k:400})];
  const M={ousmane,grete,vito,valentina,jackson,molino,taisa,maestro,enma,nereis,lexi,zero,riki,toki,yume,makoto,moku,mikoto,ai,reveal,bless};M.kit={say,scene,nar,ff,sil,T,shade,h,drift,page,fl,P,slam,potsu};Object.assign(M,TALE(M));return M};
