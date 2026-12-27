// The studio: state, layouts, dragging, panels, playback and recording.
{
const $=i=>document.getElementById(i),cv=$('view'),g=cv.getContext('2d'),U=30;
const EMBED=document.documentElement.classList.contains('embed'),hooks={};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,pick=a=>a[Math.random()*a.length|0],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* layouts, on a 36 x 64 square sheet: type, x, y, w, h, extras */
const LAYOUTS={
 'Night city':[['aurora',0,0,36,20,{back:'clear'}],['stars',0,0,36,26],['title',3,3,30,6,{kind:1}],['mandala',10,18,16,16,{back:'clear'}],['skyline',0,30,36,20,{back:'clear',kind:1}],['tunnel',2,51,12,12],['wave',15,51,19,12,{kind:2}]],
 'On the beat':[['tempo',2,2,32,5,{kind:2}],['lights',2,8,16,16],['tempo',19,8,15,16,{kind:1}],['roll',2,25,32,12],['picture',2,38,32,14],['tempo',2,53,16,6],['bars',19,53,15,6],['clock',2,60,32,3]],
 'The band':[['title',2,2,32,5],['band',2,8,32,18],['roll',2,27,32,13],['band',2,41,15,12,{kind:1}],['band',18,41,16,12,{kind:2}],['picture',2,54,32,9]],
 'Sound garden':[['title',2,3,32,5],['garden',0,9,36,18,{back:'clear'}],['bloom',2,28,16,16],['spiro',18,28,16,16],['silk',0,45,36,9],['ripple',2,55,32,8]],
 Poster:[['title',2,3,22,4],['picture',2,8,32,25],['words',4,20,24,10,{col:'bg'}],['roll',2,34,23,13],['heat',26,34,8,13],['orbit',2,48,11,11],['wave',14,48,20,11]],
 'Full picture':[['picture',0,0,36,64,{kind:1}],['blob',9,20,18,18,{kind:1}],['title',3,4,30,7,{col:'bg',kind:1}],['wave',3,51,30,8,{back:'clear',kind:2}],['clock',3,60,30,3,{col:'bg'}]],
 'Big type':[['title',2,2,32,26,{kind:2}],['picture',16,22,18,24],['burst',4,18,28,28],['words',2,46,32,10],['bars',2,57,32,6,{kind:1}]],
 'Side by side':[['picture',0,0,18,40],['ridge',18,0,18,20,{back:'solid'}],['record',18,20,18,20],['words',2,42,32,11],['keys',0,54,36,10]],
 'Turntable':[['bars',0,0,36,64,{kind:2,back:'solid'}],['record',7,21,22,22,{kind:1}],['title',3,4,30,6,{kind:1}],['chord',10,48,16,6,{back:'clear'}],['clock',3,58,30,4]],
 'Control desk':[['lights',2,2,16,16],['meter',19,2,15,9],['chord',19,12,15,6],['roll',2,19,32,14],['picture',2,34,19,15],['orbit',22,34,12,15],['bars',2,50,15,9],['wave',18,50,16,9],['clock',2,60,32,3]]};
const BACK={plain:'Plain',dots:'Dots',grid:'Grid',rays:'Rays',horizon:'Horizon',photo:'Faded picture'},COLS={a:'First',b:'Second',c:'Accent',ink:'Text',bg:'Paper'};
let nid=1;const build=L=>L.map(([type,x,y,w,h,e])=>({id:nid++,type,x,y,w,h,kind:0,...e}));
// each style's starter: the scheme and layout it was designed on
const STARTERS={print:['Ice','Poster'],glitch:['Vaporwave','Poster'],pixel:['Arcade','Big type'],halftone:['Pop art','Side by side'],neon:['Synthwave','Turntable'],
 sketch:['Butter','Control desk'],blueprint:['Lagoon','Poster'],cutout:['Tangerine','Control desk'],cyber:['Cyberpunk','Night city'],riso:['Bubblegum','Sound garden'],
 swiss:['Newsprint','Poster'],wash:['Lagoon','Night city'],lino:['Oxide','Big type'],anime:['Bubblegum','Poster'],racing:['Midnight','On the beat'],luxury:['Noir','Poster'],
 ink:['Newsprint','Side by side'],comic:['Pop art','Poster'],minimal:['Ice','Control desk'],nature:['Matcha','Sound garden'],haunted:['Haunted','Poster'],
 scifi:['Starfield','Control desk'],dots:['Midnight','Turntable'],classic:['Desert','Poster']};
let S={shape:'1080x1920',mods:build(LAYOUTS.Poster),pal:'Butter',colors:SCHEMES.Butter,style:'cutout',back:'plain',title:'SUNDAY',words:'stay a little\nnew shoes\nopen window\none more song',power:.55,gap:4};
const size=()=>S.shape.split('x').map(Number),cols=()=>size()[0]/U,rows=()=>size()[1]/U;

function valid(o){if(!o||!Array.isArray(o.mods)||!Array.isArray(o.colors)||o.colors.length!==5||!o.colors.every(c=>/^#[0-9a-f]{6}$/i.test(c)))return null;const n=(v,a,b,d)=>Number.isFinite(+v)?clamp(+v,a,b):d;
 const shape=['1080x1920','1080x1350','1080x1080','1920x1080'].includes(o.shape)?o.shape:'1080x1920';
 return{shape,pal:SCHEMES[o.pal]?o.pal:'',colors:o.colors.map(String),style:STYLES[o.style]?o.style:'print',back:BACK[o.back]?o.back:'plain',title:String(o.title??'').slice(0,60),words:String(o.words??'').slice(0,600),power:n(o.power,0,1,.5),gap:n(o.gap,1,12,4),
 mods:o.mods.filter(m=>m&&PARTS[m.type]).slice(0,30).map(m=>({id:nid++,type:m.type,x:n(m.x,-40,70,0)|0,y:n(m.y,-40,70,0)|0,w:n(m.w,2,64,8)|0,h:n(m.h,2,64,8)|0,kind:n(m.kind,0,PARTS[m.type].kinds.length-1,0)|0,...(STYLES[m.style]&&{style:m.style}),...(COLS[m.col]&&{col:m.col}),...(['panel','solid','clear'].includes(m.back)&&{back:m.back}),...(m.pic&&{pic:n(m.pic,0,40,0)|0}),...(m.tint&&{tint:1}),...(m.text&&{text:String(m.text).slice(0,300)})}))}}
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},keep=(k,v)=>{if(!EMBED)try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const old=valid(window.claude?.hot?.data?.S)||(!EMBED&&valid(load('bash-now')));if(old)S=old;

/* ---------- undo ---------- */
let hist=[JSON.stringify(S)],hi=0,sel=null;
function commit(){if(before)return ui();const j=JSON.stringify(S);if(j!==hist[hi]){hist=hist.slice(Math.max(0,hi-60),hi+1);hist.push(j);hi=hist.length-1}keep('bash-now',S);window.claude?.hot?.snapshot?.(()=>({S}));ui()}
function go(d){if(before)return;if(hist[hi+d]){hi+=d;S=JSON.parse(hist[hi]);if(!S.mods.some(m=>m.id===sel))sel=null;keep('bash-now',S);makeCuts();fields();ui()}}

/* ---------- drawing ---------- */
let T=null,cuts=[0];
let secCut=null;
// cuts land on bar lines, every few bars and always where a new section starts
function makeCuts(){cuts=[0];secCut=null;if(!T||T.live)return;const B=T.bars||[];if(B.length>4){const bd=(B[B.length-1]-B[0])/(B.length-1)/FPS,every=Math.max(1,Math.round(S.gap/bd)),starts=new Set((T.sections||[]).slice(1).map(s=>s.s));let k=0;
  for(let i=1;i<B.length;i++){k++;if((starts.has(B[i])||k>=every)&&B[i]/FPS-cuts[cuts.length-1]>=Math.min(1.5,bd*.9)){cuts.push(B[i]/FPS);k=0}}secCut=new Set([...starts].map(f=>f/FPS));return}
 let t=S.gap;while(t<T.dur-1){let best=t,v=-1;for(let f=Math.round(t*FPS);f<(t+Math.min(1.5,S.gap*.6))*FPS&&f<T.F;f++)if(T.flux[f]>v){v=T.flux[f];best=f/FPS}cuts.push(best);t=best+S.gap}}
// where we are in the beat, the bar and the song's sections
const atOrBefore=(a,f)=>{let lo=0,hi=a.length-1;if(!a.length||f<a[0])return-1;while(lo<hi){const m=(lo+hi+1)>>1;if(a[m]<=f)lo=m;else hi=m-1}return lo};
// the last drum hits, fading at each drum's own speed
const lastHit=(L,f)=>{let lo=0,hi=L.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(L[m][0]<=f){r=m;lo=m+1}else hi=m-1}return r};
function drumAt(f,t){const o={};for(const[k,d]of[['kick',9],['snare',10],['hat',16]]){const L=T.hits?.[k]||[],i=lastHit(L,f);o[k]=i<0?0:L[i][1]*Math.exp(-Math.max(0,t-L[i][0]/FPS)*d)}return o}
const beatAt=(f,t)=>({...beat1(f,t),drum:drumAt(f,t)});
function beat1(f,t){const B=T.beats||[],i=atOrBefore(B,f),S=T.sections||[];let sec=0;while(sec<S.length-1&&S[sec+1].s<=f)sec++;const energy=S[sec]?.energy??.5;
 if(i<0)return{bi:0,phase:0,inBar:0,kick:0,sec,energy};const nx=B[i+1]??B[i]+(B[i]-(B[i-1]??B[i]-15)),j=atOrBefore(T.bars,f),b0=j<0?0:atOrBefore(B,T.bars[j]);
 return{bi:i,phase:clamp((f-B[i])/Math.max(1,nx-B[i])),inBar:Math.max(0,i-b0)%4,kick:Math.exp(-(t-B[i]/FPS)*8),sec,energy}}
function moment(t){let ci=0;while(ci<cuts.length-1&&cuts[ci+1]<=t)ci++;const f=clamp(Math.round(t*FPS),0,T.F-1),bt=beatAt(f,t);let on=Math.max(bt.kick*.55,bt.drum.kick*.8);for(let k=0;k<7;k++)on=Math.max(on,(T.flux[f-k]||0)*(1-k/7));return{T,t,f,ci,since:t-cuts[ci],on,...bt,beatAt,rms:T.rms[f],act:T.notes.filter(n=>n.s<=t&&n.e>t),lo:T.lo,hi:T.hi,title:S.title,words:S.words.split('\n')}}
function backdrop(P,A,W,H){g.fillStyle=P.bg;g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=P.line;if(S.back==='dots'){g.beginPath();for(let y=15;y<H;y+=30)for(let x=15;x<W;x+=30){g.moveTo(x+3,y);g.arc(x,y,3,0,TAU)}g.fill()}
 if(S.back==='grid'){g.lineWidth=1.5;g.beginPath();for(let x=30;x<W;x+=30){g.moveTo(x,0);g.lineTo(x,H)}for(let y=30;y<H;y+=30){g.moveTo(0,y);g.lineTo(W,y)}g.stroke()}
 if(S.back==='rays'){g.fillStyle=mix(P.bg,P.a,.22);const R=W+H;for(let i=0;i<14;i++){const a=i/14*TAU+A.t*.05;g.beginPath();g.moveTo(W/2,H*.45);g.arc(W/2,H*.45,R,a,a+TAU/28);g.fill()}}
 if(S.back==='horizon'){const y0=H*.58,sun=Math.min(W,H)*.2,sk=g.createLinearGradient(0,0,0,y0);sk.addColorStop(0,P.bg);sk.addColorStop(1,mix(P.bg,P.a,.35));g.fillStyle=sk;g.fillRect(0,0,W,y0);
  g.save();g.beginPath();g.arc(W/2,y0,sun*(1+A.rms*.06),Math.PI,0);g.clip();const sg=g.createLinearGradient(0,y0-sun,0,y0);sg.addColorStop(0,P.c);sg.addColorStop(1,P.a);g.fillStyle=sg;g.fillRect(0,0,W,H);g.fillStyle=mix(P.bg,P.a,.35);for(let i=0;i<6;i++){const k=i/6;g.fillRect(0,y0-sun*(.45-k*.45)+0,W,2+k*sun*.06)}g.restore();
  g.strokeStyle=mix(P.bg,P.a,.7);g.lineWidth=2;g.beginPath();for(let i=-12;i<=12;i++){g.moveTo(W/2+i*W*.02,y0);g.lineTo(W/2+i*W*.22,H)}const sh=(A.t*.6)%1;for(let j=0;j<14;j++){const z=(j+sh)/14,y=y0+(H-y0)*z*z;g.moveTo(0,y);g.lineTo(W,y)}g.stroke()}
 if(S.back==='photo'){g.globalAlpha=.3;cover(g,scenes[A.ci%scenes.length],W,H,1.1);g.globalAlpha=1}}
function frame(){const[W,H]=size();if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}if(!T)return;const t=now(),A=moment(t);{const pz=Math.round(clamp(A.rms*1.8)*20)/20;if(pz!==pulse){pulse=pz;(sheetEl||=document.getElementById('sheet')).style.setProperty('--pulse',pz)}}if(A.ci!==cutNow){cutNow=A.ci;hooks.cut?.(A.ci)}const P0=palette(S.colors);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;backdrop(stylePal(P0,S.style),A,W,H);
 for(const m of S.mods){const r=drawPart(m,m.w*U,m.h*U,P0,S.style,A,S.power,'p'+m.id),x=m.x*U,y=m.y*U;place(g,r,x,y)}
 if(document.activeElement!==$('seek'))$('seek').value=t/T.dur*1000;$('clock').textContent=mm(t)+' / '+mm(T.dur)}
let cutNow=0,bad=0,last=0,pulse=-1,sheetEl=null;function loop(q=0){requestAnimationFrame(loop);if(EMBED&&q-last<31)return;last=q;try{follow();liveTick();gameTick();frame()}catch(e){if(bad++<3)console.error(e)}}
// a video that is also the song runs in step with it
function follow(){for(const s of scenes)if(s.sync&&T){const v=s.el,t=Math.min(now(),v.duration||0),go=playing||(idle&&!still);if(go&&v.paused&&!v.ended)v.play().catch(()=>{});if(!go&&!v.paused)v.pause();if(!v.seeking&&Math.abs(v.currentTime-t)>(go?.25:.08))v.currentTime=t}}

/* ---------- panels ---------- */
let tab='parts';
const seg=(id,o,v)=>`<div class="seg" data-k="${id}">${Object.entries(o).map(([k,n])=>`<button data-v="${k}" aria-pressed="${String(v)===k}">${esc(n)}</button>`).join('')}</div>`;
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>show(b.dataset.t));
function show(t){tab=t;document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));document.querySelectorAll('.tab').forEach(p=>p.hidden=p.id!=='t-'+t);ui()}
$('tray').innerHTML=Object.entries(PARTS).map(([k,p])=>`<button data-type="${k}"><canvas width="200" height="140"></canvas>${p.name}</button>`).join('');
$('layouts').innerHTML=Object.entries(LAYOUTS).map(([k,L])=>`<button data-l="${k}"><span class="mini">${L.map(([t,x,y,w,h])=>`<i style="left:${x/.36}%;top:${y/.64}%;width:${w/.36}%;height:${h/.64}%"></i>`).join('')}</span>${k}</button>`).join('');
const swatch=([k,c])=>`<button data-p="${k}"><span class="sw" style="background:${c[0]}">${[1,2,3,4].map(i=>`<i style="background:${c[i]}"></i>`).join('')}</span>${k}</button>`;
$('schemes').innerHTML=Object.entries(SCHEMES).filter(([k])=>!SEASONAL[k]).map(swatch).join('');$('seasons').innerHTML=Object.entries(SEASONAL).map(swatch).join('');
$('styles').innerHTML=Object.entries(STYLES).map(([k,s])=>`<button data-s="${k}"><canvas width="240" height="150"></canvas>${s.name}<small>${s.hint||''}</small></button>`).join('');
$('customs').innerHTML=['Paper','Text','First','Second','Accent'].map((n,i)=>`<label>${n}<input type="color" id="col${i}"></label>`).join('');
$('backs').innerHTML=seg('back',BACK,S.back);
function tile(b,A,P){const x=b.firstChild.getContext('2d'),k=b.dataset.type,s=PARTS[k].size,z=Math.max(400/(s[0]*U),280/(s[1]*U)),r=drawPart({type:k,id:0,kind:0},Math.round(400/z*Math.min(1,z))||400,Math.round(280/z*Math.min(1,z))||280,P,S.style,A,S.power,'thumb');x.fillStyle=stylePal(P,S.style).bg;x.fillRect(0,0,200,140);x.drawImage(r.cv,0,0,200,140)}
let hov=null,hovRaf=0;function hoverTile(b){cancelAnimationFrame(hovRaf);hov=b;if(!b||!T||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t0=performance.now(),s0=Math.min(9.5,T.dur*.4);let lt=0;const go=q=>{if(hov!==b)return;hovRaf=requestAnimationFrame(go);if(q-lt<50)return;lt=q;const A=moment(Math.min(T.dur,s0+(q-t0)/1e3));A.since=9;try{tile(b,A,palette(S.colors))}catch{}};hovRaf=requestAnimationFrame(go)}
let thumbT=0;function thumbs(){clearTimeout(thumbT);thumbT=setTimeout(()=>{if(!T)return;const A=moment(Math.min(9.5,T.dur*.4)),P=palette(S.colors);A.since=9;
 if(tab==='parts')$('tray').querySelectorAll('button').forEach(b=>tile(b,A,P));
 if(tab==='look')$('styles').querySelectorAll('button').forEach(b=>{const x=b.firstChild.getContext('2d'),k=b.dataset.s;x.drawImage(drawPart({type:'picture',id:0,kind:0,pic:4},480,300,P,k,A,.7,'thumb').cv,0,0,240,150);x.drawImage(drawPart({type:'bars',id:0,kind:0},300,150,P,k,A,.4,'thumb').cv,8,78,128,64)})},120)}
function ui(){{const n=$('curLook');if(n)n.textContent=`Current look: ${STYLES[S.style]?.name||S.style} · ${SCHEMES[S.pal]?S.pal:'custom colours'}`;const b=$('starter'),st=STARTERS[S.style];if(b){b.hidden=!st;if(st)b.textContent=`Use the ${STYLES[S.style].name} starter (${st[0]}, ${st[1]})`}}const p=palette(S.colors),e=document.documentElement.style,desk=mix(p.bg,p.a,.3),bt=contrast(p.c,p.bg)<1.5?p.ink:p.c,ink=readable(p.bg,p.ink);for(const[k,v]of Object.entries({bg:p.bg,ink,desk,deskink:readable(desk,p.ink),soft:mix(p.bg,p.a,.16),softink:readable(mix(p.bg,p.a,.16),p.ink),line:mix(p.bg,ink,.3),hot:bt,hotink:readable(bt,p.bg)}))e.setProperty('--'+k,v);document.documentElement.style.colorScheme=lum(p.bg)<.2?'dark':'light';
 const[W,H]=size();$('sheet').style.setProperty('--r',W/H);
 const keepF=document.activeElement?.dataset?.id;$('edit').innerHTML=S.mods.map(m=>`<div class="m" tabindex="0" role="button" data-id="${m.id}" aria-label="${PARTS[m.type].name}" aria-pressed="${m.id===sel}" style="left:${m.x/cols()*100}%;top:${m.y/rows()*100}%;width:${m.w/cols()*100}%;height:${m.h/rows()*100}%">${m.id===sel?'<b></b>':''}</div>`).join('');if(keepF)$('edit').querySelector(`[data-id="${keepF}"]`)?.focus({preventScroll:true});
 $('undo').disabled=!hi;$('redo').disabled=hi>=hist.length-1;
 document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===S.pal));document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===S.style));document.querySelectorAll('[data-k=back] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.back));
 S.colors.forEach((c,i)=>$('col'+i).value=c);$('shape').value=S.shape;
 if(tab==='piece')inspector();thumbs()}
