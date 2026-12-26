// Shared helpers, built-in pictures, audio analysis, piano synth and MIDI reader.
const TAU=Math.PI*2, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'], nname=m=>NAMES[m%12]+(Math.floor(m/12)-1);
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

/* ---------- built-in scenes ---------- */
const SW=1100,SH=900;
function figure(c,x,y,s,umb){ // seen from behind
 c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='#d9c9c0';c.fillRect(-15,-62,10,50);c.fillRect(5,-62,10,50);
 c.fillStyle='#15181d';c.fillRect(-18,-18,14,18);c.fillRect(4,-18,14,18);
 c.fillStyle='#232a35';c.beginPath();c.moveTo(-20,-170);c.quadraticCurveTo(0,-182,20,-170);c.lineTo(34,-58);c.quadraticCurveTo(0,-48,-34,-58);c.fill();
 c.fillStyle='#1a202a';c.beginPath();c.moveTo(18,-168);c.quadraticCurveTo(38,-140,32,-100);c.lineTo(20,-100);c.fill();
 c.beginPath();c.moveTo(-18,-168);c.quadraticCurveTo(-38,-140,-32,-100);c.lineTo(-20,-100);c.fill();
 c.fillStyle='#d2402f';c.beginPath();c.ellipse(0,-172,22,10,0,0,TAU);c.fill();c.fillRect(6,-172,11,52);
 c.fillStyle='#0f1116';c.beginPath();c.ellipse(0,-196,21,23,0,0,TAU);c.fill();c.beginPath();c.moveTo(-21,-196);c.lineTo(-19,-172);c.lineTo(19,-172);c.lineTo(21,-196);c.fill();
 if(umb){c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(28,-110);c.lineTo(20,-270);c.stroke();
  c.fillStyle='#e9eef0';c.beginPath();c.moveTo(-72,-216);c.quadraticCurveTo(20,-330,112,-216);for(let i=0;i<4;i++)c.quadraticCurveTo(89-i*46,-232,66-i*46,-216);c.fill();
  c.strokeStyle='#9fb0b6';c.lineWidth=1.5;for(const k of[-26,20,66]){c.beginPath();c.moveTo(20,-272);c.quadraticCurveTo(k,-250,k,-216);c.stroke()}}
 c.restore()}
