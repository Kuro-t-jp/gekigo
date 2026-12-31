// ===== 関節つきファイター: 姿勢データ・2関節IK・描画 =====
// 座標は「前 = +x、上 = +y」。手は胸から、足は足元の中心からの距離。
const KEYS = ['px','py','t','hd','nx','ny','fx','fy','ax','ay','bx','by','rot','tw'];
const P = (px,py,t,hd,nh,fh,nf,ff,rot=0,tw=0) => [px,py,t,hd,...nh,...fh,...nf,...ff,rot,tw];
const POSE = {
  idle:   P(0,143,.13,-.05,[40,-24],[78,-12],[-50,0],[50,0]),
  // キャラごとの構え
  iBull:  P(-4,132,.3,-.2,[44,-40],[92,-20],[-66,0],[62,0]),
  iNin:   P(-8,104,.5,-.4,[-30,-20],[74,-22],[-78,0],[66,0]),
  iBeast: P(2,116,.55,-.45,[62,-70],[96,-40],[-64,0],[64,0]),
  iIron:  P(0,145,.02,.02,[30,-50],[66,-30],[-44,0],[48,0]),
  iIce:   P(-4,150,-.08,.04,[56,-58],[58,14],[-26,0],[30,0]),
  iWind:  P(0,138,.16,-.1,[-20,-40],[70,10],[-14,36],[24,0]),
  iFem:   P(-2,151,.05,0,[36,-22],[66,-8],[-34,0],[34,0]),
  iKing:  P(0,150,-.1,.02,[-8,-66],[60,-40],[-46,0],[44,0]),
  flip:   P(0,190,-.2,-.2,[-70,-30],[60,-50],[20,300],[90,250],-.6),
  point:  P(4,142,.05,-.1,[8,-60],[112,24],[-50,0],[46,0]),
  sky:    P(0,142,-.12,-.4,[14,118],[60,-50],[-54,0],[50,0]),
  walk:   P(4,141,.2,-.05,[38,-24],[74,-12],[-26,12],[34,0]),
  dash:   P(26,112,.62,-.4,[-60,-50],[30,-20],[-104,34],[66,16]),
  back:   P(-10,140,-.12,.1,[30,10],[60,6],[-40,22],[60,14]),
  windP:  P(-10,122,-.12,.1,[-46,-6],[66,8],[-60,0],[50,0],0,-.6),
  straight:P(34,122,.42,-.3,[118,6],[10,-22],[-78,0],[74,0],0,1),
  jab:    P(20,130,.24,-.12,[28,4],[118,8],[-60,0],[62,0]),
  body:   P(36,100,.6,-.35,[108,-18],[8,0],[-84,0],[82,0],0,1),
  windK:  P(4,138,-.1,0,[30,10],[50,14],[26,72],[14,0]),
  highK:  P(14,146,-.62,.4,[-50,-46],[40,20],[128,232],[4,0]),
  midK:   P(18,140,-.5,.35,[-54,-30],[44,14],[166,150],[6,0]),
  sweep:  P(10,66,-.2,.1,[-60,-50],[30,-6],[152,10],[-14,0]),
  crouchU:P(14,86,.45,-.1,[-16,-74],[40,-6],[-56,0],[60,0],0,-.7),
  upper:  P(22,150,-.16,-.35,[52,104],[-22,-40],[-22,14],[52,66],0,1),
  axeUp:  P(6,150,-.3,.1,[-40,-20],[50,10],[70,290],[0,0]),
  knee:   P(28,152,.12,-.1,[20,-30],[40,10],[74,132],[-20,10],0,.4),
  spin:   P(0,150,.1,0,[-90,10],[90,10],[140,160],[-10,60]),
  castW:  P(-14,108,.05,.05,[-62,-52],[-44,-40],[-72,0],[56,0],0,-.8),
  cast:   P(26,112,.36,-.25,[112,-4],[108,12],[-86,0],[72,0],0,.5),
  charge: P(0,112,-.06,-.12,[-58,-62],[56,-62],[-74,0],[74,0]),
  roar:   P(0,124,-.26,-.35,[-84,-10],[84,-14],[-76,0],[76,0]),
  dive:   P(0,120,.9,-.6,[-50,30],[40,10],[-60,140],[126,6]),
  slam:   P(30,96,.78,-.5,[96,-62],[88,-56],[-80,0],[76,0],0,.6),
  slamUp: P(-6,150,-.34,-.1,[-10,112],[14,116],[-40,10],[40,20]),
  guard:  P(-16,120,-.05,.15,[34,34],[42,14],[-70,0],[44,0]),
  hitHi:  P(-22,130,-.55,-.55,[-30,-30],[46,-46],[-62,0],[44,8]),
  hitLo:  P(-26,116,.62,.35,[24,-60],[44,-56],[-70,0],[40,0]),
  air:    P(0,130,-.5,-.5,[-40,70],[-30,90],[40,110],[70,140],-1.05),
  air2:   P(0,130,-.2,-.6,[-80,30],[70,60],[60,60],[86,120],-1.5),
  down:   P(0,30,-.06,-.1,[-90,14],[60,20],[-6,-120],[30,-108],-1.52),
  rise:   P(0,82,.6,.1,[50,-70],[60,-70],[-50,0],[50,0]),
  win:    P(0,146,-.06,-.15,[16,116],[34,-62],[-40,0],[36,0]),
  bow:    P(0,142,.02,0,[14,-26],[22,-26],[-26,0],[26,0])
};
const L_TH=78, L_SH=80, L_UA=58, L_FA=62, TORSO=94;
const INK='#17070d';
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>v<a?a:v>b?b:v;
const EASE={out:t=>1-(1-t)**3, in:t=>t*t*t, io:t=>t<.5?2*t*t:1-((-2*t+2)**2)/2, back:t=>1+2.7*((t-1)**3)+1.7*((t-1)**2), lin:t=>t};

function ik(ax,ay,bx,by,l1,l2,s){
  let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01,m=l1+l2-.5;
  if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;d=m} d=Math.max(d,Math.abs(l1-l2)+6);
  const a=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)), g=Math.atan2(by-ay,bx-ax)+s*a;
  return {jx:ax+Math.cos(g)*l1,jy:ay+Math.sin(g)*l1,x:bx,y:by};
}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixC={};
function mix(a,b,t){const k=a+b+t;if(mixC[k])return mixC[k];const x=hex(a),y=hex(b);return mixC[k]='#'+x.map((v,i)=>Math.round(lerp(v,y[i],t)).toString(16).padStart(2,'0')).join('')}

