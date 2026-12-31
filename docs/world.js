// ===== 投げ・大技の追加 =====
const grab=function*(a,d){yield*rush(a,d,84);one(a,'cast',null);yield .04;FX.spark(d.x,-180,'#ffffff',.5,a.dir);SND.guard();d.st='held';d.busy=true;d.to('hitLo',.05);yield .07};
const hold=(d,x,y,rot)=>{d.st='held';d.x=x;d.y=y;d.pose[12]=rot};
Object.assign(SP,{
  *suplex(a,d,m){yield*grab(a,d);const x0=a.x;go(a,'roar',.18);for(let t=0;t<=1;t+=.075){const q=EASE.in(t)*Math.PI;hold(d,x0+a.dir*Math.cos(q)*92,Math.sin(q)*230,-a.dir*d.dir*-q*1.0);a.pose[12]=-q*.45;yield .016}a.pose[12]=0;hit(a,d,{p:{x:d.x,y:-40},pw:1.9,dmg:m,launch:420,kb:-260});ground(d.x,col(a),1.4);yield .16},
  *swing(a,d,m){yield*grab(a,d);SND.super();const x0=a.x;go(a,'cast',.05);for(let i=0;i<44;i++){const q=i*(.14+i*.011);a.spin=q;hold(d,x0+Math.cos(q)*150*a.dir,70,1.57);d.gT=.1;if(i%6===0){SND.whoosh();FX.add({k:'ring',x:x0,y:-120,s:120,e:300,life:.3,c:col(a),w:10,flat:1})}yield .016}a.spin=0;d.dir=-a.dir;hit(a,d,{p:body(d,10),pw:1.6,dmg:m*.6,launch:380,kb:900});yield .3;hit(a,d,{p:body(d,10),pw:.8,dmg:m*.4,launch:200,kb:60})},
  *driver(a,d,m){yield*grab(a,d);go(a,'crouchU',.05);yield .07;ground(a.x,col(a),.6);go(a,'charge',.08);const x0=a.x;a.gT=d.gT=1;for(let t=0;t<=1;t+=.06){a.y=EASE.out(t)*430;a.spin=t*9;hold(d,x0+a.dir*14,a.y+60,3.14);yield .016}yield .05;SND.fire();FX.lines=.9;FX.linesC=col(a);for(let t=0;t<=1;t+=.13){a.y=430*(1-t);a.spin+=1.2;hold(d,x0+a.dir*14,Math.max(0,a.y+20),3.14);FX.add({k:'line',x:a.x+R(-60,60),y:-a.y,vy:-1200,s:6,life:.25,c:col(a)});yield .016}a.y=0;a.spin=0;hit(a,d,{p:{x:d.x,y:-60},pw:2,dmg:m,launch:560,kb:120});ground(d.x,col(a),1.8)},
  *barrage(a,d,m){yield*rush(a,d,112);a.gT=1.2;FX.lines=.8;FX.linesC=col(a);const n=16;for(let i=0;i<n;i++){one(a,['jab','straight','body','cast'][i%4],i%2?'fh':'nh');for(let q=0;q<3;q++){const y=-R(70,270);FX.add({k:'slash',x:d.x-a.dir*R(20,130),y,rot:R(-.25,.25),s:R(70,130),life:.12,c:col(a)})}hit(a,d,{p:body(d,95),pw:.38,dmg:m*.6/n,kb:16,hs:.014});a.x+=a.dir*3;yield .026}go(a,'windP',.08);a.aura=2;yield .16;a.aura=0;one(a,'straight','nh');yield .03;hit(a,d,{at:'nh',pw:2,dmg:m*.4,down:1,kb:820})},
  *drill(a,d,m){a.busy=true;face(a,d);go(a,'crouchU',.05);yield .06;go(a,'dive',.05);a.gT=1;SND.super();const x0=a.x,x1=d.x-a.dir*70;for(let i=0;i<30;i++){a.spin=i*1.1;a.y=70+Math.sin(i*.2)*14;a.x=i<10?lerp(x0,x1,i/10):d.x-a.dir*70;FX.add({k:'ring',x:a.x+a.dir*30,y:-a.y-90,s:20,e:120,life:.2,c:col(a),w:9});if(i>=10&&i%4===0)hit(a,d,{p:body(d,40),pw:.45,dmg:m*.12,kb:40,hs:.02});yield .016}a.spin=0;a.y=0;one(a,'midK','nf');hit(a,d,{p:body(d),pw:1.6,dmg:m*.4,down:1,kb:760})},
  *skychase(a,d,m){yield*rush(a,d,92);go(a,'crouchU',.05);yield .05;one(a,'upper','nh');yield .04;hit(a,d,{at:'nh',pw:1.2,dmg:m*.15,launch:1050,kb:10,slash:-1.5});for(let i=0;i<4;i++){vanish(a);yield .05;const s=i%2?-1:1;a.dir=s;a.x=d.x-s*96;a.y=d.y+10;a.hide=0;one(a,['highK','straight','midK','axeUp'][i],['nf','nh','nf','nf'][i]);yield .025;hit(a,d,{p:{x:d.x,y:-d.y-150},pw:.7,dmg:m*.13,launch:460,kb:6,slash:R(-1.5,1.5)});yield .06}a.dir=a.base;a.x=d.x-a.dir*60;a.y=d.y+80;go(a,'slamUp',.05);yield .1;one(a,'slam','nh');yield .03;hit(a,d,{p:{x:d.x,y:-d.y-150},pw:2,dmg:m*.33,launch:-1500,kb:60,slash:1.4});yield .1;ground(d.x,col(a),1.8);for(let t=0;t<.16;t+=.016){a.y*=.7;yield .016}a.y=0},
  *spikes(a,d,m){a.busy=true;face(a,d);go(a,'slamUp',.1);a.y=90;yield .14;a.y=0;one(a,'slam','nh');ground(a.x,col(a),1.4);for(let i=0;i<4;i++){for(const s of[-1,1])FX.add({k:'pillar',x:a.x+s*(90+i*110),y:0,s:240+i*70,life:.42,c:fc(a)});SND.fire();FX.shake(13);yield .07}for(let i=0;i<4;i++){hit(a,d,{p:body(d),pw:i<3?.6:1.6,dmg:m*(i<3?.2:.4),launch:i<3?260:820,kb:40});yield .06}},
  *cage(a,d,m){a.busy=true;face(a,d);go(a,'sky',.08);SND.super();d.st='frozen';for(let i=0;i<3;i++)FX.add({k:'circle',x:d.x,y:-30-i*120,flat:.24,s:130,life:1,c:col(a)});yield .25;for(let i=0;i<8;i++){const q=i/8*TAU;FX.add({k:'line',x:d.x+Math.cos(q)*330,y:-160+Math.sin(q)*210,vx:-Math.cos(q)*1500,vy:-Math.sin(q)*950,s:9,life:.22,c:col(a)});FX.slash(d.x,-160,col(a),q,240);SND.whoosh();if(i%2)hit(a,d,{p:body(d,50),pw:.5,dmg:m*.13,kb:0});d.st='frozen';yield .05}hit(a,d,{p:body(d,10),pw:1.8,dmg:m*.48,launch:700,kb:220});FX.add({k:'firework',x:d.x,y:-160,s:330,life:.7,c:col(a)})}
});
Object.assign(EL,{blade(x,y,p){for(let i=0;i<2+p*2;i++)FX.slash(x+R(-20,20),y+R(-30,30),i%2?'#ffffff':'#c8d8ff',R(-1.6,1.6),R(110,210))},sand(x,y,p){for(let i=0;i<8*p+3;i++)FX.add({k:'puff',x,y,vx:R(-420,420),vy:R(-420,60),dr:.93,s:R(12,34),life:R(.3,.6),c:i%2?'#ffe0a0':'#d8a860'})}});
Object.assign(SHOT,{blade:'crescent',sand:'boulder'});
Object.assign(ULT,{
  *blade(a,d,m){FX.dark=1;go(a,'crouchU',.1);SND.super();yield .4;d.st='frozen';for(let i=0;i<10;i++){FX.add({k:'iai',x:d.x,y:-R(90,260),rot:R(-1.2,1.2),life:.5,c:'#c8d8ff'});a.x=d.x+(i%2?-1:1)*190;a.dir=i%2?1:-1;go(a,'straight',.02);SND.whoosh();yield .055}a.dir=a.base;a.x=d.x+a.base*170;go(a,'guard',.04);yield .4;SND.ko();FX.dark=.3;yield*many(a,d,m,10,{sl:1,t:.04})},
  *sand(a,d,m){go(a,'sky',.1);SND.super();for(let i=0;i<30;i++)FX.add({k:'puff',x:d.x+R(-420,420),y:-R(0,420),vx:R(300,900),s:R(40,90),life:R(.8,1.5),c:'#e8c080'});for(const x of[-190,190,0])FX.add({k:'tornado',x:d.x+x,y:0,s:x?420:680,life:1.4,c:'#ffd070'});for(let i=-3;i<4;i++)FX.add({k:'spike',x:d.x+i*110,y:0,s:300-Math.abs(i)*40,m:'rock',life:1.2});yield .3;SND.ko();yield*many(a,d,m,13,{up:1})}
});
const ultOf=L=>ULT[(L.look||L).ultk||(L.look||L).el];

