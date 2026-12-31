// ===== 場面に合わせて曲の層を出し入れする =====
// 考える間は太鼓と低音だけ。正解した瞬間に旋律と和音が戻り、続けて早く答えるほど旋律が途切れない
{const S=SND;S.ad=true;S.md='free';let win=-9;
const M={free:[1,1,20000,.05],win:[1.3,1.2,20000,.012],think:[0,.28,20000,.22],clash:[0,0,20000,.1],miss:[0,.1,620,.05]};
const i1=S.init;S.init=function(){const was=!!this.ac;i1.call(this);if(was||!this.ac)return;const A=this.ac,g=()=>A.createGain();this.ml=g();this.hm=g();this.ml.connect(this.mu);this.hm.connect(this.mu);
  this.lp=A.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=20000;this.dr=g();const c=A.createDynamicsCompressor();this.mu.disconnect();this.mu.connect(this.lp);this.lp.connect(this.dr);this.dr.connect(c);c.connect(A.destination)};
const set=(p,v,t,k)=>{const x=p.value,n=S.ac.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(x,n);p.setTargetAtTime(v,Math.max(n,t),k)};
S.mood=function(m){if(!this.ad)m='free';this.md=m;if(!this.ac||!this.ml)return;const t=this.ac.currentTime,[a,b,f,k]=M[m];if(m==='win')win=t;
  // 正解の余韻は1小節(極限状態では2小節)。その間に次を答えれば曲は鳴り続ける
  const at=m==='think'?win+(this.sp||.1)*16*(typeof B!=='undefined'&&B?.combo>=10?2:1):t;set(this.ml.gain,a,at,k);set(this.hm.gain,b,at,k);set(this.lp.frequency,f,t,m==='miss'?.05:.03)};
// 決め技の直前に音楽を一瞬止め、期待をためてから戻す
S.drop=function(d){if(!this.ac||!this.dr||!this.ad)return;const p=this.dr.gain,t=this.ac.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(.0001,t+.03);p.setValueAtTime(.0001,t+d);p.linearRampToValueAtTime(1,t+d+.02)};
const tr=S.track;S.track=function(n){if(!(this.run&&this.cur===n)){win=-9;this.mood('free')}tr.call(this,n)};
// 正解の音を、いま鳴っている和音の構成音にする。2音目からは拍の刻みに乗せる
const tone=(i,o)=>S.dg(S.rt+[0,2,4][i%3]+S.sl*Math.floor(i/3),o),live=()=>S.run&&S.bgm&&S.dg&&S.sp;
const ok=S.ok,ct=S.count;
S.ok=function(c=1){if(!live())return ok.call(this,c);this.p(t=>{const b=Math.min(c,6),g=Math.max(t+.05,this.nt);[0,1,2].forEach((k,j)=>{const at=j?g+(j-1)*this.sp:t,f=tone(b%3+k,b>3?3:2);this.v(at,j===2?.42:.2,f,.2,{ty:'triangle',out:this.m,det:[-5,5],cut:7000});this.v(at,.12,f,.07,{ty:'square',out:this.m,cut:4200})})})};
S.count=function(n){if(!live())return ct.call(this,n);this.p(t=>{const f=tone(Math.min(n,9)%9,3);this.v(t+.02,.18,f,.09,{ty:'square',out:this.m,cut:5200})})};
}