function inspector(){const m=S.mods.find(q=>q.id===sel);$('layers').innerHTML=[...S.mods].reverse().map(q=>`<button data-id="${q.id}" aria-pressed="${q.id===sel}">${PARTS[q.type].name}</button>`).join('')||'<p>The poster is empty. Add a part first.</p>';
 if(!m){$('opts').innerHTML='<p>Pick a part here or tap it on the poster.</p>';return}const K=PARTS[m.type],pic=m.type==='picture';
 $('opts').innerHTML=`<h2>${K.name}</h2><div class="row"><button data-a="front">Bring forward</button><button data-a="backw">Send back</button><button data-a="dup">Duplicate</button><button data-a="fill">Fill poster</button><button data-a="del">Delete</button></div>
 <h3>Version</h3>${seg('kind',{...K.kinds},m.kind||0)}<h3>Art style</h3>${seg('style',{'':'Same as poster',...Object.fromEntries(Object.entries(STYLES).map(([k,s])=>[k,s.name]))},m.style||'')}
 ${pic?`<h3>Which picture</h3>${seg('pic',{0:'All, cut by cut',...Object.fromEntries(scenes.slice(0,12).map((_,i)=>[i+1,i+1]))},m.pic||0)}<h3>Picture colours</h3>${seg('tint',{0:'Original',1:'Tinted'},m.tint||0)}`:`<h3>Colour</h3>${seg('col',COLS,m.col||(['words','title','clock'].includes(m.type)?'ink':'a'))}<h3>Behind it</h3>${seg('back',{panel:'Panel',solid:'Solid colour',clear:'Nothing'},m.back||(K.clear?'clear':'panel'))}`}
 ${K.text?`<label class="f">Own text, or leave empty to use the poster's<textarea id="mtext" rows="2"></textarea></label>`:''}`;
 if(K.text){$('mtext').value=m.text||'';$('mtext').oninput=e=>{m.text=e.target.value};$('mtext').onchange=()=>commit()}}
