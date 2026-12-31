// ===== 文字の置き場所をゆずり合わせる =====
// 技の文字・擬音・数字を毎コマ見渡し、重なれば空いた所へずらす。置けなければ、弱いほうを引っこめる。
{const RANK={say:0,sign:0,ole:0,banner:0,ono:1,num:2},M=document.createElement('canvas').getContext('2d'),WC=new Map(),txt=o=>o.k==='ole'?'¡OLÉ!':String(o.v),wide=(v,s)=>{let w=WC.get(v);if(w===undefined){M.font='900 100px "Dela Gothic One","Arial Black",sans-serif';w=M.measureText(v).width/100;if(WC.size>400)WC.clear();WC.set(v,w)}return w*s};
document.fonts?.ready?.then(()=>WC.clear());
globalThis.isTxt=k=>RANK[k]!==undefined;
const hitB=(a,b,p=0)=>a.x0<b.x1-p&&a.x1>b.x0+p&&a.y0<b.y1-p&&a.y1>b.y0+p;
globalThis.LAY_ON=true;globalThis.LAYM=null;
// 大きな輪が重なりすぎると人物が見えなくなる。同時に4つまで
globalThis.capRing=L=>{if(!LAY_ON)return;const r=L.filter(o=>o.k==='ring'&&o.e>200&&!o.flat);for(let i=0;i<r.length-4;i++)r[i].life=Math.min(r[i].life,r[i].t+.03)};
globalThis.layText=(VW,VH,GY,T,res)=>{const z=cam.z,L=[];
  for(const o of FX.list){if(RANK[o.k]===undefined)continue;if(o.k==='say'){const k=o.f.look.k||1;M.font='800 26px "M PLUS 1p",sans-serif';const w=(o.w0??=M.measureText(o.v).width)+52;L.push({o,w:w*z,h:86*z,r:0,big:1,sx:o.f.x-o.f.dir*30,sy:-o.f.y-330*k});continue}
    const s=o.s||44,rot=Math.abs(o.k==='ole'?.09:o.k==='banner'?.06:o.k==='sign'?o.r??.07:o.rot||0);let w=wide(txt(o),s)+s*.36,h=s*(o.k==='num'?1.24:1.24);
    // 画面より広い文字は、入る大きさまで縮める
    if(LAY_ON&&o.k!=='num'){const m=VW*.9/z;if(w>m){o.s*=m/w;h*=m/w;w=m}o.zm=clamp(m/w,1,1.3)}
    L.push({o,w:w*z,h:(h+w*Math.sin(rot)*.8)*z,r:RANK[o.k],big:s>=44})}
  if(!L.length)return;
  const at=q=>{const o=q.o,cx=((q.sx??o.x)+(o.ox||0)-cam.x)*z+VW/2,n=o.k==='num'?.31:0,cy=((q.sy??o.y)+(o.oy||0))*z+GY-q.h*n;return{x0:cx-q.w/2,x1:cx+q.w/2,y0:cy-q.h/2,y1:cy+q.h/2}};
  const meas=()=>{if(LAYM){const B=L.filter(q=>!q.o.hid&&1-q.o.t/q.o.life>.35).map(q=>({b:at(q),k:q.o.k}));LAYM.f++;let c=0,e=0;for(let i=0;i<B.length;i++){for(let j=i+1;j<B.length;j++){const a=B[i].b,b=B[j].b,ox=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),oy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);if(ox>0&&oy>0&&ox*oy>.2*Math.min((a.x1-a.x0)*(a.y1-a.y0),(b.x1-b.x0)*(b.y1-b.y0))){c=1;const k=[B[i].k,B[j].k].sort().join('+');LAYM.p[k]=(LAYM.p[k]||0)+1}}const a=B[i].b;if(B[i].k!=='num'&&(a.x0<-20||a.x1>VW+20||a.y0<-20))e=1}LAYM.c+=c;LAYM.e+=e}};
  if(!LAY_ON)return meas();
  // 強い順、同じ強さなら新しい順に場所を取る
  L.sort((a,b)=>a.r-b.r||b.big-a.big||(a.big?b.o.t-a.o.t:a.o.t-b.o.t));const P=[...res];
  // 連打の言葉は新しい3つまで。古いものから消す
  {const w=L.filter(q=>q.r===2&&q.big).sort((a,b)=>a.o.t-b.o.t);for(const q of w.slice(3))q.o.life=Math.min(q.o.life,q.o.t+.08);const o=L.filter(q=>q.r===0&&q.o.k!=='say').sort((a,b)=>a.o.t-b.o.t);for(const q of o.slice(2))q.o.life=Math.min(q.o.life,q.o.t+.12)}
  for(const q of L){const o=q.o;let b=at(q);const mv=(dx,dy)=>{o.ox=(o.ox||0)+dx/z;o.oy=(o.oy||0)+dy/z;b=at(q)};
    // 画面の中へ
    if(q.r<2||q.big){const dx=b.x0<8?8-b.x0:b.x1>VW-8?VW-8-b.x1:0,dy=b.y0<T?T-b.y0:0;if(dx||dy)mv(q.w>VW?0:dx,dy)}
    let h=P.filter(p=>hitB(b,p,0));
    if(h.length){
      // 数字は、新しいものに場所をゆずって消える
      if(q.r===2&&!q.big&&h.some(p=>p.r===2)){o.hid=1;o.life=Math.min(o.life,o.t+.02);continue}
      let best=null;for(const p of h)for(const [dx,dy] of[[0,p.y0-b.y1-3],[0,p.y1-b.y0+3],[p.x0-b.x1-4,0],[p.x1-b.x0+4,0]]){const n={x0:b.x0+dx,x1:b.x1+dx,y0:b.y0+dy,y1:b.y1+dy},d=Math.abs(dx)*1.15+Math.abs(dy);if(n.x0<4||n.x1>VW-4||n.y0<T-4||n.y1>GY+60||d>q.h*3.2+q.w*.9||P.some(r=>hitB(n,r,0)))continue;if(!best||d<best[2])best=[dx,dy,d]}
      if(best){mv(best[0],best[1]);o.hid=0}else{o.hid=1;if(!['sign','ole','banner'].includes(o.k)||h.some(p=>p.o&&p.o.k!=='num'))o.life=Math.min(o.life,o.t+.04);continue}
    }else o.hid=0;
    b.o=o;b.r=q.r;b.big=q.big;P.push(b)}
  meas()
}}