function sky(c,stops){const l=c.createLinearGradient(0,0,0,SH);stops.forEach((s,i)=>l.addColorStop(i/(stops.length-1),s));c.fillStyle=l;c.fillRect(0,0,SW,SH)}
function glow(c,x,y,r,col){const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'transparent');c.save();c.globalCompositeOperation='lighter';c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function clouds(c,r,n,y0,y1,cols){for(let i=0;i<n;i++){const y=y0+(y1-y0)*r(),x=r()*SW,w=60+r()*260;c.fillStyle=cols[i%cols.length];c.globalAlpha=.05+r()*.13;for(let k=0;k<7;k++){c.beginPath();c.ellipse(x+(r()-.5)*w,y+(r()-.5)*22,w*(.25+r()*.3),5+r()*16,0,0,TAU);c.fill()}}c.globalAlpha=1}
function snow(c,r,n){c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.3+r()*.6;c.beginPath();c.arc(r()*SW,r()*SH,.8+r()*r()*5,0,TAU);c.fill()}c.globalAlpha=1}
function tree(c,r,x,y,a,l,w){if(l<9)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=w;c.strokeStyle='#3b4650';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.lineWidth=w*.6;c.strokeStyle='#f3f8fb';c.beginPath();c.moveTo(x-1,y-w*.4);c.lineTo(X-1,Y-w*.4);c.stroke();const n=l>50?3:2;for(let i=0;i<n;i++)tree(c,r,X,Y,a+(i-(n-1)/2)*.55+(r()-.5)*.4,l*(.66+r()*.16),w*.66)}
const DRAW=[
 c=>{const r=rng(4);sky(c,['#34425f','#7f6f86','#e79a6d','#ffd08f','#8a7f8d']);glow(c,760,470,420,'#ffb45ccc');c.fillStyle='#fff3d2';c.beginPath();c.arc(760,470,46,0,TAU);c.fill();clouds(c,r,90,40,460,['#fff0dc','#4a4a68','#ffb98a','#2f3850']);
  c.fillStyle='#4c566c';c.beginPath();c.moveTo(0,530);for(let x=0;x<=460;x+=20)c.lineTo(x,505-Math.sin(x/70)*18-r()*8);c.lineTo(520,540);c.lineTo(0,540);c.fill();
  c.fillStyle='#e8e4dc';c.fillRect(150,400,22,95);c.fillStyle='#d2402f';c.fillRect(150,425,22,20);c.fillRect(146,388,30,14);glow(c,161,395,90,'#ffe9b0');
  const l=c.createLinearGradient(0,535,0,SH);l.addColorStop(0,'#c08a76');l.addColorStop(1,'#27374c');c.fillStyle=l;c.fillRect(0,535,SW,SH);
  for(let i=0;i<900;i++){const y=540+r()*r()*330,d=(y-535)/360;c.globalAlpha=.12+r()*.4;c.fillStyle=Math.abs(760-(r()*SW))<200?'#ffdca0':r()>.5?'#1f2f45':'#e6a98a';const x=c.fillStyle==='#ffdca0'?760+(r()-.5)*(120+d*420):r()*SW;c.fillRect(x,y,12+d*90*r(),1+d*3)}c.globalAlpha=1;
  c.fillStyle='#eef2f3';c.fillRect(0,825,SW,75);figure(c,380,850,1.55);c.fillStyle='#c9d3d6';for(let x=-10;x<SW;x+=46)c.fillRect(x,690,8,150);c.fillRect(0,682,SW,14);c.fillRect(0,790,SW,9);c.fillStyle='#fff';c.fillRect(0,676,SW,7);snow(c,r,70)},
 c=>{const r=rng(9);sky(c,['#141a3a','#3a3566','#8d5a86','#f0a090','#f7d2b0']);snow(c,r,60);c.fillStyle='#fdf3df';c.beginPath();c.arc(250,190,40,0,TAU);c.fill();glow(c,250,190,240,'#ffe6c055');clouds(c,r,50,260,600,['#ffcdb8','#4b3a68','#f3a2a0']);
  for(const[y,h,col]of[[600,150,'#6b5480'],[660,90,'#43365c']]){c.fillStyle=col;c.beginPath();c.moveTo(0,SH);for(let x=0;x<=SW;x+=22)c.lineTo(x,y-Math.abs(Math.sin(x/170+h))*h-r()*14);c.lineTo(SW,SH);c.fill()}
  c.strokeStyle='#120f22';for(const x of[170,560,930]){c.lineWidth=11;c.beginPath();c.moveTo(x,820);c.lineTo(x,150);c.stroke();c.lineWidth=7;for(const y of[185,235]){c.beginPath();c.moveTo(x-60,y);c.lineTo(x+60,y);c.stroke()}}
  c.lineWidth=2;for(const o of[-55,55])for(const y of[180,230])for(const x of[-220,170,560,930]){c.beginPath();c.moveTo(x+o,y);c.quadraticCurveTo(x+o+190,y+70,x+o+(x===170?390:380),y);c.stroke()}
  c.fillStyle='#1c2036';c.fillRect(0,650,SW,140);c.fillStyle='#c84636';c.fillRect(0,748,SW,12);for(let x=18;x<SW;x+=92){c.fillStyle='#ffe2a0';c.fillRect(x,674,70,52);glow(c,x+35,700,70,'#ffbe6044');if(r()>.45){c.fillStyle='#2b2038';c.beginPath();c.arc(x+20+r()*30,704,10,0,TAU);c.fill();c.fillRect(x+16+r()*22,712,24,14)}}
  c.fillStyle='#e9e6f0';c.fillRect(0,790,SW,110);c.fillStyle='#a9a2c0';c.fillRect(0,808,SW,6);c.fillRect(0,850,SW,9);snow(c,r,150)},
 c=>{const r=rng(21);sky(c,['#4b86bb','#8db8d8','#d5e6ee','#eef4f6']);clouds(c,r,40,60,320,['#fff']);
  for(let i=0;i<150;i++){const x=r()*SW,h=60+r()*120;c.fillStyle=['#9fb7c4','#86a2b2','#b9ccd5'][i%3];c.beginPath();c.moveTo(x,560-h);c.lineTo(x+h*.24,580);c.lineTo(x-h*.24,580);c.fill()}
  c.fillStyle='#f4f8fa';c.beginPath();c.moveTo(0,560);c.quadraticCurveTo(500,500,SW,590);c.lineTo(SW,SH);c.lineTo(0,SH);c.fill();
  c.fillStyle='#4a3a35';c.fillRect(600,470,250,130);c.fillStyle='#fff';c.beginPath();c.moveTo(565,482);c.lineTo(725,370);c.lineTo(885,482);c.fill();for(const x of[640,735]){c.fillStyle='#ffcf70';c.fillRect(x,510,60,48);glow(c,x+30,534,110,'#ffb34466');c.fillStyle='#4a3a35';c.fillRect(x+28,510,4,48)}
  c.fillStyle='#d3e1ea';for(let i=0;i<60;i++){c.beginPath();c.ellipse(r()*SW,620+r()*270,40+r()*120,3+r()*6,0,0,TAU);c.fill()}
  c.lineCap='round';tree(c,r,150,860,-1.5,170,24);tree(c,r,1010,800,-1.65,135,17);tree(c,r,450,640,-1.57,62,7);
  c.fillStyle='#a9c0cf';for(let i=0;i<14;i++){c.beginPath();c.ellipse(520+i*14+(i%2)*16,870-i*18,8-i*.3,4,0,0,TAU);c.fill()}figure(c,720,690,.8,1);snow(c,r,170)},
 c=>{const r=rng(33);sky(c,['#060b18','#12203c','#24395a','#3f4f6c']);
  for(let k=0;k<3;k++)for(let x=-20;x<SW;){const w=60+r()*110,h=220+r()*(430-k*90),y=790-h+k*50;c.fillStyle=['#1a2a45','#111d33','#0a1222'][k];c.fillRect(x,y,w,SH);for(let a=x+9;a<x+w-12;a+=16)for(let b=y+14;b<780;b+=21)if(r()>.6){c.globalAlpha=.35+r()*.65;c.fillStyle=['#ffd98f','#ffb35e','#bfe4f2'][r()*3|0];c.fillRect(a,b,8,10)}c.globalAlpha=1;x+=w+r()*24}
  c.fillStyle='#0a0f1b';c.fillRect(0,770,SW,130);for(let i=0;i<220;i++){c.globalAlpha=.1+r()*.35;c.fillStyle=['#ffb35e','#7fc4de','#ff6a55','#ffe2a8'][i%4];c.fillRect(r()*SW,775+r()*120,3+r()*7,10+r()*60)}c.globalAlpha=1;
  for(let i=0;i<26;i++)glow(c,r()*SW,560+r()*230,20+r()*60,['#ff9d4a77','#6cc5e677','#ff5a4a66'][i%3]);
  c.strokeStyle='#0a0f1b';c.lineWidth=9;c.beginPath();c.moveTo(850,850);c.lineTo(850,330);c.lineTo(760,310);c.stroke();glow(c,760,325,260,'#ffdf9e');glow(c,760,325,70,'#fff');figure(c,640,860,1.75,1);
  c.strokeStyle='#cfe3ee';for(let i=0;i<240;i++){const x=r()*SW,y=r()*SH;c.globalAlpha=.1+r()*.25;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+22+r()*26);c.stroke()}c.globalAlpha=1}];
