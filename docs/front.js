// ===== 正面向きの人物。勝利と敗北のポーズに使う =====
// 姿勢は [腰x,y, 首元x,y, 首の傾き, うつむき, 頭のずれx,y, 左ひじx,y,左手x,y, 右ひじ…, 左ひざx,y,左足x,y, 右ひざ…, 全体の回転]。左右は見る側から。上が+y
const FQ=(p,c,h,L,R,l,r,rot=0)=>[...p,...c,h[0]||0,h[1]||0,h[2]||0,h[3]||0,...L,...R,...l,...r,rot];
const mir=a=>[-a[0],a[1],-a[2],a[3]],sym=(p,c,h,L,l,rot)=>FQ([0,p],[0,c],h,L,mir(L),l,mir(l),rot);
const FP={
 stand:{q:sym(148,240,[0,0],[-56,194,-60,146],[-22,76,-26,0]),face:'smile'},
 guts:{q:FQ([0,138],[-4,230],[.06,-.3],[-66,192,-40,162],[66,250,50,322],[-36,74,-54,0],[36,76,54,0]),face:'shout'},
 banzai:{q:sym(146,238,[0,-.4],[-68,258,-62,330],[-28,76,-40,0]),face:'laugh'},
 cross:{q:FQ([0,146],[0,240],[-.05,.1],[-62,188,24,206],[62,188,-24,198],[-34,76,-46,0],[34,76,46,0]),face:'smirk',hR:'none',hL:'fist'},
 hips:{q:sym(146,238,[.05,0],[-82,192,-34,156],[-32,76,-42,0]),face:'smile'},
 peace:{q:FQ([6,146],[-2,238],[.14,0],[-78,190,-30,158],[70,216,46,280],[-22,76,-22,0],[34,78,50,0]),face:'wink',hR:'v'},
 point:{q:FQ([-4,140],[2,230],[-.06,0],[-80,186,-36,152],[62,196,40,214],[-38,74,-56,0],[36,76,48,0]),face:'grin',hR:'point'},
 thumb:{q:FQ([0,144],[0,236],[.07,0],[-80,190,-34,156],[60,186,42,220],[-30,76,-40,0],[30,76,40,0]),face:'grin',hR:'thumb'},
 pray:{q:sym(148,238,[0,.3],[-52,186,-7,206],[-16,76,-17,0]),face:'calm',hL:'palm',hR:'palm'},
 flex:{q:sym(136,228,[0,-.1],[-92,236,-60,290],[-44,72,-62,0]),face:'grin'},
 squat:{q:sym(84,174,[0,-.1],[-88,126,-72,86],[-78,78,-74,0]),face:'grin',lf:1,hL:'open',hR:'open'},
 shikoR:{q:FQ([-22,104],[-34,194],[-.14,0],[-96,150,-84,104],[42,150,40,116],[-64,72,-62,0],[74,128,126,104],0),face:'shout',lf:1,hL:'open',hR:'open'},
 shikoL:{q:FQ([22,104],[34,194],[.14,0],[-42,150,-40,116],[96,150,84,104],[-74,128,-126,104],[64,72,62,0],0),face:'shout',lf:1,hL:'open',hR:'open'},
 bow:{q:sym(146,206,[0,1,0,-26],[-54,164,-46,122],[-18,76,-20,0]),face:'calm',hl:1},
 curtsy:{q:FQ([0,140],[-8,226],[.16,.5],[-92,206,-128,190],[52,178,6,200],[-20,72,-10,0],[24,74,30,0]),face:'smile',hL:'open',hR:'open'},
 salute:{q:FQ([0,148],[0,241],[0,0],[-58,192,-60,144],[74,232,26,284],[-17,76,-18,0],[17,76,18,0]),face:'smile',hR:'open'},
 hero:{q:FQ([0,86],[-8,170],[.05,-.3],[-58,96,-58,12],[72,196,120,226],[-34,20,-34,6],[46,88,48,0]),face:'shout',lf:1},
 kneel:{q:FQ([0,86],[0,176],[0,.2],[-58,124,-40,62],[60,134,44,92],[-32,20,-32,6],[42,88,44,0]),face:'calm',lf:1},
 sitx:{q:sym(24,116,[0,0],[-66,80,-62,38],[-68,26,12,8]),face:'smile',lf:1,hL:'open',hR:'open'},
 med:{q:sym(24,118,[0,.2],[-52,76,-9,96],[-68,26,12,8]),face:'calm',lf:1,hL:'palm',hR:'palm'},
 sitcross:{q:FQ([0,24],[0,118],[0,-.1],[-62,68,24,84],[62,68,-24,76],[-68,26,12,8],[68,26,-12,8]),face:'laugh',lf:1,hR:'none'},
 throne:{q:FQ([0,96],[-6,188],[.16,0],[-74,140,-66,112],[66,140,34,192],[-30,92,-40,0],[40,98,-14,48]),face:'smirk',lf:1,hR:'fist',hL:'open'},
 seat:{q:FQ([0,90],[0,180],[0,-.1],[-70,136,-44,98],[70,136,46,98],[-44,90,-52,0],[44,90,52,0]),face:'grin',lf:1},
 star:{q:sym(150,240,[0,-.4],[-74,264,-108,318],[-52,104,-88,44]),face:'shout',hL:'open',hR:'open'},
 tuck:{q:sym(150,224,[0,.3],[-62,178,-34,156],[-32,160,-24,112]),face:'shout',lf:1},
 heart:{q:sym(148,240,[.08,-.2],[-66,290,-13,336],[-18,76,-20,0]),face:'laugh',hL:'palm',hR:'palm'},
 open:{q:sym(148,240,[0,-.2],[-88,226,-136,250],[-20,76,-24,0]),face:'calm',hL:'open',hR:'open'},
 kick:{q:FQ([-6,150],[-26,238],[-.2,-.1],[-86,206,-60,238],[34,206,14,232],[-12,76,-10,0],[42,214,30,306]),face:'shout',lf:1},
 kneeup:{q:FQ([-4,150],[-10,240],[-.1,0],[-60,206,-26,240],[48,216,22,250],[-14,76,-14,0],[34,196,34,130]),face:'shout',lf:1},
 plant:{q:FQ([0,146],[0,239],[-.05,-.1],[-80,190,-34,156],[70,206,76,184],[-30,76,-42,0],[30,76,42,0]),face:'smirk',w:[-Math.PI/2,'R']},
 raise:{q:FQ([0,140],[-4,231],[.08,-.4],[-70,190,-44,158],[60,262,64,330],[-36,74,-52,0],[36,76,52,0]),face:'shout',w:[-1.25,'R']},
 shoulder:{q:FQ([4,144],[-2,236],[.1,0],[-80,190,-34,156],[70,196,54,232],[-28,76,-36,0],[34,76,50,0]),face:'smirk',w:[-2.3,'R']},
 rock:{q:FQ([-6,132],[-14,222],[-.2,-.3],[-72,180,-44,152],[72,196,86,196],[-46,72,-70,0],[42,76,58,0]),face:'shout',w:[-.35,'L']},
 fanup:{q:FQ([6,146],[0,238],[.16,.1],[-86,214,-104,262],[50,190,22,232],[-16,76,-10,0],[30,76,36,0]),face:'wink',w:[-1.57,'R']},
 seal:{q:sym(146,236,[0,.2],[-54,184,-5,196],[-28,76,-38,0]),face:'calm',hL:'palm',hR:'v'},
 box1:{q:FQ([0,138],[6,228],[-.06,0],[-60,190,-30,230],[56,206,26,206],[-32,74,-46,0],[34,76,48,0]),face:'shout',hR:'point',fist:1},
 box2:{q:FQ([0,138],[-6,228],[.06,0],[-56,206,-26,206],[60,190,30,230],[-34,76,-48,0],[32,74,46,0]),face:'shout',hL:'point',fist:1},
 // 敗北
 fours:{q:sym(98,92,[0,1,0,-58],[-52,48,-46,8],[-30,12,-30,4]),face:'pain',hl:1,hL:'open',hR:'open'},
 pound:{q:FQ([0,98],[-4,96],[.08,1,0,-56],[-52,48,-46,8],[72,92,64,70],[-30,12,-30,4],[30,12,30,4]),face:'cry',hl:1,hL:'fist'},
 seiza:{q:FQ([-6,30],[-8,120],[.12,.9],[-62,74,-62,14],[46,82,44,42],[58,31,4,12],[72,17,16,7]),face:'sad',lf:1,hL:'open',hR:'open'},
 weep:{q:FQ([-6,30],[-8,116],[.05,.7],[-60,88,-20,146],[48,88,10,146],[58,31,4,12],[72,17,16,7]),face:'cry',lf:1,hL:'palm',hR:'palm'},
 deep:{q:sym(40,84,[0,1.2,0,-46],[-60,44,-34,8],[-30,16,-26,5]),face:'calm',hl:1,lf:1,nl:1,hL:'open',hR:'open'},
 lookup:{q:FQ([-6,30],[-8,122],[-.12,-1],[-62,76,-64,14],[48,92,10,98],[58,31,4,12],[72,17,16,7]),face:'sad',lf:1,hL:'open',hR:'open'},
 slump:{q:FQ([0,26],[-6,112],[.2,.9],[-64,74,-56,18],[54,84,40,60],[-46,40,-66,4],[36,72,44,0]),face:'down',lf:1,hL:'open',hR:'open'},
 bawl:{q:sym(26,114,[0,-.8],[-66,84,-70,30],[-44,30,-66,6]),face:'cryout',lf:1},
 weepm:{q:FQ([0,86],[0,172],[0,.7],[-56,144,-14,202],[56,144,14,202],[-32,20,-32,6],[42,88,44,0]),face:'cry',lf:1,hL:'palm',hR:'palm'},
 lookm:{q:FQ([0,86],[0,176],[-.1,-1],[-58,124,-52,66],[58,124,56,72],[-32,20,-32,6],[42,88,44,0]),face:'smile',lf:1,hL:'open',hR:'open'},
 head:{q:FQ([0,86],[0,172],[0,.5],[-74,180,-28,204],[74,180,28,204],[-32,20,-32,6],[42,88,44,0]),face:'pain',lf:1,hL:'open',hR:'open'},
 stick:{q:FQ([0,84],[-6,166],[-.1,.9],[-56,108,-36,60],[66,132,62,108],[-32,20,-32,6],[42,86,44,0]),face:'down',lf:1,w:[1.57,'R',1]},
 brow:{q:FQ([0,24],[0,110],[.1,.8],[-66,74,-62,36],[62,84,18,150],[-68,26,12,8],[68,26,-12,8]),face:'pain',lf:1,hL:'open',hR:'palm'},
 limp:{q:FQ([0,30],[10,114],[.6,.4],[-50,66,-62,12],[62,62,66,10],[-46,34,-74,6],[44,34,70,5]),face:'cold',lf:1,hL:'open',hR:'open'},
 off:{q:sym(140,214,[0,1,0,-16],[-58,166,-56,112],[-26,70,-30,0]),face:'down',hl:1,hL:'open',hR:'open'},
 chest:{q:FQ([0,86],[0,174],[.1,.5],[-60,120,-46,60],[54,130,8,146],[-32,20,-32,6],[42,88,44,0]),face:'sad',lf:1,hL:'open',hR:'open'},
 chair:{q:FQ([0,72],[0,156],[0,1],[-60,108,-42,72],[60,108,42,72],[-58,74,-66,0],[58,74,66,0]),face:'down',lf:1},
 laughsit:{q:FQ([0,26],[-10,112],[-.12,-.7],[-70,72,-78,10],[50,84,20,108],[-46,44,-66,4],[36,72,44,0]),face:'laugh',lf:1,hL:'open',hR:'open'}
};
function frontBody(g,f,alpha,tint){const L=f.look,k=L.k||1,w=L.b||1,fm=L.fem,fr=f.fr,v=fr.v,M=fr.m,ph=f.ph,H=f.dir;
 const an=fr.an?.(ph,v)||v,[px,py,cx,cy,tilt,nod,hx,hy]=an,A=[an.slice(8,12),an.slice(12,16)],G=[an.slice(16,20),an.slice(20,24)],rot=an[24];
 const S=(fm?27:35)*w**.85,hp=(fm?16:15)*w**.7,sh=S-35,aw=(fm?.68:1)*w,Fl=f.flash>.45,C=c=>tint||(Fl?'#ffffff':c),dk=c=>mix(c,'#16060f',.45);
 g.save();g.globalAlpha=alpha*(fr.al??1);if(tint)g.globalCompositeOperation='lighter';g.scale(k*(fr.tn??1),k);if(rot){g.translate(0,-150);g.rotate(rot);g.translate(0,150)}g.lineJoin=g.lineCap='round';
 const line=(q,l=7)=>{if(tint)return;g.strokeStyle=Fl?'#ffd9a0':INK;g.lineWidth=l*.6;g.stroke(q)},fill=(q,c)=>{g.fillStyle=c;g.fill(q)};
 const poly=a=>{const q=new Path2D();a.forEach((p,i)=>i?(p.length>4?q.bezierCurveTo(...p):p.length>2?q.quadraticCurveTo(...p):q.lineTo(...p)):q.moveTo(...p));q.closePath();return q};
 const soft=(q,x,y,r,c,a,sy=1,ro=0)=>{if(tint||Fl)return;g.save();g.clip(q);g.translate(x,y);g.rotate(ro);g.scale(1,sy);g.globalAlpha=alpha*a;g.drawImage(blob(c),-r,-r,r*2,r*2);g.restore()};
 const seg=(x1,y1,x2,y2,r1,rm,r2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,nx=-uy,ny=ux,mx=x1+dx*.38,my=y1+dy*.38,a=Math.atan2(uy,ux),q=new Path2D();q.moveTo(x1+nx*r1,y1+ny*r1);q.quadraticCurveTo(mx+nx*rm*1.18,my+ny*rm*1.18,x2+nx*r2,y2+ny*r2);q.arc(x2,y2,r2,a+Math.PI/2,a-Math.PI/2,true);q.quadraticCurveTo(mx-nx*rm*1.18,my-ny*rm*1.18,x1-nx*r1,y1-ny*r1);q.arc(x1,y1,r1,a-Math.PI/2,a+Math.PI/2,true);q.closePath();return{q,x1,y1,x2,y2,nx,ny,r:Math.max(r1,rm)}};
 const shade=(s,c)=>{if(tint||Fl)return C(c);const d=(s.nx*-.6+s.ny*-.8)>0?1:-1,mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2,r=s.r,z=g.createLinearGradient(mx+s.nx*r*d,my+s.ny*r*d,mx-s.nx*r*d,my-s.ny*r*d);[[0,mix(c,'#2a1018',.15)],[.16,mix(c,'#fff2dc',.4)],[.4,c],[.66,mix(c,'#2a0c18',.28)],[.88,mix(c,'#16060f',.55)],[1,mix(c,STAGE.glow,.5)]].forEach(([o,q])=>z.addColorStop(o,q));return z};
 const wv=(o,m=1)=>Math.sin(ph*6+o)*7*m,X=(p,s,m=1)=>p+s*sh*m;
 // --- 背中側 ---
 if(L.wings){const op=M.wing??1;for(const s of[-1,1]){g.save();g.translate(cx,-cy+14);g.scale(s,1);g.rotate(-.5*op+.35+Math.sin(ph*3)*.05);for(let i=0;i<7;i++){const q=new Path2D(),l=170-i*15,y=i*14;q.moveTo(0,y*.4);q.bezierCurveTo(l*.4,-46+y*.5,l*.9,-62+y*1.3,l,-34+y*1.8);q.bezierCurveTo(l*.7,y*1.3,l*.3,y*1.1+8,0,y*.4+12);q.closePath();line(q,5);fill(q,C(i%2?L.wings:mix(L.wings,'#ffe6b0',.4)))}g.restore()}}
 if(L.vane)vaneBack(g,L,cx,-cy+6,ph,tint,f);
 if(L.score)scoreBack(g,L,cx,-cy+10,ph,tint);
 if(L.seven)xback(g,L,cx,-cy+10,ph,tint);
 if(L.ring2&&!tint){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=L.glow;g.lineWidth=5;for(const [r,a] of[[92,ph*1.6],[110,-ph*1.2]]){g.beginPath();g.ellipse(cx,-cy+10,r,r,0,a,a+4.4);g.stroke()}g.restore()}
 const low=py<70?1:0;
 if(L.cape){const o=wv(0),b=low?-2:-Math.max(6,py*.12),W=low?120:86,q=poly([[cx-S-4,-cy+2],[cx-S-30+o*.4,-(cy+py)/2,px-W+o,b],[px-W*.5+o,b-12],[px-W*.2+o*.6,b+2],[px+W*.2+o*.6,b-12],[px+W*.5+o,b+2],[px+W+o,b-6],[cx+S+30+o*.4,-(cy+py)/2,cx+S+4,-cy+2]]);line(q);fill(q,C(mix(L.cape,'#000000',.12)));if(!tint&&!Fl){g.strokeStyle=mix(L.cape,'#000000',.5);g.lineWidth=4;for(const u of[-.6,-.2,.25,.65]){g.beginPath();g.moveTo(cx+S*u,-cy+20);g.quadraticCurveTo(px+W*u*.8,-(cy+py)/2,px+W*u+o,b-10);g.stroke()}}}
 if(L.tail)for(const [s,l] of[[-1,96],[1,74]]){const o=wv(s*2),q=poly([[cx+s*10,-cy-6],[cx+s*(l*.5),-cy-26+o,cx+s*l,-cy+14+o],[cx+s*(l-6),-cy+34+o],[cx+s*(l*.5),-cy+4+o,cx+s*8,-cy+12]]);line(q,6);fill(q,C(s>0?L.tail:mix(L.tail,'#1a0614',.3)))}
 const HX=cx+hx,HY=-(cy+35+hy),hs=(L.hs||1)*.92;
 const head=fn=>{g.save();g.translate(HX,HY);g.rotate(tilt);g.scale(hs,hs);fn();g.restore()};
 head(()=>frontHairBack(g,L,C,tint,Fl,line,fill,poly,wv,fm,low));
 // --- 武器 ---
 const weapon=()=>{const W=L.weapon,wp=fr.w||M.w;if(!W||!wp)return;const h=A[wp[1]==='L'?0:1],s=wp[1]==='L'?-1:1,x=X(h[2],s,.6),y=-h[3],a=wp[0];g.save();if(wp[2]){g.translate(x,-6);g.rotate(-1.57+.1)}else{g.translate(x,y);g.rotate(a)}const q=(u,v)=>[u,v],stk=wp[2];let z;
   if(W==='naginata'||W==='spear'||W==='staff'){const l0=stk?0:W==='staff'?-120:-150,l1=stk?W==='staff'?210:230:W==='staff'?130:150;z=poly([q(l0,-4.5),q(l1,-4.5),q(l1,4.5),q(l0,4.5)]);line(z,6);fill(z,C(W==='spear'?'#d8a840':W==='staff'?'#b8742a':'#5a1a20'));if(W==='staff')for(const e of[l0,l1-26]){z=poly([q(e,-7),q(e+26,-7),q(e+26,7),q(e,7)]);line(z,5);fill(z,C(L.trim))}else{z=W==='spear'?poly([q(l1-4,-9),q(l1+20,-15),q(l1+76,0),q(l1+20,15),q(l1-4,9)]):poly([q(l1-4,-5),q(l1+30,-9),[l1+66,-22,l1+82,-42],[l1+70,-2,l1+30,8]]);line(z,6);fill(z,C(L.steel||'#dce8f0'))}}
   else if(W==='guitar'){z=poly([q(-10,-5),q(116,-4),q(116,4),q(-10,5)]);line(z,5);fill(z,C('#3a2418'));z=poly([q(112,-12),q(138,-9),q(138,9),q(112,12)]);line(z,5);fill(z,C(L.trim));z=poly([q(4,-26),q(-34,-44),[-92,-38,-88,-6],q(-108,22),q(-64,22),q(-48,42),q(2,26)]);line(z);fill(z,C(L.trim));if(!tint&&!Fl){g.fillStyle='#101018';g.fillRect(-46,-10,26,20);g.strokeStyle='#fff';g.lineWidth=1.6;for(const u of[-2,1.5]){g.beginPath();g.moveTo(-60,u);g.lineTo(128,u);g.stroke()}}}
   else if(W==='hammer'){hammer(q,poly,line,fill,C,!tint&&!Fl)}
   else if(W==='spatula'){spatula(q,poly,line,fill,C,!tint&&!Fl)}
   else if(W==='baton'){z=poly([q(-16,-7),q(14,-4),q(118,-1.8),q(118,1.8),q(14,4),q(-16,7)]);line(z,5);fill(z,C('#fffdf0'));fill(poly([q(-16,-7),q(12,-4),q(12,4),q(-16,7)]),C(L.trim))}
   else if(W==='fan'){for(let i=0;i<7;i++){g.save();g.rotate(-.9+i*.3);z=poly([q(6,-2),q(78,-12),q(86,0),q(78,12),q(6,2)]);line(z,4);fill(z,C(i%2?L.trim:'#fff2dc'));g.restore()}}
   else{const l=W==='blade'?100:W==='katana'?172:142;if(stk){z=poly([q(-2,-6),q(l*.8,-6),q(l*.8,6),q(-2,3)]);line(z,6);fill(z,C(L.steel||'#dce8f0'));z=poly([q(l*.8,-15),q(l*.8+7,-15),q(l*.8+7,15),q(l*.8,15)]);line(z,5);fill(z,C(L.trim));z=poly([q(l*.8+7,-5),q(l*.8+40,-5),q(l*.8+40,5),q(l*.8+7,5)]);line(z,5);fill(z,C('#2a1420'))}else{z=poly([q(12,-5),[l*.6,-14,l,-18],[l*.6,4,12,6]]);line(z,6);fill(z,C(L.steel||'#dce8f0'));z=poly([q(8,-13),q(14,-13),q(14,13),q(8,13)]);line(z,5);fill(z,C(L.trim))}}g.restore()};
 // --- 脚 ---
 const legs=()=>{if(M.nl)return;for(const i of[0,1]){const s=i?1:-1,[kx,ky,fx,fy]=G[i],wd=L.pants==='wide',hX=px+s*hp,kX=kx+s*(w-1)*8,fX=fx+s*(w-1)*8,th=fm?seg(hX,-py+4,kX,-ky,23*w,22*w,13*w):seg(hX,-py+4,kX,-ky,24*w,24*w,16*w),cf=wd?.84:1,sg=seg(kX,-ky,lerp(kX,fX,cf),-lerp(ky,fy,cf),(fm?12:15)*w,wd?21*w:(fm?13:16)*w,wd?17*w:(fm?7:9)*w),z=fm?.8:1,ft=poly([[fX-11*z,-fy-14*z],[fX-19*z,-fy-2,fX-17*z,-fy+8],[fX+17*z,-fy+8],[fX+19*z,-fy-2,fX+11*z,-fy-14*z]]);
   line(ft);fill(ft,C(L.boot));soft(ft,fX-4,-fy-8,13,'#fff0d8',.45,.6);line(sg.q);line(th.q);fill(sg.q,shade(sg,L.pants==='bare'?L.skin:L.pant));fill(th.q,shade(th,L.pant));soft(th.q,kX,-ky,16*w,'#1c0610',.35);soft(sg.q,kX-3,-ky+4,11*w,'#fff0d8',.4);
   if(!tint&&!Fl){g.strokeStyle=L.trim;g.lineWidth=5;for(let n=0;n<(wd?1:3);n++){const u=(wd?.8:.9)-n*.13,x=lerp(kX,fX,u),y=-lerp(ky,fy,u),r=(wd?16:(fm?7:9)+n*1.4)*w;g.beginPath();g.moveTo(x+sg.nx*r,y+sg.ny*r);g.lineTo(x-sg.nx*r,y-sg.ny*r);g.stroke()}}}};
 // --- 胴 ---
 const torso=()=>{const y0=-cy,y1=-py,ym=lerp(y0,y1,.62),mx=lerp(cx,px,.62),q=fm?poly([[cx-11,y0-10],[cx-S*.8,y0-7,cx-S-1,y0+5],[cx-S*1.12,lerp(y0,y1,.3),mx-14.5*w,ym],[px-16*w,lerp(y0,y1,.8),px-25*w,y1+9],[px+25*w,y1+9],[px+16*w,lerp(y0,y1,.8),mx+14.5*w,ym],[cx+S*1.12,lerp(y0,y1,.3),cx+S+1,y0+5],[cx+S*.8,y0-7,cx+11,y0-10]]):poly([[cx-14,y0-12],[cx-S*.8,y0-10,cx-S-5,y0+5],[cx-S*1.05,lerp(y0,y1,.4),mx-22*w,ym],[px-22*w,y1+10],[px+22*w,y1+10],[mx+22*w,ym],[cx+S*1.05,lerp(y0,y1,.4),cx+S+5,y0+5],[cx+S*.8,y0-10,cx+14,y0-12]]);
   line(q);let z=C(L.top);if(!tint&&!Fl){z=g.createLinearGradient(cx-S,0,cx+S,0);z.addColorStop(0,mix(L.top,'#fff0cf',.3));z.addColorStop(.3,L.top);z.addColorStop(.7,mix(L.top,'#240620',.2));z.addColorStop(1,mix(L.top,'#240620',.55))}fill(q,z);
   if(!tint&&!Fl){g.save();g.clip(q);const d=y1-y0,Y=u=>y0+d*u,Z=u=>lerp(cx,px,u);
    if(L.chest==='bare'){g.strokeStyle=mix(L.top,'#3a0818',.55);g.lineWidth=3.4;g.beginPath();for(const s of[-1,1]){g.moveTo(cx,Y(.36));g.quadraticCurveTo(cx+s*18*w,Y(.48),cx+s*S*.9,Y(.28))}g.moveTo(cx,Y(.06));g.lineTo(Z(.9),Y(.95));for(const u of[.54,.68,.82]){g.moveTo(Z(u)-13*w,Y(u));g.quadraticCurveTo(Z(u),Y(u)+5,Z(u)+13*w,Y(u))}g.stroke();for(const s of[-1,1])soft(q,cx+s*17*w,Y(.2),21*w,'#fff0d8',.42,.7);for(const u of[.6,.75])for(const s of[-1,1])soft(q,Z(u)+s*7*w,Y(u),9*w,'#fff0d8',.35,.6);g.strokeStyle=L.trim;g.lineWidth=9;g.beginPath();g.moveTo(cx-S,Y(0));g.lineTo(px+22*w,Y(.95));g.stroke()}
    else if(L.chest==='gi'){const vw=(fm?10:15)*w,vy=fm?.26:.56;fill(poly([[cx-vw,y0-14],[cx+vw,y0-14],[cx+1,Y(vy)]]),L.skin);g.strokeStyle=L.trim;g.lineWidth=fm?6:7;g.beginPath();g.moveTo(cx+vw+1,y0-14);g.lineTo(cx-6*w,Y(vy+.14));g.moveTo(cx-vw-1,y0-14);g.lineTo(px+14*w,Y(.95));g.stroke()}
    else if(L.chest==='armor'){fill(poly([[cx-S*.86,y0-6],[cx+S*.86,y0-6],[cx+S*.8,Y(.34)],[cx,Y(.56)],[cx-S*.8,Y(.34)]]),mix(L.trim,'#1a0614',.08));fill(poly([[cx-S*.68,y0-2],[cx,y0-2],[cx,Y(.44)],[cx-S*.62,Y(.28)]]),mix(L.trim,'#ffffff',.4));g.fillStyle=L.glow;g.beginPath();g.arc(cx,Y(.24),9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx-1,Y(.24)-1,4,0,7);g.fill();g.strokeStyle=mix(L.trim,'#1a0614',.3);g.lineWidth=6;for(const u of[.64,.77,.9]){g.beginPath();g.moveTo(Z(u)-22*w,Y(u)-3);g.lineTo(Z(u),Y(u)+4);g.lineTo(Z(u)+22*w,Y(u)-3);g.stroke()}}
    else{g.strokeStyle=L.trim;g.lineWidth=6;g.beginPath();g.moveTo(cx,y0-10);g.lineTo(px,y1);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(cx-S*.55,y0-8);g.quadraticCurveTo(cx,y0+6,cx+S*.55,y0-8);g.stroke()}
    if(L.frog)frogFront(g,L,cx,Y,Z,w,S);if(L.num)shirtNo(g,L,cx,Y(.42),1);if(L.bod)bodFront(g,L,cx,Y,w);if(L.gris)grisFront(g,L,cx,Y(.4),w);
    if(fm)for(const s of[-1,1]){soft(q,cx+s*S*.42,Y(.24),15*w,'#fff0d8',.3,.8);soft(q,cx+s*S*.42,Y(.43),14*w,'#1c0610',.26,.4)}soft(q,cx,y0+4,26,'#1c0610',.4,.5);g.restore()}
   const bw=(fm?24:23)*w,bq=poly([[px-bw,y1-10],[px+bw,y1-10],[px+bw,y1+7],[px-bw,y1+7]]);
   if(L.skirt){const o=wv(1,.6),a=G[0],b=G[1],yb=Math.min(-4,-Math.min(a[1],b[1])+10),q=poly([[px-bw,y1-4],[px+bw,y1-4],[Math.max(px+bw+8,b[0]+22*w)+o*.3,-b[1]+16+o],[px+12+o,yb+(low?4:26)],[px-10+o,yb+(low?0:12)],[Math.min(px-bw-8,a[0]-22*w)+o*.3,-a[1]+16-o]]);if(!M.lf){line(q);fill(q,C(L.skirt));if(!tint&&!Fl){g.strokeStyle=L.trim;g.lineWidth=4;g.beginPath();g.moveTo(px+12+o,yb+(low?1:23));g.lineTo(px-10+o,yb+(low?-3:9));g.stroke();soft(q,px+18,-(py*.7),30,'#1c0610',.3)}}}
   if(L.skirt&&M.lf&&!M.nl){const q=poly([[px-bw,y1-4],[px+bw,y1-4],[px+bw+9*w,Math.min(0,y1+30)],[px,Math.min(3,y1+46)],[px-bw-9*w,Math.min(0,y1+30)]]);line(q);fill(q,C(L.skirt))}
   line(bq,5);fill(bq,C(L.belt||L.trim));const kn=poly([[px-8,y1-13],[px+8,y1-13],[px+8,y1+10],[px-8,y1+10]]);line(kn,4);fill(kn,C(mix(L.belt||L.trim,'#fff0cf',.3)));
   if(L.belt)for(const s of[-1,1]){const o=wv(s,.5),q=poly([[px+s*2,y1+6],[px+s*14+o*.4,y1+44+(s>0?6:0)],[px+s*3+o*.4,y1+48],[px-s*3,y1+8]]);line(q,4);fill(q,C(L.belt))}};
 const neck=()=>{const n=seg(cx,-cy-2,HX,HY+14,(fm?9:13)*w**.6,(fm?8.5:12)*w**.6,(fm?9:12)*w**.6);line(n.q);fill(n.q,C(mix(L.skin,'#3a0818',.26)));if(L.tail){const q=poly([[cx-19,-cy-14],[cx,-cy-4,cx+19,-cy-14],[cx+21,-cy+2],[cx,-cy+14,cx-21,-cy+2]]);line(q,5);fill(q,C(L.tail))}};
 const face=()=>head(()=>frontHead(g,f,L,C,tint,Fl,line,fill,poly,wv,fm,nod,fr.face||M.face,ph,alpha));
 // --- 腕 ---
 const arm=i=>{const s=i?1:-1,[ex,ey,ax,ay]=A[i],sx=cx+s*S,sy=-cy+8,EX=X(ex,s),EY=-ey,AX=X(ax,s,.6),AY=-ay,u=seg(sx,sy,EX,EY,(fm?16:19)*aw,(fm?14.5:18)*aw,12*aw),r=seg(EX,EY,AX,AY,12*aw,(fm?13:16)*aw,(fm?8.5:10)*aw),t=M[i?'hR':'hL']||'fist';line(u.q);line(r.q);fill(u.q,shade(u,L.sleeve||L.skin));fill(r.q,shade(r,L.guard||L.skin));soft(u.q,sx-3,sy-4,17*w,'#fff0d8',.4);
   if(!tint&&!Fl){if(L.wrap){g.strokeStyle=L.wrap;g.lineWidth=5;for(const q of[.45,.6,.75]){const x=lerp(EX,AX,q),y=lerp(EY,AY,q),R0=(15-q*5)*aw;g.beginPath();g.moveTo(x+r.nx*R0,y+r.ny*R0);g.lineTo(x-r.nx*R0,y-r.ny*R0+3);g.stroke()}}if(L.tat){g.strokeStyle=L.tat;g.lineWidth=5;g.beginPath();[.2,.38,.54,.74].forEach((q,n)=>g.lineTo(lerp(sx,EX,q)+u.nx*(n%2?-7:7),lerp(sy,EY,q)+u.ny*(n%2?-7:7)));g.stroke()}}
   if(L.sstar)shStar(g,L,sx+s*2,sy-1,s,w,line,fill,C,tint||Fl);if(L.epau&&!tint&&!Fl)epau(g,L,sx+s*2,sy-10,s,w,line,fill);
   if(L.pad){const q=new Path2D();q.ellipse(sx+s*3,sy-8,(fm?20:27)*w,(fm?15:20)*w,s*.2,Math.PI,0);q.quadraticCurveTo(sx+s*20*w,sy+12,sx,sy+10);q.closePath();line(q);fill(q,C(L.trim));soft(q,sx-6,sy-16,20*w,'#ffffff',.6);if(L.spike)for(const o of[-12,2,16]){const z=poly([[sx+o-7,sy-20],[sx+o+s*4,sy-46],[sx+o+8,sy-20]]);line(z,5);fill(z,C(mix(L.trim,'#ffffff',.3)))}}
   if(t!=='none')hand(AX,AY,Math.atan2(AY-EY,AX-EX),t,s)};
 const hand=(x,y,a,t,s)=>{const R0=(L.fist||17)*w**.5*(fm&&(L.fist||0)<20?.8:1),c=C(L.glove),bx=(L.fist||0)>=22&&fm;g.save();g.translate(x,y);let z=1;if(t==='point'){z=1.7}g.scale(z,z);const ln=(...p)=>{if(tint||Fl)return;g.strokeStyle=dk(L.glove);g.lineWidth=2.2;g.beginPath();p.forEach(([a,b,c,d])=>{g.moveTo(a,b);g.lineTo(c,d)});g.stroke()};
   if(bx)t=t==='point'?'point':'fist';
   if(t==='open'||t==='palm'){g.rotate(t==='palm'?-Math.PI/2+s*-.12:a);const q=poly([[-6,-R0*.6],[R0*.5,-R0*.8],[R0*.6,-R0*.2],[R0*.5,R0*.75],[-6,R0*.6]]);for(let i=0;i<4;i++){const u=seg(R0*.3,(i-1.5)*R0*.42,R0*(1.5-Math.abs(i-1.4)*.14),(i-1.5)*R0*.5,R0*.22,R0*.22,R0*.18);line(u.q,4);fill(u.q,c)}const th=seg(0,-R0*.5*s,R0*.7,-R0*1.05*s,R0*.24,R0*.24,R0*.18);line(th.q,4);fill(th.q,c);line(q,5);fill(q,c)}
   else{if(t==='v')for(const o of[-.28,.28]){g.save();g.rotate(o);const u=seg(0,-R0*.4,0,-R0*1.9,R0*.26,R0*.26,R0*.22);line(u.q,4);fill(u.q,c);g.restore()}if(t==='thumb'){const u=seg(-s*2,-R0*.4,-s*2,-R0*1.5,R0*.32,R0*.3,R0*.28);line(u.q,4);fill(u.q,c)}
    const q=new Path2D();q.roundRect(-R0*.92,-R0*.85,R0*1.84,R0*1.75,R0*.5);line(q,6);fill(q,c);soft(q,-R0*.3,-R0*.4,R0*.9,'#fff0d8',.5);if(!bx)ln([-R0*.45,-R0*.5,-R0*.45,R0*.2],[0,-R0*.55,0,R0*.2],[R0*.45,-R0*.5,R0*.45,R0*.2]);if(t==='point'&&!M.fist){const u=new Path2D();u.ellipse(-s*R0*.3,-R0*.1,R0*.42,R0*.46,0,0,7);line(u,4);fill(u,c);soft(u,-s*R0*.4,-R0*.25,R0*.4,'#fff0d8',.6)}if(bx){g.strokeStyle='#fff2dc';if(!tint){g.lineWidth=4;g.beginPath();g.moveTo(-R0*.7,R0*.7);g.lineTo(R0*.7,R0*.7);g.stroke()}}}
   g.restore()};
 if(fr.seat&&!tint)seatOf(g,fr.seat,L,line,fill,poly);
 if(!M.lf)legs();
 if(M.lf&&low)torso();else if(M.lf){torso();}else torso();
 if(M.lf)legs();
 const wL=(fr.w||M.w)?.[1]==='L';
 if(M.hl){neck();arm(0);weapon();arm(1);face()}else{neck();face();arm(0);if(wL){weapon();arm(0)}else weapon();arm(1)}
 g.restore()}
