// ===== 旅の物語: 章の始まり、22か所の会話、結末 =====
const CHAP=[[0,'消えた看板'],[5,'名前をさがす声'],[10,'歌のない英雄'],[15,'北の足跡'],[18,'四人の王'],[21,'最後の一行']],LETS=['I','A','N','G','A'],LETAT=[4,9,14,17,20];
const TALE=M=>{const {say,scene,nar,ff,sil,T,shade,h,drift,page,fl,P,slam}=M.kit,{g,W,H,E1,cl,bg,rays,white,txt,bust,env,DF}=h,t=h.t,cx=()=>W()/2,hero=()=>env.hero();
 const stg=id=>()=>{if(STAGE.id!==id)setStage(id);cam.x=0;cam.z=.95;drawStage(g,W(),H(),H()*.8,t());g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 const night=()=>{bg('#1c2a5a','#050818');fl(70,(a,b,i)=>{g.globalAlpha=.3+.6*Math.abs(Math.sin(t()*.8+i));g.fillStyle='#fff';g.fillRect(a*W(),b*H()*.65,2.2,2.2)});g.globalAlpha=1;g.fillStyle='#0a1024';g.beginPath();g.moveTo(-60,H()+60);for(let i=0;i<=14;i++)g.lineTo(i/14*(W()+120)-60,H()*.72+Math.sin(i*1.1)*22);g.lineTo(W()+60,H()+60);g.fill()},camp=()=>{night();g.save();g.globalCompositeOperation='lighter';g.drawImage(glow('#ff8a3a'),cx()-260,H()*.5-60,520,420+Math.sin(t()*11)*14);for(let i=0;i<5;i++){g.fillStyle=i%2?'#ffb03a':'#ff6a1a';g.globalAlpha=.7;const s=50+Math.sin(t()*9+i*2)*14;g.fill(P([cx()+(i-2)*15-14,H()*.7],[cx()+(i-2)*15,H()*.7-s*1.6,cx()+(i-2)*15+14,H()*.7]))}g.restore();g.strokeStyle='#3a2010';g.lineWidth=12;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(cx()-46*s,H()*.72);g.lineTo(cx()+40*s,H()*.68);g.stroke()}};
 const sea=()=>{bg('#4a6a9a','#0a1830');g.fillStyle='#f8e0b0';g.beginPath();g.arc(cx(),H()*.42,60,0,TAU);g.fill();for(let i=0;i<9;i++){g.fillStyle=mix('#2a5080','#081428',i/9);g.beginPath();g.moveTo(-60,H()+60);for(let q=0;q<=24;q++)g.lineTo(q/24*(W()+120)-60,H()*(.52+i*.055)+Math.sin(q*.8+t()*(1+i*.15)+i*2)*(4+i*2));g.lineTo(W()+60,H()+60);g.fill()}},warm=()=>{bg('#fff4d0','#f0b070');drift(24,-.03,(x,y,i)=>{g.globalAlpha=.6;g.drawImage(glow('#ffffff'),x-16,y-16,32,32);g.globalAlpha=1})},snow=()=>{bg('#5a7aa8','#0a1424');drift(70,.09,(x,y,i)=>{g.globalAlpha=.8;g.fillStyle='#fff';g.beginPath();g.arc(x,y,1.5+i%4,0,TAU);g.fill();g.globalAlpha=1})};
 // 台本: 'h:' 主人公 'p:' ポツ 'b:' 相手 'n:' 地の文。'b!smile:' のように表情をつける
 const play=(back,boss,l,o={})=>l.map((s,i)=>{const m=s.match(/^(\w)(?:!(\w+))?:([\s\S]*)$/),[,w,f,v]=m;if(w==='n'){const a=v.split('|');return scene(2.4+v.length*.075,()=>{if(i===0)o.in?.()},q=>{back();shade(.25);nar(q,a,2.4+v.length*.075)})}
  return say(back,boss,w,v.includes('{')?()=>v.replace('{hero}',CHARS[hero()].name).replace('{fav}',(CHARS[hero()].pf||[])[2]):v,{f:f||(w==='h'?'idle':w==='b'?'calm':0),pt:1,nohero:o.nohero,hide:!boss,in:i===0?o.in:undefined,an:f==='laugh'?'laugh':0,bf:'cold'})});
 const trk=(n,a)=>()=>{SND.track(n);SND.amb(a)};
 const title=n=>({d:3.4,in(){SND.boomDrop();SND.gong();SND.track(n>4?'omen':'title')},dr(u,q){bg('#2a1608','#060204');rays(cx(),H()*.46,'#ffb050',18,.12,.08);drift(16,.05,(x,y,i)=>page(x,y,12+i%3*4,t()*(.5+i%3*.3)+i));const e=E1(cl(.1,.7,q));g.save();g.globalAlpha=e*(1-cl(3,3.4,q));T(n>=5?'終　章':`第${'一二三四五'[n]}章`,cx(),H()*.32,44,'#ffd890');txt(CHAP[n][1],cx(),H()*.49,92*(1.15-e*.15),'#fff6e0',W()*.86);g.fillStyle='#ffc21a';g.fillRect(cx()-W()*.2*e,H()*.6,W()*.4*e,4);g.restore()}});
 const letter=i=>({d:5,in(){SND.reso(4);setTimeout(()=>env.live()&&SND.back(),900)},dr(u,q){night();const e=E1(cl(.4,1.4,q));rays(cx(),H()*.38,'#ffe27a',16,.18*e,.2);g.save();g.translate(cx(),H()*.38+Math.sin(t()*2)*8);g.scale(e,e);g.globalCompositeOperation='lighter';g.drawImage(glow('#ffe27a'),-190,-190,380,380);g.globalCompositeOperation='source-over';T(LETS[i],0,0,170,'#fffbe0','center','#7a4a10',22);g.restore();for(let k=0;k<5;k++){g.globalAlpha=k<=i?1:.3;T(k<=i?LETS[k]:'？',cx()+(k-2)*70,H()*.66,40,k===i?'#ffe27a':'#ffffff')}g.globalAlpha=1;nar(q,[`文字「${LETS[i]}」を拾った。`,i<4?`だれかの言葉の、かけら。あと${4-i}つ。`:'五つの文字が、そろった。並べかえると、ひとつの言葉になる。'],5)}});
 // --- 各地の会話 [戦う前, 勝ったあと] ---
 const D=[
 [['n:京都。寺の経文は、真っ白な紙の束になっていた。','b!cold:止まりなさい。|文字を盗んだのは、あなたですか。','h:ちがう。取り返しに来たんだ。','p:ぼくも！　ぼく、文字だよ！|……たぶん、点だけど。','b!smirk:……点が、しゃべった。|よろしい。言葉を背負う覚悟、薙刀で確かめます。'],
  ['b!smile:見事です。……ごらんなさい。|経文に一行、戻りました。','p!happy:ほんとだ！　「初心」って読めるよ！','b!smile:その点の子を、大切に。|文は、点があって、はじめて終われるのです。']],
 [['n:上海。港の看板も、屋台の品書きも、真っ白。','p:ねえ、これ、どうやって注文するの？','b!shout:身ぶり手ぶりよ！　おかげで三日、|餃子を頼むとカニが来るわ！','h:それは……けっこう、うれしいのでは。','b!grin:うるさい！　腹いせに、相手しなさい！'],
  ['b!laugh:あー、すっきりした！　ほら、品書きが戻ってる！','b:白い影なら、花蓮のほうへ飛んでいったよ。|……泣いてるみたいな声だった。','p!sad:泣いてる、どろぼう？']],
 [['n:花蓮の花市。名札が、ぜんぶ消えていた。','b!smile:いらっしゃい。きれいでしょう。でも、|どれが薬でどれが毒か、もう誰にもわからないの。','p!sad:名前がないと、あぶないんだね……。','b!smirk:ええ。名前は、思いやりなのよ。|……さて。あなたは薬？　それとも毒？'],
  ['b!smile:薬だったみたいね。ふふ、よく効いたわ。','b:忘れな草を一輪あげる。英語では forget-me-not。|「わたしを忘れないで」という名前よ。','p!sad:わすれないで……。|なんだろう。むねが、ちくっとした。']],
 [['b!laugh:おーい！　旅の話、聞かせてよ！|じいちゃんの昔話、言葉が抜けちゃってさ。','b:「むかしむかし、○○が○○して、○○でした」|……ぜんっぜん、わかんない！','p:ぼくの出番が「でした」のあとしかない！','h:取り返したら、一番に聞かせるよ。','b!grin:約束だぞ！　じゃ、まずは手合わせ！'],
  ['b!laugh:昔話、戻った！　……ねえ、最後の一行がさ、|「また会おうね」で終わってる。いい話だ。','p!sad:また……あおうね……？']],
 [['n:シンガポール。摩天楼の屋上に、影がひとつ多い。','b!cold:……追うな。これは、仕事だ。','h!straight:言葉を盗むのが、仕事か！','b!cold:雇い主は、零。|報酬は、おれが失くした言葉を、ひとつ返すこと。','p:それ、ほんとに返してくれるの？','b!cold:……。黙れ。'],
  ['b!sad:……報酬の約束も、消されていた。とんだ道化だ。','b:これを持っていけ。零が落としたものだ。|やつは、これを必死で探していた。','n:焼けこげた紙きれに、光る文字が、ひとつ。','L:0']],
 [['b!sad:腹が減っては、歌は歌えぬ！|……が、肝心の歌詞が、消えたでごわす。','b:草原の長い歌。千年ぶんでごわすぞ。','p:千年も、だれかが覚えてたんだ。','b!smile:忘れたら、次の者がまた教える。|それで千年でごわす。','h:じゃあ、次は自分の番だ。','b!grin:その前に、ひと相撲！'],
  ['b!laugh:ごっつぁんです！　歌が、戻ったでごわす！','b!calm:忘れるのは、恥ではない。|呼び戻してくれる者がいないのが、さびしいのでごわす。']],
 [['n:カイロ。四千年残った文字が、砂のように崩れていく。','b:砂漠では、忘れられた町を何度も見たわ。|最後に残るのは、いつも同じ。','p:なにが残るの？','b!smile:だれかに宛てた、短い手紙。|「元気か」「また会おう」。王の自慢話より、長持ちするの。','b!smirk:さあ、踊りましょう。|あなたが砂になる前に。'],
  ['b!smile:踊ってくれて、ありがとう。碑文が、また読めるわ。','b!calm:「ここに、だれかがいた」ですって。|……ふふ。それだけ。でも、それで十分ね。']],
 [['b!cold:人の子よ。なぜ、取り返す。|忘れれば、苦しみも消えるというのに。','h:苦しいことも、言葉にできたから、越えられた。','p!sad:ぼくは、忘れられるほうが、いたいと思う。','b!smirk:……小さき点が、天より賢いことを言う。|よかろう。その重さ、裁きにて量る。'],
  ['b!sad:わたしは、天に帰る言葉を忘れていた。|忘れたことさえ、忘れていた。','b!smile:いま、思い出したぞ。……「ただいま」だ。']],
 [['b:イラッシャイマセ。時計ハ、ゼンブ、止マリマシタ。','b!sad:主人ノ、最後ノ一語。胸ノ歯車ニ、アリマス。|デモ、読メナク、ナリマシタ。','p!sad:……いっしょだ。|ぼくも、なにかの「最後」だったんだ。','b:最後ハ、カナシイ？','p:わかんない。だから、知りたい。'],
  ['b!smile:読メタ。主人ノ、最後ノ一語。|……「おはよう」。','h:最後の言葉が、おはよう？','b!smile:ハイ。ワタシガ、ハジメテ、目ヲ開ケタ朝デシタ。','p!happy:……最後って、はじまりのことも、あるんだ。']],
 [['n:ロンドン、霧の墓地。墓石は、どれも名無しだった。','b!cold:名を……呼んでくれ……。|わしは……だれだ……。','h:教えてくれ。かならず呼ぶ。','b!shout:それが……思い出せぬのだァ……！'],
  ['n:霧が晴れ、いちばん古い墓石に、文字が戻る。','h!straight:読めたぞ。あんたの名は、骸！','b!smile:おお……呼んだな。|たった一度で……百年の寒さが、消えた。','b:零も、同じだ。|やつは、名を呼ばれるのを、待っておる。','L:1']],
 [['b!shout:英雄の歌を奪う者め！　名乗れ！','h:英雄じゃない。|ただの、単語を覚えてる途中のやつだ。','b!laugh:途中……？　よい名乗りだ！|英雄とは皆、途中の者よ！','p!happy:わあ、話が合いそう。','b!grin:ならば、槍で歌え！'],
  ['b!smile:新しい歌ができた。題は『途中の者』。','p:ぼくも出てくる？','b!laugh:もちろんだ。一行ごとに、必ず出てくるぞ。','p!happy:……文の終わりだ！']],
 [['b:警告。語彙残量、三パーセント。|「友情」「約束」「希望」……該当ナシ。','p!sad:こわくないの？','b!cold:「怖い」……該当ナシ。','h!straight:じゃあ、戦いながら教える！'],
  ['b!smile:語彙、復元。……「怖い」ヲ、確認。|ワタシハ、怖カッタ。','b:追加データ。零ノ足跡ヲ記録。|体重、ゼロ。床ニ、塩分ヲフクム水滴。','p!sad:やっぱり、泣いてるんだ。']],
 [['n:ニューヨーク。言葉のない広告だけが、まぶしく光る。','b:地図も標識もねえ。それでも、ビルは建つ。|なぜだと思う。','h:基礎が、あるから。','b!grin:わかってるじゃねえか。単語も同じだ。|毎日の一段が、てっぺんを支える。','b!shout:おまえの積み方、見せてもらおう！'],
  ['b!smile:いい基礎だ。|地震が来ても、その言葉は崩れねえ。','b:南の海で、白いやつを見た船乗りがいる。行ってこい。']],
 [['b!laugh:よう、遭難者！|……おっと、遭難してるのは、おれのほうか！','b:島の名が消えてな。同じ波を、もう百周だ！','p:目がまわらない？','b!laugh:回りすぎて、一周して、まっすぐ見える！'],
  ['b!laugh:見ろ、海図に名前が戻った！|……ん？　こんな所に、瓶が浮いてるぞ。','n:瓶の中には、空っぽの封筒。|宛名は、海の水でにじんでいた。','p!sad:……この封筒、しってる。|ぼく、この中にいた。']],
 [['b!smile:来ると思ってたわ。|星がひとつ、あなたの肩で光っているもの。','p:ぼく、星じゃないよ。点だよ。','b!smile:同じことよ。|星だって、遠くから見れば、点でしょう？','b!smirk:その封筒の中身、星に聞いてみる？|ただし、わたしに勝ったらね。'],
  ['b:見えたわ。子どもが、ふたり。|ひとりは船に乗って、遠くの国へ行く。','b:残った子が、手紙を書いた。|英語を覚えたてで、たった一行だけ。','h:その一行は？','b!sad:……そこだけ、雲がかかって視えない。|でも、かけらが、ひとつ落ちてきた。','L:2']],
 [['b!laugh:歌詞がないのに満員だよ！|みんな、鼻歌で泣いてんの！','b:けどさ。サビの最後だけ、|どうしても一語、足りないんだよね。','h:いっしょに探す。','b!grin:いいね！　じゃあ、まずは音合わせだ！'],
  ['b!smile:歌詞、戻った！　……あれ？|サビの最後だけ、まだ白いや。','p!sad:ここも、あの子の言葉なのかな。','b!smile:見つけたら、教えて。|そしたら、世界でいちばんの声で歌うからさ。']],
 [['b!cold:静かに。……この氷の下に、|声がひとつ、凍っているの。','b!sad:「まってるね」。|何年も前の、子どもの声よ。','p!sad:……返事は、来たの？','b!cold:来なかった。わたしなら、期待しない。|凍らせてしまえば、痛くないもの。','h!straight:なら、溶かす！'],
  ['b!smile:……少し、溶けたわ。あなたのせいよ。','b!sad:待つ痛みを凍らせたまま、忘れてしまった子がいる。|その冷たさが、零になったのね。']],
 [['b!cold:ガルル……！　オレ、見た。白いヤツ。','b!sad:アイツ、火山に、言葉、捨ててた。|でも、ひとつだけ、捨てられなかった。','p:どんな言葉？','b!shout:忘れた！　力ずくで、思い出させろォ！'],
  ['b!laugh:思い出した！　アイツ、言ってた。|「マタ」って。','h:また……？','b!sad:「また、また」って、泣いてた。|……ホラ、これ、落ちてた。','L:3']],
 [null,['b!pain:……灰にすれば、もう誰も傷つかぬと、思うたのだ。','h:言葉に、傷つけられたのか。','b!sad:「消えてしまえ」と、な。|……たった一言だ。たった一言で、わしは煙になった。','p!happy:じゃあ、ぼくが別の一言、あげる。|……「いてくれて、ありがとう」。','b!smile:……ぬるいわ。……だが、あたたかいな。']],
 [null,['b!sad:昔、わたくしは歌っていたの。|船は、誰ひとり、振り向かなかった。','b!sad:だから、世界ごと静かにしてしまえば、|さびしくないと思ったのよ。','p:ぼく、聞きたい。','n:海の底に、小さな歌がひとつ、のぼっていった。|泡は、もうはじけなかった。','b!smile:……二人も、聞いてくれたのね。']],
 [null,['b!sad:余は、忘れられるのが怖かった。|綴じておけば、永遠だと思うたのだ。','h:使われなかった言葉は、永遠に、だれのものにもならない。','b!sad:……一頁だけ、どうしても綴じられぬ語があった。|零が、泣いて手放さなかったのでな。','b!smile:持ってゆけ。|そして余の書庫の扉を、あけ放っておけ。','L:4']]];
 const TR={京都:'wa'};const R={};
 D.forEach(([a,b],i)=>{const k=REG[i][4],s=stg(CHARS[k].stage||'city'),mk=(l,o)=>l.flatMap(x=>x[0]==='L'?[letter(+x[2])]:play(s,k,[x],o&&x===l[0]?o:{}));if(a)R['pre'+i]=mk(a,{in:()=>{SND.play(false,1);SND.amb(CHARS[k].stage)}});R['post'+i]=mk(b,{in:trk('dojo')})});
 // --- 章 ---
 const SG=['ラーメン','本 屋','BOOKS','道 場','花','CAFE','薬','時計','MUSIC','パン'],SC=['#c8303a','#2a6ab0','#d88a20','#2a8a5a','#7a4ab0'];
 const street=on=>()=>{const G=g.createLinearGradient(0,0,0,H());G.addColorStop(0,on?'#5ab0f0':'#8a98a8');G.addColorStop(1,on?'#ffe8c0':'#d8d4cc');g.fillStyle=G;g.fillRect(-60,-60,W()+120,H()+120);for(let i=0;i<9;i++){const w=W()/8.4,x=i*w-20,hh=H()*(.36+sr(i+4)*.26),c=on?['#e8c8a0','#c8a888','#a8b8c8','#e0b0a0'][i%4]:['#b8b4b0','#a8a4a4','#c0bcb8','#b0acac'][i%4];g.fillStyle=mix(c,'#ffffff',.12);g.fillRect(x,H()*.82-hh,w-4,hh);g.fillStyle=mix(c,'#1a1420',.55);for(let a=0;a<3;a++)for(let b=0;b<Math.floor(hh/70);b++)g.fillRect(x+14+a*w*.29,H()*.82-hh+18+b*62,w*.18,30);const sw=w*.8,y=H()*.6-(i%3)*18;g.fillStyle='#2a1c18';g.fillRect(x+w*.08,y,sw+8,54);g.fillStyle=on?SC[i%5]:'#fbfaf6';g.fillRect(x+w*.08+4,y+4,sw,46);if(on)T(SG[i],x+w*.08+4+sw/2,y+28,Math.min(30,sw/SG[i].length*1.05),'#ffffff')}g.fillStyle=on?'#c8b090':'#a09a94';g.fillRect(-60,H()*.82,W()+120,H()*.3)};
 R.ch1=[title(0),
  ...play(street(0),null,['n:ある朝、町じゅうの看板が、真っ白になっていた。|本も、手紙も、歌詞も。文字だけが、世界から消えていた。','h:……師匠の道場の名前まで、ない。'],{in:trk('omen','city')}),
  scene(6.2,()=>{SND.beat();setTimeout(()=>env.live()&&SND.learn(),2300)},q=>{bg('#e8d8b8','#6a4a30');g.save();g.translate(cx(),H()*.42);g.rotate(-.05);g.fillStyle='#2a1810';g.fillRect(-246,-166,492,332);g.fillStyle='#fffaf0';g.fillRect(-236,-156,472,312);g.strokeStyle='#b8c8e0';g.lineWidth=2;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-210,-110+i*38);g.lineTo(210,-110+i*38);g.stroke()}g.restore();const s=q<2.2?9:lerp(9,54,E1(cl(2.2,2.8,q)));if(q<2.2){g.fillStyle='#17070d';g.beginPath();g.arc(cx()+90,H()*.47,7,0,TAU);g.fill()}else M.kit.potsu(cx()+90,H()*.44,s,'idle');nar(q,['ノートも、まっさらだった。……いや。ひとつだけ、点が残っている。',q>2.6?'点は、ぱちりと、まばたきをした。':''].filter(Boolean),6.2)}),
  ...play(street(0),null,['p:……きみ、ぼくが見えるの？','h!roar:しゃべった！？','p:ぼく、ポツ。なにかの、いちばん最後にいた気がするんだ。|でも、なんの最後だったか、忘れちゃった。','p!sad:文字を消してるのは「零」っていうやつ。|みんなが忘れた言葉を、ひとつずつ、世界から消してまわってる。','h:なら、覚えて取り返す。一語ずつ。','p!happy:ぼくも行く！　……ねえ、名前は？','h!straight:{hero}。好きな言葉は、{fav}。','p!happy:うん、覚えた！　ぜったい、忘れない！']),
  scene(4.6,()=>{SND.track('map');SND.riser(2)},(q,u)=>{warm();const L=env.look();bust(g,L,cx()-40,H()*.44,H()/270,1,t(),'point');M.kit.potsu(cx()+190,H()*.25,34,'happy');nar(q,['こうして、一人と一点の旅がはじまった。','手がかりは、西へ飛んでいった、白い影。'],4.6)})];
 R.ch2=[title(1),...play(camp,null,['n:五つの町に、言葉が戻った。|一人と一点は、草原で火をかこむ。','p!sad:ねえ、{hero}。|ぼく、眠るのが、こわいんだ。','h:どうして？','p!sad:起きたとき、だれもぼくを覚えてなかったら、|ぼくは、いなかったことになるでしょ。','h:じゃあ、毎朝いちばんに呼ぶ。|「ポツ、おはよう」って。','p!happy:……ほんと？　毎朝？　明日も、また？','h:うん。また、明日も。','n:ポツは、その「また」という言葉を、|口の中で、何度もころがしていた。'],{in:trk('dojo')})];
 R.ch3=[title(2),...play(camp,null,['n:旅が進むほど、ポツの体は、すこしずつ薄くなっていった。','h!roar:ポツ！　体が、透けてる！','p!fade:だれかが何かを忘れるたび、|ぼくも、ちょっとずつ消えるみたい。','h:……こうしよう。毎晩、今日覚えた言葉で、一行書く。|その最後に、ポツを置く。','p!happy:ぼくの居場所が、毎日ひとつ、ふえるってこと？','n:その夜のノートには、短い文がひとつ。|そしていちばん最後に、くっきりと黒い点が、ひとつ。'],{in:trk('dojo')})];
 R.ch4=[title(3),
  ...play(snow,null,['n:北へ向かう夜。吹雪の中に、白い影が立っていた。'],{in:trk('grave','ice')}),
  ...play(snow,'zero',['b!cold:…その文字を、返せ。','h!roar:おまえが、零……！','b!sad:…それは、わたしの……。|…わたしの、何だ？','p!sad:きみも、忘れちゃったの？','b!shout:…黙れ。おまえを見ていると、胸が、さわがしい。|…消えろ。なにもかも、消えてしまえ！']),
  ...play(snow,null,['n:影は、吹雪にとけた。|足跡のかわりに、小さな氷の粒が落ちていた。','p!sad:……ねえ。いまの、氷。涙だよ。'])];
 R.ch5=[title(4),
  scene(6,()=>{SND.track('grave');SND.amb('void')},q=>{bg('#2a0a18','#000000');['enma','nereis','lexi'].forEach((k,i)=>{const e=E1(cl(.4+i*.5,1.2+i*.5,q));g.save();g.globalAlpha=e;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=e*.8;g.drawImage(glow(CHARS[k].glow),cx()+(i-1)*W()*.3-250,H()*.08,500,H()*.8);g.restore();sil(k,['flex','throne','throne'][i],cx()+(i-1)*W()*.3,H()*.8,H()/1250,'#0a0206');g.restore()});nar(q,['世界の裏側で、三人の王が、零の前に集まっていた。','炎の王。沈黙の女王。そして、すべての言葉を閉じ込めた王。'],6)}),
  ...play(()=>{bg('#1a0610','#000000')},'zero',['b!cold:…あと四つの扉で、終わる。|…世界は、白紙に戻る。','b!sad:…はじめから何も書かなければ、|…返事を待つことも、ない。'],{nohero:1}),
  ...play(camp,null,['p!sad:王さまたちも、もとは言葉で傷ついた人なんだって。','h:なら、倒すだけじゃだめだ。|話も、聞いてくる。','p!happy:うん。ぼくら、文の途中だもんね。'])];
 R.ch6=[title(5),...play(sea,null,['n:どの陸からも、いちばん遠い海へ。|小さな船が、一人と一点を乗せて進む。','p:五つの文字、そろったね。|並べかえたら、なんて読むんだろう。','p!sad:……ねえ、{hero}。|零のところへ行ったら、ぼく、消えちゃうかもしれない。','p!sad:ぼくがいた文は、きっと、あの子の文だから。','h:消えたら、また書く。','p:……忘れちゃったら？','h!straight:また覚える。何度でも！','p!happy:……うん。じゃあ、こわくないや。'],{in:trk('sea','sea')})];
 // --- 結末 ---
 const white0=()=>{bg('#ffffff','#d8dce8')},towns=l=>q=>{const i=Math.min(l.length-1,Math.floor(q/2.1)),[id,k,p,v]=l[i],r=q-i*2.1;stg(id)();ff(k,p,W()*.66,H()*.95,H()/430,{face:'laugh',an:'laugh'});const e=E1(cl(.1,.5,r));g.save();g.translate(W()*.31,H()*.36);g.rotate(-.05);g.scale(e,e);g.fillStyle='#17070d';g.fillRect(-206,-66,412,132);g.fillStyle='#fff6dc';g.fillRect(-196,-56,392,112);T(CHARS[k].pf[2],0,2,58,'#c8202c');g.restore();nar(r+.5,[v],2.6);white(.7-r*3)};
 const back=l=>{const f=towns(l);return scene(l.length*2.1,()=>{SND.track('title')},f)};
 R.endN=[...play(()=>{bg('#1a0610','#000000')},'zero',['b!sad:…また、忘れられる。','b!sad:…それで、いい。','n:零の姿が、雪のようにほどけていく。|空から、数えきれない文字が降ってきた。'],{in:trk('grave')}),
  back([['temple','tomoe','bow','京都。経文が、朝の読経とともによみがえる。'],['live','hibiki','rock','ロサンゼルス。歌詞が戻る。最後の一語を、のぞいて。'],['sea','soukai','guts','カリブ海。島々に、また名前が灯る。']]),
  ...play(sea,null,['p!sad:世界は、もとに戻ったね。','p!sad:……でも、あの子。|最後に、なんて言おうとしたんだろう。','h:五つの文字は、まだ手の中にある。','n:零は消えた。けれど、だれも、その本当の名を呼ばなかった。|海図にない塔に、答えを知る七人がいるという。'],{in:trk('dojo')}),
  {d:4.6,in(){SND.fanfare()},dr(u,q){bg('#2a4a8a','#040a1c');const e=E1(cl(0,.6,q));g.save();g.globalAlpha=e;txt('世界に、言葉が戻った',cx(),H()*.36,80,'#fff6e0',W()*.86);LETS.forEach((c,i)=>T(c,cx()+(i-2)*96,H()*.58+Math.sin(t()*2+i)*7,66,'#ffe27a','center','#4a2a08',10));T('——まだ、呼ばれていない名前がある',cx(),H()*.76,28,'#a8c0f0');g.restore()}}];
 const type={want:'again',got:0,story:1,get d(){return this.ok&&this.ot?this.ot:1e6},in(){this.got=0;this.ok=0;this.ot=0;SND.track('omen');SND.reso(5)},
  key(c){if(this.ok)return;if(c===this.want[this.got]){this.got++;SND.count(this.got*3);FX.flash?.(.2);if(this.got===5){this.ok=1;this.ot=this.q0+1.7;SND.back();SND.boomDrop();SND.ann('comeback',{f:1})}}else SND.ng?.()},
  dr(u,q){this.q0=q;const k=this.got/5;bg(mix('#1a0610','#ffe9a0',k),mix('#000000','#a85a2a',k));if(k)rays(cx(),H()*.42,'#ffffff',22,.3*k,.2);g.save();g.globalAlpha=.9;ff('zero','kneel',cx(),H()*.98,H()/520,{face:this.ok?'smile':'sad',an:'sob'});g.restore();M.kit.potsu(cx()+W()*.2,H()*.6,40,this.ok?'happy':'sad');
   const pool=[...LETS];for(let i=0;i<this.got;i++)pool.splice(pool.indexOf(this.want[i].toUpperCase()),1);for(let i=0;i<5;i++){const x=cx()+(i-2)*118,y=H()*.3;g.fillStyle=i<this.got?'#ffe27a':'rgba(255,255,255,.16)';g.fillRect(x-48,y+58,96,8);if(i<this.got)T(this.want[i],x,y,120,'#ffffff','center','#c86a1a',18);else if(i===this.got&&q>14)T(this.want[i],x,y,110,'rgba(255,255,255,.28)')}
   pool.forEach((c,i)=>T(c,cx()+(i-(pool.length-1)/2)*74,H()*.12+Math.sin(t()*2+i*2)*6,44,'#ffe27a','center','#4a2a08',8));nar(q,this.ok?['——again。']:['その子の名前を、呼んであげて。','五つの文字を並べかえて、キーボードで打とう。']);white(this.ok?1-(q-this.ot+1.7)*2:0)}};
 R.endT=[...play(()=>{bg('#1a0610','#000000')},'zero',['b!sad:…なぜ、消えない。|…おまえの言葉は、なぜ、何度でも戻ってくる。','p:ぼく、思いだしたよ。','p!sad:昔、遠くへ行く友だちに、手紙を書いた子がいた。|覚えたての英語で、たった一行。','p!sad:でも、手紙は海に落ちて、届かなかった。|待って、待って……その子は、書いたことも忘れちゃった。','b!pain:…やめろ……。','p!sad:行き場をなくしたその言葉が、きみだ。|ぼくは、その一行の、いちばん最後の「点」。'],{in:trk('grave','void')}),type,
  scene(8.4,()=>{SND.track('holy')},q=>{warm();const s='See you again.',n=Math.floor(cl(.8,4.2,q)*s.length+.01);g.save();g.translate(cx(),H()*.38);g.rotate(-.03);g.fillStyle='#fffdf6';g.strokeStyle='#c8a878';g.lineWidth=4;g.fillRect(-W()*.33,-H()*.17,W()*.66,H()*.34);g.strokeRect(-W()*.33,-H()*.17,W()*.66,H()*.34);const v=s.slice(0,Math.min(n,13));g.font=`${Math.min(84,W()*.074)}px "Marker Felt","Comic Sans MS",${DF}`;g.textAlign='left';g.textBaseline='middle';const w=g.measureText('See you again').width;g.fillStyle='#2a3a7a';g.fillText(v,-w/2-14,0);g.restore();if(n>=14)M.kit.potsu(cx()+Math.min(84,W()*.074)*3.3,H()*.39,lerp(60,15,E1(cl(4.2,5,q))),'happy');nar(q,['　それは、たった一行の、約束だった。',q>5?'「また会おうね」。最後の点が、ようやく、文の終わりに帰ってきた。':''].filter(Boolean),8.4)}),
  ...play(warm,'zero',['b!smile:……ああ。そうだ。わたしは、「また」だった。','b!cry:……ずっと、だれかに、返してほしかった。','h!straight:See you again. ……ほら。返事、とどけたぞ！','b!laugh:……とどいた。……うん。とどいたよ。']),
  back([['temple','tomoe','bow','京都。経文が、朝の読経とともによみがえる。'],['temple','karen','heart','花蓮。花の名札が、いっせいに風にゆれた。'],['grave','mukuro','salute','ロンドン。もう名無しの墓は、ひとつもない。'],['live','hibiki','rock','ロサンゼルス。サビの最後の一語は、again だった。'],['ice','hyoka','open','アラスカ。氷の下の声に、返事が届いた。'],['sea','soukai','guts','そして海から、古い手紙が一通、岸に流れ着いた。']]),
  ...play(street(1),null,['n:旅が終わって、いつもの朝。看板には、いつもの名前。','h:ポツ、おはよう。','n:ノートのいちばん最後で、小さな点が、ぱちりとまばたきをした。','p!happy:おはよう、{hero}！　ねえ、今日はなにを覚える？'],{in:trk('title')}),
  {d:7,in(){SND.fanfare();SND.reso(5)},dr(u,q){bg('#ffe9b0','#d86a3a');rays(cx(),H()*.4,'#ffffff',26,.3,.15);const e=E1(cl(0,.7,q));const l=['zero',...['enma','nereis','lexi'],...(env.allies()).slice(0,5)];l.forEach((k,i)=>{const x=cx()+((i%2?1:-1)*Math.ceil(i/2))*W()*.115;ff(k,i?['guts','banzai','peace','hips'][i%4]:'stand',x,H()*.97,H()/(i?740:640),{face:i?'laugh':'smile',an:i?'cheer':0})});g.save();g.globalAlpha=e;txt('See you again.',cx(),H()*.24,96,'#ffd23a',W()*.86);T('忘れても、また会える。何度でも。',cx(),H()*.38,32,'#5a1a10');g.restore();M.kit.potsu(cx()+W()*.36,H()*.2,34,'happy')}}];
 return R};