let scenes=DRAW.map(f=>{const c=mk(SW,SH);f(c.getContext('2d'));return{el:c,w:SW,h:SH}}), ownScenes=false;

const FPS=30,SR=11025,WIN=2048,N=4096,LO=36,HI=96,BINS=70;
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let q=re[i];re[i]=re[j];re[j]=q;q=im[i];im[i]=im[j];im[j]=q}}
 for(let L=2;L<=n;L<<=1){const h=L>>1,st=n/L;for(let k=0;k<h;k++){const wr=COS[k*st],wi=-SIN[k*st];for(let i=k;i<n;i+=L){const j=i+h,a=re[j]*wr-im[j]*wi,b=re[j]*wi+im[j]*wr;re[j]=re[i]-a;im[j]=im[i]-b;re[i]+=a;im[i]+=b}}}}
const COS=new Float32Array(N/2),SIN=new Float32Array(N/2);for(let i=0;i<N/2;i++){COS[i]=Math.cos(TAU*i/N);SIN[i]=Math.sin(TAU*i/N)}
const HANN=Float32Array.from({length:WIN},(_,i)=>.5-.5*Math.cos(TAU*i/WIN));

// the arrays a track is made of, and one frame of analysis: WIN samples at SR from x[a] into frame f.
// Files and the microphone both come through here (ADR 0002).
const EDGES=Array.from({length:BINS+1},(_,i)=>50*Math.pow(100,i/BINS)*N/SR);
function frames(F){return{F,pitch:new Float32Array(F*(HI-LO+1)),spec:new Float32Array(F*BINS),rms:new Float32Array(F),flux:new Float32Array(F),re:new Float32Array(N),im:new Float32Array(N),mag:new Float32Array(N/2)}}
function frameAt(R,f,x,a){const{re,im,mag,pitch,spec,rms}=R,P=HI-LO+1;re.fill(0);im.fill(0);let e=0;
 for(let i=0;i<WIN;i++){const v=x[a+i]||0;re[i]=v*HANN[i];e+=v*v}
 rms[f]=Math.sqrt(e/WIN);fft(re,im);for(let i=0;i<N/2;i++)mag[i]=Math.hypot(re[i],im[i]);
 for(let m=0;m<P;m++){const c=440*2**((m+LO-69)/12)*N/SR,l=Math.max(1,Math.round(c*.98)),h=Math.max(l,Math.round(c*1.02));let v=0;for(let i=l;i<=h&&i<N/2;i++)v=Math.max(v,mag[i]);pitch[f*P+m]=v}
 for(let b=0;b<BINS;b++){let v=0;const l=Math.floor(EDGES[b]),h=Math.max(l+1,Math.floor(EDGES[b+1]));for(let i=l;i<h&&i<N/2;i++)v=Math.max(v,mag[i]);spec[f*BINS+b]=Math.log1p(v*4)}}