// 頭のうしろ側の髪
function frontHairBack(g,L,C,tint,Fl,line,fill,poly,wv,fm,low){const h=C(mix(L.hair,'#14020e',.28)),o=wv(1,.5),t=L.hs_;let q;
 if(t==='long'){const e=low?96:128;q=poly([[-22,-40],[-54,-20,-46,40,-56+o,e],[-34+o,e-14],[-18+o*.5,e+6],[0,40,18+o*.5,e+6],[34+o,e-14],[56+o,e],[46,40,54,-20,22,-40]]);line(q);fill(q,h)}
 else if(t==='pony'){q=poly([[8,-44],[58,-58,66+o,10,52+o*1.4,66],[40+o,36,34,-10,10,-22]]);line(q);fill(q,h)}
 else if(t==='bob'||t==='swept'&&fm){q=poly([[-20,-44],[-50,-34,-42,20,-34+o*.3,38],[34+o*.3,38],[42,20,50,-34,20,-44]]);line(q);fill(q,h)}
 else if(t==='bun')for(const s of[-1,1]){q=new Path2D();q.ellipse(s*25,-41,16,15,0,0,7);line(q,5);fill(q,C(L.hair));if(!tint&&!Fl){g.strokeStyle=h;g.lineWidth=2;g.beginPath();g.arc(s*25,-41,9,.4,3.6);g.stroke()}}
 else if(t==='mane'){q=poly([[0,-58],[-24,-60],[-34,-40],[-58,-38],[-48,-14],[-68+o*.3,-2],[-48,12],[-62+o*.4,36],[-34,34],[-20,48],[20,48],[34,34],[62+o*.4,36],[48,12],[68+o*.3,-2],[48,-14],[58,-38],[34,-40],[24,-60]]);line(q);fill(q,h)}
 if(L.feather)for(const [s,c] of[[-1,L.feather],[1,'#fff2dc']]){q=poly([[-16+s*3,-30],[-40+s*8,-70,-56+s*14+o,-92],[-22+s*10,-74,-8+s*4,-34]]);line(q,5);fill(q,C(c))}}
