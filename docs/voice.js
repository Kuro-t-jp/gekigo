// ===== 声: 録音済みの英語音声(単語・例文・実況・掛け声)を読み込んで鳴らす =====
// voidx.js の VOX = {p:[ファイル名…], w:{語:[番号,位置,長さ]}, x:{例文}, a:{実況}}
{const S=SND,V=typeof VOX==='undefined'?null:VOX,pk={},bf=new Map();let mx=[],tok=0,cur=null,an=null,bad=0,last=0;
S.ann_=true;
const load=i=>pk[i]||(pk[i]=fetch(V.p[i]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{bad++;delete pk[i];return null}));
const get=async e=>{if(!S.ac||!e)return null;const k=e.join();if(bf.has(k))return bf.get(k);const b=await load(e[0]);if(!b)return null;try{const d=await S.ac.decodeAudioData(b.slice(e[1],e[1]+e[2]));bf.set(k,d);if(bf.size>160)bf.delete(bf.keys().next().value);return d}catch(e){return null}};
const ent=w=>V&&(typeof w==='string'?V.w[w]:V.w[w.en+'|'+w.pos]||V.w[w.en]);
const bus=()=>{const A=S.ac;if(!A)return null;if(!S.vb){S.vb=A.createGain();S.vb.gain.value=1.55;const c=A.createDynamicsCompressor();c.threshold.value=-14;S.vb.connect(c);c.connect(A.destination)}return S.vb};
// 発音中は音楽と効果音を下げて、単語を聞き取りやすくする
const duck=(d,k=.4)=>{const A=S.ac,t=A.currentTime;for(const [n,v] of[[S.mu,S.muV||.2],[S.m,.75]]){if(!n)continue;const q=n===S.m?.62:k;n.gain.cancelScheduledValues(t);n.gain.setTargetAtTime(v*q,t,.02);n.gain.setTargetAtTime(v,t+d,.12)}};
const play=(b,vol=1,rate=1)=>{const A=S.ac,s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=vol;s.connect(g).connect(bus());s.start();s.g=g;return s};
const stop=s=>{try{s.g.gain.setTargetAtTime(0,S.ac.currentTime,.012);s.stop(S.ac.currentTime+.07)}catch(e){}};
const robot=w=>{if(!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.9;const l=speechSynthesis.getVoices().filter(v=>/^en[-_](US|GB)/.test(v.lang)),r=v=>(/premium|enhanced|natural|neural/i.test(v.name)?9:0)+(/Ava|Zoe|Evan|Samantha|Google US|Joelle|Allison/.test(v.name)?4:0)-(/Fred|Albert|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Kathy/.test(v.name)?20:0);l.sort((a,b)=>r(b)-r(a));u.voice=l[0]||null;speechSynthesis.speak(u)}catch(e){}};
S.canSay=()=>!!V&&bad<3||!!window.speechSynthesis&&speechSynthesis.getVoices().some(v=>/^en/i.test(v.lang));
// 単語を読む。ex:true なら続けて例文も読む
S.say=async function(w,ex){if(!this.voice)return;const o=typeof w==='string'?{en:w}:w,t=++tok;if(cur){stop(cur);cur=null}try{window.speechSynthesis?.cancel()}catch(e){}
  if(!this.ac){return}const b=await get(ent(o));if(t!==tok)return;if(!b){robot(o.en);S.lastSay='robot:'+o.en;return}
  if(an){stop(an);an=null}for(const m of mx)stop(m);mx=[];cur=play(b);cur.t1=this.ac.currentTime+b.duration;duck(b.duration);S.lastSay=o.en;
  const x=ex&&o.ex&&V.x[o.en];if(!x)return;const c=await get(x);if(t!==tok||!c)return;setTimeout(()=>{if(t!==tok||!this.voice)return;cur=play(c,.95);duck(c.duration,.3);S.lastSay='ex:'+o.en},b.duration*1000+320)};
// 例文だけを読む。録音がなければブラウザの声で読む
S.sayEx=async function(w){if(!this.voice||!w.ex)return;const t=++tok;if(cur){stop(cur);cur=null}try{window.speechSynthesis?.cancel()}catch(e){}if(!this.ac)return;const c=V&&V.x[w.en]?await get(V.x[w.en]):null;if(t!==tok)return;if(!c){robot(w.ex);S.lastSay='robotx:'+w.en;return}if(an){stop(an);an=null}for(const m of mx)stop(m);mx=[];cur=play(c);cur.t1=this.ac.currentTime+c.duration;duck(c.duration);S.lastSay='ex:'+w.en};
S.hush=()=>{tok++;if(cur)stop(cur);if(an)stop(an);cur=an=null;try{window.speechSynthesis?.cancel()}catch(e){}};
// 実況。単語の発音中は割り込まない
S.ann=async function(n,o={}){if(!this.on||!this.ann_||!V||!V.a[n]||!this.ac)return 0;const n0=performance.now();if(!o.f&&n0-last<(o.gap||700))return 0;last=n0;const b=await get(V.a[n]);if(!b)return 0;if(cur&&cur.t1>this.ac.currentTime)return 0;if(an&&!o.mix)stop(an);const s=play(b,o.v||.8,o.r||1);if(o.mix)mx=[...mx.slice(-2),s];else an=s;S.lastAnn=n;return b.duration};
// 技の掛け声(英語)。声は人物ごとに決まる
// [声, 高さ] f1〜f4 は女性、m1〜m4 は男性
const VO={ousmane:['m2',.98],grete:['f1',1.02],vito:['m4',1.08],valentina:['f4',1],jackson:['m3',1.06],molino:['m4',.98],taisa:['m2',.88],maestro:['m3',.84],riki:['m2',.9],toki:['f4',1.05],yume:['f2',1.12],makoto:['m1',1],moku:['m2',.8],mikoto:['f1',1],ai:['f3',1],raika:['f3',1.05],hyoka:['f2',1],karen:['f1',1.04],hibiki:['f4',1.08],seira:['f2',1.05],karakuri:['f3',1],tomoe:['f4',1.1],hongyu:['f3',1.1],aisha:['f1',1],bryn:['f4',1.06],nereis:['f1',.98],rose:['f3',.98],narin:['f1',1.08],haneul:['f2',1.1],mirage:['f2',.98],tsubaki:['f1',1.1],
 kaen:['m4',1],tetsu:['m2',1],kage:['m1',1],juga:['m2',1.06],kouki:['m1',.92],futa:['m4',1.18],lexi:['m2',.92],soukai:['m3',.95],dairai:['m2',1.02],mukuro:['m2',.88],kouyoku:['m4',.95],zero:['m1',.88],enma:['m2',.84],mateo:['m3',1.05],elsol:['m3',1],jabari:['m1',.95]};
S.voOf=L=>VO[L.id]||(L.fem?['f1',1]:['m1',1]);
let lk=0;S.kiai=function(f,k,o={}){if(!f||f.look.dummy||f.look.id==='moku')return;const n=performance.now();if(!o.now&&n-lk<1300)return;lk=n;const [v,r]=this.voOf(f.look);this.lastVo=f.look.id+':'+v;this.ann(v+'c'+(k??Math.random()*8|0),{f:1,mix:1,v:o.now?.85:.64,r})};
S.preload=async()=>{if(!V)return;for(let i=V.p.length-1;i>=0;i--){if(V.p[i][0]==='x')continue;await load(i);if(bad>2)return}};
// 例文の録音は量が多いので、出題された語の分だけ先に取りに行く
S.warmEx=w=>{const e=V&&V.x[w.en];if(e&&S.ac&&S.voice)get(e)};
S.warm=ws=>{if(V)for(const w of ws){const e=ent(w);if(e)get(e)}};
}