// ===== 旅で出会う者たち =====
Object.assign(CHARS,{
  tomoe:{name:'巴',en:'TOMOE',el:'blade',job:'薙刀の女武者',skin:'#f2cdb0',hair:'#1a1018',hs_:'long',band:'#ffffff',top:'#f8f4ec',chest:'gi',trim:'#d8203a',sleeve:'#f8f4ec',pant:'#8a1a34',pants:'wide',boot:'#f8f4ec',glove:'#f2cdb0',belt:'#d8203a',glow:'#c8d8ff',iris:'#6a2a1a',b:.9,k:1.02,fist:15,lip:'#c8303a',weapon:'naginata',brow:'#1a1018',stage:'temple',gim:'選択肢が一つずつ現れる',gk:'karen',sp:[['月輪斬','crescents'],['一閃','iai'],['籠目斬り','cage']],ult:'千本月華',tr:'間合い',td:'「速い」の判定が広い',say:'いざ、尋常に。言の葉で勝負！',win:'礼に始まり、礼に終わる。よい勝負でした。'},
  hongyu:{name:'紅玉',en:'HONGYU',el:'fire',job:'旋風脚の女拳士',skin:'#f4c8a4',hair:'#241018',hs_:'bun',pin:'#ffd040',top:'#c8102a',chest:'suit',trim:'#ffd040',pant:'#c8102a',pants:'tight',boot:'#241018',glove:'#ffd040',belt:'#ffd040',skirt:'#c8102a',glow:'#ff8a2a',iris:'#8a3a10',b:.9,k:1,fist:15,lip:'#d02a3a',ring:1,wrap:'#ffffff',stage:'city',gim:'波で選択肢が揺れる',gk:'soukai',sp:[['百烈連打','barrage'],['炎旋脚','firespin'],['流星百脚','starrain']],ult:'紅蓮飛龍',tr:'闘志',td:'5連続以上で威力が15%上がる',say:'いくよ！ 蹴りの速さで、あたしに勝てる？',win:'再来！ また、かかってきな！'},
  aisha:{name:'アイシャ',en:'AISHA',el:'sand',job:'砂漠の舞踏拳士',skin:'#b8764a',hair:'#140c10',hs_:'long',band:'#ffd060',top:'#1a8a9a',chest:'suit',trim:'#ffd060',pant:'#1a8a9a',pants:'wide',boot:'#ffd060',glove:'#ffd060',belt:'#ffd060',skirt:'#e8a020',glow:'#ffd070',iris:'#2a8a5a',b:.88,fist:15,lip:'#a02a3a',ring:1,mark:'#ffd060',idle:'iIce',stage:'desert',gim:'単語が一拍遅れて見える',gk:'hibiki',sp:[['砂塵旋風','tornado'],['砂棘','quake'],['蜃気楼','clones']],ult:'大砂嵐の宴',tr:'毒花',td:'いつでも威力が8%上がる',say:'砂に書いた文字は消える。心に書いた文字は？',win:'星がきれいね。さあ、旅を続けて。'},
  bryn:{name:'ブリュン',en:'BRYN',el:'thunder',ultk:'light',job:'北海の戦乙女',skin:'#f6d8c4',hair:'#e8c860',hs_:'long',wingcap:1,top:'#8a98b0',chest:'armor',trim:'#e8eef8',sleeve:'#f0f0f4',guard:'#c8d4e4',pant:'#f0f0f4',pants:'tight',boot:'#8a98b0',glove:'#c8d4e4',belt:'#b03040',skirt:'#3a4a7a',cape:'#b03040',glow:'#8ad8ff',iris:'#2a6ad0',b:1,k:1.07,fist:16,lip:'#c04a50',weapon:'spear',stage:'ice',gim:'選択肢が凍り、出るのが遅れる',gk:'hyoka',sp:[['天槍雨','lances'],['神鳴り','thunder'],['突貫','jet']],ult:'終末の光',tr:'祝福',td:'各戦の始めに体力が10回復する',say:'戦士よ、汝の言葉に魂はあるか！',win:'見事。汝の名を、歌に残そう。'},
  enma:{name:'焔魔',en:'ENMA',el:'fire',boss:1,four:1,job:'四天王・灼熱の暴君',skin:'#a83020',hair:'#ff9a20',hs_:'mane',horn:'#2a1a18',beard:1,top:'#a83020',chest:'bare',trim:'#ffb020',pant:'#2a1210',pants:'wide',boot:'#ffb020',glove:'#3a1a14',belt:'#ffb020',glow:'#ff5a14',eye:'#fff080',mark:'#ffb020',tat:'#ffb020',pad:1,spike:1,b:1.6,k:1.18,fist:25,idle:'iBull',stage:'volcano',gim:'体力が減ると激昂し、制限時間が縮む',gk:'juga',sp:[['獄炎陣','spikes'],['火山弾','meteors'],['地獄落とし','driver']],ult:'煉獄滅界',tr:'闘志',td:'5連続以上で威力が15%上がる',say:'言葉など灰にしてくれる！ 燃え尽きろォ！',win:'フハハハ！ 記憶ごと燃えたか！'},
  nereis:{name:'ネレイス',en:'NEREIS',el:'water',boss:1,four:1,job:'四天王・深淵の女王',skin:'#b8d8e0',hair:'#1a7a8a',hs_:'long',crown:'#ffd870',top:'#0a4a6a',chest:'armor',trim:'#7af0e0',sleeve:'#0a4a6a',guard:'#7af0e0',pant:'#0a3a5a',pants:'tight',boot:'#7af0e0',glove:'#b8f0f0',belt:'#ffd870',skirt:'#0a5a7a',cape:'#083a5a',glow:'#40f0e0',eye:'#c8fff0',lip:'#3a5aa0',b:.98,k:1.14,fist:16,ring2:1,idle:'iKing',stage:'abyss',gim:'波で選択肢が揺れる',gk:'soukai',sp:[['深海渦','whirl'],['大海獣の腕','vines'],['水牢','cage']],ult:'深淵大海嘯',tr:'荒波',td:'空中乱舞の威力が50%上がる',say:'沈みなさい。言葉の届かぬ、深い底へ。',win:'泡になって、忘れておしまい。'}
});
Object.assign(CHARS,{
  rose:{name:'ローズ',en:'ROSE',el:'palm',job:'下町の女子ボクサー',skin:'#8a5236',hair:'#1a0c10',hs_:'pony',band:'#e02040',tail:'#e02040',top:'#e02040',chest:'suit',trim:'#ffffff',pant:'#ffffff',pants:'tight',boot:'#e02040',glove:'#e02040',belt:'#1a1a24',glow:'#ff5a6a',iris:'#5a2a14',b:.95,k:1.01,fist:23,lip:'#b02a40',ring:1,stage:'city',gk:'juga',gim:'体力が減ると激昂し、制限時間が縮む',sp:[['百裂連打','barrage'],['大砲拳','jet'],['地響き打ち','quake']],ult:'千秒殺',tr:'闘志',td:'5連続以上で威力が15%上がる',say:'リングに上がったら、泣き言はなしだよ。',win:'十数える前に、もう一語覚えな。'},
  mateo:{name:'マテオ',en:'MATEO',el:'wind',job:'踊る格闘術カポエイラ',skin:'#9a6040',hair:'#2a1810',hs_:'mohawk',top:'#9a6040',chest:'bare',trim:'#ffe040',pant:'#ffffff',pants:'wide',boot:'#9a6040',glove:'#ffe040',belt:'#1aa050',tail:'#ffe040',glow:'#8aff5a',iris:'#2a7a3a',b:1.02,k:1.03,idle:'iWind',stage:'live',gk:'futa',gim:'風で選択肢の位置が入れ替わる',sp:[['回転の宴','firespin'],['逆立ち旋風','tornado'],['空の輪舞','skychase']],ult:'太陽祭',tr:'追い風',td:'正解するたび体力が少し戻る',say:'踊ろうぜ！ リズムに乗れたら、君の勝ちだ！',win:'いいステップだった。また踊ろう！'},
  elsol:{name:'エル・ソル',en:'EL SOL',el:'light',job:'覆面の空中殺法レスラー',skin:'#c88a5a',hair:'#e8a010',hs_:'hood',mask:'#c8102a',top:'#c88a5a',chest:'bare',trim:'#ffd040',pant:'#c8102a',pants:'tight',boot:'#ffd040',glove:'#c8102a',belt:'#ffd040',cape:'#ffd040',glow:'#ffd84a',eye:'#ffffff',b:1.36,k:1.05,fist:20,idle:'iBull',stage:'live',gk:'dairai',gim:'肉が厚く、傷が通りにくい',sp:[['太陽落とし','airthrow'],['大回転投げ','swing'],['虹の反り投げ','suplex']],ult:'黄金の日輪',tr:'頑強',td:'受ける傷が20%減る',say:'アミーゴ！ 太陽は決して沈まないのさ！',win:'観客に感謝を！ 君にも感謝を！'},
  narin:{name:'ナリン',en:'NARIN',el:'beast',job:'ムエタイの女王',skin:'#b87a50',hair:'#180c10',hs_:'bun',pin:'#ffd040',band:'#ffd040',top:'#6a1a8a',chest:'suit',trim:'#ffd040',pant:'#6a1a8a',pants:'bare',boot:'#b87a50',glove:'#ffffff',belt:'#ffd040',wrap:'#ffffff',glow:'#ff8a3a',iris:'#6a3a14',b:.92,k:1.01,fist:16,lip:'#a83040',tat:'#4a2414',stage:'temple',gk:'seira',gim:'選択肢が回りながら現れる',sp:[['虎爪連撃','claws'],['空中百烈','airbarrage'],['首相撲投げ','suplex']],ult:'白虎王爪',tr:'逆境',td:'体力が半分以下で威力が30%上がる',say:'祈りは済ませた。さあ、始めよう。',win:'膝をついても、心はつかないこと。'},
  haneul:{name:'ハヌル',en:'HANEUL',el:'star',job:'空を蹴るテコンドー選手',skin:'#f6d4bc',hair:'#3a2a5a',hs_:'pony',top:'#ffffff',chest:'gi',trim:'#2a4ad0',sleeve:'#ffffff',pant:'#ffffff',pants:'wide',boot:'#f6d4bc',glove:'#f6d4bc',belt:'#14141c',tail:'#2a4ad0',glow:'#7a9aff',iris:'#2a4aa0',b:.88,k:1.02,fist:15,lip:'#d05060',stage:'storm',gk:'karen',gim:'選択肢が一つずつ現れる',sp:[['連環脚','crescents'],['天空踵落とし','skyaxe'],['螺旋蹴り','drill']],ult:'銀河落とし',tr:'俊足',td:'「速い」の判定が広い',say:'空より高く蹴るって決めたの。',win:'次は、もっと高いところで会おうね！'},
  jabari:{name:'ジャバリ',en:'JABARI',el:'rock',job:'大地の槍を持つ戦士',skin:'#6a3e28',hair:'#e8b040',hs_:'mane',top:'#6a3e28',chest:'bare',trim:'#e8b040',pant:'#a83a1a',pants:'wide',boot:'#6a3e28',glove:'#e8b040',belt:'#e8b040',mark:'#ffffff',tat:'#ffffff',glow:'#ffa830',iris:'#8a5a10',b:1.2,k:1.1,fist:19,weapon:'spear',idle:'iBeast',stage:'steppe',gk:'kouki',gim:'守りが堅く、遅い正解は威力が落ちる',sp:[['獅子突き','tackle'],['大地の牙','quake'],['槍の雨','lances']],ult:'大地崩し',tr:'頑強',td:'受ける傷が20%減る',say:'獅子は、狩る前に名を名乗る。',win:'おまえの名を、焚き火の歌に加えよう。'},
  mirage:{name:'ミラージュ',en:'MIRAGE',el:'flower',job:'月夜に舞う女怪盗',skin:'#f4d0bc',hair:'#c8384a',hs_:'long',hat:'witch',hatc:'#1a1420',top:'#1a1420',chest:'suit',trim:'#e8e0f0',sleeve:'#1a1420',pant:'#1a1420',pants:'tight',boot:'#c8384a',glove:'#ffffff',belt:'#c8384a',cape:'#5a1a3a',glow:'#ff6a9a',iris:'#3a8a6a',b:.87,k:1.01,fist:15,lip:'#c8203a',ring:1,idle:'iIce',stage:'live',gk:'kage',gim:'煙幕で選択肢が一瞬かすむ',sp:[['薔薇吹雪','petals'],['消失の一撃','blink'],['花火の幕引き','fireworks']],ult:'深夜零時の薔薇',tr:'星詠み',td:'15%の確率で威力が2倍になる',say:'今宵いただくのは、あなたの語彙よ。',win:'予告状どおり。では、ごきげんよう。'},
  tsubaki:{name:'椿',en:'TSUBAKI',el:'shadow',job:'影縫を追うくノ一',skin:'#f2ccb0',hair:'#2a1a3a',hs_:'pony',mask:'#3a1a4a',top:'#4a1a5a',chest:'gi',trim:'#ff5a7a',pant:'#2a1238',pants:'tight',boot:'#1a0c24',glove:'#1a0c24',belt:'#ff5a7a',tail:'#ff5a7a',glow:'#c85aff',iris:'#8a2a8a',b:.87,k:1,fist:15,weapon:'blade',idle:'iNin',stage:'bamboo',gk:'hibiki',gim:'単語が一拍遅れて見える',sp:[['椿の陣','cage'],['三角跳び','triangle'],['落花潜り','sink']],ult:'落椿千斬',tr:'身代わり',td:'各戦の最初の誤答は無傷',say:'影縫の行方、力ずくでも聞き出します。',win:'……情けは無用。ですが、お見事でした。'}
});
CHARS.lexi.four=CHARS.zero.four=1;CHARS.lexi.job='四天王・辞書を統べる王';CHARS.zero.job='四天王・言葉を消すもの';
for(const k in CHARS){CHARS[k].id=k;CHARS[k].gk??=k}
CHARS.kage.stage='live';CHARS.dairai.stage='steppe';CHARS.karen.stage='temple';CHARS.karakuri.stage='city';
{const e=CHARS;e.tetsu.sp=[['大地割り','quake'],['岩石投げ','driver'],['大岩落とし','throwrock']];e.dairai.sp=[['百裂張り手','palms'],['大回転投げ','swing'],['ぶちかまし','tackle']];e.juga.sp=[['爪牙乱舞','claws'],['大車輪落とし','wheel'],['喉輪落とし','suplex']];e.kaen.sp=[['業火柱','pillars'],['彗星火脚','comet'],['百火拳','barrage']];e.raika.sp=[['招雷','thunder'],['瞬雷脚','blink'],['雷鳴百脚','starrain']];e.lexi.sp=[['文字嵐','letters'],['空中魔導波','airbeam'],['大辞典','book']];e.futa.sp=[['竜巻','tornado'],['螺旋棍','drill'],['天降脚','dive']];e.kouyoku.sp=[['光槍','lances'],['聖光柱','circle'],['天翔連撃','skychase']]}