function frontHead(g,f,L,C,tint,Fl,line,fill,poly,wv,fm,n,ex,ph,al){const sk=L.skin,pl=!tint&&!Fl,Y=n*7,hc=C(L.hair),hd=C(mix(L.hair,'#14020e',.5)),hl=C(mix(L.hair,'#fff0cf',.45)),St=(c,w)=>{g.strokeStyle=c;g.lineWidth=w};
 const soft=(q,x,y,r,c,a,sy=1)=>{if(!pl)return;g.save();g.clip(q);g.translate(x,y);g.scale(1,sy);g.globalAlpha=al*a;g.drawImage(blob(c),-r,-r,r*2,r*2);g.restore()};
 for(const s of[-1,1]){const e=new Path2D();e.ellipse(s*(fm?22:25),2+Y*.5,5,8,0,0,7);line(e,5);fill(e,C(mix(sk,'#7a2838',.15)));if(L.ring&&pl){St(L.trim,2.4);g.beginPath();g.arc(s*(fm?22:25),15+Y*.5,4.4,0,7);g.stroke()}}
 const F=fm?poly([[-23,-14],[-23,-39,23,-39,23,-14],[23,2,17,13],[9,26,0,28],[-9,26,-17,13],[-23,2,-23,-14]]):poly([[-25,-14],[-25,-41,25,-41,25,-14],[25,6],[21,23,10,29],[0,33,-10,29],[-21,23,-25,6]]);line(F,6);fill(F,C(sk));
 if(pl){soft(F,20,4,22,'#5a1428',.4,1.6);soft(F,0,30,20,'#5a1428',.32,.6);soft(F,-8,-20,24,'#fff6e8',.55,.6);if(fm)for(const s of[-1,1])soft(F,s*13,9+Y,9,'#ff6a70',.4,.6);
  if(L.mask){g.save();g.clip(F);g.fillStyle=L.mask;g.beginPath();g.moveTo(-30,5+Y);g.quadraticCurveTo(0,10+Y,30,5+Y);g.lineTo(30,40);g.lineTo(-30,40);g.fill();g.fillStyle=mix(L.mask,'#ffffff',.22);g.beginPath();g.moveTo(-24,7+Y);g.lineTo(0,9+Y);g.lineTo(-8,28);g.fill();g.restore()}
  const lash=fm?'#1c0a14':INK,iris=(fm&&L.eye)||L.iris||'#8a4a1a',cl=['calm','laugh','cry','cryout','pain'].includes(ex)||!L.eye&&ph%3.6<.1&&ex!=='down';
  if(L.visor){fill(poly([[-25,-13+Y],[25,-13+Y],[22,2+Y],[-22,2+Y]]),INK);const o=ex==='down'?(ph*5%1<.3?.6:.15):1;g.save();g.globalAlpha=al*o;fill(poly([[-19,-9+Y],[19,-9+Y],[17,-3+Y],[-17,-3+Y]]),L.glow);g.fillStyle='#fff';g.fillRect(-6+Math.sin(ph*3)*9,-8+Y,9,3);g.restore()}
  else if(L.skull){g.fillStyle=INK;for(const s of[-1,1]){g.beginPath();g.ellipse(s*10,-3+Y,8,9,0,0,7);g.fill();g.fillStyle=L.glow;g.beginPath();g.arc(s*10,-3+Y,ex==='down'?2:4,0,7);g.fill();g.fillStyle=INK}fill(poly([[-3,8+Y],[3,8+Y],[0,1+Y]]),INK);St(INK,2.4);g.beginPath();g.moveTo(-14,17+Y);g.lineTo(14,17+Y);for(let i=-2;i<3;i++){g.moveTo(i*5,13+Y);g.lineTo(i*5,21+Y)}g.stroke()}
  else for(const s of[-1,1]){g.save();g.translate(s*10.4,-3+Y);g.scale(s,1);const wk=ex==='wink'&&s>0;
   if(cl||wk){St(lash,3);g.beginPath();if(ex==='pain'||ex==='cryout'&&0){g.moveTo(7,-6);g.lineTo(-5,0);g.lineTo(7,5)}else if(ex==='laugh'||wk){g.moveTo(-7,3);g.quadraticCurveTo(0,-7,8,3)}else{g.moveTo(-7,-1);g.quadraticCurveTo(0,6,8,-1)}g.stroke();if(fm&&ex!=='pain'){g.lineWidth=2;g.beginPath();g.moveTo(8,ex==='laugh'||wk?2:-1);g.lineTo(12,ex==='laugh'||wk?4:1);g.stroke()}}
   else if(fm){const half=ex==='sad'||ex==='cold'||ex==='smirk',w=poly([[-7,2],[-3,half?-5:-8.5,8,-3.5],[9.5,3.5,3,6.2],[-4,7,-7,2]]);fill(w,'#fff');g.save();g.clip(w);const G=g.createLinearGradient(0,-7,0,7);G.addColorStop(0,mix(iris,'#12040c',.6));G.addColorStop(.55,iris);G.addColorStop(1,mix(iris,'#ffffff',.5));g.fillStyle=G;g.beginPath();g.ellipse(.6,-.4,5.2,6.4,0,0,7);g.fill();g.fillStyle='#12040c';g.beginPath();g.ellipse(.6,-.4,2.3,3.2,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-s*1.6+.4,-2.8,1.9,2.2,0,0,7);g.fill();g.restore();St(lash,3);g.beginPath();g.moveTo(-7.5,1);g.quadraticCurveTo(-2,half?-6.5:-9.6,9,-3.6);g.stroke();g.lineWidth=2.1;g.beginPath();g.moveTo(8,-3.6);g.lineTo(12.5,-7);g.moveTo(5.6,-6);g.lineTo(8.6,-10);g.stroke()}
   else{const e=poly([[-7,1],[8,-4],[7,5],[-5,6]]);fill(e,L.eye||'#fff');if(!L.eye){g.save();g.clip(e);g.fillStyle=iris;g.beginPath();g.arc(.6,1,4.4,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(.6,1,2.2,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-1.6,-1.6,2.3,2.3);g.restore()}St(INK,3);g.beginPath();g.moveTo(-8,1);g.lineTo(9,-4.6);g.stroke()}
   const sad=['sad','cry','cryout'].includes(ex),up=['laugh','smile','calm','wink'].includes(ex);St(mix(L.brow||L.hair,'#1a0610',.35),fm?2.6:5);g.beginPath();if(sad){g.moveTo(-8,-15);g.quadraticCurveTo(1,-14,9,-9)}else if(up){g.moveTo(-8,-12.5);g.quadraticCurveTo(1,-17,9,-11.5)}else{g.moveTo(-8,fm?-9:-8);g.quadraticCurveTo(0,fm?-14:-13,10,-14.5)}g.stroke();g.restore()}
  if(L.scar){St('#b8323a',3);g.beginPath();g.moveTo(6,-18+Y);g.lineTo(15,11+Y);g.stroke()}
  if(L.mark){if(fm){g.fillStyle=L.mark;g.beginPath();g.ellipse(0,-20+Y,2.6,3.8,0,0,7);g.fill()}else for(const s of[-1,1])fill(poly([[s*13,4+Y],[s*20,15+Y],[s*10,11+Y]]),L.mark)}
  if(!L.mask&&!L.skull){St(mix(sk,'#5a1428',.55),fm?1.5:2.6);g.beginPath();if(fm){g.moveTo(-2,8+Y);g.quadraticCurveTo(0,9.6+Y,2,8+Y)}else{g.moveTo(-1,-1+Y);g.lineTo(-4,8+Y);g.lineTo(3,8+Y)}g.stroke();const m=17+Y*.8,lp=fm?L.lip||'#c84a5c':'#5a0a14';
   if(['shout','grin','laugh','cryout'].includes(ex)){const h=ex==='grin'?6:ex==='cryout'?11:9.5,w=ex==='grin'?11:9,q=ex==='cryout'?poly([[-w,m+4],[0,m-7,w,m+4],[w,m+h],[0,m+h+1,-w,m+h]]):poly([[-w,m-3],[0,m-1,w,m-3],[w*.8,m+h,0,m+h],[-w*.8,m+h,-w,m-3]]);fill(q,'#5a0a1c');g.save();g.clip(q);g.fillStyle='#fff';g.fillRect(-w,m-4,w*2,ex==='grin'?6.4:4);if(ex==='grin'){St('#b8a0a0',1);g.beginPath();for(let i=-2;i<3;i++){g.moveTo(i*4,m-4);g.lineTo(i*4,m+3)}g.stroke()}else{g.fillStyle='#e0687a';g.beginPath();g.ellipse(0,m+h,5,3.4,0,0,7);g.fill()}g.restore();if(fm){St(lp,1.8);g.stroke(q)}}
   else if(ex==='pain'){const q=poly([[-8,m-2],[8,m-2],[7,m+5],[-7,m+5]]);fill(q,'#fff');St('#5a0a14',2.2);g.stroke(q);g.beginPath();for(const i of[-3,1,5]){g.moveTo(i,m-2);g.lineTo(i,m+5)}g.stroke()}
   else if(fm){const c=ex==='sad'||ex==='down'||ex==='cry'?-1:ex==='cold'?0:ex==='smile'?2.6:1,q=poly([[-6.5,m-c*.8],[-2.5,m-3,0,m-1.6],[2.5,m-3,6.5,m-c*(ex==='smirk'?2.4:.8)],[0,m+2.5+c*2.4,-6.5,m-c*.8]]);fill(q,lp);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(0,m+1.6,2,.8,0,0,7);g.fill()}
   else{const c=['sad','down','cry'].includes(ex)?-4:ex==='cold'?0:4;St(lp,3);g.beginPath();g.moveTo(-8,m-(ex==='smirk'?-1:c*.4));g.quadraticCurveTo(0,m+c,8,m-(ex==='smirk'?4:c*.4));g.stroke()}}
  if(['cry','cryout'].includes(ex)){g.save();g.globalAlpha=al*.85;for(const s of[-1,1]){const q=new Path2D(),o=Math.sin(ph*14+s)*1.5;q.moveTo(s*7,1+Y);q.quadraticCurveTo(s*(9+o),14+Y,s*(9+o),30+Y);q.lineTo(s*(16+o),28+Y);q.quadraticCurveTo(s*(15+o),12+Y,s*14,1+Y);q.closePath();fill(q,'#8ad8ff')}g.restore()}
  if(ex==='down'||n>.85&&!L.visor&&!L.skull){g.save();g.clip(F);const G=g.createLinearGradient(0,-24+Y,0,12+Y);G.addColorStop(0,'rgba(20,4,20,.92)');G.addColorStop(.7,'rgba(20,4,20,.7)');G.addColorStop(1,'rgba(20,4,20,0)');g.fillStyle=G;g.fillRect(-32,-42,64,64);g.restore()}
 }
 if(L.beard){const o=wv(3,.3),m=17+Y*.8,q=poly([[-25,0+Y*.5],[-20,12+Y,-10,11+Y],[0,8+Y,10,11+Y],[20,12+Y,25,0+Y*.5],[27,24,14,42],[0,60+o,-14,42],[-27,24,-25,0+Y*.5]]);line(q,6);fill(q,hc);if(pl){const op=['shout','laugh','grin','cryout'].includes(ex),z=new Path2D();z.ellipse(0,m+3,op?8:6,op?6:2,0,0,7);fill(z,'#5a0a14');if(op){g.fillStyle='#fff';g.fillRect(-6,m-2,12,3)}g.globalAlpha=al*.5;St(hl,1.8);for(const x of[-14,-5,5,14]){g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x*.8,34,x*.5,46);g.stroke()}g.globalAlpha=al}}
 // 前髪
 const t=L.hs_;let q=null;const b=n*4;
 if(t==='hood'){q=poly([[0,-52],[-42,-50,-40,0,-26,30],[-16,34],[-22,10,-22,-6],[-20,-24+b,0,-25+b],[20,-24+b,22,-6],[22,10,16,34],[26,30],[40,0,42,-50,0,-52]])}
 else if(t==='helm'){q=poly([[0,-52],[-40,-48,-34,6],[-29,28],[-19,24],[-21,-6],[-22,-16+b],[0,-10+b],[22,-16+b],[21,-6],[19,24],[29,28],[34,6],[40,-48,0,-52]]);const c=poly([[-7,-46],[-9,-78],[0,-88+wv(1,.3)],[9,-78],[7,-46]]);line(c);fill(c,C(L.trim))}
 else if(fm&&L.seven)q=poly([[-25,16],[-41,-14,-28,-53,0,-53],[28,-53,41,-14,25,16],[27,-4,22,-20+b],[12,-19+b,3,-29+b],[-6,-19+b,-21,-19+b],[-26,-6,-25,16]]);
 else if(fm)q=poly([[-25,14],[-41,-14,-28,-53,0,-53],[28,-53,41,-14,25,14],[25,-6,20,-19+b],[17,-11+b,11,-7+b],[11,-18+b,6,-27+b],[1,-13+b,-7,-7+b],[-6,-18+b,-9,-26+b],[-14,-14+b,-20,-9+b],[-22,0,-25,14]]);
 else{const H={spike:[[-26,8],[-38,-6],[-30,-14],[-50,-28],[-34,-32],[-42,-56],[-20,-46],[-14,-72],[0,-52],[14,-74],[20,-47],[42,-56],[34,-32],[50,-28],[30,-14],[38,-6],[26,8],[23,-14],[13,-20+b],[8,-10+b],[0,-24+b],[-9,-10+b],[-14,-22+b],[-23,-14]],
   wild:[[-26,12],[-46,4],[-34,-8],[-56,-18],[-38,-26],[-52,-46],[-28,-42],[-26,-64],[-6,-50],[6,-70],[16,-49],[36,-60],[34,-38],[54,-34],[38,-20],[50,-4],[32,-4],[26,12],[22,-12],[14,-24+b],[6,-9+b],[-1,-24+b],[-10,-8+b],[-15,-22+b],[-22,-10]],
   swept:[[-26,14],[-36,-10],[-32,-38],[-10,-56],[22,-58],[44,-44],[34,-32],[36,-6],[26,14],[24,-14],[12,-22+b],[-6,-26+b],[-16,-8+b],[-22,-6]],
   mane:[[-26,6],[-36,-18],[-28,-46],[0,-58],[28,-46],[36,-18],[26,6],[22,-18],[10,-26+b],[0,-16+b],[-10,-26+b],[-22,-18]],
   mohawk:[[-12,-34+b],[-17,-54],[-10,-80],[0,-92],[10,-80],[17,-54],[12,-34+b],[4,-22+b],[-4,-22+b]],
   flat:[[-26,2],[-29,-30],[-28,-54],[28,-54],[29,-30],[26,2],[22,-22],[0,-26+b],[-22,-22]],
   mage:[[-26,4],[-32,-22],[-22,-46],[0,-50],[22,-46],[32,-22],[26,4],[22,-20],[0,-32+b],[-22,-20]]}[t];if(H)q=poly(H);
  if(t==='mage'){const z=poly([[-8,-46],[-14,-70],[0,-78],[14,-70],[8,-46]]);line(z);fill(z,hc)}if(t==='mohawk'&&pl)for(const s of[-1,1]){const z=poly([[s*25,2],[s*29,-24],[s*14,-38],[s*20,-16]]);fill(z,mix(L.hair,L.skin,.45))}}
 if(q){line(q,6);fill(q,hc);if(pl){g.save();g.clip(q);g.globalAlpha=al*.5;for(let i=0;i<15;i++){const x=-34+i*4.9;St(i%3?hd:hl,i%3?1.4:2);g.beginPath();g.moveTo(x*.2,-56);g.bezierCurveTo(x*.7,-48,x*1.1,-28,x*1.05,12);g.stroke()}g.restore();soft(q,-6,-40,28,'#ffffff',fm?.55:.35,.3);soft(q,26,-4,18,'#14020e',.4,1.6)}}
 if(fm&&['long','pony','bob','swept','bun'].includes(t)){const l=t==='long'?46:t==='bun'?24:32,o=wv(2,.3);for(const s of[-1,1]){const z=poly([[s*18,-12],[s*30,4,s*(26+o*.1),l*.6,s*20+o*.4,l],[s*14,l*.6,s*17,4,s*14,-8]]);line(z,5);fill(z,hc)}}
 if(L.band){const z=poly([[-27,-24+b],[0,-20+b,27,-24+b],[28,-13+b],[0,-8+b,-28,-13+b]]);line(z,5);fill(z,C(L.band));if(pl){g.fillStyle=mix(L.band,'#fff0cf',.6);g.fillRect(-14,-19+b,9,6)}}
 if(L.pin&&pl){g.fillStyle=L.pin;for(let i=0;i<5;i++){g.beginPath();g.ellipse(-24+Math.cos(i*1.257)*8,-30+Math.sin(i*1.257)*8,7,5,i*1.257,0,7);g.fill()}g.fillStyle='#ffe060';g.beginPath();g.arc(-24,-30,4,0,7);g.fill()}
 if(L.phones){if(!tint)for(const [c,w] of[[INK,13],[L.phones,7]]){St(c,w);g.beginPath();g.arc(0,-8,38,-2.8,-.34);g.stroke()}for(const s of[-1,1]){const z=new Path2D();z.ellipse(s*30,0,9,15,0,0,7);line(z);fill(z,C(L.phones));if(pl){g.fillStyle=L.glow;g.beginPath();g.ellipse(s*32,0,3.4,7,0,0,7);g.fill()}}}
 if(L.hat==='pirate'){const z=poly([[-56,-22],[-48,-44],[-26,-52,0,-74],[26,-52,48,-44],[56,-22],[0,-38,-56,-22]]);line(z);fill(z,C(L.hatc));if(pl){St(L.trim,5);g.beginPath();g.moveTo(-52,-25);g.quadraticCurveTo(0,-42,52,-25);g.stroke();g.fillStyle='#fff2dc';g.beginPath();g.arc(0,-52,8,0,7);g.fill();g.fillRect(-4,-46,8,6);g.fillStyle=INK;g.fillRect(-5,-54,3.6,4);g.fillRect(1.4,-54,3.6,4)}}
 if(L.hat==='witch'){const o=wv(1,.5),z=poly([[-26,-32],[-20,-70,2,-112+o*.4],[26+o,-116,20+o*.6,-96],[20,-64,26,-32]]);line(z);fill(z,C(L.hatc));const r=new Path2D();r.ellipse(0,-30,60,12,0,0,7);line(r);fill(r,C(L.hatc));const e=poly([[-26,-42],[0,-36,26,-42],[25,-32],[0,-26,-25,-32]]);line(e,4);fill(e,C(L.trim))}
 if(L.crown){const z=poly([[-28,-30],[-34,-60],[-16,-46],[0,-72],[16,-46],[34,-60],[28,-30],[0,-24,-28,-30]]);line(z);fill(z,C(L.crown));soft(z,-6,-48,20,'#fffbe0',.8);if(pl){g.fillStyle=L.glow;g.beginPath();g.arc(0,-42,6,0,7);g.fill()}}
 if(L.wingcap)for(const s of[-1,1]){const z=poly([[s*20,-16],[s*46,-34,s*60,-70],[s*34,-60,s*16,-34]]);line(z,5);fill(z,C('#ffffff'))}
 if(L.horn)for(const s of[-1,1]){const z=poly([[s*10,-42],[s*34,-56,s*42,-84,s*28,-100],[s*60,-88,s*52,-44,s*26,-28]]);line(z);fill(z,C(L.horn));if(pl){St(mix(L.horn,'#1a0614',.5),3);for(let i=0;i<3;i++){g.beginPath();g.moveTo(s*(25+i*5),-50-i*13);g.lineTo(s*(43+i*3),-48-i*14);g.stroke()}}}
 if(L.halo&&!tint){g.save();g.globalCompositeOperation='lighter';St('#fff0a0',7);g.beginPath();g.ellipse(0,-68+Math.sin(ph*3)*3,32,9,0,0,7);g.stroke();g.restore()}
 if(L.hat==='ushanka')ushanka(g,L,0,C,line,fill,poly,pl);if(L.curl)curls(g,L,0,C,line,fill,ph);if(L.zopf)zopf(g,L,0,C,line,fill,poly,pl,ph);if(L.tyrol)tyrolHat(g,L,0,C,line,fill,poly,pl,ph);if(L.bun)bunHat(g,L,0,C,!pl,0);if(L.sideb)sideburn(g,L,0,C,fill,poly);if(L.basin)basinHat(g,L,0,C,line,fill,poly,pl,ph);if(L.goatee)goatee(g,L,0,C,line,fill,poly,Y);if(L.seven||L.xp)xhead(g,L,0,C,line,fill,poly,pl,ph,Y)}