const fluxAt=(spec,f)=>{let s=0;for(let b=0;b<BINS;b++)s+=Math.max(0,spec[f*BINS+b]-spec[(f-1)*BINS+b]);return s};
async function analyse(buf,given,say){
 const o=new OfflineAudioContext(1,Math.max(1,Math.ceil(buf.duration*SR)),SR),s=o.createBufferSource();s.buffer=buf;s.connect(o.destination);s.start();
 const x=(await o.startRendering()).getChannelData(0),F=Math.ceil(buf.duration*FPS)+1,P=HI-LO+1;
 const R=frames(F),{spec,rms,flux}=R;
 const pk=new Float32Array(Math.ceil(x.length/55));for(let i=0;i<x.length;i++){const k=i/55|0,a=Math.abs(x[i]);if(a>pk[k])pk[k]=a}
 let clockT=performance.now();
 for(let f=0;f<F;f++){
  frameAt(R,f,x,Math.round(f/FPS*SR)-WIN/2);
  if(performance.now()-clockT>40){say(f/F);await new Promise(r=>setTimeout(r));clockT=performance.now()}
 }
 for(let f=1;f<F;f++)flux[f]=fluxAt(spec,f);const pitch=R.pitch;
 const norm=a=>{let m=1e-6;for(const v of a)if(v>m)m=v;for(let i=0;i<a.length;i++)a[i]/=m};norm(spec);norm(rms);norm(flux);norm(pk);
 return{buf,dur:buf.duration,F,spec,rms,flux,pk,notes:roles(given||detect(pitch,F,P)),exact:!!given,hits:drums(spec,F),...rhythm(flux,rms,spec,F)}}

/* ---------- the band: drums from the spectrum, melody and bass from the notes ---------- */
// Drums: a hit is a spike above the median of its band over nine frames (sustained sound sits on the
// median, a hit jumps over it), wide enough across the band. Kick low, snare in the middle, hi-hat high.
const DRUMS={kick:[40,160],snare:[200,1800],hat:[2600,5000]}; // Hz
const binOf=hz=>clamp(Math.round(Math.log(hz/50)/Math.log(100)*BINS),0,BINS-1);
function drums(spec,F,from=0,to=F,out={kick:[],snare:[],hat:[]}){const W=4,med=new Float32Array(2*W+1),o=Math.max(0,from-W-30),e=Math.min(F,to+W+30),S={};
 for(const[k,[lo,hi]]of Object.entries(DRUMS)){const b0=binOf(lo),b1=binOf(hi),nb=b1-b0+1,s=S[k]=new Float32Array(e-o);
  for(let f=o;f<e;f++){let sum=0;for(let b=b0;b<=b1;b++){let n=0;for(let j=f-W;j<=f+W;j++)med[n++]=spec[clamp(j,0,F-1)*BINS+b];med.sort();sum+=Math.max(0,spec[f*BINS+b]-med[W])}s[f-o]=sum/nb}}
 // a kick is low and three times stronger there than in the middle (a snare's noise is broad); a snare is more than the kick's spill
 const ok={kick:f=>S.kick[f]>3*S.snare[f],snare:f=>S.snare[f]>.3*S.kick[f],hat:()=>true},gap={kick:4,snare:4,hat:2};
 for(const k of['kick','snare','hat']){const s=S[k],L=out[k];for(let f=from;f<to;f++){const i=f-o,v=s[i];if(v<.02||!ok[k](i))continue;let m=0,peak=true;
   for(let j=-30;j<=30;j++){const u=s[i+j]||0;m+=u/61;if(j&&Math.abs(j)<=gap[k]&&u>v)peak=false}
   if(peak&&v>m*1.8&&!(L.length&&f-L[L.length-1][0]<=gap[k]))L.push([f,clamp(v/.2)])}}
 return out}
