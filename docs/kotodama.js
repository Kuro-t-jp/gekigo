// ===== 言葉の奪い合いと、語根の共鳴 =====
const ROOTS=[
['spect / spic','見る','respect perspective suspect aspect prospect respective suspicious suspicion prospective inspect spectacle spectator conspicuous'],
['ject','投げる','objective reject subjective objection inject'],
['duc','導く','production reduce conduct reduction productive educate reproduce induce deduce'],
['struct','築く','construction structure destruction structural construct constructive instruct reconstruct'],
['tract','引く','contract attract abstract attraction extract distract subtract'],
['scrib / script','書く','describe subscribe prescription manuscript prescribe ascribe'],
['press','押す','pressure express expression impressive impression impress suppress oppress depress'],
['pos / pon','置く','opposite opposition suppose proposal exposure composition deposit propose expose oppose impose dispose postpone compose'],
['tain','保つ','maintain contain obtain sustainable retain sustain'],
['ced / cess','進む・譲る','access procedure succeed excess proceed excessive exceed recession successive predecessor unprecedented precedent concession concede precede'],
['vers / vert','回る・向く','reverse diversity controversy diverse convert adverse versatile adversity'],
['mit / miss','送る','admit commitment commit submit permit compromise submission dismiss emission transmit emit'],
['cept / ceive','受け取る','concept exception perception exceptional perceive susceptible conceive deceive'],
['dict','言う','predict prediction dictate contradictory contradiction contradict'],
['fer','運ぶ','conference transfer prefer refer preference differ confer infer'],
['fect / fic','作る・なす','effect effective affect efficient sufficient defect deficiency proficiency'],
['form','形','reform formula inform transform informal conform formulate'],
['gress / grad','歩む','congress progress progressive aggressive gradual degrade'],
['pend / pens','ぶら下がる・量る','independent independence dependent expense pension depend compensate suspend'],
['sist / stit','立つ','resistance consistent resist insist persistent persist persistence substitute constitute'],
['spir','息','spirit inspiration spiritual inspire aspire'],
['vis / vid','見る','provide evidence vision visual visible invisible evident revision revise visualize envision'],
['voc / vok','声・呼ぶ','advocate vocabulary provoke invoke evoke'],
['volv / volut','転がる','revolution evolution involve evolutionary evolve revolve'],
['fin','終わり・限り','finance definition define infinite definite finite refine confine'],
['flu','流れる','influence influential fluent affluent fluctuate'],
['gen','生む','generation gene genetic generate ingenious indigenous'],
['mot / mov','動く','remove emotional promote promotion remote emotion motive motivate'],
['pel / puls','駆り立てる','compelling impulse compulsory compel impulsive expel'],
['plic / ply','折る・重ねる','explicit imply implication complicate employ applicant'],
['rupt','破れる','corruption corrupt bankruptcy interrupt disrupt abrupt'],
['sci','知る','conscious consciousness conscience unconscious'],
['sens / sent','感じる','sensitive consent consensus sentiment sensible sensitivity sensation resent'],
['sequ / sue','続く・追う','subsequent sequence consequence consequently pursue'],
['serv','守る・保つ','conservative reserve conservation preserve observe observation preservation conserve'],
['sign','しるし','significant signature assignment significance assign designate'],
['simil / sembl','似た','similar resemble assemble resemblance similarity simultaneous simulate'],
['solv / solut','解く・緩める','resolution resolve dissolve absolute'],
['tend / tens','張る・伸ばす','tend attend extensive intense extend pretend intensity tense contend'],
['test','証言する','protest testimony testify'],
['tribut','割り当てる','contribute contribution distribute attribute'],
['val / vail','価値・力','valuable equivalent evaluate validity prevail valid invaluable'],
['ven','来る','eventually prevent convention intervene invent invention'],
['viv / vit','生きる','survive survival vital vivid revive vitality'],
['clud / clos','閉じる','exclusive conclude disclose exclude'],
['cis','切る','decision precise decisive concise precision'],
['crea / cre','生む・育つ','increase create creative decrease creature'],
['quir / quest','求める','require request requirement inquiry acquire inquire'],
['sum','取る','assume consumer consumption resume assumption presumably consume presume'],
['tect','おおう','protect protective detect'],
['nov','新しい','novel innovation novelty innovate'],
['cur','走る','occur currency occurrence incur'],
['nounc','告げる','announce pronounce renounce'],
['clin','傾く','decline inclined inclination'],
['path','感情','sympathy sympathetic empathy sympathize'],
['strict / strain','締める','strict restrict restriction restraint restrain'],
['forc / fort','力','effort enforce reinforce workforce'],
['vi','道','previous obvious convey trivial']
].map(([r,m,l])=>({r,m,w:l.split(' ').map(e=>WORDS.find(w=>w.en===e)).filter(Boolean)})).filter(o=>o.w.length>2);
const RTM=new Map();ROOTS.forEach((o,i)=>o.w.forEach(w=>RTM.set(w.en,i)));
const rootOf=w=>RTM.has(w.en)?RTM.get(w.en):-1;
const rootNote=w=>{const i=rootOf(w);if(i<0)return'';const o=ROOTS[i];return`<br>語根 <b>${o.r}</b>＝${o.m}　${o.w.filter(x=>x.en!==w.en).slice(0,4).map(x=>x.en).join('、')}`};
{const F=(g,v,s,c,k='#12040c')=>{g.font=`${s}px "Dela Gothic One","Hiragino Kaku Gothic StdN",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=k;g.lineWidth=s*.26;g.strokeText(v,0,0);g.fillStyle=c;g.fillText(v,0,0)};
// 言葉が弧を描いて飛ぶ
PROP.fly=(g,o,u,i)=>{const a=o.a,b=o.b,e=u<.25?0:EASE.in((u-.25)/.75),x0=a.x,y0=-a.y-330,x1=b.x,y1=-b.y-170,x=lerp(x0,x1,e),y=lerp(y0,y1,e)-Math.sin(e*Math.PI)*170;g.globalCompositeOperation='lighter';for(let q=0;q<6;q++){const z=Math.max(0,e-q*.035),r=(90-q*10);g.globalAlpha=.4*(1-q/6);g.drawImage(glow(o.c),lerp(x0,x1,z)-r,lerp(y0,y1,z)-Math.sin(z*Math.PI)*170-r,r*2,r*2)}g.globalCompositeOperation='source-over';g.globalAlpha=1;g.translate(x,y);g.rotate(Math.sin(e*9)*.25);const s=(u<.12?2.2-u*10:1)*(1-e*.35);g.scale(s,s);F(g,o.v,58,o.tc)};
// 同じ語根の言葉が輪になって回り、中心の語根が光る
PROP.reso=(g,o,u,i)=>{const e=EASE.out(Math.min(1,u*4)),a0=Math.min(1,i*3);g.translate(o.x,o.y);g.globalCompositeOperation='lighter';g.globalAlpha=.7*a0;const r=300*e;g.drawImage(glow(o.c),-r,-r,r*2,r*2);g.strokeStyle=o.c;g.lineWidth=6;for(const m of[.62,.95]){g.beginPath();g.ellipse(0,0,250*e*m,120*e*m,0,0,TAU);g.stroke()}const n=o.w.length,P=o.w.map((w,k)=>{const q=k/n*TAU+o.t*2.4;return[Math.cos(q)*250*e,Math.sin(q)*120*e,w]});g.lineWidth=3;g.strokeStyle='#ffffff';g.beginPath();P.forEach(p=>{g.moveTo(0,0);g.lineTo(p[0]+R(-6,6),p[1]+R(-6,6))});g.stroke();g.globalCompositeOperation='source-over';g.globalAlpha=a0;for(const p of P){g.save();g.translate(p[0],p[1]);F(g,p[2],30,'#fff6e0');g.restore()}g.scale(e,e);F(g,o.v,66,'#ffe27a');g.translate(0,56);F(g,o.m,34,'#ffffff')};}
// 奪われた言葉は、敵のまわりを回り続ける
function drawStolen(g,l,E,T){if(!l.length||E.hide)return;const n=Math.min(6,l.length);g.save();for(let i=0;i<n;i++){const a=T*1.1+i/n*TAU,x=E.x+Math.cos(a)*(135+n*8),y=-E.y-215+Math.sin(a)*46+Math.sin(T*2+i)*8,b=Math.sin(a)*.5+.5;g.globalAlpha=.65+b*.35;g.font=`${24+b*9}px "Dela Gothic One",sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#1a0630';g.strokeText(l[i].en,x,y);g.fillStyle='#ecd0ff';g.fillText(l[i].en,x,y)}g.restore()}
SND.steal=function(){this.p(t=>{this.o(t,.5,700,90,.2,'sawtooth');this.n(t,.5,4000,.25,1.4,'bandpass',260);this.o(t+.3,.5,180,60,.3,'square')})};
SND.back=function(){this.p(t=>{[523,659,784,1047,1319].forEach((f,i)=>{this.o(t+i*.055,.4,f,f,.12,'triangle');this.o(t+i*.055,.3,f*2,f*2,.05)});this.n(t,.35,900,.3,1,'bandpass',6000)})};
SND.reso=function(n){this.p(t=>{const b=196*2**((n-2)*2/12);[1,1.26,1.5,2,3].forEach((m,i)=>{this.o(t+i*.03,1.1,b*m,b*m,.13,'triangle');this.o(t+i*.03,.9,b*m*1.004,b*m*1.004,.06,'sawtooth')});this.o(t,.7,98,40,.8)})};

// 影の自分の見た目
const shadowLook=L=>Object.assign(L,{name:'影の'+L.name,job:'昨日までの自分',say:'あの時より、速くなったか？',gim:'前に答えた速さで攻めてくる。それより早く答えろ',skin:'#3a2c50',hair:'#140a20',top:'#1e1234',pant:'#170d28',sleeve:L.sleeve&&'#241640',guard:L.guard&&'#2c1a4c',skirt:L.skirt&&'#1e1234',cape:L.cape&&'#120a20',glove:'#3a2460',boot:'#1a1030',trim:'#8a5aff',belt:'#5a34a8',glow:'#9a6aff',iris:'#ff4a6a',lip:L.fem?'#8a3a7a':L.lip,stage:'void'});
