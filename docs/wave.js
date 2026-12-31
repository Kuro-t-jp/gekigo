// ===== 波動技と、キャラごとの固有技 =====
// 気の玉: 渦と尾に、その属性の飛び道具を芯として重ねる
const coreS=(k,s)=>k==='letter'?62*s:(SZ[k]||1)*s*.8;
PROP.hado=(g,o)=>{const s=o.s,k=SHOT[o.el]||'orb';g.save();g.globalAlpha=o.s>1.6?.4:.5;g.drawImage(glow(o.c),o.x-190*s,o.y-190*s,380*s,380*s);g.translate(o.x,o.y);g.rotate(o.vx||o.vy?Math.atan2(o.vy,o.vx):0);g.scale(s,s);
  for(const [c,q] of[[o.c,1],[mix(o.c,'#ffffff',.5),.72],['#ffffff',.42]]){g.fillStyle=c;g.globalAlpha=q>.9?.5:q>.6?.5:.8;g.beginPath();g.arc(6,0,52*q,-1.6,1.6);g.bezierCurveTo(-60*q,54*q+Math.sin(o.t*46)*9,-130*q,20*q,-230*q,Math.sin(o.t*38)*22);g.bezierCurveTo(-130*q,-20*q,-60*q,-54*q+Math.cos(o.t*42)*9,6,-52*q);g.fill()}
  g.globalAlpha=.95;g.lineCap='round';for(let i=0;i<5;i++){g.strokeStyle=i%2?'#ffffff':o.c;g.lineWidth=6-i*.6;const a=o.t*(16+i*3)+i*1.3;g.beginPath();g.ellipse(4,0,62+i*7,(62+i*7)*(.35+.13*i),i*.6,a,a+2.3);g.stroke()}g.restore();
  g.save();PROP[k](g,{...o,k,s:coreS(k,s),v:o.v||'A',dir:o.dir||1},.5,.6);g.restore();if(Math.random()<.7)FX.add({k:'line',x:o.x+R(-20,20)*s,y:o.y+R(-40,40)*s,vx:-(o.vx||0)*.3,vy:R(-160,160),s:R(2,6),life:.25,c:o.c})};