// ===== 設定(出身・身長・好きな英単語・物語) =====
const PF={
kaen:['東京','176cm','passion','下町の道場で育った。師匠の名前が看板から消えた朝、文字を奪う者を追うと決めた。'],
raika:['仙台','165cm','swift','元・陸上短距離の選手。烈火の幼なじみで、無茶をする彼を放っておけず旅に出る。'],
tomoe:['京都','170cm','dignity','薙刀の家に生まれた師範。代々の巻物から文字が消え、守り人として旅人の力を試す。'],
hongyu:['上海','168cm','challenge','雑技団の花形から格闘家へ。強い相手と聞けば海も渡る。負けず嫌いで涙もろい。'],
karen:['花蓮(台湾)','163cm','bloom','花屋の娘で毒草の研究者。笑顔のまま急所を突く。花言葉を千個言える。'],
futa:['桂林(中国)','158cm','freedom','竹林で老師に棒術を習う若者。旅の話を聞くのが大好き。成人したばかり。'],
kage:['シンガポール','174cm','shadow','摩天楼を渡る忍びの末裔。零に雇われたが、報酬の約束の「言葉」を消されて疑い始める。'],
dairai:['ウランバートル','186cm','endurance','草原で馬と相撲を取って育った横綱。食べた羊の数だけ単語を覚えたと言い張る。'],
aisha:['カイロ','169cm','horizon','隊商の護衛をしながら星と詩を学ぶ。砂に埋もれた碑文を読める最後の一族。'],
kouyoku:['アテネ','181cm','justice','神殿に降りた天空の番人。人の言葉を愛しすぎて、天に帰る方法を忘れた。'],
karakuri:['プラハ','167cm','precision','時計職人が作った人形。胸の歯車には、亡き主人の最後の一語が刻まれている。'],
mukuro:['ロンドン','178cm','memory','名を忘れられた武者の亡霊。誰かが自分の名を呼ぶまで、墓所を離れられない。'],
bryn:['オスロ','183cm','honor','戦士の歌を集める戦乙女。歌詞が次々と消え、怒りの槍を手に空を駆ける。'],
kouki:['サンクトペテルブルク','190cm','logic','凍った研究所で目覚めた機械騎士。語彙が欠けるたび、心も欠けると知った。'],
tetsu:['ニューヨーク','192cm','foundation','高層ビルを素手で組んだ男。基礎のない建物と、基礎のない学びを許さない。'],
soukai:['カリブ海','188cm','adventure','七つの海を渡る船長。海図の地名が消えて漂流中。宝より言葉が恋しい。'],
seira:['アタカマ砂漠','164cm','infinite','世界一星の見える砂漠の魔女。星座の名が消えるたび、空が一つ暗くなる。'],
hibiki:['ロサンゼルス','172cm','volume','歌詞を失ったバンドの女性ギタリスト。音だけで客を泣かせる腕を持つ。'],
hyoka:['アラスカ','167cm','calm','氷河の村の舞姫。感情を凍らせて生きてきたが、旅人の熱さに少し溶けた。'],
juga:['ハワイ島','184cm','wild','火山のふもとで獣に育てられた。生まれて初めて覚えた言葉は「友」だった。'],
enma:['アイスランドの火口','215cm','destroy','四天王の一人。本を燃やした煙から生まれた暴君。燃やすほど、己の名も忘れていく。'],
nereis:['南極の海底','190cm','silence','四天王の一人。沈んだ都の女王。声を失った悲しみから、世界を静かにしようとする。'],
lexi:['サマルカンドの大書庫','202cm','definition','四天王の一人。すべての言葉を己の辞書に閉じ込め、誰にも使わせまいとする王。'],
rose:['シカゴ','172cm','rhythm','父の古いジムを継いだ元王者。看板の文字が消えても、殴る音で客を呼び戻した。'],
mateo:['リオデジャネイロ','178cm','joy','海辺の広場で踊りと格闘を教える。歌の歌詞が消えた日、代わりに太鼓を叩き続けた。'],
elsol:['メキシコシティ','180cm','smile','素顔を誰も知らない国民的英雄。子どもたちに自分の名を呼んでもらうため戦う。'],
narin:['チェンマイ','168cm','respect','寺の境内で拳を磨いた女王。試合の前に必ず、覚えた言葉を一つ唱える。'],
haneul:['ソウル','171cm','sky','名前の意味は「空」。その文字が辞書から消え、自分の名を取り戻す旅に出た。'],
jabari:['ナイロビ','194cm','lion','口伝の物語を守る村の戦士。文字がなくても言葉は残ると信じている。'],
mirage:['パリ','169cm','mystery','盗まれた言葉を盗み返す怪盗。予告状の文字だけは、なぜか消えない。'],
tsubaki:['熊本','163cm','truth','影縫の妹弟子。里を捨てた彼の本心を確かめるため、影を追って世界を巡る。'],
zero:['座標なし','187cm','nothing','四天王の頂点。忘れられた言葉の集まり。誰かに覚えていてほしかった、ただそれだけの存在。']};
for(const k in PF)CHARS[k].pf=PF[k];