$('opts').onclick=e=>{const b=e.target.closest('button');const m=S.mods.find(q=>q.id===sel);if(!b||!m)return;if(b.dataset.a)return act(b.dataset.a);const k=b.parentNode.dataset.k,v=b.dataset.v;if(['kind','pic','tint'].includes(k))m[k]=+v;else if(v)m[k]=v;else delete m[k];commit()};
$('layers').onclick=e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.id;ui()}};
function act(a){const i=S.mods.findIndex(q=>q.id===sel),m=S.mods[i];if(!m)return;if(a==='del'){S.mods.splice(i,1);sel=null}if(a==='dup'){const n={...m,id:nid++,x:m.x+2,y:m.y+2};S.mods.push(n);sel=n.id}if(a==='front'&&i<S.mods.length-1)[S.mods[i],S.mods[i+1]]=[S.mods[i+1],m];if(a==='backw'&&i)[S.mods[i],S.mods[i-1]]=[S.mods[i-1],m];if(a==='fill')Object.assign(m,{x:0,y:0,w:cols(),h:rows()});commit()}
function add(type,cx,cy){if(S.mods.length>=30)return say('That is 30 parts. Delete one to add more.');const[w,h]=PARTS[type].size.map((v,i)=>Math.min(v,(i?rows():cols())-2)),n=S.mods.length%5;const x=clamp(Math.round((cx??cols()/2+n*2-4)-w/2),0,cols()-w),y=clamp(Math.round((cy??rows()/2+n*2-4)-h/2),0,rows()-h);const m={id:nid++,type,x,y,w,h,kind:0};S.mods.push(m);sel=m.id;commit();say(PARTS[type].name+' added.')}
const say=s=>{$('msg').textContent=s;hooks.say?.(s)};