class Fighter{
  constructor(look,x,dir){this.look=look;this.x=x;this.home=x;this.dir=dir;this.y=0;this.vy=0;this.vx=0;this.pose=POSE[look.idle||'idle'].slice();this.base=dir;this.hide=0;this.fire=0;
    this.from=this.pose;this.to_=POSE.idle;this.tt=1;this.dur=1;this.ez=EASE.out;this.name='idle';this.flash=0;this.ghost=[];this.gT=0;this.trail=null;this.tr=[];
    this.st='idle';this.ph=Math.random()*6;this.spin=0;this.aura=0;this.shiver=0;this.wind=0;this.ko=false;this.bounced=false}
  to(n,d=.1,ez='out'){this.from=this.pose.slice();this.to_=POSE[n==='idle'&&this.look.idle?this.look.idle:n];this.tt=0;this.dur=Math.max(d,.001);this.ez=EASE[ez];this.name=n;return this}
  update(dt,T){
    this.ph+=dt; if(this.tt<1){this.tt=Math.min(1,this.tt+dt/this.dur);const e=this.ez(this.tt);for(let i=0;i<this.pose.length;i++)this.pose[i]=lerp(this.from[i],this.to_[i],e)}
    this.flash=Math.max(0,this.flash-dt*9); this.shiver=Math.max(0,this.shiver-dt*5);
    if(this.st==='air'&&Math.abs(this.x)>=520&&Math.abs(this.vx)>240&&!this.wall){this.wall=1;this.vx*=-.55;this.vy=Math.max(this.vy,430);FX.wall(this.x,this.y+140);SND.hit(1.5)}if(this.st!=='air')this.wall=0;
    if(this.st==='air'){this.vy-=1900*(FX.gv||1)*dt;this.y+=this.vy*dt;this.x+=this.vx*dt;
      if(this.y<=0&&this.vy<0){this.y=0;
        if(!this.bounced&&this.vy<-420){this.bounced=true;this.vy=300;this.vx*=.5;FX.dust(this.x,0,14);FX.shake(9);SND.thud()}
        else{this.st='down';this.vy=this.vx=0;this.to('down',.09);this.dt=0;FX.dust(this.x,0,10);SND.thud()}}}
    else if(this.st==='down'){this.dt+=dt;if(this.dt>.32&&!this.ko){this.st='rise';this.to('rise',.16,'io');this.dt=0}}
    else if(this.st==='rise'){this.dt+=dt;if(this.dt>.2){this.st='idle';this.to('idle',.16)}}
    else if(this.st==='hit'){this.x+=this.vx*dt;this.vx*=Math.exp(-7*dt);this.dt+=dt;if(this.dt>.34){this.st='idle';this.to('idle',.18)}}
    if(this.st==='idle'&&!this.busy){const d=this.home-this.x;if(Math.abs(d)>6){this.x+=Math.sign(d)*Math.min(Math.abs(d),260*dt);
        const w=Math.floor(this.ph*7)%2?'walk':'idle';if(this.name!==w)this.to(w,.12,'io')}else if(this.name==='walk')this.to('idle',.12)}
    if(this.lift&&this.st==='idle'&&!this.busy)this.y=lerp(this.y,this.lift+Math.sin(this.ph*2.4)*12,Math.min(1,dt*5));else if(this.st!=='air'&&!this.busy&&this.y>0)this.y=Math.max(0,this.y-1500*dt);
    this.x=clamp(this.x,-560,560);
    this.wind=lerp(this.wind,clamp((this.x-(this.lx??this.x))/Math.max(dt,.001)*this.dir/500,-1.6,1.6),.18);this.lx=this.x;
    if(dt>0){const v=(this.y-(this.ly2??this.y))/dt;this.vv=lerp(this.vv||0,v,.4);this.ly2=this.y;this.sq=Math.max(0,(this.sq||0)-dt*1.6)}
    if(this.gT>0){this.gT-=dt;this.gc=(this.gc||0)+dt;if(this.gc>.028){this.gc=0;this.ghost.push({p:this.pose.slice(),x:this.x,y:this.y,s:this.spin,a:.5})}}
    for(const g of this.ghost)g.a-=dt*2.6; this.ghost=this.ghost.filter(g=>g.a>0);
    if(this.trail){const j=this.joints(this.pose),q=j[this.trail];this.tr.push({...this.world(q.x,q.y),a:1})}
    for(const q of this.tr)q.a-=dt*6; this.tr=this.tr.filter(q=>q.a>0);
  }
  world(lx,ly){const k=this.look.k||1,r=this.pose[12],py=-this.pose[1];const dx=lx-this.pose[0],dy=ly-py,c=Math.cos(r),s=Math.sin(r);
    return{x:this.x+this.dir*k*(this.pose[0]+dx*c-dy*s)*Math.cos(this.spin),y:-this.y+k*(py+dx*s+dy*c)}}
  joints(p){
    const [px,py,t,hd,nx,ny,fx,fy,ax,ay,bx,by,rot,tw]=p, br=this.name==='idle'&&this.st==='idle'?Math.sin(this.ph*5.2)*3:0;
    const X=px,Y=-py+br,c=Math.cos(t),s=Math.sin(t), cx=X+TORSO*s,cy=Y-TORSO*c, w=(this.look.b||1)*(this.look.fem?.76:1);
    const o1=(-15+30*tw)*w,o2=(17-30*tw)*w;
    const s1={x:cx+c*o1,y:cy+s*o1+9},s2={x:cx+c*o2,y:cy+s*o2+7};
    const A1=ik(s1.x,s1.y,cx+nx,cy-ny-br*.5,L_UA,L_FA,1),A2=ik(s2.x,s2.y,cx+fx,cy-fy-br*.5,L_UA,L_FA,1);
    const h1={x:X-7*w,y:Y+4},h2={x:X+8*w,y:Y+2};
    const F1=ik(h1.x,h1.y,ax,-ay-9,L_TH,L_SH,-1),F2=ik(h2.x,h2.y,bx,-by-9,L_TH,L_SH,-1);
    const ha=t*.55+hd; return{pel:{x:X,y:Y},ch:{x:cx,y:cy},s1,s2,A1,A2,h1,h2,F1,F2,head:{x:cx+Math.sin(ha)*36+5,y:cy-Math.cos(ha)*36,a:ha},t,
      nh:A1,fh:A2,nf:F1,ff:F2};
  }
  hand(n='nh'){const j=this.joints(this.pose)[n];return this.world(j.x,j.y)}
  // 影 → 残像 → 軌跡 → 本体
  draw(g){
    const k=this.look.k||1;if(this.hide){for(const q of this.ghost)this.body(g,q.p,q.x,q.y,q.s,q.a,this.look.glow);return}
    g.save();g.globalAlpha=clamp(.5-this.y/700,.12,.5);g.fillStyle='#000';g.beginPath();g.ellipse(this.x,4,86*k*Math.max(.2,1-this.y/900),13,0,0,7);g.fill();g.restore();
    for(const q of this.ghost)this.body(g,q.p,q.x,q.y,q.s,q.a,this.look.glow);
    if(this.tr.length>2){g.save();g.globalCompositeOperation='lighter';
      for(let pass=0;pass<2;pass++){g.fillStyle=pass?'#fff6d8':this.look.glow;g.globalAlpha=pass?.75:.55;g.beginPath();const n=this.tr.length,w=pass?11:30;
        const up=[],dn=[];for(let i=0;i<n;i++){const a=this.tr[i],b=this.tr[Math.min(i+1,n-1)],c=this.tr[Math.max(i-1,0)],dx=b.x-c.x,dy=b.y-c.y,l=Math.hypot(dx,dy)||1,r=w*(i/n)*a.a;up.push([a.x-dy/l*r,a.y+dx/l*r]);dn.unshift([a.x+dy/l*r,a.y-dx/l*r])}
        up.concat(dn).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()}g.restore()}
    const sx=this.shiver?Math.sin(this.ph*140)*5*this.shiver:0;
    lit(g,this,sx);
    if(this.fire>0&&!this.hide){g.save();g.globalCompositeOperation='lighter';for(const n of['nh','fh']){const h=this.hand(n),s=(34+this.fire*9)*(1+Math.sin(this.ph*40)*.12);g.globalAlpha=.75;g.drawImage(glow(this.look.glow),h.x-s,h.y-s,s*2,s*2)}g.restore()}
  }
  body(g,p,x,y,spin,alpha,tint){
    if(this.look.dummy){dummy(g,this,p,x,y,alpha,tint);return}
    const L=this.look,k=L.k||1,j=this.joints(p),w=L.b||1,cs=Math.cos(spin),fm=L.fem,aw=fm?w*.68:w;
    g.save();g.globalAlpha=alpha;if(tint)g.globalCompositeOperation='lighter';
    g.translate(x,-y);g.scale(this.dir*k*(Math.abs(cs)<.12?.12*Math.sign(cs||1):cs),k);
    if(p[12]){g.translate(p[0],-p[1]);g.rotate(p[12]);g.translate(-p[0],p[1])}
    g.lineJoin=g.lineCap='round';
    const F=this.flash>.45, C=c=>tint||(F?'#ffffff':c), out=tint?tint:F?'#ffd9a0':INK;
    // 輪郭つきの部位。光は左上から: 明・中・暗の3段
    const seg=(x1,y1,x2,y2,r1,rm,r2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,nx=-uy,ny=ux,m=.38,mx=x1+dx*m,my=y1+dy*m,a=Math.atan2(uy,ux);
      const q=new Path2D();q.moveTo(x1+nx*r1,y1+ny*r1);q.quadraticCurveTo(mx+nx*rm*1.18,my+ny*rm*1.18,x2+nx*r2,y2+ny*r2);q.arc(x2,y2,r2,a+Math.PI/2,a-Math.PI/2,true);
      q.quadraticCurveTo(mx-nx*rm*1.18,my-ny*rm*1.18,x1-nx*r1,y1-ny*r1);q.arc(x1,y1,r1,a-Math.PI/2,a+Math.PI/2,true);q.closePath();return{q,x1,y1,x2,y2,nx,ny,r:Math.max(r1,rm)}};
    const shade=(s,c,dk)=>{if(tint||F)return C(c);const f=(s.nx*-.5+s.ny*-.86)>0?1:-1,mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2,r=s.r;
      const G=g.createLinearGradient(mx+s.nx*r*f,my+s.ny*r*f,mx-s.nx*r*f,my-s.ny*r*f),b=dk?mix(c,'#1a0614',.42):c;
      G.addColorStop(0,mix(b,'#2a1018',.2));G.addColorStop(.12,mix(b,'#fff2dc',.2));G.addColorStop(.27,mix(b,'#fff2dc',.44));G.addColorStop(.42,b);G.addColorStop(.62,mix(b,'#2a0c18',.3));G.addColorStop(.82,mix(b,'#16060f',.62));G.addColorStop(.93,mix(b,STAGE.glow,dk?.2:.42));G.addColorStop(1,mix(b,STAGE.glow,dk?.3:.62));return G};
    const line=(q,lw=7)=>{if(tint)return;g.strokeStyle=out;g.lineWidth=lw*.55;g.stroke(q)};
    // やわらかい明暗の塊。筋肉やしわの起伏を付ける
    const soft=(q,x,y,r,c,a,sy=1,ro=0)=>{if(tint||F)return;g.save();g.clip(q);g.translate(x,y);g.rotate(ro);g.scale(1,sy);g.globalAlpha=alpha*a;g.drawImage(blob(c),-r,-r,r*2,r*2);g.restore()};const DK='#1c0610',LT='#fff0d8';this._soft=soft;
    const fill=(q,c)=>{g.fillStyle=c;g.fill(q)};
    const poly=a=>{const q=new Path2D();a.forEach((v,i)=>i?(v.length>2?q.quadraticCurveTo(...v):q.lineTo(...v)):q.moveTo(...v));q.closePath();return q};
    const leg=(h,J,dk)=>{
      const th=fm?seg(h.x,h.y,J.jx,J.jy,26*w,23*w,12.5*w):seg(h.x,h.y,J.jx,J.jy,25*w,25*w,16*w), wd=L.pants==='wide',cf=wd?.8:1, sh=seg(J.jx,J.jy,lerp(J.jx,J.x,cf),lerp(J.jy,J.y,cf),(fm?11.5:15)*w,L.pants==='wide'?22*w:(fm?13.5:16)*w,L.pants==='wide'?17*w:(fm?6.5:9)*w);
      const dx=J.x-J.jx,dy=J.y-J.jy,a=Math.atan2(dy,dx),gr=J.y>-26&&Math.abs(p[12])<.4, fa=gr?0:a-Math.PI/2+.25;
      const ft=new Path2D(),c=Math.cos(fa),s=Math.sin(fa),fs=fm?.8:1,pt=(u,v)=>(u*=fs,v=v>9?v:v*fs,[J.x+u*c-v*s,J.y+u*s+v*c]);
      ft.moveTo(...pt(-14,-10));ft.quadraticCurveTo(...pt(-20,9),...pt(-12,10));ft.lineTo(...pt(34,10));ft.quadraticCurveTo(...pt(38,0),...pt(24,-5));ft.lineTo(...pt(9,-14));ft.closePath();
      line(ft);line(th.q);line(sh.q);
      const bc=dk?mix(L.boot,'#1a0614',.4):L.boot;fill(ft,C(bc));
      if(!tint&&!F){g.strokeStyle=mix(bc,'#fff0cf',.4);g.lineWidth=3;g.beginPath();g.moveTo(...pt(0,-9));g.lineTo(...pt(22,-2));g.stroke()}
      fill(sh.q,shade(sh,L.pants==='bare'?L.skin:L.pant,dk));fill(th.q,shade(th,L.pant,dk));
      soft(th.q,lerp(h.x,J.jx,.4)-th.ny*8,lerp(h.y,J.jy,.4)+th.nx*8,24*w,LT,dk?.15:.4,1.7,Math.atan2(J.jy-h.y,J.jx-h.x)+1.57);soft(th.q,J.jx-10,J.jy-6,17*w,DK,.5);soft(sh.q,J.jx+7,J.jy+3,11*w,LT,.42);
      if(L.pants==='bare')soft(sh.q,lerp(J.jx,J.x,.34)-8,lerp(J.jy,J.y,.34),15*w,LT,.3,1.8);else{for(let i=0;i<4;i++)soft(th.q,lerp(h.x,J.jx,.2+i*.22)+(i%2?9:-9)*w,lerp(h.y,J.jy,.2+i*.22),12*w,i%2?DK:LT,.24,.4,.6);if(wd)for(let i=0;i<3;i++)soft(sh.q,lerp(J.jx,J.x,.25+i*.22)+(i%2?8:-7),lerp(J.jy,J.y,.25+i*.22),14,i%2?DK:LT,.36,.4,-.5)}
      soft(ft,J.x+12,J.y-6,14,LT,.35,.4);
      if(!tint&&!F){ // すね当て・巻き布
        g.strokeStyle=dk?mix(L.trim,'#1a0614',.4):L.trim;g.lineWidth=5;const n=wd?1:3;
        for(let i=0;i<n;i++){const u=(wd?.8:.93)-i*.13,x0=J.jx+dx*u,y0=J.jy+dy*u,r=(L.pants==='wide'?16:9+i*1.4)*w;g.beginPath();g.moveTo(x0+sh.nx*r,y0+sh.ny*r);g.lineTo(x0-sh.nx*r,y0-sh.ny*r);g.stroke()}
        g.strokeStyle=mix(L.pant,'#1a0614',.6);g.lineWidth=2.5;g.beginPath();g.moveTo(J.jx-6,J.jy-8);g.quadraticCurveTo(J.jx+4,J.jy-2,J.jx+10,J.jy-10);g.stroke()}
    };
    const arm=(s,J,dk)=>{
      const u=seg(s.x,s.y,J.jx,J.jy,(fm?17:19)*aw,(fm?15:18)*aw,12*aw), f=seg(J.jx,J.jy,J.x,J.y,12*aw,(fm?13.5:16)*aw,(fm?8.5:10)*aw);
      const a=Math.atan2(J.y-J.jy,J.x-J.jx),R=(L.fist||17)*w**.5*(fm&&(L.fist||0)<20?.78:1),c=Math.cos(a),n=Math.sin(a),pt=(q,v)=>[J.x+q*c-v*n,J.y+q*n+v*c];
      const h=new Path2D();h.moveTo(...pt(-8,-R*.75));h.quadraticCurveTo(...pt(R*.4,-R*1.15),...pt(R*1.05,-R*.7));h.quadraticCurveTo(...pt(R*1.35,0),...pt(R*.95,R*.75));h.quadraticCurveTo(...pt(0,R*1.05),...pt(-8,R*.7));h.closePath();
      const W=L.weapon;
      if(W==='katana'&&!dk||W==='sabre'&&!dk){const wa=a-.5,wc=Math.cos(wa),ws=Math.sin(wa),q=(u,v)=>[J.x+u*wc-v*ws,J.y+u*ws+v*wc],l=W==='katana'?168:138,b=W==='katana'?-14:-26,z=new Path2D();z.moveTo(...q(14,-4));z.quadraticCurveTo(...q(l*.6,b),...q(l,b*1.4));z.quadraticCurveTo(...q(l*.6,b+16),...q(14,6));z.closePath();line(z,6);fill(z,C(L.steel||'#dce8f0'));if(!tint&&!F){g.strokeStyle='#ffffff';g.lineWidth=2.5;g.beginPath();g.moveTo(...q(24,-3));g.quadraticCurveTo(...q(l*.6,b+3),...q(l-6,b*1.35));g.stroke()}const h2=poly([q(-26,-4),q(14,-5),q(14,6),q(-26,5)]);line(h2,5);fill(h2,C(L.belt));const tb=poly([q(10,-14),q(17,-14),q(17,14),q(10,14)]);line(tb,4);fill(tb,C(L.trim))}
      if(W==='naginata'&&!dk||W==='spear'&&!dk){const wa=a+(W==='spear'?-.05:-.75),wc=Math.cos(wa),ws=Math.sin(wa),q=(u,v)=>[J.x+u*wc-v*ws,J.y+u*ws+v*wc],z=poly([q(-130,-4),q(120,-4),q(120,4),q(-130,4)]);line(z,6);fill(z,C(W==='spear'?'#d8a840':'#5a1a20'));const b=W==='spear'?poly([q(116,-9),q(140,-15),q(196,0),q(140,15),q(116,9)]):poly([q(116,-5),q(150,-9),[...q(190,-22),...q(204,-40)],[...q(192,-2),...q(150,8)],q(116,6)]);line(b,6);fill(b,C('#e8f4fa'));if(!tint&&!F){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(...q(122,0));g.lineTo(...q(178,W==='spear'?0:-14));g.stroke()}}
      if(W==='hammer'&&!dk){const wa=a-.4,wc=Math.cos(wa),ws=Math.sin(wa);hammer((u,v)=>[J.x+u*wc-v*ws,J.y+u*ws+v*wc],poly,line,fill,C,!tint&&!F)}
      if(W==='spatula'&&!dk){const wa=a-.35,wc=Math.cos(wa),ws=Math.sin(wa);spatula((u,v)=>[J.x+u*wc-v*ws,J.y+u*ws+v*wc],poly,line,fill,C,!tint&&!F)}
      if(W==='baton'&&!dk){const wa=a-.55,q=(u,v)=>[J.x+u*Math.cos(wa)-v*Math.sin(wa),J.y+u*Math.sin(wa)+v*Math.cos(wa)],z=poly([q(-16,-7),q(14,-4),q(112,-1.6),q(112,1.6),q(14,4),q(-16,7)]);line(z,5);fill(z,C('#fffdf0'));fill(poly([q(-16,-7),q(12,-4),q(12,4),q(-16,7)]),C(L.trim))}
      if(W==='fan'){for(let i=0;i<6;i++){const wa=a-.95+i*.3,q=(u,v)=>[J.x+u*Math.cos(wa)-v*Math.sin(wa),J.y+u*Math.sin(wa)+v*Math.cos(wa)],z=poly([q(6,-2),q(76,-12),q(84,0),q(76,12),q(6,2)]);line(z,4);fill(z,C(i%2?L.trim:'#fff2dc'))}}
      if(W==='guitar'&&!dk){const wa=a-.9,q=(u,v)=>[J.x+u*Math.cos(wa)-v*Math.sin(wa),J.y+u*Math.sin(wa)+v*Math.cos(wa)],nk=poly([q(-10,-5),q(104,-4),q(104,4),q(-10,5)]);line(nk,5);fill(nk,C('#3a2418'));const bd=poly([q(-6,-22),q(-44,-40),[...q(-96,-34),...q(-92,-6)],q(-112,20),q(-70,20),q(-56,38),q(-10,22)]);line(bd);fill(bd,C(L.trim));if(!tint&&!F){g.strokeStyle='#fff';g.lineWidth=1.6;for(const v of[-2,1]){g.beginPath();g.moveTo(...q(-80,v));g.lineTo(...q(100,v));g.stroke()}}const hd=poly([q(100,-8),q(128,-12),q(124,8),q(100,8)]);line(hd,4);fill(hd,C(L.trim))}
      if(W==='staff'&&!dk||W==='blade'){const wa=W==='staff'?a+1.15:a-.12,l0=W==='staff'?-118:-12,l1=W==='staff'?128:92,wc=Math.cos(wa),ws=Math.sin(wa),q=(u,v)=>[J.x+u*wc-v*ws,J.y+u*ws+v*wc];
        if(W==='staff'){const z=poly([q(l0,-5),q(l1,-5),q(l1,5),q(l0,5)]);line(z,6);fill(z,C('#b8742a'));for(const e of[l0,l1-26]){const y=poly([q(e,-7),q(e+26,-7),q(e+26,7),q(e,7)]);line(y,5);fill(y,C(L.trim))}}
        else{const z=poly([q(l0,-5),q(l1-24,-8),q(l1,2),q(l0,6)]);line(z,6);fill(z,C('#cfe0e4'));if(!tint&&!F)fill(poly([q(8,-3),q(l1-26,-6),q(l1-8,0),q(8,0)]),'#ffffff')}}
      line(u.q);line(f.q);line(h);
      fill(u.q,shade(u,L.sleeve||L.skin,dk));fill(f.q,shade(f,L.guard||L.skin,dk));
      if(!tint&&!F){if(!fm){g.strokeStyle=mix(L.sleeve||L.skin,'#3a0818',.5);g.lineWidth=2.6;g.beginPath();g.moveTo(lerp(s.x,J.jx,.5)-u.nx*9*w,lerp(s.y,J.jy,.5)-u.ny*9*w);g.quadraticCurveTo(lerp(s.x,J.jx,.62),lerp(s.y,J.jy,.62),lerp(s.x,J.jx,.5)+u.nx*8*w,lerp(s.y,J.jy,.5)+u.ny*8*w);g.moveTo(lerp(J.jx,J.x,.2),lerp(J.jy,J.y,.2));g.lineTo(lerp(J.jx,J.x,.55)+f.nx*4,lerp(J.jy,J.y,.55)+f.ny*4);g.stroke()}
        if(L.wrap){g.strokeStyle=mix(L.wrap,'#1a0614',dk?.4:0);g.lineWidth=5;for(const q of[.5,.64,.78]){const x0=lerp(J.jx,J.x,q),y0=lerp(J.jy,J.y,q),r=(15-q*5)*aw;g.beginPath();g.moveTo(x0+f.nx*r,y0+f.ny*r);g.lineTo(x0-f.nx*r+3,y0-f.ny*r);g.stroke()}}
        if(L.tat&&!dk){g.strokeStyle=L.tat;g.lineWidth=5;g.beginPath();g.moveTo(lerp(s.x,J.jx,.2)+u.nx*8,lerp(s.y,J.jy,.2)+u.ny*8);g.lineTo(lerp(s.x,J.jx,.38)-u.nx*7,lerp(s.y,J.jy,.38)-u.ny*7);g.lineTo(lerp(s.x,J.jx,.52)+u.nx*7,lerp(s.y,J.jy,.52)+u.ny*7);g.lineTo(lerp(s.x,J.jx,.74)-u.nx*5,lerp(s.y,J.jy,.74)-u.ny*5);g.stroke()}}
      {const aa=Math.atan2(J.jy-s.y,J.jx-s.x)+1.57,ab=Math.atan2(J.y-J.jy,J.x-J.jx)+1.57;soft(u.q,s.x-3,s.y-6,18*w,LT,dk?.2:.5);soft(u.q,lerp(s.x,J.jx,.34),lerp(s.y,J.jy,.34)+4,10*w,DK,fm?.1:.4,.6,aa);soft(u.q,lerp(s.x,J.jx,.62)-u.nx*4,lerp(s.y,J.jy,.62)-u.ny*4,13*w,LT,dk?.14:.4,1.6,aa);soft(u.q,J.jx,J.jy,11*w,DK,fm?.18:.45);soft(f.q,lerp(J.jx,J.x,.28)-f.nx*4,lerp(J.jy,J.y,.28)-f.ny*4,13*w,LT,dk?.14:.42,1.7,ab);soft(f.q,lerp(J.jx,J.x,.5)+f.nx*8,lerp(J.jy,J.y,.5)+f.ny*8,10*w,DK,.3,1.8,ab)}
      const gc=dk?mix(L.glove,'#1a0614',.4):L.glove;fill(h,C(gc));
      if(!tint&&!F){g.fillStyle=mix(gc,'#fff0cf',.38);g.beginPath();g.ellipse(...pt(R*.35,-R*.5),R*.5,R*.22,a,0,7);g.fill();
        g.strokeStyle=mix(gc,'#1a0614',.65);g.lineWidth=2.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(...pt(R*.55,-R*.35+i*R*.4));g.lineTo(...pt(R*1.15,-R*.3+i*R*.36));g.stroke()}
        g.strokeStyle=dk?mix(L.trim,'#1a0614',.4):L.trim;g.lineWidth=fm?4:6;g.beginPath();g.moveTo(...pt(-9,-R*.72));g.lineTo(...pt(-9,R*.7));g.stroke();
        if(L.spike){g.fillStyle=L.trim;for(const q of[-.5,.1,.7]){g.beginPath();g.moveTo(...pt(R*.8,q*R-5));g.lineTo(...pt(R*1.75,q*R));g.lineTo(...pt(R*.8,q*R+5));g.fill()}}}
    };
    const wv=(o,m=1)=>Math.sin(this.ph*9+o)*7*m-this.wind*26;
    const ribbon=(x0,y0,len,wd,c,o)=>{const q=new Path2D(),e=wv(o)-20,yy=y0+len*.55;q.moveTo(x0,y0-wd/2);q.bezierCurveTo(x0-len*.35,y0-6+wv(o+1,.6)*.2,x0-len*.6+e*.3,yy-14+wv(o)*.6,x0-len+e,yy+wv(o+2)*.9);q.lineTo(x0-len+e+8,yy+wd+wv(o+2)*.9);q.bezierCurveTo(x0-len*.55+e*.3,yy+wd*.7+wv(o)*.6,x0-len*.3,y0+wd+wv(o+1,.6)*.2,x0,y0+wd/2);q.closePath();line(q,6);fill(q,C(c))};
    const T=j.t,ct=Math.cos(T),st=Math.sin(T),tp=(u,v)=>[j.ch.x+u*ct-v*st,j.ch.y+u*st+v*ct]; // u:前 v:下
    if(L.wings){for(const s of[1,0]){const o=Math.sin(this.ph*(this.y>0?16:4)+s)*.16;g.save();g.translate(...tp(-14,4));g.rotate(-.35-s*.35+o);for(let i=0;i<7;i++){const q=new Path2D(),l=150-i*13,y=i*13;q.moveTo(0,y*.4);q.bezierCurveTo(-l*.4,-40+y*.5,-l*.9,-54+y*1.3,-l,-28+y*1.7);q.bezierCurveTo(-l*.7,y*1.3,-l*.3,y*1.1+8,0,y*.4+12);q.closePath();line(q,5);fill(q,C(s?mix(L.wings,'#5a6a9a',.35):i%2?L.wings:mix(L.wings,'#a0b0d8',.25)))}g.restore()}}
    if(L.vane)vaneBack(g,L,j.ch.x-20,j.ch.y+2,this.ph,tint,this);
    if(L.score)scoreBack(g,L,j.ch.x-10,j.ch.y+8,this.ph,tint);
    if(L.seven)xback(g,L,j.ch.x-10,j.ch.y+8,this.ph,tint);
    if(L.ring2&&!tint){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=L.glow;g.lineWidth=5;g.beginPath();g.ellipse(j.ch.x-16,j.ch.y+8,86,86,0,this.ph*2,this.ph*2+4.6);g.stroke();g.beginPath();g.ellipse(j.ch.x-16,j.ch.y+8,102,102,0,-this.ph*1.4,-this.ph*1.4+2);g.stroke();g.restore()}
    // --- マント ---
    if(L.cape){const q=new Path2D(),o=wv(0);q.moveTo(...tp(-18,-6));q.bezierCurveTo(j.ch.x-60+o*.4,j.ch.y+50,j.pel.x-90+o,j.pel.y+30,j.pel.x-104+o*1.5,j.pel.y+112+wv(1)*.6);
      for(let i=1;i<5;i++)q.lineTo(j.pel.x-104+i*26+o*(1.5-i*.3),j.pel.y+(i%2?94:114)+wv(i)*.6);q.bezierCurveTo(j.pel.x+4,j.pel.y+20,...tp(20,40),...tp(16,-6));q.closePath();line(q);fill(q,C(L.cape));
      if(!tint&&!F){g.strokeStyle=mix(L.cape,'#000000',.4);g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(...tp(-10+i*8,10));g.quadraticCurveTo(j.pel.x-50+i*20+o*.6,j.pel.y,j.pel.x-78+i*26+o*(1.2-i*.3),j.pel.y+94);g.stroke()}}}
    if(L.tail)ribbon(...tp(-12,-22),92,12,L.tail,2),ribbon(...tp(-10,-16),70,10,mix(L.tail,'#1a0614',.3),3.4);
    arm(j.s2,j.A2,true); leg(j.h2,j.F2,true);
    if(L.belt)ribbon(j.pel.x-10,j.pel.y-8,58,11,L.belt,5);
    leg(j.h1,j.F1,false);
    if(L.skirt){const o=wv(1),X=j.pel.x,Y=j.pel.y;for(const [q0,c] of[[-1,mix(L.skirt,'#1a0614',.35)],[1,L.skirt]]){const k1=q0>0?j.F2:j.F1,q=poly([[X-22*w*q0,Y-8],[X+24*w*q0,Y-8],[k1.jx+q0*22+o*.3,k1.jy+18+wv(3,.4)],[k1.jx-q0*4+o*.5,k1.jy+34+wv(2,.5)],[X-10*q0+o,Y+66+wv(4,.4)]]);line(q);fill(q,C(c));if(!tint&&!F){g.strokeStyle=L.trim;g.lineWidth=5;g.beginPath();g.moveTo(k1.jx+q0*20+o*.3,k1.jy+13);g.lineTo(k1.jx-q0*4+o*.5,k1.jy+28);g.stroke()}}}
    // --- 胴 ---
    {const W=(fm?25:31)*w,H=TORSO,q=fm?poly([tp(-W,3),[...tp(-W*.98,30),...tp(-14.5*w,56)],[...tp(-15*w,72),...tp(-25*w,H+10)],tp(26*w,H+10),[...tp(16*w,76),...tp(16*w,58)],[...tp(17*w,46),...tp(W*1.16,31)],[...tp(W*1.3,14),...tp(W*.74,-5)],[...tp(9,-13),...tp(-2,-13)],[...tp(-W*.72,-13),...tp(-W,3)]]):poly([tp(-W-5,2),[...tp(-W*1.12,34),...tp(-21*w,H-6)],tp(-22*w,H+10),tp(23*w,H+10),[...tp(W*1.22,40),...tp(W+3,4)],[...tp(W*.5,-12),...tp(6,-13)],[...tp(-W*.8,-14),...tp(-W-5,2)]]);
      line(q);this._to=q;const G=tint||F?C(L.top):(()=>{const z=g.createLinearGradient(...tp(-W-6,0),...tp(W+8,20));z.addColorStop(0,mix(L.top,'#240620',.5));z.addColorStop(.3,mix(L.top,'#240620',.32));z.addColorStop(.36,L.top);z.addColorStop(.8,L.top);z.addColorStop(.86,mix(L.top,'#fff0cf',.35));z.addColorStop(1,mix(L.top,'#fff0cf',.35));return z})();fill(q,G);
      if(L.chest==='bare'){soft(q,...tp(16*w,14),20*w,LT,.55,.7);soft(q,...tp(-10*w,12),19*w,LT,.38,.7);soft(q,...tp(13*w,36),21*w,DK,.5,.3);soft(q,...tp(3*w,18),8*w,DK,.4,2.2);for(let i=0;i<3;i++){soft(q,...tp(18*w,48+i*15),10*w,LT,.42,.6);soft(q,...tp(4*w,48+i*15),10*w,LT,.34,.6);soft(q,...tp(11*w,56+i*15),16*w,DK,.34,.24)}soft(q,...tp(-20*w,56),18*w,DK,.4,2)}
      else{soft(q,...tp(18*w,18),25*w,LT,.36,.9);soft(q,...tp(-20*w,44),24*w,DK,.45,2);for(let i=0;i<5;i++)soft(q,...tp((i%2?13:-7)*w,44+i*10),16*w,i%2?DK:LT,.3,.3,i%2?.5:-.4)}
      if(!tint&&!F){g.save();if(fm)g.clip(q);
        if(L.gris)grisSide(g,(u,v)=>tp(u*w,v));if(L.bod)bodice(g,L,(u,v)=>tp((u+7)*w,v),1);
        if(fm&&L.chest==='gi'){fill(poly([tp(-1,-14),tp(20*w,-12),tp(19*w,4),tp(9*w,20)]),L.skin);g.strokeStyle=L.trim;g.lineWidth=5.5;g.beginPath();g.moveTo(...tp(-3,-13));g.quadraticCurveTo(...tp(4*w,16),...tp(16*w,58));g.moveTo(...tp(21*w,-8));g.quadraticCurveTo(...tp(18*w,14),...tp(-4*w,52));g.stroke()}
        else if(L.chest==='gi'){fill(poly([tp(0,-12),tp(22*w,-10),tp(26*w,16),tp(12*w,56)]),L.skin);g.strokeStyle=mix(L.skin,'#5a1420',.5);g.lineWidth=3;g.beginPath();g.moveTo(...tp(9*w,16));g.quadraticCurveTo(...tp(18*w,24),...tp(26*w,15));g.stroke();
          g.strokeStyle=L.trim;g.lineWidth=7;g.beginPath();g.moveTo(...tp(-3,-12));g.lineTo(...tp(12*w,58));g.lineTo(...tp(27*w,14));g.stroke()}
        else if(L.chest==='bare'){g.strokeStyle=mix(L.top,'#3a0818',.55);g.lineWidth=3.5;g.beginPath();g.moveTo(...tp(-6*w,30));g.quadraticCurveTo(...tp(14*w,42),...tp(31*w,26));g.moveTo(...tp(14*w,6));g.lineTo(...tp(13*w,36));for(let i=0;i<3;i++){g.moveTo(...tp(1*w,48+i*14));g.quadraticCurveTo(...tp(14*w,54+i*14),...tp(26*w,47+i*14))}g.stroke();
          g.strokeStyle=L.trim;g.lineWidth=9;g.beginPath();g.moveTo(...tp(-26*w,-4));g.lineTo(...tp(24*w,74));g.stroke()}
        else if(L.chest==='armor'){fill(poly([tp(-10*w,-8),tp(28*w,-6),tp(33*w,28),tp(12*w,48),tp(-12*w,34)]),mix(L.trim,'#1a0614',.1));fill(poly([tp(2*w,-4),tp(24*w,-3),tp(28*w,16),tp(10*w,22)]),mix(L.trim,'#ffffff',.4));
          g.fillStyle=L.glow;g.beginPath();g.arc(...tp(12*w,26),8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(...tp(12*w,25),3.5,0,7);g.fill();
          g.strokeStyle=mix(L.trim,'#1a0614',.3);g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(...tp(-12*w,56+i*12));g.lineTo(...tp(24*w,56+i*12));g.stroke()}}
        else{g.strokeStyle=L.trim;g.lineWidth=6;g.beginPath();g.moveTo(...tp(10*w,-10));g.lineTo(...tp(15*w,H));g.stroke();fill(poly([tp(-6,-14),tp(24*w,-14),tp(27*w,fm?-4:2),tp(-4,fm?-3:4)]),L.trim)}
        if(L.frog)frogSide(g,L,tp,w);
        g.restore();if(fm){soft(q,...tp(13*w,20),17*w,LT,.4,.8);soft(q,...tp(12*w,40),15*w,DK,.34,.42);soft(q,...tp(-12*w,60),14*w,DK,.36,1.6)}}
      const bq=poly([tp(-24*w,H-10),tp(25*w,H-10),tp(25*w,H+7),tp(-24*w,H+7)]);line(bq,5);fill(bq,C(L.belt||L.trim));
      if(!tint&&!F){const k2=poly([tp(8*w,H-13),tp(23*w,H-13),tp(23*w,H+10),tp(8*w,H+10)]);line(k2,4);fill(k2,mix(L.belt||L.trim,'#fff0cf',.3))}}
    // --- 首と頭 ---
    {const n=seg(j.ch.x+st*4+2,j.ch.y,j.head.x-3,j.head.y+12,13*(fm?w*.66:w),12*(fm?w*.62:w),11*(fm?w*.66:w));line(n.q);fill(n.q,C(mix(L.skin,'#3a0818',.3)));
      g.save();g.translate(j.head.x,j.head.y);g.rotate(j.head.a);const hs=(L.hs||1)*.9;g.scale(hs,hs);this.head(g,L,C,tint,F,line,fill,poly,wv);g.restore()}
    if(L.pad){const q=new Path2D();q.ellipse(j.s1.x-2,j.s1.y-7,(fm?21:29)*w,(fm?15:20)*w,T-.15,Math.PI,0);q.quadraticCurveTo(j.s1.x+22*w,j.s1.y+14,j.s1.x-4,j.s1.y+11);q.closePath();this._pad=q}
    arm(j.s1,j.A1,false);
    if(L.sstar)shStar(g,L,j.s1.x-1,j.s1.y-2,.4,w,line,fill,C,tint||F);if(L.epau&&!tint&&!F)epau(g,L,j.s1.x-1,j.s1.y-15,.4,w,line,fill);
    if(L.pad){line(this._pad);fill(this._pad,C(L.trim));if(!tint&&!F){g.strokeStyle=mix(L.trim,'#ffffff',.6);g.lineWidth=4;g.beginPath();g.ellipse(j.s1.x-2,j.s1.y-7,(fm?15:21)*w,(fm?9:13)*w,T-.15,Math.PI*1.1,Math.PI*1.75);g.stroke();
      if(L.spike){g.fillStyle=mix(L.trim,'#ffffff',.3);g.strokeStyle=INK;g.lineWidth=4;for(const u of[-14,2,16]){const z=poly([[j.s1.x+u-7,j.s1.y-20],[j.s1.x+u-6,j.s1.y-46],[j.s1.x+u+8,j.s1.y-20]]);g.stroke(z);g.fill(z)}}}}
    g.restore();
  }
  head(g,L,C,tint,F,line,fill,poly,wv){const alphaH=g.globalAlpha;
    const hc=C(L.hair),hd=C(mix(L.hair,'#14020e',.5)),hl=C(mix(L.hair,'#fff0cf',.45));
    if(L.hs_==='pony'){const o=wv(1),q=new Path2D();q.moveTo(-14,-22);q.bezierCurveTo(-60+o*.4,-44,-84+o,4,-78+o*1.3,62+wv(2)*.7);q.bezierCurveTo(-64+o,34,-46+o*.5,10,-12,2);q.closePath();line(q);fill(q,hc);if(!tint&&!F){g.strokeStyle=hd;g.lineWidth=4;g.beginPath();g.moveTo(-22,-14);g.bezierCurveTo(-52+o*.4,-18,-66+o,12,-70+o*1.2,44);g.stroke()}}
    if(L.hs_==='long'&&L.fem){const o=wv(1),q=new Path2D();q.moveTo(-2,-44);q.bezierCurveTo(-54,-46,-40+o*.2,20,-66+o*.8,70+wv(2)*.4);q.quadraticCurveTo(-70+o,96,-84+o*1.2,112+wv(3)*.4);q.quadraticCurveTo(-60+o,112,-52+o,98);q.quadraticCurveTo(-52+o,118,-60+o*1.1,130+wv(4)*.4);q.bezierCurveTo(-30+o*.7,110,-24+o*.4,70,-14,34);q.quadraticCurveTo(-4,14,-2,-44);q.closePath();line(q,5);fill(q,hc);if(!tint&&!F){g.save();g.clip(q);for(let i=0;i<7;i++){g.strokeStyle=i%2?hd:hl;g.globalAlpha=alphaH*.6;g.lineWidth=2;g.beginPath();g.moveTo(-8-i*3,-40);g.bezierCurveTo(-28-i*3,-10,-22-i*5+o*.3,40,-40-i*6+o,116);g.stroke()}g.restore();g.globalAlpha=alphaH}}
    else if(L.hs_==='long'){const o=wv(1),q=new Path2D();q.moveTo(-6,-38);q.bezierCurveTo(-46,-36,-44+o*.3,30,-60+o,96+wv(2)*.5);q.lineTo(-40+o,84+wv(3)*.5);q.lineTo(-34+o*.8,108+wv(4)*.5);q.bezierCurveTo(-18+o*.3,60,-8,36,-2,14);q.closePath();line(q);fill(q,hc);if(!tint&&!F){g.strokeStyle=hl;g.lineWidth=4;g.beginPath();g.moveTo(-24,-18);g.bezierCurveTo(-36,14,-32+o*.4,42,-44+o,76);g.stroke()}}
    if(L.feather){for(const [q0,c] of[[0,L.feather],[1,'#fff2dc']]){const o=wv(q0,.5),q=new Path2D();q.moveTo(-18,-26);q.quadraticCurveTo(-46+o,-64+q0*12,-78+o,-70+q0*24);q.quadraticCurveTo(-54+o*.5,-38+q0*14,-18,-18);q.closePath();line(q,5);fill(q,C(c))}}
    if(L.hs_==='mane'){const o=wv(1,.6),q=poly([[6,-30],[-20,-46],[-30,-26],[-56+o*.4,-28],[-44,-6],[-70+o*.6,8],[-46,16],[-60+o*.6,40],[-24,32],[4,20]]);line(q);fill(q,hc)}
    const soft=this._soft;if(L.fem)this.headF(g,L,C,tint,F,line,fill,poly,wv,soft,hc,hd,hl);else{
    // 顔の輪郭
    const f=new Path2D();f.moveTo(-22,-18);f.bezierCurveTo(-20,-36,20,-38,25,-14);f.lineTo(27,-2);f.lineTo(25,12);f.quadraticCurveTo(22,28,8,29);f.quadraticCurveTo(-8,26,-16,10);f.closePath();
    line(f);const mask=L.mask;fill(f,C(L.skin));
    if(!tint&&!F){
      g.save();g.clip(f);g.fillStyle=mix(L.skin,'#4a0c20',.38);g.beginPath();g.moveTo(-30,-40);g.lineTo(-6,-40);g.quadraticCurveTo(-8,8,14,30);g.lineTo(-30,34);g.fill();
      if(mask){g.fillStyle=mask;g.fillRect(-30,4,64,34);g.fillStyle=mix(mask,'#fff0cf',.3);g.beginPath();g.moveTo(16,4);g.lineTo(30,4);g.lineTo(28,24);g.lineTo(19,14);g.fill()}g.restore();
      // 目・まゆ
      if(L.visor){g.fillStyle=INK;fill(poly([[-8,-14],[30,-13],[29,0],[-4,1]]),INK);g.fillStyle=L.glow;fill(poly([[2,-9],[28,-9],[27,-3],[4,-3]]),L.glow);g.fillStyle='#fff';g.fillRect(16,-8,8,3)}
      else if(['hitHi','hitLo','air','air2','down'].includes(this.name)){g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(-1,-9);g.lineTo(9,-3);g.lineTo(-1,3);g.moveTo(27,-9);g.lineTo(18,-3);g.lineTo(27,3);g.stroke()}
      else if(!L.eye&&this.ph%3.3<.11){g.strokeStyle=INK;g.lineWidth=3.5;g.beginPath();g.moveTo(-1,-2);g.lineTo(13,-1);g.moveTo(17,-1);g.lineTo(26,-2);g.stroke()}
      else{for(const [ex,s] of[[6,1],[21,.72]]){g.save();g.translate(ex,-5);g.scale(s,1);fill(poly([[-7,-3],[8,1],[6,6],[-4,5]]),L.eye?L.eye:'#fff');if(!L.eye){g.fillStyle=L.iris||'#8a1c10';g.beginPath();g.arc(2,1.5,4,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(2.4,1.8,2,0,7);g.fill();g.fillStyle='#fff';g.fillRect(.4,-.8,2.2,2.2)}
          g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-8,-4);g.lineTo(9,1);g.stroke();g.strokeStyle=L.brow||mix(L.hair,'#14020e',.4);g.lineWidth=5;g.beginPath();g.moveTo(-9,-13);g.lineTo(10,-5);g.stroke();g.restore()}}
      if(!L.skull&&!L.visor){soft(f,16,-22,22,'#fff0d8',.5,.6);soft(f,14,-8,20,'#1c0610',.42,.36);soft(f,17,7,9,'#fff0d8',.6,1.5);soft(f,3,9,13,'#fff0d8',.3,.8);soft(f,2,18,15,'#1c0610',.34,.8,-.5);soft(f,12,29,13,'#1c0610',.4,.5);soft(f,-16,4,15,'#1c0610',.45,1.8);if(!mask)soft(f,8,8,11,'#ff5a4a',L.lip?.26:.12)}
      if(!mask){g.strokeStyle=mix(L.skin,'#4a0c20',.65);g.lineWidth=2.6;g.beginPath();g.moveTo(17,-1);g.lineTo(20,8);g.lineTo(14,9);g.stroke();
        const yell=['straight','highK','upper','cast','slam','roar','dive','hitHi','air','midK'].includes(this.name);
        if(yell){fill(poly([[7,14],[22,13],[19,23],[10,23]]),'#5a0a14');g.fillStyle='#fff';g.fillRect(9,14,11,3)}else{g.strokeStyle='#5a0a14';g.lineWidth=3;g.beginPath();g.moveTo(8,18);g.lineTo(20,16);g.stroke()}}
      fill((q=>{q.ellipse(-15,2,6,9,.1,0,7);return q})(new Path2D()),mask||mix(L.skin,'#4a0c20',.2));g.strokeStyle=mix(L.skin,'#4a0c20',.6);g.lineWidth=2.2;g.beginPath();g.arc(-15,1,4,-2,1.4);g.stroke();
      if(L.ring){g.strokeStyle=L.trim;g.lineWidth=3;g.beginPath();g.arc(-15,15,5,0,7);g.stroke()}
      if(L.lip){g.fillStyle=L.lip;g.beginPath();g.ellipse(16,17,6,2.6,-.1,0,7);g.fill()}
      if(this.hurt){g.strokeStyle='#8a1420';g.lineWidth=2.6;for(const [x0,y0] of[[-6,8],[-2,12],[20,-20]]){g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+9,y0+4);g.stroke()}}
      if(L.scar){g.strokeStyle='#b8323a';g.lineWidth=3;g.beginPath();g.moveTo(-2,-18);g.lineTo(6,10);g.stroke()}
      if(L.mark){g.fillStyle=L.mark;fill(poly([[2,4],[-4,16],[4,12]]),L.mark);fill(poly([[23,3],[25,15],[20,10]]),L.mark)}
    }
    if(L.beard){const q=poly([[-16,6],[-8,14],[4,12],[24,12],[27,20],[16,54+wv(3,.4)*.3],[2,46],[-10,30]]);line(q);fill(q,hc);if(!tint&&!F){g.fillStyle='#5a0a14';g.fillRect(8,17,11,4)}}
    if(L.hs_==='long'&&!tint&&!F){g.strokeStyle=hl;g.lineWidth=3}
    if(L.hs_==='bun'){for(const [x,y,r] of[[-20,-44,17],[-34,-20,13]]){const q=new Path2D();q.arc(x,y,r,0,7);line(q);fill(q,hc)}}
    if(L.hs_==='mage'){const q=poly([[-6,-40],[-14,-62],[10,-68],[14,-56],[6,-40]]);line(q);fill(q,hc)}
    const H={
      bun:[[-22,16],[-30,-12],[-22,-40],[4,-46],[26,-38],[33,-18],[29,6],[24,-16],[10,-26],[-2,-18],[-10,-4],[-14,16]],
      mage:[[-22,8],[-28,-20],[-18,-40],[6,-45],[26,-36],[28,-24],[4,-28],[-10,-20],[-14,4]],
      swept:[[-20,10],[-36,4],[-30,-8],[-50,-16],[-34,-26],[-44,-44],[-18,-42],[-4,-58],[20,-50],[42,-40],[30,-28],[34,-8],[24,-20],[12,-10],[6,-24],[-6,-10],[-12,4]],
      long:[[-22,30],[-34,6],[-30,-26],[-8,-46],[18,-44],[32,-26],[34,2],[30,18],[25,-2],[20,-20],[8,-28],[-2,-14],[-12,-6],[-13,22]],
      wild:[[-22,14],[-42,8],[-32,-4],[-54,-14],[-36,-22],[-50,-42],[-26,-38],[-26,-60],[-6,-46],[8,-64],[16,-46],[36,-50],[30,-32],[42,-20],[26,-22],[20,-12],[12,-24],[4,-12],[-4,-24],[-12,-4]],
      spike:[[-20,8],[-34,-2],[-26,-10],[-46,-20],[-30,-26],[-44,-46],[-20,-40],[-22,-64],[-2,-48],[10,-68],[16,-46],[38,-54],[30,-34],[36,-22],[26,-24],[18,-14],[12,-26],[2,-14],[-6,-24],[-12,-8]],
      pony:[[-20,6],[-30,-14],[-22,-36],[2,-44],[24,-36],[32,-18],[26,-6],[22,-22],[8,-14],[10,-26],[-6,-12],[-12,10]],
      mane:[[-18,4],[-30,-20],[-14,-44],[8,-50],[30,-40],[28,-22],[14,-28],[-2,-20],[-12,-4]],
      mohawk:[[-24,4],[-40,-10],[-34,-28],[-46,-44],[-24,-46],[-24,-68],[-4,-58],[6,-74],[16,-54],[28,-58],[24,-34],[8,-34],[-10,-30],[-18,-16]],
      flat:[[-20,4],[-26,-20],[-22,-44],[26,-46],[30,-24],[20,-22],[2,-24],[-10,-18],[-13,0]]
    }[L.hs_];
    if(H){const q=poly(H);line(q);fill(q,hc);if(!tint&&!F){g.save();g.clip(q);g.fillStyle=hd;fill(poly([[-50,14],[-50,-14],[-16,-20],[4,-16],[-10,14]]),hd);for(let i=0;i<16;i++){const x=-44+i*5.4;g.strokeStyle=i%3?hd:hl;g.globalAlpha=(i%3?.5:.5)*alphaH;g.lineWidth=i%3?1.6:2;g.beginPath();g.moveTo(x*.35+4,-46);g.quadraticCurveTo(x*.9,-34,x*1.15-4,8);g.stroke()}g.globalAlpha=alphaH;soft(q,10,-36,26,'#fff0d8',.45,.45,-.1);soft(q,-26,-8,22,'#14020e',.5);g.restore()}}
    }
    if(L.hs_==='hood'){const q=new Path2D();q.moveTo(-16,24);q.bezierCurveTo(-44,10,-40,-44,4,-46);q.bezierCurveTo(28,-46,36,-24,31,-12);q.quadraticCurveTo(10,-26,-6,-10);q.quadraticCurveTo(-12,6,-4,26);q.closePath();line(q);fill(q,hc);if(!tint&&!F){g.strokeStyle=hl;g.lineWidth=4;g.beginPath();g.moveTo(0,-39);g.quadraticCurveTo(18,-38,25,-24);g.stroke()}}
    if(L.hs_==='helm'){const q=poly([[-20,24],[-32,0],[-28,-30],[0,-46],[26,-34],[34,-14],[-4,-16],[-2,4],[-6,26]]);line(q);fill(q,hc);const c=poly([[-2,-42],[-28,-66],[-52,-50+wv(1,.4)*.3],[-40,-28],[-26,-26]]);line(c);fill(c,C(L.trim));if(!tint&&!F){g.strokeStyle=hl;g.lineWidth=5;g.beginPath();g.moveTo(2,-37);g.lineTo(23,-28);g.stroke()}}
    if(L.skull&&!tint&&!F){g.fillStyle=INK;fill(poly([[-3,-12],[13,-10],[11,4],[1,5]]),INK);fill(poly([[17,-10],[28,-11],[27,3],[19,3]]),INK);g.fillStyle=L.glow;for(const x of[6,22]){g.beginPath();g.arc(x,-3,3.6,0,7);g.fill()}g.fillStyle='#fff';g.fillRect(5,-5,2,2);fill(poly([[13,4],[18,4],[16,11]]),INK);g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(1,15);g.lineTo(24,14);for(let i=0;i<5;i++){g.moveTo(4+i*4.5,11);g.lineTo(4+i*4.5,20)}g.stroke()}
    if(L.phones){const q=new Path2D();q.ellipse(-12,0,11,15,0,0,7);g.strokeStyle=C(L.phones);if(!tint){g.strokeStyle=INK;g.lineWidth=13;g.beginPath();g.arc(2,-14,35,-3.0,-.7);g.stroke();g.strokeStyle=C(L.phones);g.lineWidth=7;g.beginPath();g.arc(2,-14,35,-3.0,-.7);g.stroke()}line(q);fill(q,C(L.phones));if(!tint&&!F){g.fillStyle=L.glow;g.beginPath();g.arc(-12,0,5,0,7);g.fill()}}
    if(L.hat==='pirate'){const q=poly([[-46,-20],[-30,-42],[-26,-66],[6,-56],[36,-64],[34,-40],[50,-22],[4,-28]]);line(q);fill(q,C(L.hatc));if(!tint&&!F){g.strokeStyle=L.trim;g.lineWidth=5;g.beginPath();g.moveTo(-42,-22);g.quadraticCurveTo(4,-38,46,-24);g.stroke();g.fillStyle='#fff2dc';g.beginPath();g.arc(8,-46,8,0,7);g.fill();g.fillRect(4,-40,8,6);g.fillStyle=INK;g.fillRect(4,-48,3,4);g.fillRect(9,-48,3,4)}}
    if(L.hat==='witch'){const o=wv(1,.5),q=poly([[-54,-16],[-22,-34],[-20,-70],[-44+o*.5,-104],[-10,-92],[24,-34],[56,-18],[4,-26]]);line(q);fill(q,C(L.hatc));const b=poly([[-23,-40],[24,-38],[25,-30],[-23,-31]]);line(b,4);fill(b,C(L.trim))}
    if(L.crown){const q=poly([[-26,-30],[-30,-58],[-14,-44],[-2,-68],[10,-46],[26,-60],[28,-32]]);line(q);fill(q,C(L.crown));if(!tint&&!F){soft(q,0,-48,18,'#fffbe0',.8);g.fillStyle=L.glow;g.beginPath();g.arc(0,-42,5,0,7);g.fill()}}
    if(L.wingcap)for(const s of[1,0]){const q=new Path2D();q.moveTo(-14+s*4,-16);q.quadraticCurveTo(-46,-34,-62+s*8,-66+s*8);q.quadraticCurveTo(-36,-58,-10+s*4,-32);q.closePath();line(q,5);fill(q,C(s?'#c8d4e0':'#ffffff'))}
    if(L.halo&&!tint){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#fff0a0';g.lineWidth=7;g.beginPath();g.ellipse(0,-64+Math.sin(this.ph*3)*3,30,9,-.1,0,7);g.stroke();g.restore()}
    if(L.pin&&!tint&&!F){g.fillStyle=L.pin;for(let i=0;i<5;i++){g.beginPath();g.ellipse(-22+Math.cos(i*1.257)*8,-34+Math.sin(i*1.257)*8,7,5,i*1.257,0,7);g.fill()}g.fillStyle='#ffe060';g.beginPath();g.arc(-22,-34,4,0,7);g.fill()}
    if(L.horn)for(const [x,s] of[[-14,1],[18,.8]]){const q=new Path2D();q.moveTo(x-9*s,-34);q.bezierCurveTo(x-24*s,-60,x-6*s,-84,x+20*s,-90);q.bezierCurveTo(x+2*s,-72,x+4*s,-54,x+10*s,-36);q.closePath();line(q);fill(q,C(L.horn));if(!tint&&!F){g.strokeStyle=mix(L.horn,'#1a0614',.5);g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x-12*s+i*2,-44-i*11);g.lineTo(x+4*s+i*3,-46-i*11);g.stroke()}}}
    if(L.band){const q=poly([[-25,-20],[27,-23],[29,-12],[-23,-8]]);line(q,5);fill(q,C(L.band));if(!tint&&!F){g.fillStyle=mix(L.band,'#fff0cf',.6);g.fillRect(8,-20,12,6)}}
    if(L.hat==='ushanka')ushanka(g,L,4,C,line,fill,poly,!tint&&!F);if(L.curl)curls(g,L,4,C,line,fill,this.ph);if(L.zopf)zopf(g,L,4,C,line,fill,poly,!tint&&!F,this.ph);if(L.tyrol)tyrolHat(g,L,4,C,line,fill,poly,!tint&&!F,this.ph);if(L.bun)bunHat(g,L,4,C,tint,F);if(L.sideb)sideburn(g,L,4,C,fill,poly);if(L.basin)basinHat(g,L,4,C,line,fill,poly,!tint&&!F,this.ph);if(L.goatee)goatee(g,L,4,C,line,fill,poly,0);if(L.seven||L.xp)xhead(g,L,4,C,line,fill,poly,!tint&&!F,this.ph);
  }
  // 女性の頭部: 細い顎、大きな目とまつ毛、唇、丸みのある髪
  headF(g,L,C,tint,F,line,fill,poly,wv,soft,hc,hd,hl){const al=g.globalAlpha,o=wv(1,.7),sk=L.skin,st=L.hs_;
    const strand=(pts,c)=>{const q=new Path2D();q.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)pts[i].length>4?q.bezierCurveTo(...pts[i]):q.quadraticCurveTo(...pts[i]);q.closePath();line(q,5);fill(q,c);return q};
    if(st==='swept'||st==='bob')strand([[2,-44],[-44,-44,-46+o*.2,2,-34+o*.3,34],[-22,42,-6,30],[0,0,2,-44]],hc);
    if(st==='bun')for(const [x,y,r] of[[-18,-46,15],[-33,-26,11]]){const q=new Path2D();q.ellipse(x,y,r,r*.9,-.5,0,7);line(q,5);fill(q,hc);if(!tint&&!F){soft(q,x-3,y-5,r,'#ffffff',.4);g.strokeStyle=hd;g.lineWidth=1.6;g.beginPath();g.arc(x,y,r*.55,.4,3.4);g.stroke()}}
    const f=new Path2D();f.moveTo(-21,-16);f.bezierCurveTo(-20,-37,20,-39,25,-15);f.quadraticCurveTo(26.5,-3,24,7);f.quadraticCurveTo(21,19,13,25.5);f.quadraticCurveTo(9,28,4,25);f.quadraticCurveTo(-11,17,-17,4);f.closePath();line(f,5);fill(f,C(sk));
    if(!tint&&!F){
      soft(f,-14,6,20,'#5a1428',.42,1.5);soft(f,2,24,15,'#5a1428',.3,.6,.5);soft(f,14,-20,24,'#fff6e8',.55,.6);soft(f,17,8,10,'#fff6e8',.5,.9);soft(f,4,9,10,'#ff6a70',.34,.6);soft(f,23,8,7,'#ff6a70',.26,.8);
      if(L.mask){g.save();g.clip(f);g.fillStyle=L.mask;g.beginPath();g.moveTo(-26,7);g.quadraticCurveTo(8,4,32,5);g.lineTo(32,34);g.lineTo(-26,34);g.fill();g.fillStyle=mix(L.mask,'#ffffff',.25);g.beginPath();g.moveTo(17,5);g.lineTo(30,5);g.lineTo(22,22);g.fill();g.restore()}
      const hurt=['hitHi','hitLo','air','air2','down'].includes(this.name),hot=['straight','highK','upper','cast','slam','roar','dive','midK'].includes(this.name),lash='#1c0a14',iris=L.eye||L.iris||'#6a3a1a';
      for(const [ex,s,k] of[[4.6,.92,0],[21,.62,1]]){g.save();g.translate(ex,-3.5);g.scale(s,1);
        if(hurt||(this.ph%3.7<.12)){g.strokeStyle=lash;g.lineWidth=3;g.beginPath();g.moveTo(-9,-1);g.quadraticCurveTo(0,hurt?-6:5,9,hurt?1:0);g.moveTo(-9,-1);g.lineTo(-12.5,-3.5);g.stroke()}
        else{const w=new Path2D();w.moveTo(-8.5,1.5);w.quadraticCurveTo(-3,-9.5,9,-3.5);w.quadraticCurveTo(10,4,3,6.4);w.quadraticCurveTo(-5,7,-8.5,1.5);fill(w,'#ffffff');g.save();g.clip(w);const G=g.createLinearGradient(0,-7,0,7);G.addColorStop(0,mix(iris,'#12040c',.62));G.addColorStop(.55,iris);G.addColorStop(1,mix(iris,'#ffffff',.55));g.fillStyle=G;g.beginPath();g.ellipse(1.8,-.6,5.1,6.4,0,0,7);g.fill();g.fillStyle='#12040c';g.beginPath();g.ellipse(2,-.8,2.3,3.2,0,0,7);g.fill();g.fillStyle='rgba(40,10,24,.32)';g.fillRect(-10,-10,22,5.4);g.fillStyle='#fff';g.beginPath();g.ellipse(-.2,-3,1.9,2.2,0,0,7);g.ellipse(4,2.4,1.1,1.1,0,0,7);g.fill();g.restore();
          g.strokeStyle=lash;g.lineWidth=3.1;g.beginPath();g.moveTo(-9.5,1);g.quadraticCurveTo(-3,-10.5,9.6,-4);g.stroke();g.lineWidth=2.2;g.beginPath();g.moveTo(-9,.6);g.lineTo(-13,-3);g.moveTo(-7,-3.6);g.lineTo(-10.5,-7.2);g.moveTo(-3.6,-6.2);g.lineTo(-5.6,-10);g.stroke();g.strokeStyle=mix(sk,'#5a1428',.6);g.lineWidth=1.1;g.beginPath();g.moveTo(-7,-8);g.quadraticCurveTo(0,-12,8,-7.4);g.stroke()}
        g.strokeStyle=mix(L.brow||L.hair,'#1a0610',.35);g.lineWidth=2.5;g.beginPath();if(hot){g.moveTo(-10,-15.5);g.quadraticCurveTo(1,-17,9,-10.5)}else{g.moveTo(-10,-13);g.quadraticCurveTo(-1,-18.5,9,-13.5)}g.stroke();g.restore()}
      if(!L.mask){g.strokeStyle=mix(sk,'#5a1428',.52);g.lineWidth=1.5;g.beginPath();g.moveTo(21,4.5);g.quadraticCurveTo(23,7.6,19.5,8.4);g.stroke();const lp=L.lip||'#c84a5c';
        if(hot||hurt){const m=new Path2D();m.moveTo(10.5,14.5);m.quadraticCurveTo(15,12.6,20.5,14);m.quadraticCurveTo(20,21.4,15.4,21.6);m.quadraticCurveTo(11,20,10.5,14.5);fill(m,'#5a0a1c');g.save();g.clip(m);g.fillStyle='#fff';g.fillRect(10,12,12,3.2);g.fillStyle='#e0687a';g.beginPath();g.ellipse(15.4,21,3.6,2.4,0,0,7);g.fill();g.restore();g.strokeStyle=lp;g.lineWidth=1.8;g.stroke(m)}
        else{const m=new Path2D();m.moveTo(10,16.4);m.quadraticCurveTo(13.4,13.8,15.6,15);m.quadraticCurveTo(18,13.8,20.6,16);m.quadraticCurveTo(16,20.6,10,16.4);fill(m,lp);g.strokeStyle=mix(lp,'#3a0414',.55);g.lineWidth=1;g.beginPath();g.moveTo(10,16.4);g.quadraticCurveTo(15.4,17.6,20.6,16);g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(15.6,17.9,1.8,.7,0,0,7);g.fill()}}
      const e=new Path2D();e.ellipse(-14.5,3,4.6,7,.15,0,7);fill(e,mix(sk,'#7a2838',.22));if(L.ring){g.strokeStyle=L.trim;g.lineWidth=2.2;g.beginPath();g.arc(-14.5,15,4.4,0,7);g.stroke()}
      if(this.hurt){g.strokeStyle='#a01c2c';g.lineWidth=2;g.beginPath();g.moveTo(-6,10);g.lineTo(2,13);g.moveTo(-3,7);g.lineTo(4,9.6);g.stroke()}
      if(L.mark){g.fillStyle=L.mark;g.beginPath();g.ellipse(14,-20,2.4,3.4,0,0,7);g.fill()}
    }
    // 前髪: 毛束ごとの曲線
    const cap=new Path2D();cap.moveTo(-23,13);cap.bezierCurveTo(-40,-14,-28,-51,5,-50);cap.bezierCurveTo(29,-50,40,-28,31,1);cap.quadraticCurveTo(30,-15,24,-23);cap.quadraticCurveTo(22,-13,15.5,-8.5);cap.quadraticCurveTo(16,-19,11,-26);cap.quadraticCurveTo(6,-13,-3,-8);cap.quadraticCurveTo(-1,-19,-4,-27);cap.quadraticCurveTo(-13,-14,-14,4);cap.quadraticCurveTo(-16,15,-23,13);cap.closePath();line(cap,5);fill(cap,hc);
    if(!tint&&!F){g.save();g.clip(cap);g.globalAlpha=al*.55;for(let i=0;i<13;i++){const x=-30+i*4.8;g.strokeStyle=i%3?hd:hl;g.lineWidth=i%3?1.2:1.7;g.beginPath();g.moveTo(3+x*.12,-51);g.bezierCurveTo(x*.8,-46,x*1.1,-26,x*1.05-2,10);g.stroke()}g.restore();g.globalAlpha=al;soft(cap,4,-38,30,'#ffffff',.6,.22,-.08);soft(cap,-24,0,20,'#14020e',.45,1.5)}
    if(['long','pony','swept','bob','bun'].includes(st)){const n=st==='long'?44:st==='bun'?26:32;strand([[-16,-8],[-25,8,-22+o*.2,n*.6,-15+o*.3,n],[-10,n*.6,-11,2],[-12,-8,-16,-8]],hc)}
  }
}