const ball=(a,x,y,o={})=>{const q={k:'hado',x,y,el:a.look.el,c:col(a),s:1,dir:a.dir,life:.3,v:((B?.last?.en||'WORD')[Math.random()*3|0]||'W').toUpperCase(),...o};FX.add(q);return q};
// ためてから両手で放つ構え
function* gatherKi(a,d,t=.26,big=1){a.busy=true;a.y=0;face(a,d);go(a,'castW',.08);a.aura=1.2*big;SND.super();const n=Math.round(t/.03);for(let i=0;i<n;i++){const h=a.hand('nh'),q=R(0,TAU),l=R(120,220);FX.add({k:'line',x:h.x+Math.cos(q)*l,y:h.y+Math.sin(q)*l,vx:-Math.cos(q)*l*5,vy:-Math.sin(q)*l*5,s:4,life:.17,c:col(a)});if(i%3===0)ball(a,h.x,h.y,{s:.25+i/n*.55*big,life:.06});a.shiver=.4;yield .03}a.aura=0;go(a,'cast',.04);yield .035;const h=a.hand('nh');FX.add({k:'ring',x:h.x+a.dir*20,y:h.y,s:20,e:170*big,life:.25,c:'#ffffff',w:12});ground(a.x-a.dir*20,col(a),.4);SND.fire();a.x-=a.dir*14;return{x:h.x+a.dir*40,y:h.y}}
const fly=(p,q,v)=>clamp(Math.hypot(q.x-p.x,q.y-p.y)/v,.08,.5);
Object.assign(SP,{
  // 気功波
  *hado(a,d,m){const p=yield*gatherKi(a,d,.24),q={x:d.x-a.dir*30,y:-165},D=fly(p,q,1700);ball(a,p.x,p.y,{vx:(q.x-p.x)/D,vy:(q.y-p.y)/D,s:1.15,life:D});yield D;for(let i=0;i<3;i++){ball(a,d.x+R(-20,20),-165+R(-30,30),{s:1.1+i*.2,life:.1});hit(a,d,{p:body(d,30),pw:i<2?.8:1.7,dmg:m*[.25,.25,.5][i],kb:i<2?30:620,down:i>1});yield .06}EL[a.look.el]?.(d.x,-150,2)},
  // 特大の玉がゆっくり押しこむ
  *bigball(a,d,m){const p=yield*gatherKi(a,d,.45,1.6);const x1=d.x+a.dir*60,D=.62,b=ball(a,p.x,p.y-20,{vx:(x1-p.x)/D,vy:0,s:2.3,life:D+.12});yield Math.max(.05,D*Math.abs((d.x-a.dir*90-p.x)/(x1-p.x)));for(let i=0;i<7;i++){hit(a,d,{p:body(d,80),pw:.5,dmg:m*.08,kb:90,hs:.02});FX.shake(12);yield .05}FX.add({k:'firework',x:d.x,y:-170,s:420,life:.6,c:col(a)});hit(a,d,{p:body(d),pw:2,dmg:m*.44,launch:760,kb:420});ground(d.x,col(a),1.4)},
  // 地を走る波
  *groundw(a,d,m){a.busy=true;face(a,d);go(a,'slamUp',.08);yield .1;one(a,'slam','nh');yield .04;ground(a.x+a.dir*80,col(a),.7);const x0=a.x+a.dir*110,n=7;for(let i=0;i<n;i++){const x=lerp(x0,d.x,i/(n-1));FX.add({k:'pillar',x,y:0,s:120+i*30,life:.3,c:fc(a)});EL[a.look.el]?.(x,-40,.35);FX.shake(7);yield .032}FX.add({k:'pillar',x:d.x,y:0,s:560,life:.55,c:fc(a)});for(let i=0;i<4;i++){hit(a,d,{p:body(d),pw:i<3?.6:1.6,dmg:m*(i<3?.18:.46),launch:i<3?240:840,kb:30});yield .06}},
  // 渦をまとって昇る
  *rising(a,d,m){yield*rush(a,d,84);go(a,'crouchU',.05);a.aura=1.6;yield .09;one(a,'upper','nh');a.gT=1;SND.super();const x0=a.x;for(let i=0;i<24;i++){const u=i/24;a.y=EASE.out(u)*390;a.spin=i*.62;a.x=x0+a.dir*u*46;FX.add({k:'ring',x:a.x,y:-a.y-60,s:50,e:150+i*4,life:.34,c:i%2?col(a):'#ffffff',w:12,flat:1});FX.add({k:'flame',x:a.x+Math.cos(i)*66,y:-a.y-R(20,200),s:R(24,44),life:.35,c:fc(a)});if(i%5===1){hit(a,d,{p:{x:d.x,y:-d.y-150},pw:i<20?.7:1.6,dmg:m*(i<20?.15:.4),launch:i<20?640:880,kb:14,hs:.03});d.y=Math.max(d.y,a.y-20)}yield .016}a.spin=0;a.aura=0;go(a,'flip',.08);yield .12;yield*settle(a)},
  // 玉を置き、いっせいに弾く
  *mines(a,d,m){a.busy=true;face(a,d);go(a,'point',.08);SND.guard();const n=7,ps=[];for(let i=0;i<n;i++){const q=i/n*TAU-1.57,p={x:d.x+Math.cos(q)*210,y:-185+Math.sin(q)*150};ps.push(p);ball(a,p.x,p.y,{s:.55,life:.62-i*.04});SND.key(i);yield .04}go(a,'sky',.05);yield .16;go(a,'cast',.04);SND.fire();for(const p of ps){const D=.12;ball(a,p.x,p.y,{vx:(d.x-p.x)/D,vy:(-165-p.y)/D,s:.75,life:D})}yield .11;for(let i=0;i<n;i++){hit(a,d,{p:body(d,60),pw:i<n-1?.5:1.8,dmg:m*(i<n-1?.09:.46),launch:i<n-1?170:760,kb:20,hs:.02});yield .03}FX.add({k:'firework',x:d.x,y:-165,s:340,life:.6,c:col(a)})},
  // 行って、戻ってくる
  *boomer(a,d,m){const p=yield*gatherKi(a,d,.14);const far=clamp(d.x+a.dir*300,-620,620),D=.2,s=1.05;for(const w of[0,1]){const x0=w?far:p.x,x1=w?p.x:far,y=w?-120:-190,near=Math.abs((d.x-x0)/(x1-x0))*D*1.3;ball(a,x0,y,{vx:(x1-x0)/(D*1.3),vy:0,s:s+w*.35,life:D*1.3});yield near;for(let i=0;i<2;i++){hit(a,d,{p:{x:d.x,y:y+R(-20,20)},pw:w&&i?1.6:.7,dmg:m*(w&&i?.4:.2),kb:w?(i?-260:-20):40,launch:w&&i?620:0,slash:R(-.6,.6)});yield .045}yield Math.max(.02,D*1.3-near-.1)}go(a,'guard',.05);yield .05},
  // 空から降る
  *rain(a,d,m){a.busy=true;face(a,d);go(a,'sky',.08);a.aura=1.4;SND.super();FX.add({k:'circle',x:d.x,y:-560,flat:.24,s:230,life:1.1,c:col(a)});yield .28;const n=10;for(let i=0;i<n;i++){const x=d.x+R(-150,150)*(1-i/n),D=.15;ball(a,x-a.dir*90,-600,{vx:a.dir*90/D,vy:(600-120)/D,s:i<n-1?.6:1.7,life:D});SND.whoosh();yield i<n-1?.045:.14;if(i>1)hit(a,d,{p:body(d,70),pw:i<n-1?.5:1.8,dmg:m*(i<n-1?.6/7:.4),kb:i<n-1?R(-30,30):240,launch:i<n-1?0:700,hs:.02})}ground(d.x,col(a),1.4);a.aura=0},
  // 気の壁で押し切る
  *wall(a,d,m){yield*gatherKi(a,d,.3,1.3);const x0=a.x+a.dir*90;let x=x0;for(let i=0;i<15;i++){x+=a.dir*34;for(let q=0;q<5;q++)ball(a,x+Math.sin(i+q)*8,-40-q*66,{s:.62,life:.07});FX.add({k:'pillar',x:x-a.dir*20,y:0,s:260,life:.2,c:fc(a)});if((d.x-x)*a.dir<50){d.x=clamp(x+a.dir*50,-560,560);if(i%2===0)hit(a,d,{p:body(d,90),pw:.5,dmg:m*.08,kb:200,hs:.012});m*=1}yield .022}hit(a,d,{p:body(d),pw:1.8,dmg:m*0+Math.max(0,this_rest(d,m)),down:1,kb:900})},
  // 駆け抜けざまに斬る・蹴る
  *dashcut(a,d,m){a.busy=true;const b=a.base,n=4;for(let i=0;i<n;i++){const s=i%2?-1:1;a.dir=b*s;go(a,'crouchU',.03);yield .04;const x0=a.x,x1=clamp(d.x+a.dir*190,-540,540);go(a,'dash',.02);a.gT=.3;SND.whoosh();FX.add({k:'iai',x:d.x,y:-110-i*34,rot:R(-.16,.16),life:.4,c:col(a)});for(let t=0;t<.07;t+=.016){a.x=lerp(x0,x1,t/.07);ball(a,a.x,-130,{s:.5,life:.12});yield .016}a.x=x1;hit(a,d,{p:body(d,40),pw:i<n-1?.8:1.8,dmg:m*(i<n-1?.2:.4),launch:i<n-1?220:720,kb:10,slash:R(-.5,.5)})}a.dir=b;go(a,'guard',.05);yield .12;a.x=clamp(d.x-b*180,-540,540)},
  // 体のまわりを回る玉を、順に撃ち出す
  *orbit(a,d,m){a.busy=true;face(a,d);go(a,'charge',.08);a.aura=1.2;SND.super();const n=6;for(let i=0;i<22;i++){for(let q=0;q<n;q++){const w=i*.3+q/n*TAU;ball(a,a.x+Math.cos(w)*(60+i*3.4),-160+Math.sin(w)*(26+i*1.6),{s:.42,life:.03})}yield .018}a.aura=0;for(let i=0;i<n;i++){one(a,i%2?'jab':'cast',null);const w=6.6+i/n*TAU,x0=a.x+Math.cos(w)*130,y0=-160+Math.sin(w)*60,y1=-R(90,230),D=.13;ball(a,x0,y0,{vx:(d.x-x0)/D,vy:(y1-y0)/D,s:.8,life:D});yield .075;hit(a,d,{p:body(d,60),pw:i<n-1?.6:1.6,dmg:m*(i<n-1?.12:.4),kb:i<n-1?26:520,down:i===n-1})}},
  // 二方向から光を交差させる
  *cross(a,d,m){yield*gatherKi(a,d,.3,1.3);go(a,'sky',.05);SND.ko();const c=col(a);for(const s of[-1,1])for(let i=0;i<14;i++){const u=i/13;FX.add({k:'glow',x:d.x+s*lerp(420,-420,u),y:lerp(-640,300,u)*1-0,s:R(80,120),life:.5,c:i%3?c:'#ffffff'})}FX.add({k:'iai',x:d.x,y:-165,rot:.85,life:.6,c});FX.add({k:'iai',x:d.x,y:-165,rot:-.85,life:.6,c});for(let i=0;i<7;i++){ball(a,d.x,-165,{s:.8+i*.16,life:.06});hit(a,d,{p:body(d,50),pw:i<6?.55:1.9,dmg:m*(i<6?.1:.4),launch:i<6?120:780,kb:6,hs:.02});yield .055}ground(d.x,c,1.3)},
  // 小さな気弾の連射
  *gat(a,d,m){a.busy=true;face(a,d);a.aura=.8;const n=12;for(let i=0;i<n;i++){one(a,i%2?'jab':'straight',null);const h=a.hand(i%2?'fh':'nh'),q=body(d,70),D=fly(h,q,2900);ball(a,h.x+a.dir*20,h.y,{vx:(q.x-h.x)/D,vy:(q.y-h.y)/D,s:i<n-1?.45:1.2,life:D});SND.key(i%8);yield .042;if(i>1)hit(a,d,{p:q,pw:i<n-1?.42:1.6,dmg:m*(i<n-1?.6/9:.4),kb:i<n-1?20:560,down:i===n-1,hs:.015})}a.aura=0}
});
// 壁: 途中で当たった回数にかかわらず合計を m にそろえる
{const w0=SP.wall;let start=0;globalThis.this_rest=(d,m)=>Math.max(0,m-(start-d.hp));SP.wall=function*(a,d,m){start=d.hp;yield*w0(a,d,m)}}