// 腰かける物
function seatOf(g,t,L,line,fill,poly){const box=(x,y,w,h,c)=>{const q=poly([[x,-y],[x+w,-y],[x+w,-y+h],[x,-y+h]]);line(q,6);fill(q,c);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x+3,-y+3,w-6,5)};
 if(t==='books'){const C=['#8a1026','#1a4a7a','#c8902a','#2a6a3a','#5a2a7a','#a83a1a'];for(let i=0;i<5;i++)box(-86+(i*37%20),94-i*19,150+(i*23%26),19,C[i]);for(const s of[-1,1])for(let i=0;i<7;i++)box(s>0?64:-100,226-i*22+(i%2)*3,36,22,C[(i+(s>0?2:0))%6])}
 else if(t==='barrel'){const q=poly([[-50,-92],[-64,-46,-50,2],[50,2],[64,-46,50,-92]]);line(q);fill(q,'#8a5a2a');g.strokeStyle='#3a2a20';g.lineWidth=7;for(const y of[-76,-18]){g.beginPath();g.moveTo(-55,y);g.quadraticCurveTo(0,y+8,55,y);g.stroke()}g.lineWidth=2;for(const x of[-28,0,28]){g.beginPath();g.moveTo(x,-90);g.quadraticCurveTo(x*1.2,-46,x,0);g.stroke()}}
 else if(t==='shell'){for(let i=-4;i<5;i++){g.save();g.translate(0,-70);g.rotate(i*.3);const q=poly([[-9,0],[-32,-150],[0,-178,32,-150],[9,0]]);line(q,6);fill(q,i%2?'#ffd0e0':'#fff0f4');g.restore()}const q=poly([[-84,-92],[0,-108,84,-92],[66,2],[-66,2]]);line(q);fill(q,'#e8a0c0')}
 else if(t==='stool'){box(-40,76,80,14,'#d8262c');g.strokeStyle='#2a2a34';g.lineWidth=8;for(const x of[-30,30]){g.beginPath();g.moveTo(x,-62);g.lineTo(x*1.3,0);g.stroke()}}
 else if(t==='rock'){const q=poly([[-90,2],[-74,-60],[-40,-94],[44,-92],[80,-54],[94,2]]);line(q);fill(q,'#7a6a5c')}
 else if(t==='fire'){g.save();g.translate(120,0);g.strokeStyle='#5a3418';g.lineWidth=12;for(const s of[-1,1]){g.beginPath();g.moveTo(-34*s,-4);g.lineTo(30*s,-20);g.stroke()}g.globalCompositeOperation='lighter';const T0=performance.now()/1000;for(let i=0;i<5;i++){g.fillStyle=i%2?'#ff8a1a':'#ffd04a';g.globalAlpha=.7;const h=60+Math.sin(T0*11+i*2)*16-i*6,x=(i-2)*11;g.beginPath();g.moveTo(x-13,-10);g.quadraticCurveTo(x-8,-h*.6,x+Math.sin(T0*9+i)*7,-h);g.quadraticCurveTo(x+12,-h*.4,x+13,-10);g.fill()}g.restore()}}
// 横向きの描画に割り込ませる
{const b0=Fighter.prototype.body;Fighter.prototype.body=function(g,p,x,y,spin,alpha,tint){if(!this.fr)return b0.call(this,g,p,x,y,spin,alpha,tint);g.save();g.translate(x,-y);frontBody(g,this,alpha,tint);g.restore()}}