// Melody and bass by the skyline rule: the melody is the top voice, the bass the lowest, among notes that sound together.
function roles(notes){const ev=[...notes].sort((a,b)=>a.s-b.s);
 for(let i=0;i<ev.length;i++){const n=ev[i],len=n.e-n.s;let above=false,below=false;
  for(let j=i-1;j>=0&&ev[j].s>n.s-8;j--)cmp(ev[j]);for(let j=i+1;j<ev.length&&ev[j].s<n.e;j++)cmp(ev[j]);
  function cmp(q){const ov=Math.min(n.e,q.e)-Math.max(n.s,q.s);if(ov<=Math.min(len,q.e-q.s)*.5)return;if(q.m>n.m)above=true;if(q.m<n.m)below=true}
  n.role=!above&&n.m>=52?'mel':!below&&n.m<60?'bass':''}
 return notes}

/* ---------- rhythm: tempo, beats, bars and sections from the onset curve ---------- */
function rhythm(flux,rms,spec,F){const o=new Float32Array(F),W=16;let run=0;
 // onsets above their local average, so a loud passage doesn't count as one long hit
 for(let i=0;i<F;i++){run+=flux[i]-(flux[i-W]||0);o[i]=Math.max(0,flux[i]-run/Math.min(i+1,W))}
 const ac=L=>{let s=0;for(let i=0;i+L<F;i++)s+=o[i]*o[i+L];return s/Math.max(1,F-L)},L0=Math.round(FPS*60/190),L1=Math.round(FPS*60/55),sc=[];
 for(let L=L0;L<=L1;L++)sc[L]=(ac(L)+.5*ac(2*L))*Math.exp(-.5*(Math.log2(L/(FPS/2))/.9)**2);
 let best=L0;for(let L=L0;L<=L1;L++)if(sc[L]>sc[best])best=L;
 const a=sc[best-1]||0,b=sc[best],c=sc[best+1]||0,d=a-2*b+c,per=best+(d<0?.5*(a-c)/d:0);
 if(F<per*8||!(b>0))return{bpm:0,beats:[],bars:[],sections:[{s:0,e:F,energy:.5}]};
 let ph=0,pb=-1;for(let p=0;p<per;p++){let s=0;for(let t=p;t<F;t+=per)s+=o[Math.round(t)]||0;if(s>pb){pb=s;ph=p}}
 // the grid, each beat nudged to the strongest onset within two frames
 const beats=[];for(let t=ph;t<F;t+=per){let k=Math.round(t),m=k;for(let j=k-2;j<=k+2;j++)if(j>=0&&j<F&&o[j]>o[m])m=j;beats.push(m)}
 let down=0,db=-1;for(let s0=0;s0<4;s0++){let s=0;for(let i=s0;i<beats.length;i+=4)s+=o[beats[i]]+rms[beats[i]]*.5;if(s>db){db=s;down=s0}}
 const bars=[];for(let i=down;i<beats.length;i+=4)bars.push(beats[i]);if(bars[0]>per*2)bars.unshift(0);
 return{bpm:Math.round(FPS*60/per),beats,bars,sections:sections(bars,rms,spec,F)}}