/* tray: tap to add, or drag onto the poster */
let ghost=null;
$('tray').onpointerdown=e=>{const b=e.target.closest('button');if(!b||e.pointerType==='touch')return;e.preventDefault();b.focus();const x0=e.clientX,y0=e.clientY,type=b.dataset.type;let moved=false;b.setPointerCapture(e.pointerId);
 b.onpointermove=q=>{if(!moved&&Math.hypot(q.clientX-x0,q.clientY-y0)>8){moved=true;ghost=b.firstChild.cloneNode();ghost.getContext('2d').drawImage(b.firstChild,0,0);ghost.className='ghost';document.body.append(ghost)}if(ghost)ghost.style.transform=`translate(${q.clientX-60}px,${q.clientY-42}px)`};
 b.onpointerup=b.onpointercancel=q=>{b.onpointermove=b.onpointerup=b.onpointercancel=null;ghost?.remove();ghost=null;if(moved){b.dataset.skip=1;setTimeout(()=>delete b.dataset.skip,50);const r=cv.getBoundingClientRect(),x=(q.clientX-r.left)/r.width,y=(q.clientY-r.top)/r.height;if(q.type==='pointerup'&&x>0&&x<1&&y>0&&y<1)add(type,x*cols(),y*rows())}}};
$('tray').onclick=e=>{const b=e.target.closest('button');if(b&&!b.dataset.skip)add(b.dataset.type)};

/* poster: drag to move, corner to resize, keys too */
$('edit').onpointerdown=e=>{const d=e.target.closest('.m');if(!d){if(sel){sel=null;ui()}return}const id=+d.dataset.id,size1=e.target.tagName==='B',m=S.mods.find(q=>q.id===id);if(sel!==id){sel=id;ui();if(tab!=='piece'&&innerWidth>760)show('piece')}
 const el=$('edit'),n=el.querySelector(`[data-id="${id}"]`);n.focus({preventScroll:true});e.preventDefault();el.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect(),u=r.width/cols(),o={...m},x0=e.clientX,y0=e.clientY;
 el.onpointermove=q=>{const dx=Math.round((q.clientX-x0)/u),dy=Math.round((q.clientY-y0)/u);if(size1){m.w=Math.max(2,Math.min(cols()*1.5,o.w+dx));m.h=Math.max(2,Math.min(rows()*1.5,o.h+dy))}else{m.x=clamp(o.x+dx,1-m.w,cols()-1);m.y=clamp(o.y+dy,1-m.h,rows()-1)}m.w|=0;m.h|=0;n.style.cssText=`left:${m.x/cols()*100}%;top:${m.y/rows()*100}%;width:${m.w/cols()*100}%;height:${m.h/rows()*100}%`};
 el.onpointerup=el.onpointercancel=()=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;commit()}};
$('edit').addEventListener('focusin',e=>{const d=e.target.closest('.m');if(d&&+d.dataset.id!==sel){sel=+d.dataset.id;ui()}});
addEventListener('keydown',e=>{const f=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!f){e.preventDefault();return go(e.shiftKey?1:-1)}if(f)return;if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();return $('play').click()}
 const m=S.mods.find(q=>q.id===sel);if(!m||!e.target.closest?.('#edit'))return;const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();if(e.shiftKey){m.w=Math.max(2,m.w+k[0]);m.h=Math.max(2,m.h+k[1])}else{m.x=clamp(m.x+k[0],1-m.w,cols()-1);m.y=clamp(m.y+k[1],1-m.h,rows()-1)}commit()}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();act('del')}else if(e.key==='Escape'){sel=null;ui()}});

/* ---------- mixing ---------- */
function scale(ms,fw,fh,tw,th){const X=v=>Math.round(v*tw/fw),Y=v=>Math.round(v*th/fh);return ms.map(m=>{const x=X(m.x),y=Y(m.y);return{...m,x,y,w:Math.max(2,X(m.x+m.w)-x),h:Math.max(2,Y(m.y+m.h)-y)}})}
function mixLayout(){const W=cols(),H=rows(),out=[],pad=pick([0,1,2]),gap=pick([0,1,1]);let R=[[pad,pad,W-pad*2,H-pad*2]];const n=4+(Math.random()*4|0);while(R.length<n){R.sort((a,b)=>b[2]*b[3]-a[2]*a[3]);const[x,y,w,h]=R.shift(),k=pick([.35,.5,.62,.4]);if(w>h*1.15||(w>h*.8&&Math.random()>.6)){const a=Math.round(w*k);R.push([x,y,a-gap,h],[x+a,y,w-a,h])}else{const a=Math.round(h*k);R.push([x,y,w,a-gap],[x,y+a,w,h-a])}}
 R.sort((a,b)=>b[2]*b[3]-a[2]*a[3]);const used=new Set;R.forEach(([x,y,w,h],i)=>{const r=w/h;let c=!i?['picture','picture','ridge','blob','burst']:r>2.6?['wave','keys','title','bars','roll']:r>1.3?['roll','bars','ridge','meter','picture','chord']:r>.6?['orbit','record','lights','blob','sticker','picture']:['heat','lights','sticker','picture'];const f=c.filter(k=>!used.has(k));const type=pick(f.length?f:c);used.add(type);out.push({id:nid++,type,x,y,w:Math.max(2,w),h:Math.max(2,h),kind:Math.random()*PARTS[type].kinds.length|0,back:type==='picture'?undefined:pick(['panel','panel','solid','clear']),col:pick(['a','a','c'])})});
 const big=R[0],w=Math.min(W-4,24),h=8;out.push({id:nid++,type:'words',x:clamp(big[0]+1,1,W-w-1),y:clamp(big[1]+Math.round(big[3]*Math.random()*.7),1,H-h-1),w,h,kind:Math.random()*3|0,back:pick(['clear','solid']),col:pick(['c','ink'])});if(Math.random()>.45)out.push({id:nid++,type:'sticker',x:Math.random()*(W-8)|0,y:Math.random()*(H-8)|0,w:8,h:8,kind:pick([0,1,4]),col:'c'});
 S.mods=out.map(m=>JSON.parse(JSON.stringify(m)));sel=null}