const blobC={};
function blob(c){if(blobC[c])return blobC[c];const v=document.createElement('canvas');v.width=v.height=64;const g=v.getContext('2d'),G=g.createRadialGradient(32,32,0,32,32,32),[r,q,b]=hex(c);G.addColorStop(0,`rgba(${r},${q},${b},1)`);G.addColorStop(.45,`rgba(${r},${q},${b},.5)`);G.addColorStop(1,`rgba(${r},${q},${b},0)`);g.fillStyle=G;g.fillRect(0,0,64,64);return blobC[c]=v}
// 一度別の面に描き、輪郭の逆光・上からの光・布と肌の質感を重ねてから置く
const LB=[0,1,2].map(()=>document.createElement('canvas'));
function lit(g,f,sx){
  const k=f.look.k||1,m=g.getTransform(),q=clamp(Math.hypot(m.a,m.b),.5,f.fr?2:1.5),W=640*k,H=640*k,ox=W/2,oy=f.y>-1&&f.pose[12]===0?H*.8:H*.72,pw=Math.ceil(W*q),ph=Math.ceil(H*q);
  for(const c of LB)if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}
  const [a,b]=LB.map(c=>c.getContext('2d'));a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,pw,ph);a.setTransform(q,0,0,q,ox*q,oy*q);
  f.body(a,f.pose,0,0,f.spin,1,null);
  if(f.flash<=.45){
    a.setTransform(1,0,0,1,0,0);
    // 質感
    if(LB.tex===undefined)LB.tex=typeof TEX!=='undefined'?TEX.grain:null;
    if(LB.tex){a.globalCompositeOperation='source-atop';a.globalAlpha=.07;a.drawImage(LB.tex,0,0,pw,ph)}
    // 天光と足元の落ち込み
    a.globalCompositeOperation='source-atop';let G=a.createLinearGradient(0,ph*.2,0,ph*.82);G.addColorStop(0,'rgba(255,244,220,.2)');G.addColorStop(.4,'rgba(255,244,220,0)');G.addColorStop(1,'rgba(12,2,16,.42)');a.globalAlpha=1;a.fillStyle=G;a.fillRect(0,0,pw,ph);
    // 逆光: 影絵をずらして縁だけ残す
    const rim=(dx,dy,c,al)=>{b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.globalAlpha=1;b.clearRect(0,0,pw,ph);b.drawImage(LB[0],0,0);b.globalCompositeOperation='source-in';b.fillStyle=c;b.fillRect(0,0,pw,ph);b.globalCompositeOperation='destination-out';b.drawImage(LB[0],dx*q,dy*q);a.globalCompositeOperation='lighter';a.globalAlpha=al;a.drawImage(LB[1],0,0)};
    rim(5,5,STAGE.sun,.5);rim(-4,3,STAGE.glow,.42);
    if(FX.lt>0){rim(f.x<FX.lx?-9:9,0,FX.lc,Math.min(.9,FX.lt*3))}
    a.globalAlpha=1;a.globalCompositeOperation='source-over'}
  // 速さで伸び、着地でつぶれる
  const v=f.busy||f.st==='air'?clamp(Math.abs(f.vv||0)/5200,0,.2):0,sq=f.sq||0,ky=1+v-sq,kx=1/ky;
  g.save();g.translate(f.x+sx,-f.y);g.scale(kx,ky);g.drawImage(LB[0],-ox,-oy,W,H);g.restore()}