// sections: where the sound of four bars differs most from the four before
function sections(bars,rms,spec,F){const n=bars.length,G=12,feat=[];if(n<10)return[{s:0,e:F,energy:.5}];
 for(let i=0;i<n;i++){const a=bars[i],b=bars[i+1]||F,v=new Float32Array(G+1);for(let f=a;f<b;f++){for(let g=0;g<G;g++)v[g]+=spec[f*BINS+Math.floor(g*BINS/G)];v[G]+=rms[f]*3}for(let g=0;g<=G;g++)v[g]/=Math.max(1,b-a);feat.push(v)}
 const nov=new Float32Array(n),K=4;for(let i=K;i<=n-K;i++){let d=0;for(let g=0;g<=G;g++){let x=0,y=0;for(let k=0;k<K;k++){x+=feat[i-1-k][g];y+=feat[i+k][g]}d+=(x-y)**2}nov[i]=Math.sqrt(d)/K}
 let mu=0,sd=0;for(const v of nov)mu+=v/n;for(const v of nov)sd+=(v-mu)**2/n;sd=Math.sqrt(sd);
 const cut=[0];for(let i=K;i<=n-K;i++){let peak=nov[i]>mu+.5*sd;for(let j=i-2;j<=i+2;j++)if(j!==i&&nov[j]>nov[i])peak=false;if(peak&&i-cut[cut.length-1]>=4)cut.push(i)}
 const out=cut.map((b,i)=>{const s=bars[b],e=cut[i+1]!=null?bars[cut[i+1]]:F;let m=0;for(let f=s;f<e;f++)m+=rms[f];return{s,e,energy:m/Math.max(1,e-s)}});
 const hi=Math.max(...out.map(x=>x.energy)),lo=Math.min(...out.map(x=>x.energy));for(const x of out)x.energy=hi>lo?(x.energy-lo)/(hi-lo):.5;return out}
function detect(p,F,P){let top=0;for(const v of p)if(v>top)top=v;const open=new Array(P).fill(null),out=[];
 for(let f=0;f<=F;f++){let mx=0;if(f<F)for(let m=0;m<P;m++)mx=Math.max(mx,p[f*P+m]);const c=[];
  if(mx>top*.02)for(let m=0;m<P;m++){const v=p[f*P+m];if(v<mx*.2||v<(p[f*P+m-1]||0)&&m||m<P-1&&v<=p[f*P+m+1])continue;
   if([12,19,24,28].some((h,i)=>m-h>=0&&p[f*P+m-h]>v*[1.1,1.3,1.6,1.8][i]))continue;c.push([v,m])}
  c.sort((a,b)=>b[0]-a[0]);const on=new Map(c.slice(0,7).map(q=>[q[1],q[0]]));
  for(let m=0;m<P;m++){let n=open[m];const v=on.get(m);
   if(n&&v&&f-n.f0>4&&v>1.7*p[(f-3)*P+m]){close(n);n=open[m]=null}
   if(v){if(!n)open[m]=n={m:m+LO,f0:f,f1:f,v:0};n.f1=f;n.v=Math.max(n.v,v/top)}else if(n&&f-n.f1>2){close(n);open[m]=null}}}
 function close(n){if(n.f1-n.f0>=3)out.push({m:n.m,s:n.f0/FPS,e:(n.f1+1)/FPS,v:clamp(Math.sqrt(n.v),.25,1)})}
 open.forEach(n=>n&&close(n));return out.sort((a,b)=>a.s-b.s)}

async function synth(notes){ // soft felt piano with a hall behind it
 const dur=Math.max(...notes.map(n=>n.e))+3,sr=44100,o=new OfflineAudioContext(2,Math.ceil(dur*sr),sr);
 const w=o.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.42,.2,.13,.06,.05,.02,.02])),mix=o.createGain(),hall=o.createConvolver(),wet=o.createGain(),lim=o.createDynamicsCompressor();
 const ir=o.createBuffer(2,sr*2.6,sr),r=rng(2);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<d.length;i++){lp+=.35*((r()*2-1)-lp);d[i]=lp*Math.exp(-i/sr*2.4)}}
 hall.buffer=ir;wet.gain.value=.5;mix.gain.value=.5;mix.connect(lim);mix.connect(hall);hall.connect(wet);wet.connect(lim);lim.connect(o.destination);
 for(const n of notes){const q=o.createOscillator(),a=o.createGain(),f=o.createBiquadFilter(),hz=440*2**((n.m-69)/12),end=Math.min(dur,n.e+.5),pk=.3*n.v*(n.m>76?.75:1);
  q.setPeriodicWave(w);q.frequency.value=hz;f.type='lowpass';f.frequency.setValueAtTime(Math.min(9000,hz*7+500),n.s);f.frequency.exponentialRampToValueAtTime(hz*2+200,n.s+.9);
  a.gain.setValueAtTime(0,n.s);a.gain.linearRampToValueAtTime(pk,n.s+.007);a.gain.setTargetAtTime(pk*.35,n.s+.01,.35);a.gain.setTargetAtTime(0,n.e,.12);
  q.connect(f);f.connect(a);a.connect(mix);q.start(n.s);q.stop(end+.2)}
 return o.startRendering()}
