// ===== 質感: ノイズから雲・岩肌・床を作る =====
const TEX=(()=>{
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const N=256,P=new Float32Array(N*N);{let s=1234567;for(let i=0;i<N*N;i++){s=(s*16807)%2147483647;P[i]=s/2147483647}}
  const vn=(x,y,m)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(a,b)=>P[(((b%m)+m)%m)*N+(((a%m)+m)%m)];return(q(X,Y)*(1-u)+q(X+1,Y)*u)*(1-v)+(q(X,Y+1)*(1-u)+q(X+1,Y+1)*u)*v};
  const fbm=(x,y,m,o=5)=>{let a=.5,s=0,t=0;for(let i=0;i<o;i++){s+=a*vn(x,y,m);t+=a;x*=2;y*=2;m=Math.min(N,m*2);a*=.52}return s/t};
  const px=(w,h,f)=>{const c=mk(w,h),g=c.getContext('2d'),d=g.createImageData(w,h);for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const q=f(x/w,y/h);d.data[i]=q[0];d.data[i+1]=q[1];d.data[i+2]=q[2];d.data[i+3]=q[3]}g.putImageData(d,0,0);return c};
  const grain=px(256,256,(x,y)=>{const v=fbm(x*32,y*32,32,3)*.6+P[((y*256|0)*N+(x*256|0))]*.4,l=v>.5?255:0;return[l,l,l,Math.min(255,Math.abs(v-.5)*620)]});
  // 岩肌・壁用の濃淡
  const rough=px(512,256,(x,y)=>{const v=fbm(x*8,y*8,8,6),v2=fbm(x*8+.09,y*8+.12,8,6),l=clamp(196+(v-v2)*1100+(v-.5)*110,90,255);return[l,l,l,255]});
  const cl=px(768,300,(x,y)=>{const v=fbm(x*6,y*5,6,6),u=fbm(x*6-.05,y*5-.16,6,6),e=Math.sin(Math.min(1,y*1.12)*Math.PI),a=clamp((v*e-.33)*5,0,1),l=clamp(.62+(v-u)*5.5,0,1);return[l*255,l*255,l*255,a*255]});
  const tint=(c,dark,light)=>{const o=mk(c.width,c.height),g=o.getContext('2d'),s=c.getContext('2d').getImageData(0,0,c.width,c.height),D=hex(dark),L=hex(light);for(let i=0;i<s.data.length;i+=4){const v=s.data[i]/255;for(let k=0;k<3;k++)s.data[i+k]=lerp(D[k],L[k],v)}g.putImageData(s,0,0);return o};
  // 描いた層に起伏・もや・ぼけを足す
  const age=(c,hz,am,blur)=>{const w=c.width,h=c.height,t=mk(w,h),q=t.getContext('2d'),g=c.getContext('2d');for(let y=0;y<h;y+=300)for(let x=0;x<w;x+=600)q.drawImage(rough,x,y,600,300);q.globalCompositeOperation='destination-in';q.drawImage(c,0,0);g.save();g.globalCompositeOperation='multiply';g.globalAlpha=am;g.drawImage(t,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=1;const G=g.createLinearGradient(0,100,0,720);const [r,a,b]=hex(hz);G.addColorStop(0,`rgba(${r},${a},${b},0)`);G.addColorStop(1,`rgba(${r},${a},${b},.4)`);g.fillStyle=G;g.fillRect(0,0,w,h);g.restore();
    if(blur){const s=mk(w/blur|0,h/blur|0),z=s.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(c,0,0,s.width,s.height);g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(s,0,0,w,h)}return c};
  const KIND={city:'asphalt',live:'metal',temple:'slab',volcano:'rock',storm:'metal',library:'carpet',ice:'ice',bamboo:'dirt',sea:'wood',space:'metal',grave:'dirt',heaven:'marble',void:'slab',desert:'sand',steppe:'grass',abyss:'sand',wald:'slab',dakar:'sand',praia:'sand',mancha:'sand',neva:'sand'};
  const floor=S=>{const k=KIND[S.id]||S.fk||'slab',A=hex(mix(S.floor[0],S.floor[1],.22)),n=512;const c=px(n,n,(x,y)=>{let v=fbm(x*16,y*16,16,5),l=.62+(v-.5)*1.1,j=1;const jn=(a,b,w)=>{const p=a*b%1;return p<w||p>1-w};
      if(k==='slab'||k==='marble'||k==='metal'){const m=k==='metal'?4:4,row=Math.floor(y*m),id=P[(row*37+Math.floor(x*m+(row%2)*.5)*91)%5000];l+=(id-.5)*(k==='marble'?.1:.26);if(jn(x+(row%2)*.5/m,m,.028)||jn(y,m,.028))j=k==='marble'?.78:.5;if(k==='marble'){const q=Math.abs(fbm(x*4,y*4,4,6)-.5);l=.95-(q<.02?.24:0)-(v-.5)*.1}if(k==='metal'){l=.66+(v-.5)*.35+(id-.5)*.16;const dx=(x*m%1)-.08,dy=(y*m%1)-.08;if(dx*dx+dy*dy<.0012)l+=.4}}
      else if(k==='wood'){const m=8,p=Math.floor(x*m);l=.7+(P[p*53]-.5)*.3+(fbm(x*32,y*2+p*3,32,4)-.5)*.9;if(jn(x,m,.03))j=.3;if(Math.abs((y*2+P[p*11])%1-.5)<.005)j=.4}
      else if(k==='rock'){const q=Math.abs(fbm(x*6,y*6,6,5)-.5);l=.5+(v-.5)*1.5;if(q<.016)return[255,120,30,255]}
      else if(k==='ice'){const q=Math.abs(fbm(x*5,y*5,5,5)-.5);l=.8+(v-.5)*.4;if(q<.012)l=1.35}
      else if(k==='asphalt'){l=.6+(v-.5)*.5+(P[((y*n|0)%N)*N+((x*n|0)%N)]-.5)*.34;if(Math.abs(fbm(x*5,y*5,5,5)-.5)<.006)j=.5}
      else if(k==='sand'){l=.78+Math.sin((y*18+fbm(x*4,y*4,4,4)*7)*TAU/1.5)*.09+(v-.5)*.35}
      else if(k==='grass'||k==='dirt'){l=.62+(v-.5)*1.1+(P[((y*n|0)%N)*N+((x*n/2|0)%N)]-.5)*.36}
      else if(k==='carpet'){l=.68+(P[((y*n|0)%N)*N+((x*n|0)%N)]-.5)*.18;const a=(x*4)%1-.5,b=(y*4)%1-.5,r=Math.abs(a)+Math.abs(b);if(Math.abs(r-.36)<.025||r<.07)return[214,168,72,255]}
      l*=j;return[clamp(A[0]*l*1.25,0,255),clamp(A[1]*l*1.25,0,255),clamp(A[2]*l*1.25,0,255),255]});return c};
  return{grain,rough,cl,tint,age,floor,mk}})();