// ===== セリフ: 攻撃・連撃・被弾・窮地・超必殺 =====
const QT={
kaen:[['おらぁっ！','まだまだァ！','これが炎の拳だ！'],['止まらねえぞ！','燃え上がれ！'],['ぐっ…効くじゃねえか！','まだ立てる！'],'ここからが、本当の勝負だ！','灰も残さねえ！！'],
raika:[['遅いよ！','はっ！','もらった！'],['見えてる？','まだ上げるよ！'],['きゃっ…やるじゃん','いったぁ…！'],'追い込まれてからが、速いんだから！','千の雷、受けてみな！！'],
tomoe:[['はあっ！','そこです！','隙あり！'],['乱れませぬ','月は満ちました'],['くっ…見事','不覚…！'],'この身、折れても退きませぬ！','散りなさい、月と共に！！'],
hongyu:[['ハイッ！','アチョーッ！','どう？'],['ノッてきた！','ほらほらほらっ！'],['あいたっ！','やったなー！'],'こんなの、まだ準備運動！','紅蓮の龍よ、舞い上がれ！！'],
karen:[['うふふ','咲いて！','おやすみなさい'],['きれいに散るわね','毒が回ってきた？'],['あら…痛い','花が散るわ…'],'枯れる前が、いちばん強いのよ？','百の花に、埋もれなさい！！'],
futa:[['そーれっ！','へへん！','ひゅうっ！'],['風が笑ってる！','目、回った？'],['うわっと！','いてて…'],'おいら、まだ飛べるもんね！','ぜーんぶ、吹っ飛べーっ！！'],
kage:[['……散れ','遅い','影は、そこだ'],['数えるな。避けろ','闇に踊れ'],['……ッ','読まれた、だと'],'……影は、消えぬ','無明に、沈め！！'],
dairai:[['どすこいっ！','はっけよい！','ふんっ！'],['のこった、のこった！','まだまだでごわす！'],['ぬうっ…','こたえるでごわす…'],'土俵際が、いちばん燃えるでごわす！','千手、張り倒すッ！！'],
aisha:[['さあ、踊って','砂に還れ！','ふっ！'],['まぼろしよ、全部','砂は数えきれない'],['あっ…','足を取られた…！'],'砂漠の夜は、ここから冷えるの','嵐よ、すべてを覆って！！'],
kouyoku:[['裁きを！','悔いよ！','光あれ！'],['天が見ている','まだ問いは続く'],['くっ…人の身で','翼が…！'],'地に落ちても、光は消えぬ！','天空よ、審判を下せ！！'],
karakuri:[['カチリ','命中、デス','サア、ドウゾ'],['調子、上々','歯車、全開'],['ギギ…ッ','部品ガ、外レタ'],'マダ、止マリマセン……！','玉屋ァァァ！！'],
mukuro:[['斬る…','応えよ…','覚えているか…'],['名を…呼べ…','まだ…足りぬ…'],['骨身に…染みる…','おお…'],'死は…とうに済ませた…！','冥府の門よ、開けェ！！'],
bryn:[['うおおっ！','貫け！','戦士の歌を！'],['雷よ、続け！','歌え、槍よ！'],['ぐうっ…よき一撃！','盾が…！'],'この血が歌になる！','終末の光に、焼かれよ！！'],
kouki:[['攻撃、実行','命中率、百','排除スル'],['出力、上昇','連撃、継続'],['損傷、軽微','警告、警告'],'限界突破ヲ、許可スル！','衛星、照準。発射ァ！！'],
tetsu:[['ぬぅん！','重いぞ！','砕けろ！'],['土台から崩す！','まだ積むぞ！'],['む…良い拳だ','ぐぬぬ…'],'基礎は、揺るがん！','山ごと、受け止めてみろォ！！'],
soukai:[['そらよっ！','錨を上げろ！','波に乗れ！'],['大漁、大漁！','舵は渡さねえ！'],['おおっと！','船が揺れるぜ…'],'嵐の夜ほど、血が騒ぐ！','七つの海よ、飲み込めェ！！'],
seira:[['当たり','ほら、星が','読めてる'],['星が並んだわ','まだ流れるわよ'],['あら…外れた？','視えなかった…'],'いちばん暗い夜に、星は光るの','銀河ごと、落としてあげる！！'],
hibiki:[['イェア！','鳴らすぜ！','ワン、ツー！'],['アンコールだ！','もっと叫べ！'],['ノイズかよ…！','音が割れた…'],'ラストナンバーは、これからだ！','全員、ぶっ飛べーーッ！！'],
hyoka:[['凍てなさい','静かに','そこ'],['音も凍る','まだ冷えるわ'],['…っ','少し、熱い…'],'溶けない。絶対に','すべて、止まりなさい！！'],
juga:[['ガウッ！','喰らえ！','グルルァ！'],['血が沸くゥ！','逃がさねえ！'],['ギャンッ！','グゥ…'],'手負いの獣を、なめるなァ！','引き裂いてやらァァ！！'],
enma:[['燃えろォ！','塵が！','ぬるい！'],['灰になれ！','フハハハハ！'],['ぬうっ！？','小癪な…！'],'我が怒り、天をも焦がすぞォ！','世界よ、燃え落ちろォォ！！'],
nereis:[['沈みなさい','静かに…','溺れて'],['もう息もできない','底は、まだ先'],['泡…？','わたくしの海が…'],'海は、怒るとこわいのよ','深淵よ、口を開けなさい！！'],
lexi:[['誤字だ','削除する','頁に還れ'],['定義し直してやろう','余の筆は止まらぬ'],['な…未収録の技だと','紙が…破れる…'],'余の辞書に「敗北」はない！','万の言葉に、押し潰されよ！！'],
rose:[['シュッ！','ジャブジャブ！','ほらガード！'],['ラッシュ行くよ！','まだ一分半ある！'],['効いた…でも立つ！','いいの持ってるね'],'ダウンはしても、負けはしない！','テンカウント、数えなァ！！'],
mateo:[['ヘイッ！','ほいさ！','回るぜ！'],['ノッてるかい？','祭りだ祭りだ！'],['おっとっと！','リズムが乱れた！'],'アンコールは、ここからさ！','太陽より熱く、踊れェ！！'],
elsol:[['ソォイ！','つかまえた！','受けてみろ！'],['カウント、ワン、ツー！','会場が揺れてるぞ！'],['マスクは渡さん！','ぐおおっ！'],'ヒーローは、三カウント目で返すのさ！','太陽よ、落ちてこォい！！'],
narin:[['シッ！','そこ！','えいっ！'],['虎が目を覚ます','息が続く？'],['うっ…重い','やるわね'],'女王は、最後の鐘まで退かない','白き虎よ、駆けなさい！！'],
haneul:[['ヤッ！','たあっ！','蹴るよ！'],['もっと高く！','空まで届け！'],['きゃっ！','まだ飛べる！'],'わたしの空は、落ちない！','銀河まで、蹴り上げる！！'],
jabari:[['オオッ！','貫く！','大地よ！'],['獅子が吠える','太鼓を鳴らせ！'],['むうっ','よい牙だ…'],'傷は、戦士の文字だ！','大地よ、立ち上がれェ！！'],
mirage:[['頂戴するわ','ふふっ','ごめんあそばせ'],['拍手はまだ？','幕は上がったまま'],['あら、無粋ね','ドレスが…！'],'逃げ道は、いつも三つ用意してあるの','零時の鐘が鳴るわよ！！'],
tsubaki:[['せいっ！','そこ！','散って！'],['花は、まだ落ちぬ','逃がしません'],['くっ…','手裏剣が…'],'任務は、果たします…！','椿のごとく、落ちよ！！'],
zero:[['…消えろ','…無い','…忘れろ'],['…もう、意味はない','…何も、残らない'],['…痛い？ これが…','…なぜ、覚えている'],'…消さなければ。消さなければ','…すべて、無に還れ！！']};
for(const k in QT)CHARS[k].qt=QT[k];

