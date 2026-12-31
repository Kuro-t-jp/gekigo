// ===== 勝利と敗北の振り付け =====
// 1手: [姿勢, 移る秒, 止める秒, {j:跳ぶ高さ, T:滞空, flip:宙返り, turn:その場で回る回数, an:動き, face:表情, w:武器, seat:腰かけ, fx:効果, hov:浮く}]
let VC=null,RV=null;
const AN={
 breathe:(t,v)=>{v=v.slice();const s=Math.sin(t*3)*1.6;v[3]+=s;v[9]+=s;v[13]+=s;return v},
 laugh:(t,v)=>{v=v.slice();const s=Math.abs(Math.sin(t*13))*5;for(const i of[3,9,11,13,15])v[i]+=s;v[4]+=Math.sin(t*6.5)*.04;return v},
 sob:(t,v)=>{v=v.slice();const s=Math.abs(Math.sin(t*9))*4;for(const i of[3,9,11,13,15])v[i]-=s;v[2]+=Math.sin(t*31);return v},
 shake:(t,v)=>{v=v.slice();const s=Math.sin(t*46)*1.6;for(const i of[2,8,10,12,14])v[i]+=s;return v},
 sway:(t,v)=>{v=v.slice();const s=Math.sin(t*3.4)*7;v[0]+=s*.5;v[2]+=s;for(const i of[8,10,12,14])v[i]+=s;v[4]+=s*.012;return v},
 bounce:(t,v)=>{v=v.slice();const s=Math.abs(Math.sin(t*7))*11;for(const i of[1,3,9,11,13,15])v[i]+=s-4;v[17]+=s*.4;v[21]+=s*.4;return v},
 pound:(t,v)=>{v=v.slice();const u=(t*2.6)%1,s=u<.6?EASE.out(u/.6):1-EASE.in((u-.6)/.4);v[15]=10+s*66;v[13]=50+s*46;v[14]=48+s*16;v[3]-=(1-s)*3;return v},
 strum:(t,v)=>{v=v.slice();v[11]+=Math.sin(t*19)*13;v[5]+=.35+Math.sin(t*9.5)*.55;v[3]+=Math.sin(t*9.5)*4;return v},
 wave:(t,v)=>{v=v.slice();v[14]+=Math.sin(t*9)*17;v[12]+=Math.sin(t*9)*4;return v},
 cheer:(t,v)=>{v=v.slice();const s=Math.abs(Math.sin(t*8))*24;for(const i of[11,15])v[i]-=s;for(const i of[9,13])v[i]-=s*.5;return v},
 box:(t,v)=>{const u=Math.sin(t*15)*.5+.5,a=FP.box1.q,b=FP.box2.q;return a.map((x,i)=>lerp(x,b[i],u))},
 tick:(t,v)=>{v=v.slice();v[4]+=[-.4,0,.4,0][Math.floor(t*4)%4];return v},
 float:(t,v)=>{v=v.slice();const s=Math.sin(t*2)*3;v[9]+=s;v[13]-=s;return v},
 swim:(t,v)=>{v=v.slice();const s=Math.sin(t*2.6);v[11]+=s*20;v[9]+=s*9;v[15]-=s*20;v[13]-=s*9;v[4]+=s*.05;return v}
};
const VIC={
 kaen:[['tuck',.12,0,{j:300,T:.62,flip:1}],['hero',.08,.45,{fx:'ground'}],['guts',.13,1.1,{fx:'el',an:'breathe'}]],
 raika:[['kick',.12,.3,{fx:'el'}],['star',.1,0,{j:260,T:.6,turn:2}],['peace',.12,1.1,{an:'bounce'}]],
 tetsu:[['pound',.15,.12,{face:'shout'}],['hero',.08,.4,{fx:'quake'}],['flex',.2,.5,{an:'shake'}],['cross',.2,.8,{an:'breathe'}]],
 kage:[['kneel',.05,.45,{fx:'smoke'}],['seal',.1,.45,{fx:'smoke'}],['cross',.12,.9,{w:[-2.3,'L'],face:'cold'}]],
 juga:[['squat',.15,.5,{an:'shake',face:'grin'}],['star',.1,0,{j:240,T:.55}],['squat',.08,.3,{fx:'ground',face:'shout'}],['guts',.12,.9,{an:'shake',fx:'el'}]],
 kouki:[['stand',.05,.25,{an:'tick'}],['flex',.07,.3,{fx:'el'}],['open',.07,.3,{face:'cold'}],['salute',.07,1.1,{fx:'el'}]],
 hyoka:[['heart',.2,.1,{turn:4,T:.9,face:'calm',fx:'el'}],['curtsy',.25,1.2,{fx:'el',an:'sway'}]],
 futa:[['raise',.12,.35,{turn:2,T:.5}],['banzai',.1,0,{j:170,T:.42}],['banzai',.06,0,{j:200,T:.44,fx:'ground'}],['shoulder',.12,1,{face:'laugh',an:'bounce'}]],
 lexi:[['open',.2,.35,{face:'grin',fx:'el'}],['throne',.2,.9,{seat:'books',fx:'quake',an:'breathe'}],['throne',.1,.9,{seat:'books',face:'laugh',an:'laugh'}]],
 soukai:[['raise',.14,.5,{fx:'el'}],['seat',.2,.35,{seat:'barrel',fx:'ground'}],['seat',.1,1,{seat:'barrel',face:'laugh',an:'laugh'}]],
 karen:[['star',.12,.1,{turn:3,T:.75,fx:'el'}],['fanup',.18,1.3,{an:'sway',fx:'el'}]],
 hibiki:[['star',.1,0,{j:250,T:.6}],['rock',.08,1.3,{fx:'ground',an:'strum'}],['raise',.12,.6,{fx:'el'}]],
 seira:[['med',.25,.8,{hov:70,an:'float',fx:'el'}],['open',.2,.5,{hov:40,fx:'el'}],['heart',.2,.8,{an:'sway',face:'smile'}]],
 dairai:[['shikoR',.22,.28],['squat',.08,.25,{fx:'quake'}],['shikoL',.22,.28],['squat',.08,.25,{fx:'quake'}],['pray',.22,.8,{face:'smile'}]],
 karakuri:[['stand',.05,.6,{an:'tick',face:'cold'}],['open',.06,.25,{turn:2,T:.5}],['curtsy',.08,1.1,{face:'smile',fx:'el',an:'tick'}]],
 mukuro:[['med',.2,.6,{hov:60,an:'float',fx:'el'}],['raise',.15,.5,{fx:'el'}],['shoulder',.18,.9,{an:'laugh'}]],
 kouyoku:[['open',.05,0,{j:360,T:1,slow:1}],['pray',.2,.5,{fx:'el'}],['open',.25,1,{fx:'el',an:'float',hov:24}]],
 zero:[['off',.1,.6,{face:'cold'}],['point',.1,.5,{fx:'invert',face:'cold'}],['shoulder',.18,1.1,{face:'smirk',fx:'el'}]],
 tomoe:[['raise',.12,.45,{turn:2,T:.55}],['plant',.12,.6,{fx:'ground',face:'smile'}],['bow',.3,1]],
 hongyu:[['kick',.1,.18,{fx:'el'}],['kick',.1,.18,{fx:'el',mir:1}],['tuck',.08,0,{j:280,T:.6,flip:1}],['point',.1,1.1,{fx:'ground',an:'breathe'}]],
 aisha:[['heart',.18,.1,{turn:3,T:.9,fx:'el',face:'calm'}],['open',.2,.4,{an:'swim'}],['curtsy',.2,1.1,{fx:'el',an:'sway'}]],
 bryn:[['raise',.14,.6,{fx:'el'}],['plant',.12,.45,{fx:'quake'}],['salute',.16,1,{fx:'el',w:[-1.57,'L']}]],
 enma:[['squat',.15,.4,{an:'shake'}],['flex',.12,.7,{fx:'erupt',an:'shake',face:'shout'}],['cross',.2,1,{face:'laugh',an:'laugh'}]],
 nereis:[['open',.2,.4,{hov:50,an:'swim',fx:'el'}],['throne',.25,1.5,{seat:'shell',face:'cold',an:'breathe',fx:'el'}]],
 rose:[['box1',.08,.9,{an:'box'}],['flex',.12,.5,{fx:'el'}],['banzai',.12,1,{an:'cheer',fx:'confetti'}]],
 mateo:[['star',.1,0,{flip:2,T:.8,fx:'el'}],['kneeup',.12,.25],['thumb',.14,1.1,{an:'bounce',face:'laugh'}]],
 elsol:[['star',.08,0,{j:380,T:.8,flip:1}],['hero',.08,.35,{fx:'quake'}],['flex',.14,.45],['banzai',.14,.9,{an:'cheer',fx:'confetti'}]],
 narin:[['pray',.2,.45],['kneeup',.1,.3,{fx:'el',j:70,T:.3}],['guts',.1,.35],['pray',.2,.9,{face:'smile'}]],
 haneul:[['kick',.1,.5,{fx:'el'}],['star',.1,0,{j:340,T:.7,turn:1}],['heart',.14,1.1,{fx:'el',an:'sway'}]],
 jabari:[['stand',.08,0,{j:210,T:.42}],['stand',.06,0,{j:260,T:.46,fx:'ground'}],['stand',.06,0,{j:310,T:.5,fx:'ground'}],['plant',.1,1.1,{fx:'quake',face:'shout',an:'breathe'}]],
 mirage:[['open',.12,.3,{turn:3,T:.6,fx:'smoke'}],['curtsy',.18,.6,{an:'sway'}],['peace',.16,1,{fx:'el'}]],
 tsubaki:[['kneel',.05,.5,{fx:'smoke',w:[1.57,'R',1]}],['seal',.12,.5,{fx:'smoke'}],['bow',.25,.35],['stand',.2,.7,{face:'smile'}]]
};
const DEF={
 kaen:[['fours',.2,.35],['pound',.15,1.4,{an:'pound'}]],
 raika:[['seiza',.2,.5],['slump',.25,1.1,{an:'breathe'}]],
 tetsu:[['fours',.25,.5],['brow',.3,1.1,{an:'breathe'}]],
 kage:[['stick',.2,1.6,{an:'breathe',fx:'smoke'}]],
 juga:[['fours',.2,.5,{an:'shake'}],['fours',.1,1.1,{an:'shake',face:'shout'}]],
 kouki:[['stand',.1,.3,{an:'shake',face:'down'}],['limp',.12,1.3,{fx:'el',face:'down'}]],
 hyoka:[['seiza',.3,.6],['lookup',.35,1.1,{fx:'el',an:'breathe'}]],
 futa:[['bawl',.15,1.8,{an:'sob'}]],
 lexi:[['head',.2,.8,{an:'shake'}],['fours',.25,.9,{fx:'el'}]],
 soukai:[['stick',.2,.5],['brow',.3,1.2,{an:'breathe'}]],
 karen:[['weep',.25,1.7,{an:'sob',fx:'el'}]],
 hibiki:[['fours',.2,.45],['lookup',.25,1.2,{face:'shout'}]],
 seira:[['seiza',.3,1.7,{an:'sob',fx:'el'}]],
 dairai:[['fours',.3,.5,{fx:'quake'}],['slump',.3,1.1,{an:'breathe'}]],
 karakuri:[['stand',.05,.45,{an:'tick',face:'cold'}],['limp',.08,1.3,{fx:'el'}]],
 mukuro:[['stick',.2,.7],['stick',.1,1.1,{fade:1,fx:'el'}]],
 kouyoku:[['kneel',.25,.6,{wing:.2}],['chest',.25,1.1,{wing:.1,fx:'el'}]],
 zero:[['stick',.2,.7],['lookm',.35,1.3,{face:'smile',fx:'el'}]],
 tomoe:[['seiza',.3,.5,{face:'calm'}],['deep',.35,1.2]],
 hongyu:[['pound',.15,.7,{an:'pound'}],['bawl',.2,1.1,{an:'sob'}]],
 aisha:[['seiza',.3,.6],['lookup',.3,1.1,{face:'calm',fx:'el'}]],
 bryn:[['stick',.2,.8],['chest',.3,1,{an:'breathe',w:[1.57,'R',1]}]],
 enma:[['head',.15,.9,{an:'shake',face:'shout',fx:'el'}],['fours',.25,.9,{fx:'smoke'}]],
 nereis:[['chest',.3,.8],['weep',.3,1,{an:'swim',fx:'el'}]],
 rose:[['chair',.2,.8,{seat:'stool',an:'breathe'}],['chair',.15,1,{seat:'stool',face:'pain',an:'shake'}]],
 mateo:[['bawl',.2,.35,{face:'pain'}],['laughsit',.2,1.3,{an:'laugh'}]],
 elsol:[['head',.2,.6],['weepm',.25,1.2,{an:'sob'}]],
 narin:[['seiza',.3,.5],['med',.25,1.2,{face:'calm'}]],
 haneul:[['seiza',.25,.6,{an:'sob'}],['lookup',.3,1.2,{face:'sad',fx:'el'}]],
 jabari:[['fours',.25,.45],['sitx',.3,1.3,{seat:'fire',face:'calm',an:'breathe'}]],
 mirage:[['chest',.25,.7],['chest',.15,1,{face:'wink',fx:'el'}]],
 tsubaki:[['stick',.2,.9,{an:'shake'}],['weep',.25,.9,{an:'sob'}]]
};
const DLINE={kaen:'まだだ… まだ燃え尽きてねえ！',raika:'あと一歩、速ければ…！',tetsu:'……土台から、積み直しだ。',kage:'影にも… 限りはある、か。',juga:'グルル… 次は、噛みちぎる！',kouki:'機能停止… 再起動ヲ、要求スル。',hyoka:'溶けてしまいそう。……悔しくて。',futa:'うわーん！ もう一回！ もう一回だけ！',lexi:'余の辞書に… 敗北の二文字だと…！',soukai:'錨を下ろすには、まだ早ぇ…。',karen:'花は散っても… 根は残るのよ。',hibiki:'アンコールは… 次に、取っとく！',seira:'星の見えない夜も… あるのね。',dairai:'ごっつぁん… 出直すでごわす！',karakuri:'ネジガ… 一本、足リナイ。',mukuro:'また… 忘れられて、しまうのか。',kouyoku:'翼は折れても、言葉は飛ぶ。',zero:'これが… 覚えていてもらえる、ということか。',tomoe:'参りました。よき学びを、いただきました。',hongyu:'くやしーっ！ 次は絶対、勝つ！',aisha:'砂に残した足跡は、無駄じゃないわ。',bryn:'この傷もまた、歌になる。',enma:'馬鹿な… この我が、灰だと…！',nereis:'……声が、出ない。悔しいのに。',rose:'テンカウント？ まだ、八だよ…！',mateo:'ははっ！ リズムを外しちまった！',elsol:'マスクの下の涙は… 見せられない！',narin:'負けにも、合掌。',haneul:'空は… まだ、あんなに高い。',jabari:'焚き火の前で、もう一度語ろう。',mirage:'盗まれたのは… 私の心かしら。',tsubaki:'兄様… わたくしは、まだ…！'};
{const wt=function*(t){for(let q=0;q<t;q+=.03){if(!VC||VC.skip)return;yield .03}};
const show=(a,k)=>{const x=a.x,c=a.look.glow,el=a.look.el;
 if(k==='el')queueEl(a,7);else if(k==='ground'){ground(x,c,.9);SND.land?.()}
 else if(k==='quake'){ground(x,c,1.8);FX.shake(30);SND.thud();SND.boomDrop?.();for(let i=0;i<10;i++)FX.add({k:'rock',x:x+R(-280,280),y:-4,vx:R(-80,80),vy:-R(500,1000),g:1500,s:R(8,24),rot:R(0,6),vr:R(-6,6),life:R(.7,1.2),c:STAGE.rock})}
 else if(k==='erupt'){FX.flash(.7);FX.shake(34);SND.ko();for(let i=0;i<9;i++)FX.add({k:'pillar',x:x+R(-260,260),y:0,s:R(300,600),life:R(.6,1.1),c});for(let i=0;i<26;i++)FX.add({k:'flame',x:x+R(-240,240),y:-R(0,60),vy:-R(300,800),s:R(26,60),life:R(.5,1.1),c})}
 else if(k==='smoke'){SND.whoosh();for(let i=0;i<16;i++)FX.add({k:'puff',x:x+R(-70,70),y:-R(0,230),vx:R(-160,160),vy:R(-80,20),dr:.94,s:R(34,74),life:R(.4,.9),c:'#d8d0dc'})}
 else if(k==='invert'){if(!FX.calm)FX.inv=.12;FX.flash(.4);SND.zoom();queueEl(a,6)}
 else if(k==='confetti'){SND.cheer(1.5);for(let i=0;i<46;i++)FX.add({k:'conf',x:x+R(-420,420),y:-R(420,720),vx:R(-60,60),vy:R(120,260),rot:R(0,6),vr:R(-9,9),s:R(7,13),life:R(1.4,2.4),c:['#ffd23a','#ff4a6a','#4ad0ff','#8aff6a','#ffffff'][i%5]})}};
const queueEl=(a,n)=>{for(let i=0;i<n;i++)setTimeout(()=>{if(VC)EL[a.look.el]?.(a.x+R(-190,190),-a.y-R(30,330),1.1)},i*70);for(let i=0;i<3;i++)FX.add({k:'ring',x:a.x,y:-a.y-130,s:50,e:300+i*150,life:.4+i*.13,c:a.look.glow,w:20})};
PROP.conf=(g,o,u,i)=>{g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,i*4);g.translate(o.x,o.y);g.rotate(o.rot);g.scale(1,Math.cos(o.t*9+o.s));g.fillStyle=o.c;g.fillRect(-o.s,-o.s*.5,o.s*2,o.s)};
const flipV=v=>[-v[0],v[1],-v[2],v[3],-v[4],v[5],-v[6],v[7],-v[12],v[13],-v[14],v[15],-v[8],v[9],-v[10],v[11],-v[20],v[21],-v[22],v[23],-v[16],v[17],-v[18],v[19],-v[24]];
const fr=(a,n,o,v)=>{const m=FP[n];a.fr={v,m:o.wing!==undefined?{...m,wing:o.wing}:m,face:o.face,w:o.w,seat:o.seat,an:AN[o.an],tn:1,al:a.fr?.al}};
function* act(a,L){if(!a.fr){ // 横向きから正面へ、くるりと向き直る
  a.st='atk';a.busy=true;a.aura=0;a.ghost=[];a.trail=null;a.tr=[];a.y=0;a.spin=0;a.flash=0;a.hide=0;a.fire=0;a.pose=POSE.idle.slice();a.tt=1;const [n,,,o={}]=L[0];fr(a,n,o,FP[n].q.slice());a.fr.tn=.1;SND.whoosh();for(let u=.2;u<1;u+=.2){a.fr.tn=u;yield .02}a.fr.tn=1}
 for(const [n,d,hold=0,o={}] of L){const q=o.mir?flipV(FP[n].q):FP[n].q,v0=a.fr.v.slice(),y0=a.y,ph=o.hov||0;fr(a,n,o,v0);if(o.fx&&!o.j&&!o.T)show(a,o.fx);
  if(o.T){if(o.j){SND.whoosh();FX.dust(a.x,0,8)}for(let t=0;t<o.T;t+=.016){if(VC?.skip)break;const u=t/o.T,e=EASE.out(Math.min(1,t/Math.max(d,.01)));a.fr.v=v0.map((x,i)=>lerp(x,q[i],e));if(o.flip)a.fr.v[24]=u*TAU*o.flip;if(o.turn)a.fr.tn=Math.cos(u*TAU*o.turn)||.05;if(o.j)a.y=o.slow?o.j*(1-u)**1.4:4*o.j*u*(1-u);if(Math.random()<.5)FX.add({k:'line',x:a.x+R(-60,60),y:-a.y-R(0,260),vy:o.j?-300*(1-2*u):0,vx:o.turn?R(-400,400):0,s:R(2,6),life:.25,c:a.look.glow});yield .016}a.fr.tn=1;a.y=0;if(o.j){SND.land?.();a.sq=.2;FX.dust(a.x,0,9)}if(o.fx)show(a,o.fx)}
  else for(let t=0;t<d;t+=.016){if(VC?.skip)break;const u=t/d,e=Math.min(1.08,EASE.back(u));a.fr.v=v0.map((x,i)=>lerp(x,q[i],e));a.y=lerp(y0,ph,EASE.out(u));yield .016}
  a.fr.v=q.slice();a.y=ph;if(d<=.13&&hold>.2){a.sq=.08;FX.shake(5)}
  if(o.fade){for(let t=0;t<hold;t+=.03){if(VC?.skip)break;a.fr.al=1-t/hold*.8;yield .03}}else yield*wt(hold)}}