const mixColour=()=>{const k=pick(Object.keys(SCHEMES).filter(k=>k!==S.pal));S.pal=k;S.colors=[...SCHEMES[k]]},mixStyle=()=>{S.style=pick(Object.keys(STYLES).filter(k=>k!==S.style));S.mods.forEach(m=>{delete m.style;if(Math.random()<.22)m.style=pick(Object.keys(STYLES))})};
$('mix').onclick=()=>{mixLayout();mixColour();mixStyle();S.back=pick(Object.keys(BACK));commit()};$('mixL').onclick=()=>{mixLayout();commit()};$('mixC').onclick=()=>{mixColour();commit()};$('mixS').onclick=()=>{mixStyle();commit()};
/* ---------- visualizer: the poster fills the screen, everything else hides ---------- */
let before=null,wake=0,mixedAt=0;const root=document.documentElement;
function fitShow(){const s=innerWidth>=innerHeight?'1920x1080':'1080x1920';if(S.shape!==s){const w=cols(),h=rows();S.shape=s;S.mods=scale(S.mods,w,h,cols(),rows())}ui()}
function stir(){root.classList.remove('calm');clearTimeout(wake);wake=setTimeout(()=>root.classList.add('calm'),2500)}
function showOn(){if(before||rec)return;before=JSON.stringify(S);sel=null;root.classList.add('show');mixedAt=0;{const c=document.getElementById('card');c.textContent=S.title||'';c.classList.remove('go');void c.offsetWidth;if(S.title)c.classList.add('go')}fitShow();stir();root.requestFullscreen?.().catch(()=>{})}
function showOff(){if(!before)return;S=JSON.parse(before);before=null;clearTimeout(wake);root.classList.remove('show','calm');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});makeCuts();fields();ui()}
function remix(){mixLayout();mixColour();mixStyle();S.back=pick(Object.keys(BACK));ui()}
// full screen remixes when the song moves to a new section (or every few cuts when it has none)
hooks.cut=n=>{if(before&&$('keepmix').checked&&(secCut?.has(cuts[n])||Math.abs(n-mixedAt)>=(secCut?.size?8:4))){mixedAt=n;remix()}};
$('full').onclick=showOn;$('leave').onclick=showOff;$('remix').onclick=remix;
addEventListener('resize',()=>before&&fitShow());for(const e of['pointermove','pointerdown','keydown'])addEventListener(e,()=>before&&stir());
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)showOff()});
addEventListener('keydown',e=>{if(!before)return;if(e.key==='Escape')showOff();if(e.key==='m'||e.key==='M')remix()});
$('undo').onclick=()=>go(-1);$('redo').onclick=()=>go(1);$('clear').onclick=()=>{S.mods=[];sel=null;commit();say('Cleared. Undo brings it back.')};
$('layouts').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.mods=scale(build(LAYOUTS[b.dataset.l]),36,64,cols(),rows());sel=null;commit()};
$('schemes').onclick=$('seasons').onclick=e=>{const b=e.target.closest('button');if(b){S.pal=b.dataset.p;S.colors=[...SCHEMES[S.pal]];commit()}};
$('today').onclick=()=>{S.pal=todayScheme();S.colors=[...SCHEMES[S.pal]];commit()};
$('styles').onclick=e=>{const b=e.target.closest('button');if(b){S.style=b.dataset.s;commit()}};$('unify').onclick=()=>{S.mods.forEach(m=>delete m.style);commit()};
// one click to the look a style was designed on; Undo brings the old arrangement back
$('starter').onclick=()=>{const st=STARTERS[S.style];if(!st||!SCHEMES[st[0]]||!LAYOUTS[st[1]])return;S.pal=st[0];S.colors=[...SCHEMES[st[0]]];S.mods=scale(build(LAYOUTS[st[1]]),36,64,cols(),rows());sel=null;commit()};
$('backs').onclick=e=>{const b=e.target.closest('button');if(b){S.back=b.dataset.v;commit()}};
for(let i=0;i<5;i++){$('col'+i).oninput=e=>{S.colors=S.colors.map((c,j)=>j===i?e.target.value:c);S.pal=''};$('col'+i).onchange=()=>commit()}
$('shape').onchange=e=>{if(rec)return;const w=cols(),h=rows();S.shape=e.target.value;S.mods=scale(S.mods,w,h,cols(),rows());commit()};
function fields(){$('title').value=S.title;$('words').value=S.words;$('power').value=S.power*100;$('gap').value=S.gap}
$('title').oninput=e=>S.title=e.target.value;$('words').oninput=e=>S.words=e.target.value;$('power').oninput=e=>S.power=e.target.value/100;$('gap').oninput=e=>{S.gap=+e.target.value;makeCuts()};for(const i of['title','words','power','gap'])$(i).addEventListener('change',()=>commit());

/* ---------- saved looks ---------- */
let looks=(load('bash-looks')||[]).filter(l=>l&&valid(l.S));
function listLooks(){$('looks').replaceChildren(...looks.map((l,i)=>{const d=document.createElement('div'),a=document.createElement('button'),x=document.createElement('button');d.className='look';if(/^data:image\/jpeg/.test(l.pic||'')){const im=new Image;im.src=l.pic;im.alt='';a.append(im)}a.append(l.name);a.onclick=()=>{S=valid(l.S);sel=null;makeCuts();fields();commit()};x.textContent='Remove';x.onclick=()=>{looks.splice(i,1);keep('bash-looks',looks);listLooks()};d.append(a,x);return d}))}
$('keep').onclick=()=>{const c=mk(120,Math.round(120*cv.height/cv.width));c.getContext('2d').drawImage(cv,0,0,c.width,c.height);looks.unshift({name:(S.title||'Look')+' '+(looks.length+1),S:JSON.parse(JSON.stringify(S)),pic:c.toDataURL('image/jpeg',.7)});looks=looks.slice(0,24);keep('bash-looks',looks);listLooks()};
$('copy').onclick=async()=>{const s=JSON.stringify(S);$('code').value=s;try{await navigator.clipboard.writeText(s);$('codemsg').textContent='Copied. Paste it in anyone’s Bashboard.'}catch{$('code').select();$('codemsg').textContent='Copy the text in the box.'}};
$('paste').onclick=()=>{let o=null;try{o=valid(JSON.parse($('code').value))}catch{}if(!o)return $('codemsg').textContent='That is not a Bashboard look.';S=o;sel=null;makeCuts();fields();commit();$('codemsg').textContent='Look loaded.'};