const MORE={
kaen:[['炎獅子波','hado'],['地走り火','groundw'],['天昇炎','rising']],
raika:[['雷迅連波','gat'],['雷珠の輪','orbit'],['稲妻駆け','dashcut']],
tetsu:[['岩塊波','bigball'],['震脚走り','groundw'],['鉄壁押し','wall']],
kage:[['影縛り玉','mines'],['往復影刃','boomer'],['影駆け','dashcut']],
juga:[['野獣波','hado'],['跳躍爪','rising'],['灼熱の息','gat']],
kouki:[['周回光弾','orbit'],['十字照射','cross'],['電磁障壁','wall']],
hyoka:[['氷晶波','hado'],['霜走り','groundw'],['氷輪','boomer']],
futa:[['風玉','bigball'],['昇り旋風','rising'],['風車返し','boomer']],
lexi:[['言霊波','bigball'],['禁書の罠','mines'],['文字の豪雨','rain']],
soukai:[['海神波','hado'],['艦砲連射','gat'],['昇り水柱','rising']],
karen:[['花香波','hado'],['毒花の種','mines'],['花扇返し','boomer']],
hibiki:[['衝撃和音','bigball'],['速弾き','gat'],['音の壁','wall']],
seira:[['月光波','hado'],['星座の輪','orbit'],['星屑の檻','mines']],
dairai:[['気合の掌波','hado'],['土俵揺らし','groundw'],['押し出し','wall']],
karakuri:[['歯車返し','boomer'],['仕込み火薬','mines'],['絡繰乱れ撃ち','gat']],
mukuro:[['怨霊波','hado'],['彷徨う魂','orbit'],['冥途走り','groundw']],
kouyoku:[['聖光波','hado'],['十字の光','cross'],['光の雨','rain']],
zero:[['虚無波','bigball'],['無の檻','mines'],['断絶','cross']],
tomoe:[['月影波','hado'],['薙ぎ駆け','dashcut'],['月の輪','boomer']],
hongyu:[['鳳凰波','hado'],['鳳凰昇天','rising'],['百花火箭','gat']],
aisha:[['砂漠の息吹','hado'],['流砂走り','groundw'],['砂の壁','wall']],
bryn:[['雷槍波','hado'],['戦場駆け','dashcut'],['裁きの十字','cross']],
enma:[['獄炎波','bigball'],['溶岩走り','groundw'],['火の雨','rain']],
nereis:[['深海波','bigball'],['水泡の檻','mines'],['水鏡の輪','orbit']],
rose:[['気迫の拳圧','hado'],['拳圧連射','gat'],['昇天フック','rising']],
mateo:[['太鼓波','bigball'],['踊る風輪','orbit'],['跳ね上げ旋脚','rising']],
elsol:[['太陽波','hado'],['日輪返し','boomer'],['黄金の壁','wall']],
narin:[['虎咆波','hado'],['膝蹴り駆け','dashcut'],['天昇膝','rising']],
haneul:[['蒼天波','hado'],['蹴撃弾','gat'],['星の輪','orbit']],
jabari:[['獅子吼波','bigball'],['大地走り','groundw'],['大地の豪雨','rain']],
mirage:[['薔薇の波','hado'],['予告状の連射','gat'],['消えては斬る','dashcut']],
tsubaki:[['影花波','hado'],['椿の罠','mines'],['戻り手裏剣','boomer']]};
for(const k in MORE)CHARS[k].sp=CHARS[k].sp.slice(0,3).concat(MORE[k]);

// 女性の描き分け(骨格・顔・髪は fighter.js の fem で切り替える)
for(const k of['raika','hyoka','karen','seira','tomoe','hongyu','aisha','bryn','nereis','rose','narin','haneul','mirage','tsubaki','hibiki','karakuri']){const c=CHARS[k];c.fem=1;if(!c.idle)c.idle='iFem'}
CHARS.hibiki.hs_='bob';CHARS.rose.idle='iFem';CHARS.aisha.pants='tight';CHARS.nereis.iris='#1a8a9a';CHARS.nereis.eye=null;CHARS.hyoka.hair='#bfe4f8';CHARS.seira.hair='#7a5ad0';