// ===== 単語ごとの必殺技: 属性×技×型で一語ずつ違う名前にする =====
const ELS={fire:['炎','#ff7a1a'],thunder:['雷','#35c4ff'],rock:['岩','#ffb040'],shadow:['影','#3affb0'],beast:['獣','#ff4a1a'],steel:['鋼','#5ad0ff'],ice:['氷','#7ae0ff'],wind:['風','#c8ff60'],word:['言','#ff2a50'],water:['水','#40b8ff'],flower:['花','#ff70a8'],sound:['響','#ff4aa0'],star:['星','#a878ff'],palm:['掌','#ffa040'],gear:['機','#ffc840'],soul:['魂','#9a6aff'],light:['光','#ffe070'],void:['虚','#ff2060'],blade:['刃','#c8d8ff'],sand:['砂','#ffd070']};
const TECH={pillars:'烈柱',firespin:'旋脚',triple:'三連弾',thunder:'天落',blink:'瞬影脚',bigspark:'球爆',quake:'地裂',tackle:'突貫',throwrock:'隕落',clones:'分身撃',shurikens:'乱飛刃',sink:'潜襲',claws:'裂爪',roll:'転襲',roarwave:'咆波',laser:'貫線',missiles:'追弾',jet:'推撃拳',blizzard:'吹雪',freeze:'封砕',tornado:'竜巻',crescents:'空刃',dive:'天降',letters:'字嵐',circle:'陣光',book:'典墜',wave:'大波',whirl:'渦流',vines:'縛鎖',eq:'音柱',meteors:'流星',blackhole:'重球',palms:'百掌',gears:'輪舞',fireworks:'花火',iai:'居合',souls:'鬼火',erase:'消滅',petals:'散華',notes:'連奏',lances:'槍雨',bubbles:'泡弾',starfall:'星降',suplex:'反り投げ',swing:'大旋回投げ',driver:'天墜投げ',barrage:'百烈',drill:'螺旋',skychase:'天翔',spikes:'噴陣',cage:'籠目'};
const STY=[['',0],['双',10],['真',20],['極',30]],SBASE=[0,100,125,165,210,265];
{const E1=Object.keys(ELS),T1=Object.keys(TECH),J1=Object.keys(JTECH),used=new Set();for(const w of WORDS){let h=7;for(const c of w.en)h=(h*131+c.charCodeAt(0))%1000003;
  if(w.star<3){w.pow=SBASE[w.star]+h%4*5;continue}for(;;){const e=E1[h%E1.length],t=T1[(h/20|0)%T1.length],s=STY[Math.min(3,((h/1020|0)%4))],k=e+t+s[0];if(!used.has(k)){used.add(k);w.sp={el:e,k:t,n:s[0]+ELS[e][0]+TECH[t]};if(w.i%4===1){const q=J1[(w.i>>2)%J1.length],n=s[0]+ELS[e][0]+JTECH[q];if(!used.has(n)){used.add(n);w.sp={el:e,k:q,n}}}w.pow=SBASE[w.star]+s[1];break}h=(h*17+31)%1000003}}}