/* ---------- music ---------- */
let ac=null,out=null,recDest=null,src=null,playing=false,t0=0,pos=0,idle=true,idle0=performance.now(),job=0;
function now(){if(!T)return 0;if(live)return(performance.now()-live.t0)/1000;if(game)return(performance.now()-game.t0)/1000;if(playing)return clamp(pos+Math.max(0,ac.currentTime-t0),0,T.dur);if(idle)return still?8:(6+(performance.now()-idle0)/1000)%T.dur;return pos}
function ensure(){if(!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);recDest=ac.createMediaStreamDestination();out.connect(recDest)}return ac.resume()}
function halt(){if(playing)pos=now();playing=false;if(src){src.onended=null;try{src.stop()}catch{}src=null}$('play').textContent=live||game?'Stop':'Play'}
async function start(){if(!T)return;await ensure();if(idle)pos=0;idle=false;if(pos>=T.dur-.05)pos=0;src=ac.createBufferSource();src.buffer=T.buf;src.connect(out);t0=ac.currentTime+.03;src.start(t0,pos);playing=true;$('play').textContent='Pause';src.onended=()=>{halt();pos=0;if(rec)endRec();else if(before)start();else hooks.end?.()}}
function setTrack(tr,own){if(own&&game){game.keep=tr;return}stopLive(false);stopGame(false);halt();tr.lo=127;tr.hi=0;for(const n of tr.notes){tr.lo=Math.min(tr.lo,n.m);tr.hi=Math.max(tr.hi,n.m)}if(tr.lo>tr.hi){tr.lo=50;tr.hi=82}tr.lo-=2;tr.hi+=2;T=tr;pos=0;idle=true;idle0=performance.now();makeCuts();thumbs();if(!T.of){$('sound').value='orig';$('sound').disabled=T.exact||!T.notes.length;$('midi').disabled=!T.notes.length}}
const stock=scenes,isVid=f=>/^video\//.test(f.type)||/\.(mp4|m4v|mov|webm|mkv)$/i.test(f.name),isMidi=f=>/\.midi?$/i.test(f.name)||/midi/.test(f.type);
async function openVideo(f){const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(f);await new Promise((a,b)=>{v.onloadeddata=a;v.onerror=()=>b(Error('no picture'));setTimeout(()=>b(Error('slow')),20000)});return{el:v,w:v.videoWidth,h:v.videoHeight}}
let mine=null; // the pictures to go back to after a video
function dropSync(){for(const s of scenes)if(s.sync){s.el.pause();URL.revokeObjectURL(s.el.src)}scenes=scenes.filter(s=>!s.sync);if(!scenes.length){scenes=mine||stock;ownScenes=!!mine}mine=null}
async function loadSong(f){if(rec)return false;const id=++job;if(f.size>6e8){say(f.name+' is over 600 MB. Try a shorter or smaller file.');return false}try{let tr,clip=null;const pc=p=>{if(id===job)say('Listening to '+f.name+'… '+Math.round(p*100)+'%')};pc(0);
 if(isMidi(f)){const n=parseMidi(await f.arrayBuffer());tr=await analyse(await synth(n),n,pc)}
 else{ensure().catch(()=>{});let b;try{b=await ac.decodeAudioData(await f.arrayBuffer())}catch(e){if(isVid(f)&&id===job){await loadPics([f]);say(f.name+' has no sound this browser can read, so it was added as a picture.');return false}throw e}
  if(b.duration>1800){say(f.name+' is longer than 30 minutes. Try a shorter file.');return false}if(isVid(f))try{clip=await openVideo(f)}catch{}tr=await analyse(b,null,pc)}
 if(id!==job)return false;dropSync();if(clip?.w){mine=ownScenes?scenes:null;scenes=[{...clip,sync:true}];ownScenes=true}tr.name=f.name;setTrack(tr);ui();say(f.name+' is ready. Press Play.');return true}catch(e){console.error(e);if(id===job)say('Could not read '+f.name+'. Try MP4, MP3, WAV or a .mid file.');return false}}
// the notes heard in a song, played on the built-in piano
async function useSound(k){if(!T||rec||live||game)return;const id=++job,was=playing,at=idle?0:now(),orig=T.of||T;halt();if(k==='orig')T=orig;else{if(!orig.piano){say('Turning '+(orig.name||'the song')+' into piano…');const tr=await analyse(await synth(orig.notes),orig.notes,()=>{});if(id!==job)return;tr.of=orig;tr.lo=orig.lo;tr.hi=orig.hi;orig.piano=tr}T=orig.piano}
 idle=false;pos=Math.min(at,T.dur-.1);makeCuts();say(k==='orig'?'Playing the original sound.':'Playing the notes on piano. They are picked out by ear, so expect some wrong ones.');if(was)start()}
$('sound').onchange=e=>useSound(e.target.value).catch(x=>{console.error(x);say('Could not make the piano version.')});
function writeMidi(notes){const v=n=>{const o=[n&127];while(n>>=7)o.unshift(n&127|128);return o},ev=[];for(const n of notes){ev.push([Math.round(n.s*960),1,n.m,Math.round(clamp(n.v)*110)+16]);ev.push([Math.max(Math.round(n.s*960)+1,Math.round(n.e*960)),0,n.m,0])}ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const d=[0,255,81,3,7,161,32];let t=0;for(const[at,on,m,vel]of ev){d.push(...v(at-t),on?144:128,m,vel);t=at}d.push(0,255,47,0);const L=d.length;return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,1,224,77,84,114,107,L>>>24,L>>>16&255,L>>>8&255,L&255,...d])}
function zipOne(name,data){let c=~0;for(const b of data){c^=b;for(let i=0;i<8;i++)c=c>>>1^(c&1?0xEDB88320:0)}c=~c>>>0;const n=new TextEncoder().encode(name),L=data.length,h=(sig,x)=>{const a=new DataView(new ArrayBuffer(x?46:30));let p=0;const u2=v=>{a.setUint16(p,v,true);p+=2},u4=v=>{a.setUint32(p,v,true);p+=4};u4(sig);if(x)u2(20);u2(20);u2(2048);u2(0);u2(0);u2(33);u4(c);u4(L);u4(L);u2(n.length);u2(0);return a},l=h(0x04034b50),k=h(0x02014b50,1),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,1,true);e.setUint16(10,1,true);e.setUint32(12,46+n.length,true);e.setUint32(16,30+n.length+L,true);return new Blob([l,n,data,k,n,e])}
$('midi').onclick=async()=>{if(!T)return;const t=T.of||T,b=(t.name||'demo').replace(/\.[^.]+$/,'').replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'notes',d=writeMidi(t.notes);try{await(hooks.midi?hooks.midi(b+'.mid',new Blob([d])):dl.save({filename:b+' midi.zip',data:zipOne(b+'.mid',d)}));say('MIDI file saved, with '+t.notes.length+' notes.')}catch(e){say('The MIDI file was not saved. '+(e?.message||''))}};
async function loadPics(fs){const got=[];for(const f of fs){const url=URL.createObjectURL(f);try{if(f.type.startsWith('video/')){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=url;await new Promise((a,b)=>{v.onloadeddata=a;v.onerror=b});v.play().catch(()=>{});got.push({el:v,w:v.videoWidth,h:v.videoHeight})}else{const i=new Image;i.src=url;await i.decode();const k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=mk(Math.max(1,i.naturalWidth*k|0),Math.max(1,i.naturalHeight*k|0));c.getContext('2d').drawImage(i,0,0,c.width,c.height);got.push({el:c,w:c.width,h:c.height});URL.revokeObjectURL(url)}}catch{say('Could not open '+f.name+'.')}}
 if(got.length){if(scenes.some(s=>s.sync)&&mine)mine=mine.concat(got);scenes=ownScenes?scenes.concat(got):got;ownScenes=true;say(scenes.length+(scenes.length===1?' picture':' pictures')+' in the mix.');ui()}}