function demoNotes(){const b=60/78,R=rng(5),n=[],add=(m,at,len,v)=>n.push({m,s:.4+at*b+(R()*.016),e:.4+(at+len)*b,v:v*(.9+R()*.15)});
 const CH=[[41,[60,64,67,72]],[40,[59,62,67,71]],[45,[60,64,67,71]],[43,[58,62,65,69]],[46,[62,65,69,72]],[45,[60,64,69,72]],[38,[60,65,69,76]],[43,[59,62,65,69]]];
 const MEL=[[0,76,1.5],[1.5,79,.5],[2,77,2],[4,74,1.5],[5.5,71,.5],[6,74,2],[8,72,1],[9,76,1],[10,83,2],[12.5,82,.5],[13,81,1],[14,77,2],[16,81,1.5],[17.5,84,.5],[18,82,1],[19,81,1],[20,79,3],[24,77,1],[25,76,1],[26,72,1],[27,69,1],[28,71,4]];
 for(let rep=0;rep<2;rep++)CH.forEach(([bass,c],i)=>{const a=(rep*8+i)*4;add(bass,a,3.8,.8);if(rep)add(bass+12,a+2,1.8,.5);const ord=rep?[0,1,2,3,2,1,3,2]:[0,1,2,3,2,1];ord.forEach((k,j)=>add(c[k],a+(rep?j*.5:.5+j*.5),.95,.42))});
 for(const[a,m,l]of MEL){add(m,a,l,.9);add(m,a+32,l,1);if(l>=1.5)add(m-([0,2,4,5,7,9,11].includes((m-9)%12)?9:8),a+32,l,.5)}
 [41,60,64,67,72,79].forEach((m,i)=>add(m,64+i*.18,5,.6));return n.sort((x,y)=>x.s-y.s)}
function parseMidi(ab){const d=new DataView(ab);let p=0;const u8=()=>d.getUint8(p++),u16=()=>(p+=2,d.getUint16(p-2)),u32=()=>(p+=4,d.getUint32(p-4)),vl=()=>{let v=0,b;do{b=u8();v=v<<7|b&127}while(b&128);return v};
 if(u32()!==0x4d546864)throw Error('not a MIDI file');const hl=u32();u16();const tr=u16(),div=u16();p=8+hl;const ev=[];
 for(let k=0;k<tr&&p<ab.byteLength-8;k++){const id=u32(),end=u32()+p;if(id!==0x4d54726b){p=end;continue}let t=0,st=0;while(p<end){t+=vl();let b=u8();if(b<128){p--;b=st}else if(b<240)st=b;
   if(b===255){const ty=u8(),l=vl();if(ty===81)ev.push([t,0,(d.getUint8(p)<<16)|(d.getUint8(p+1)<<8)|d.getUint8(p+2)]);p+=l}else if(b>=240)p+=vl();
   else{const h=b>>4,ch=b&15,a=u8(),v=h===12||h===13?0:u8();if(ch!==9&&(h===9||h===8))ev.push([t,h===9&&v?2:1,a,v,ch])}}p=end}
 ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let us=5e5,last=0,sec=0;const on={},n=[];
 for(const e of ev){sec+=div&0x8000?(e[0]-last)/((256-(div>>8))*(div&255)):(e[0]-last)*us/div/1e6;last=e[0];if(!e[1])us=e[2];else{const k=e[4]+'_'+e[2];if(on[k]){on[k].e=Math.max(sec,on[k].s+.05);n.push(on[k]);delete on[k]}if(e[1]===2)on[k]={m:e[2],s:sec,v:.3+.7*e[3]/127}}}
 if(!n.length)throw Error('no notes');return n.sort((a,b)=>a.s-b.s)}