const star=w=>w.star||Math.min(5,1+Math.floor((w.en.length-3)/2.2)),powOf=w=>w.pow||SBASE[star(w)];
const BASICN={1:'基本技',2:'連続技'};
const spName=w=>w.sp?w.sp.n:BASICN[Math.min(2,star(w))];
function* castWord(a,d,m,w){const L0=a.look,e=w.sp;a.look={...L0,el:e.el,glow:ELS[e.el][1]};armFin(a,[0,0,0,.3,.5,1][star(w)]);yield*SP[e.k](a,d,m);a.look=L0;yield*rest(a,.05)}

// ===== 世界の旅 =====
const REG=[
['京都','日本',135.8,35,'tomoe','寺の経文から、文字がひとつ残らず消えていた。守り人が行く手をふさぐ。'],
['上海','中国',121.5,31.2,'hongyu','港の看板は真っ白。言葉泥棒は南へ逃げたらしい。'],
['花蓮','台湾',121.6,23.9,'karen','花の名札が消えた花市。香りだけが手がかりだ。'],
['桂林','中国',110.3,25.3,'futa','竹林の奥で、風が誰かの足音を運んでくる。'],
['シンガポール','シンガポール',103.8,1.3,'kage','摩天楼の影が動いた。追っ手が、ついに姿を見せる。'],
['ウランバートル','モンゴル',106.9,47.9,'dairai','草原の歌から詞が消えた。横綱は腹ごしらえの最中だ。'],
['カイロ','エジプト',31.2,30,'aisha','石碑の象形文字まで薄れていく。砂の踊り子が待つ。'],
['アテネ','ギリシャ',23.7,38,'kouyoku','神殿の柱に刻まれた名が消えた。天の番人が降りてくる。'],
['プラハ','チェコ',14.4,50.1,'karakuri','時計塔の文字盤が空白に。歯車の音だけが響く。'],
['ロンドン','イギリス',-.1,51.5,'mukuro','墓碑銘を失った死者たちが、名前を探してさまよう。'],
['オスロ','ノルウェー',10.7,59.9,'bryn','英雄の歌が途切れた。戦乙女の槍が、空から降る。'],
['サンクトペテルブルク','ロシア',30.3,59.9,'kouki','凍った研究所で、機械騎士が目を開く。'],
['ニューヨーク','アメリカ',-74,40.7,'tetsu','広告の光はそのままに、文字だけが消えた街。'],
['カリブ海','洋上',-74,17,'soukai','海図の島の名が消え、船は同じ波を回り続ける。'],
['アタカマ砂漠','チリ',-68.5,-23,'seira','星座の名を呼べる者は、もう一人しかいない。'],
['ロサンゼルス','アメリカ',-118,34,'hibiki','歌詞のないライブ。それでも観客は泣いていた。'],
['アラスカ','アメリカ',-150,64,'hyoka','オーロラの下、泥棒の足跡は北の海へ続く。'],
['ハワイ島','アメリカ',-155.5,19.5,'juga','火山が吠える。四天王の居場所を知る、最後の証人。'],
['アイスランド火口','四天王の一',-19,64.5,'enma','本を燃やす炎の主。煙の中に、消えた文字が渦を巻く。'],
['南極海の底','四天王の二',20,-62,'nereis','静寂の都。ここでは、叫んでも泡になるだけ。'],
['サマルカンド','四天王の三',67,39.6,'lexi','奪われた言葉は、すべてこの大書庫に閉じ込められていた。'],
['到達不能極','四天王の頂点',-123,-46,'zero','どの陸からも最も遠い海。言葉を消し始めた者が、そこにいる。']
];
// 出会う順番。遊ぶ人ごとに違う種(sd)で並べかえる。重要度の近い語どうしの中で混ぜるので、旅が進むほど難しくなる流れは残る。
// どの語も必ず22か所のどこか1か所に入る。自分の一覧を使うときは、一覧の順のまま
let ORD=WORDS;
function deal(sd){if(!(typeof OWN_LIST!=='undefined'&&OWN_LIST)){let a=sd>>>0;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},m=WORDS.filter(w=>!w.ez),e=WORDS.filter(w=>w.ez).map(w=>[r(),w]).sort((x,y)=>x[0]-y[0]),n=m.length,W=n*.13,k=m.map((w,i)=>[i+(r()*2-1)*W,w]).concat(e.map(([,w],i)=>[(i+r())/e.length*n,w]));ORD=k.sort((x,y)=>x[0]-y[0]).map(x=>x[1])}ORD.forEach((w,i)=>w.o=i)}
const BLK=WORDS.length/REG.length,rs=i=>Math.floor(i*BLK),regWords=i=>ORD.slice(rs(i),rs(i+1)),mapXY=(lo,la)=>[(lo+180)*3.4,(84-la)*3.7];