$('song').onchange=e=>{if(e.target.files[0])loadSong(e.target.files[0]);e.target.value=''};$('pics').onchange=e=>{loadPics([...e.target.files]);e.target.value=''};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();const p=[];for(const f of e.dataTransfer?.files||[])/^image\//.test(f.type)?p.push(f):loadSong(f);if(p.length)loadPics(p)});
$('play').onclick=()=>rec?endRec():live?stopLive():game?stopGame():playing?halt():start();$('seek').oninput=e=>{if(!T||rec)return;const w=playing;halt();idle=false;pos=e.target.value/1000*T.dur;if(w)start()};$('seek').onchange=e=>e.target.blur();

/* ---------- microphone: a track that grows while it listens (ADR 0002) ---------- */
// Nothing from the microphone goes to the speakers: it feeds an analyser, which ends in a silent gain.
let live=null;const LIVE_S=600,PKR=SR/55;
function liveTrack(){return{...frames(FPS*LIVE_S),live:true,name:'microphone',dur:.1,F:1,raw:new Float32Array(FPS*LIVE_S),pkAll:new Float32Array(Math.ceil(LIVE_S*PKR)+8),pk:new Float32Array(1),notes:[],exact:false,bpm:0,beats:[],bars:[],sections:[{s:0,e:1,energy:.5}],hits:{kick:[],snare:[],hat:[]},lo:45,hi:86}}
function liveUi(on){$('mic').textContent=on?'Stop listening':'Listen to the room';$('play').textContent=on?'Stop':'Play';for(const i of['seek','sound','midi'])$(i).disabled=on}
async function startLive(){if(game)stopGame();if(rec||live)return;if(!navigator.mediaDevices?.getUserMedia)return say('The microphone works only over HTTPS. Open Bashboard at its https:// address.');
 const id=++job;let st;try{await ensure();st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
 catch(e){if(id===job)say(e?.name==='NotAllowedError'?'Bashboard was not allowed to use the microphone. Allow it in the address bar, then try again.':'No microphone was found.');return}
 if(id!==job||live){st.getTracks().forEach(t=>t.stop());return}
 halt();const src=ac.createMediaStreamSource(st),an=ac.createAnalyser(),mute=ac.createGain();an.fftSize=32768;an.smoothingTimeConstant=0;mute.gain.value=0;src.connect(an);an.connect(mute);mute.connect(ac.destination);
 live={st,src,an,mute,prev:T,t0:performance.now(),buf:new Float32Array(an.fftSize),x:new Float32Array(WIN)};liveReset();idle=false;pos=0;liveUi(true);say('Listening. Play some music near the microphone.')}
function liveReset(){Object.assign(live,{t0:performance.now(),n:0,pki:0,dt:5,nn:30,nr:FPS*8,pS:2,pR:.02,pF:.5});T=liveTrack();makeCuts()}
function stopLive(back=true){if(!live)return;if(rec)endRec();const L=live;live=null;L.st.getTracks().forEach(t=>t.stop());try{L.src.disconnect();L.an.disconnect();L.mute.disconnect()}catch{}
 liveUi(false);if(back&&L.prev){setTrack(L.prev);say('Stopped listening.')}}
// one step per drawn frame: newest sound in, normalised by peaks that fade slowly, so a quiet room stays quiet
function liveTick(){if(!live||!T.live)return;const L=live;let t=(performance.now()-L.t0)/1000;if(t>=LIVE_S){liveReset();t=0}
 const f=Math.floor(t*FPS);if(f<L.n)return;const P=HI-LO+1,B=L.buf,n=B.length,r=ac.sampleRate/SR,x=L.x;L.an.getFloatTimeDomainData(B);
 for(let i=0;i<WIN;i++){const c=n-(WIN-i)*r;let s=0,k=0;for(let j=Math.max(0,Math.floor(c));j<c+r&&j<n;j++){s+=B[j];k++}x[i]=k?s/k:0}
 let pk=0;for(let j=Math.max(0,n-Math.round(ac.sampleRate/FPS));j<n;j++)pk=Math.max(pk,Math.abs(B[j]));
 frameAt(T,f,x,0);T.raw[f]=T.rms[f];let mx=0;for(let b=0;b<BINS;b++)mx=Math.max(mx,T.spec[f*BINS+b]);
 L.pS=Math.max(L.pS*.9995,mx,2);L.pR=Math.max(L.pR*.9995,T.rms[f],.02);for(let b=0;b<BINS;b++)T.spec[f*BINS+b]/=L.pS;T.rms[f]=Math.min(1,T.rms[f]/L.pR);
 for(let g=L.n;g<f;g++){T.spec.copyWithin(g*BINS,f*BINS,(f+1)*BINS);T.pitch.copyWithin(g*P,f*P,(f+1)*P);T.rms[g]=T.rms[f];T.raw[g]=T.raw[f]} // frames the screen skipped
 for(let g=Math.max(1,L.n);g<=f;g++){const v=fluxAt(T.spec,g);L.pF=Math.max(L.pF*.999,v,.5);T.flux[g]=v/L.pF}
 const pe=Math.min(T.pkAll.length,Math.floor(t*PKR)+1);T.pkAll.fill(Math.min(1,pk/Math.max(L.pR*1.4,.05)),L.pki,pe);L.pki=pe;
 L.n=f+1;T.F=T.sections[0].e=L.n;T.dur=Math.max(.1,t);T.pk=T.pkAll.subarray(0,Math.max(1,pe));
 // notes from the last 4 s, twice a second; silence makes none
 if(L.n>=L.nn){L.nn=L.n+15;const w=Math.min(L.n,FPS*4),s0=L.n-w,at=s0/FPS;let loud=0;for(let g=s0;g<L.n;g++)loud=Math.max(loud,T.raw[g]);
  const fresh=loud>.01?detect(T.pitch.subarray(s0*P,L.n*P),w,P).map(q=>({...q,s:q.s+at,e:q.e+at})):[];T.notes=T.notes.filter(q=>q.s<at).concat(fresh);roles(T.notes.slice(-150));const to=L.n-5;if(to>L.dt){drums(T.spec,L.n,L.dt,to,T.hits);L.dt=to}}
 // tempo from the last 20 s every 2 s; beats are carried 3 s ahead so the lights keep time between updates
 if(L.n>=L.nr){L.nr=L.n+FPS*2;const w=Math.min(L.n,FPS*20),s0=L.n-w,R=rhythm(T.flux.subarray(s0,L.n),T.rms.subarray(s0,L.n),T.spec.subarray(s0*BINS,L.n*BINS),w);
  T.bpm=R.bpm;const bt=R.beats.map(b=>b+s0),bar=new Set(R.bars.filter(b=>R.beats.includes(b)).map(b=>b+s0));
  if(bt.length>3){const per=(bt[bt.length-1]-bt[0])/(bt.length-1);let k=bt.length-1;while(bt[bt.length-1]<L.n+FPS*3){const nb=Math.round(bt[k]+per*(bt.length-k));if(bar.has(bt[bt.length-4]))bar.add(nb);bt.push(nb)}}
  T.beats=bt;T.bars=[...bar].sort((a,b)=>a-b)}
 // cuts on a bar line once the gap has passed, or a little later if no bar comes
 const lc=cuts[cuts.length-1];if(t-lc>=S.gap){const j=atOrBefore(T.bars,f);if(j>=0&&f-T.bars[j]<=2||t-lc>=S.gap*1.5)cuts.push(t)}}
$('mic').hidden=EMBED;
// Backbeat (ADR 0003): a game in another window sends its beat and role loudness; only the addresses
// the server lists in GAME_ORIGINS count. Silence for 3 s brings the song back. Stopping by hand waits
// for the game to go quiet before following it again.
const GAME_FROM=(document.querySelector('meta[name="game-origins"]')?.content||'').split(/\s+/).filter(Boolean);let game=null,gameOff=0;
const answered=new WeakSet();addEventListener('message',e=>{if(!GAME_FROM.includes(e.origin))return;const m=readGame(e.data);if(!m)return;if(e.source&&!answered.has(e.source)){answered.add(e.source);e.source.postMessage({type:'bashboard-ready'},e.origin)} // the game shows a framed poster only after this
const ms=performance.now();
 if(!game){if(gameOff&&ms-gameOff<3000){gameOff=ms;return}if(rec||live)return;startGame()}game.last=m;game.seen=ms});
function gameUi(on){$('play').textContent=on?'Stop':'Play';for(const i of['seek','sound','midi'])$(i).disabled=on}
function startGame(){halt();gameOff=0;game={keep:T};gameReset();idle=false;pos=0;gameUi(true);say('Following Backbeat.')}
function gameReset(){Object.assign(game,{t0:performance.now(),n:0,pki:0,prev:null,seen:performance.now()});T=gameTrack();makeCuts()}
function stopGame(back=true,byHand=true){if(!game)return;if(rec)endRec();const G=game;game=null;gameOff=byHand?performance.now():0;gameUi(false);if(back){if(G.keep)setTrack(G.keep);else T=null}}
function gameTick(){if(!game||!T.game)return;const G=game,ms=performance.now();
 if(ms-G.seen>3000){stopGame(true,false);say('Backbeat stopped sending.');return}if(!G.last)return;
 let t=(ms-G.t0)/1000;if(t>=GAME_S){gameReset();t=0}const f=Math.floor(t*FPS);if(f<G.n)return;
 for(let g=Math.max(1,G.n);g<f;g++){T.spec.copyWithin(g*BINS,(g-1)*BINS,g*BINS);T.rms[g]=T.raw[g]=T.rms[g-1];T.flux[g]=0} // frames the screen skipped
 gameFrame(T,f,G.last,G.prev);G.prev=G.last;
 const pe=Math.min(T.pkAll.length,Math.floor(t*PKR)+1);T.pkAll.fill(T.rms[f],G.pki,pe);G.pki=pe;
 G.n=f+1;T.F=T.sections[0].e=G.n;T.dur=Math.max(.1,t);T.pk=T.pkAll.subarray(0,Math.max(1,pe));
 const lc=cuts[cuts.length-1];if(t-lc>=S.gap){const j=atOrBefore(T.bars,f);if(j>=0&&f-T.bars[j]<=2||t-lc>=S.gap*1.5)cuts.push(t)}}
// installable and usable offline (the service worker keeps the app's own files, never songs)
if(!EMBED&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});$('mic').onclick=()=>live?stopLive():startLive().catch(e=>{console.error(e);say('The microphone did not start.')});