// 修行用の木人
function dummy(g,f,p,x,y,al,tint){g.save();g.globalAlpha=al;g.translate(x,-y);g.scale(f.dir,1);g.translate(0,-120);g.rotate(p[12]*.9+(p[2]-.13)*.35);g.translate(0,120);const F=f.flash>.45,q=(c,...a)=>{g.fillStyle=tint||(F?'#fff':c);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.rect(...a);if(!tint)g.stroke();g.fill()};
  q('#5a3a1e',-52,-22,104,22);q('#8a5c30',-30,-268,60,250);q('#6a4422',10,-268,20,250);for(const [yy,l,c] of[[-222,104,'#a8743c'],[-196,96,'#8a5c30'],[-140,88,'#a8743c']]){q(c,-6,yy,l,17);q('#c89a5c',-6,yy,l,5)}q('#a8743c',-4,-70,62,18);q('#d8c08a',-34,-250,68,20);q('#c0402a',-34,-172,68,13);if(!tint&&!F){g.strokeStyle='#4a2c12';g.lineWidth=2;for(const a of[-18,-8,3]){g.beginPath();g.moveTo(a,-226);g.quadraticCurveTo(a+5,-140,a-2,-30);g.stroke()}g.beginPath();g.ellipse(-6,-110,8,15,0,0,7);g.stroke()}g.restore()}