// 勝敗の場面: 敗者 → 勝者。何かキーを押すと飛ばせる
function* ending(w,l,me){const id=l.look.id,iw=w.look.id;FX.slow=1;FX.slowT=0;FX.gv=1;w.y=0;w.spin=0;
 VC={f:l,k:'def',t:0,s:/^影の/.test(l.look.name)?'……もう、追いつけない。':DLINE[id],n:l.look.name};FX.bg=null;FX.dark=.62;SND.mood?.('miss');SND.kiai?.(l,14,{now:1});l.dir=1;yield*act(l,DEF[id]);yield*wt(.25);
 if(!VC.skip){FX.flash(.8);SND.zoom()}VC={f:w,k:'vic',t:0,s:w.look.win,n:w.look.name,skip:VC.skip};FX.dark=0;FX.list=[];FX.cracks=[];FX.bg={c:w.look.glow,a:1,on:1};SND.mood?.('win');SND.super();SND.cheer(1.3);SND.kiai?.(w,13,{now:1});w.dir=1;yield*act(w,VIC[iw]);yield*wt(.5);
 RV={f:Object.assign(new Fighter(me.look,0,1),{fr:me.fr}),win:me===w};FX.bg=null;VC=null}
globalThis.ending=ending;globalThis.poseAct=act}
// 名前と台詞。人物は右寄り、文字は左
function drawVC(g,VW,VH,txt,T){if(!VC)return;const v=VC,t=v.t,win=v.k==='vic',c=v.f.look.glow,e=EASE.out(clamp(t*4,0,1));g.save();
 if(!win){const G=g.createRadialGradient(VW*.58,VH*.5,VH*.2,VW*.58,VH*.5,VW*.62);G.addColorStop(0,'rgba(10,16,50,0)');G.addColorStop(1,'rgba(4,6,24,.86)');g.fillStyle=G;g.fillRect(-60,-60,VW+120,VH+120);g.strokeStyle='#a8c0ff';g.globalAlpha=.25;g.lineWidth=1.5;g.beginPath();for(let i=0;i<60;i++){const x=(i*.618%1)*VW*1.1,y=((i*.382+T*(1.1+i%3*.3))%1)*VH;g.moveTo(x,y);g.lineTo(x-8,y+34)}g.stroke();g.globalAlpha=1}
 g.save();g.translate(-(1-e)*VW*.5,0);g.translate(VW*.25,VH*.36);g.rotate(-.07);txt(win?'勝者':'敗者',-VW*.1,-92,36,win?'#ffffff':'#a8b8e0',300);txt(v.n,0,0,v.n.length>4?84:124,win?'#ffd23a':'#8a98c0',VW*.42);if(win)txt('WINNER',VW*.03,88,52,mix(c,'#ffffff',.55),VW*.36);g.restore();
 const n=Math.min(v.s.length,Math.floor(Math.max(0,t-.25)*22)),s=v.s.slice(0,n);if(s){g.fillStyle='rgba(8,2,12,.82)';g.beginPath();g.moveTo(-60,VH*.845);g.lineTo(VW+60,VH*.815);g.lineTo(VW+60,VH*.925);g.lineTo(-60,VH*.945);g.fill();txt(`「${s}${n<v.s.length?'':'」'}`,VW/2,VH*.883,42,'#fffdf0',VW*.9)}
 g.font='600 15px "M PLUS 1p","Hiragino Sans",sans-serif';g.textAlign='right';g.globalAlpha=.7;g.fillStyle='#fff';g.fillText('何かキーを押すと次へ',VW-22,VH-14);g.restore()}
function drawRV(c,T){const x=c.getContext('2d'),f=RV.f,k=f.look.k||1;if(c.width!==460){c.width=460;c.height=540}x.setTransform(1,0,0,1,0,0);const G=x.createRadialGradient(230,260,20,230,260,360);G.addColorStop(0,mix(f.look.glow,'#ffffff',RV.win?.35:.05));G.addColorStop(.6,mix(f.look.glow,'#12060e',RV.win?.35:.7));G.addColorStop(1,'#12060e');x.fillStyle=G;x.fillRect(0,0,460,540);if(RV.win){x.fillStyle='rgba(255,255,255,.14)';x.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU+T*.3;x.moveTo(230,260);x.lineTo(230+Math.cos(a)*600,260+Math.sin(a)*600);x.lineTo(230+Math.cos(a+.22)*600,260+Math.sin(a+.22)*600)}x.fill()}f.ph=T;const s=Math.min(1.75,430/((f.fr.v[3]+95)*k),205/((f.look.b||1)*62*k+40));x.translate(230,505);x.scale(s,s);frontBody(x,f,1,null)}