/* ---------- recording ---------- */
let rec=null,recT=0,clip=null,dl=null,ext='mp4';const rm=s=>$('recmsg').textContent=s,off=()=>{$('rec').textContent='Record from here';for(const i of['song','shape','seek','len','sound'])$(i).disabled=false;if(live)liveUi(true);if(game)gameUi(true)};
async function beginRec(){if(!T)return;const type=window.MediaRecorder&&['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));if(!type||!cv.captureStream)return rm('This browser cannot record. Use your screen recorder instead.');
 try{halt();await ensure();const st=cv.captureStream(30),parts=[];(live?live.st:recDest.stream).getAudioTracks().forEach(a=>st.addTrack(a));rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:1e7,audioBitsPerSecond:192000});rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
 rec.onstop=()=>{clip=new Blob(parts,{type:type.split(';')[0]});ext=type.includes('mp4')?'mp4':'webm';rec=null;off();rm(`Ready: ${ext.toUpperCase()}, ${(clip.size/1048576).toFixed(1)} MB.`+(ext==='webm'?' Instagram wants MP4, so convert it first or record in current Chrome or Safari.':'')+(dl?'':' Saving is not available in this view.'));$('save').hidden=!dl};
 for(const i of['song','shape','seek','len','sound'])$(i).disabled=true;$('save').hidden=true;$('rec').textContent='Stop recording';rm('Recording…');rec.start(1000);if(!live&&!game)await start();if(+$('len').value)recT=setTimeout(endRec,$('len').value*1000+60)}catch(e){console.error(e);rec=null;off();rm('Recording did not start in this browser.')}}
function endRec(){clearTimeout(recT);if(rec&&rec.state!=='inactive')rec.stop();halt()}
$('rec').onclick=()=>rec?endRec():beginRec();
const fname=e=>((S.title||'bashboard').replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'bashboard')+'.'+e;
$('save').onclick=async()=>{try{await dl.save({filename:fname(ext),data:clip});rm('Saved.')}catch(e){rm('The video was not saved. '+(e?.message||''))}};
$('still').onclick=()=>cv.toBlob(async b=>{try{await dl.save({filename:fname('png'),data:b});rm('Picture saved.')}catch(e){rm('The picture was not saved. '+(e?.message||''))}});
window.claude?.use?.('downloads').then(d=>{dl=d;$('still').hidden=$('midi').hidden=!d;if(d&&clip)$('save').hidden=false}).catch(()=>{});

window.Bash={hooks,fit:fitShow,game:()=>({on:!!game,name:T?.name,beats:T?.beats?.length||0,t:now()}),loadSong,loadPics,start,halt,ensure,show,say,valid,isPlaying:()=>playing,isIdle:()=>idle,busy:()=>!!rec,look:()=>JSON.parse(JSON.stringify(S)),setLook(o){const v=valid(o);if(!v)return false;S=v;sel=null;makeCuts();fields();commit();return true},setSaver(f){dl={save:f};hooks.midi=(filename,data)=>f({filename,data});$('still').hidden=$('midi').hidden=false}};
fields();listLooks();ui();loop();
(async()=>{const id=++job,n=demoNotes();try{const tr=await analyse(await synth(n),n,()=>{});if(id===job){tr.name='demo piece';setTrack(tr,true);if(!game)say('Showing a demo piece, silent until you press Play.')}}catch(e){console.error(e);say('Add a song to begin.')}})();
document.fonts?.ready.then(thumbs);{const tr=document.getElementById('tray');tr.addEventListener('pointerover',e=>{const b=e.target.closest?.('button');if(b&&b!==hov&&tr.contains(b))hoverTile(b)});tr.addEventListener('pointerleave',()=>{if(hov){hoverTile(null);thumbs()}})}Promise.all(Object.values(STYLES).map(s=>document.fonts.load(`${s.wt} 40px ${s.font}`))).then(thumbs).catch(()=>{});
}
