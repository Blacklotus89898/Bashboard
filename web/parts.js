// Colour schemes, art styles and the parts a poster is made of.
const SCHEMES={
 Ice:['#f2f4f1','#14252c','#4d93ab','#123f52','#ff6a55'],
 Tangerine:['#ff7a2f','#2a0f00','#fff0d8','#5a1a00','#2d4bff'],
 'Grape soda':['#2b1a5e','#f6edff','#b48cff','#ff8ad8','#c8ff5a'],
 Butter:['#ffe27a','#3a1d00','#e0492f','#6b2a00','#1d7a8c'],
 Matcha:['#dfe8c3','#1f3015','#6b8f3a','#233b16','#f06b8a'],
 Bubblegum:['#ffc4dc','#5a0f35','#e5397d','#8a1450','#1a9fb5'],
 Midnight:['#0b1030','#eaf0ff','#5c8cff','#ffffff','#ffcf4a'],
 'Two-ink':['#f4efe2','#1b2d8f','#ff5c58','#1b2d8f','#00a07a'],
 Arcade:['#151515','#f4f4f4','#00d1c7','#ffffff','#ff3d81'],
 Oxide:['#7a1f1a','#ffe9d6','#ff9b6a','#fff3e2','#ffd24a'],
 Newsprint:['#ffffff','#111111','#8a8a8a','#111111','#e4002b'],
 Lagoon:['#00594f','#eafff6','#5fe0c0','#ffffff','#ffb3a0'],
 Cyberpunk:['#0d0221','#f2f4ff','#ff2a6d','#05d9e8','#f9f871'],
 Synthwave:['#241734','#ffe6f7','#ff6ad5','#ffd319','#2de2e6'],
 Vaporwave:['#ffd6f0','#3b1c5a','#8f3dff','#0a8fb8','#e0209a'],
 Noir:['#111111','#ece8de','#8f8a80','#ffffff','#c8102e'],
 Terminal:['#031a0c','#b6ffcf','#33ff77','#d6ffe2','#ffb000'],
 'Y2K chrome':['#dfe6ee','#1a2140','#4a5cf0','#6a7690','#d42a9c'],
 'Pop art':['#ffe14d','#111111','#e8112d','#1546d6','#d1007a'],
 Desert:['#f4d8a8','#3d1f0f','#c4502a','#7a2e18','#237a70'],
 'Deep sea':['#021c2e','#dff7ff','#00b3c7','#7ef0ff','#ff8a5c'],
 Starfield:['#05060f','#fff3c4','#ffc83d','#e8e8e8','#4fc3ff'],
 Haunted:['#1b1026','#f5e9d7','#ff7a1a','#8ae66b','#b98cff'],
 Tropic:['#fff1c9','#123d2b','#e8364f','#0f8a5f','#d65a00']};
/* seasons, holidays and events: listed apart in the Look tab, but ordinary schemes everywhere else */
const SEASONAL={
 Spring:['#f3f7e8','#26402a','#d9487d','#3f8f3a','#c07a00'],
 Summer:['#ffe9b3','#2b1a07','#e8501c','#00808a','#c42a5c'],
 Autumn:['#f2e2c4','#3a1e0b','#b8461a','#7a3b10','#2f6b4f'],
 Winter:['#eef4fa','#152a40','#3f76b8','#1f4e79','#c23b4e'],
 'New Year':['#0c0c1e','#fdf6e3','#f5c542','#e8e8f0','#ff4f8b'],
 'Lunar New Year':['#b3121f','#fff1d6','#ffcc4d','#fff6e0','#1f1f1f'],
 Valentine:['#ffe3ea','#4a0e22','#d81f57','#9b1b47','#6a2bb0'],
 'St Patrick':['#0f5132','#f1fff4','#57d98b','#ffffff','#ffc94d'],
 Easter:['#fdf7ff','#3d2d55','#8a5cd1','#2e8f7e','#d9487d'],
 Holi:['#fff8f0','#2a1144','#e8207a','#0080d6','#d96a00'],
 Pride:['#1a1a1a','#ffffff','#ff4d4d','#4dd2ff','#ffd84d'],
 'Fête nationale':['#0a3d91','#ffffff','#8fbcff','#ffffff','#ffd54a'],
 'Canada Day':['#ffffff','#2b0a0a','#d52b1e','#7a0f08','#1f6fb2'],
 Halloween:['#120b05','#ffe8cc','#ff7518','#b388f0','#7bd389'],
 'Día de Muertos':['#2a0f3d','#fff4e0','#ff6fb5','#ffb000','#38e0c5'],
 Diwali:['#2b0f3a','#fff1cc','#ffb21a','#ff6a45','#3ad1c3'],
 Hanukkah:['#0f2a5c','#f2f6ff','#6aa8ff','#e8edf7','#ffd166'],
 Christmas:['#0f3d2e','#fff7ea','#ff5a5f','#ffffff','#ffc857'],
 Birthday:['#fff4fb','#3a1050','#e0338a','#1d8fd1','#d65400'],
 Wedding:['#fbf7f2','#3b3027','#9a6d3d','#6e5d50','#b0566b'],
 Graduation:['#101828','#f6f1e1','#d4a72c','#ffffff','#5a94ff'],
 Rave:['#050505','#f0f0f0','#39ff14','#ff2ee6','#00e5ff']};
Object.assign(SCHEMES,SEASONAL);
/* what "Match today" picks: fixed-date days first (month*100+day), then the season (northern half) */
const DAYS=[['New Year',101,107],['Valentine',207,214],['Lunar New Year',121,215],['St Patrick',310,317],['Fête nationale',620,624],['Canada Day',625,701],['Pride',601,630],['Halloween',1015,1031],['Día de Muertos',1101,1102],['Christmas',1201,1226],['New Year',1227,1231]];
function todayScheme(d=new Date()){const n=(d.getMonth()+1)*100+d.getDate(),hit=DAYS.find(([,a,b])=>n>=a&&n<=b);return hit?hit[0]:n>=320&&n<621?'Spring':n>=621&&n<922?'Summer':n>=922&&n<1221?'Autumn':'Winter'}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hex(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const readable=(bg,ink)=>contrast(bg,ink)>=4.5?ink:lum(bg)>.18?'#101010':'#ffffff';
const palette=([bg,ink,a,b,c])=>({bg,ink,a,b,c,panel:mix(bg,a,.13),line:mix(bg,ink,.22)});
const FB=',"Noto Sans KR","Noto Sans JP",sans-serif';
const STYLES={
 print:{name:'Clean print',hint:'Flat offset print, clean edges',font:'"Instrument Sans"',wt:700,small:'"DM Mono"'},
 glitch:{name:'Glitch',hint:'Datamosh and torn scanlines',font:'"Space Mono"',wt:700,small:'"Space Mono"'},
 pixel:{name:'Pixel art',fps:8,hint:'Dithered 16-bit, game windows',font:'"Pixelify Sans"',wt:600,small:'"Pixelify Sans"',min:24,fx:{sh:'hard',pad:.06}},
 halftone:{name:'Halftone',hint:'Comic dots on a two-ink press',font:'"Anton"',wt:400,small:'"Instrument Sans"'},
 neon:{name:'Neon',hint:'Glowing tubes on a dark wall',font:'"Tilt Neon"',wt:400,small:'"Tilt Neon"'},
 sketch:{name:'Sketchbook',hint:'Pencil hatching, wobbly lines',font:'"Caveat Brush"',wt:400,small:'"Caveat Brush"',min:22},
 blueprint:{name:'Blueprint',hint:'Technical drawing on blue',font:'"DM Mono"',wt:500,small:'"DM Mono"'},
 cutout:{name:'Paper cut-out',hint:'Layered coloured paper',font:'"Dela Gothic One"',wt:400,small:'"Instrument Sans"'},
 cyber:{name:'Cyberpunk',hint:'HUD, bloom and RGB split',font:'"Anton"',wt:400,small:'"Space Mono"'},
 riso:{name:'Risograph',hint:'Two drum inks, off register',font:'"Dela Gothic One"',wt:400,small:'"DM Mono"'},
 swiss:{name:'Swiss grid',hint:'Grid, black, white and one red',font:'"Instrument Sans"',wt:700,small:'"Instrument Sans"'},
 wash:{name:'Watercolour',hint:'Pigment blooms on warm paper',font:'"Instrument Sans"',wt:400,small:'"Instrument Sans"'},
 anime:{name:'Anime cel',fps:12,hint:'Cel shading, line art, sparkles',font:'"Mochiy Pop One"',wt:400,small:'"Mochiy Pop One"',fx:{sh:'soft',r:16,pad:.07,sheen:.25}},
 racing:{name:'Racing',hint:'Livery stripes, carbon, speed',font:'"Russo One"',wt:400,small:'"Russo One"',it:1,fx:{sh:'long',pad:.04,sheen:.45}},
 luxury:{name:'Luxury',hint:'Black, gold foil, wide margins',font:'"Cormorant Garamond"',wt:600,small:'"Cormorant Garamond"',min:16,fx:{sh:'deep',r:2,pad:.1,sheen:.3}},
 ink:{name:'Sumi ink',hint:'Wet brush, dry streaks, red seal',font:'"Kaushan Script"',wt:400,small:'"Kaushan Script"',min:18,fx:{pad:.08}},
 comic:{name:'Comic book',fps:12,hint:'Inked panels, primaries, POW',font:'"Bangers"',wt:400,small:'"Bangers"',min:16,fx:{sh:'hard',pad:.06}},
 minimal:{name:'Minimal',hint:'Hairlines, white space, one accent',font:'"Jost"',wt:300,small:'"Jost"',fx:{pad:.13}},
 nature:{name:'Botanical',hint:'Leaves, petals, vines on sage',font:'"Fraunces"',wt:600,small:'"Fraunces"',fx:{sh:'soft',r:22,pad:.08}},
 haunted:{name:'Haunted',hint:'Fog, drips, glow from below',font:'"Creepster"',wt:400,small:'"Creepster"',min:16,fx:{sh:'glow',r:6,pad:.06}},
 scifi:{name:'Sci-fi',hint:'Holo glass, starfield, clean lines',font:'"Orbitron"',wt:700,small:'"Orbitron"',fx:{sh:'glow',r:18,pad:.07,sheen:.5}},
 dots:{name:'Dot matrix',fps:15,hint:'Everything as glowing LED dots',font:'"DotGothic16"',wt:400,small:'"DotGothic16"',min:18,fx:{sh:'glow',r:4,pad:.05}},
 classic:{name:'Letterpress',hint:'Aged paper, sepia, worn ink',font:'"IM Fell English"',wt:400,small:'"IM Fell English"',min:16,fx:{sh:'soft',pad:.08}},
 lino:{name:'Linocut',hint:'Carved block, black and one ink',font:'"Anton"',wt:400,small:'"Space Mono"'}};
function stylePal(P,s){const lt=lum(P.bg)>lum(P.ink)?P.bg:P.ink,dk=lt===P.bg?P.ink:P.bg;
 if(s==='neon'){const bg=mix(dk,'#000000',.6),up=c=>lum(c)<.3?mix(c,'#ffffff',.42):c;return{bg,ink:mix(lt,'#ffffff',.5),a:up(P.a),b:'#ffffff',c:up(P.c),panel:mix(bg,P.a,.09),line:mix(bg,P.a,.35)}}
 if(s==='cyber'){const bg=mix(mix(dk,'#000000',.55),'#1a0033',.35),up=c=>lum(c)<.25?mix(c,'#ffffff',.45):c,a=up(P.a),b=up(P.b===dk||contrast(P.b,bg)<3?P.c:P.b);return{bg,ink:mix(lt,'#ffffff',.6),a,b,c:up(P.c),panel:mix(bg,a,.1),line:mix(bg,a,.55)}}
 if(s==='blueprint'){let bg=mix(P.a,dk,.5);if(contrast(bg,lt)<4)bg=mix(bg,'#000000',.4);return{bg,ink:lt,a:mix(lt,bg,.3),b:lt,c:contrast(P.c,bg)<2?lt:P.c,panel:bg,line:mix(bg,lt,.28)}}
 // Risograph: two fluorescent drum inks on cream stock; the scheme only nudges them.
 if(s==='riso'){const bg=mix(lt,'#f3ecdc',.65),a=mix(P.a,'#ff3d8b',.7),b=mix(P.b,'#2456d6',.7);return{bg,ink:mix(b,'#101c55',.55),a,b,c:a,panel:bg,line:b}}
 // Swiss / International Typographic Style: white, black, one red. Nothing else.
 if(s==='swiss')return{bg:'#f4f2ee',ink:'#111111',a:'#e2231a',b:'#111111',c:'#e2231a',panel:'#f4f2ee',line:'#111111'};
 // Watercolour: pigment thinned on warm paper.
 if(s==='wash'){const bg=mix(lt,'#fbf6ec',.7),ink=mix(dk,'#3b3a4c',.45),soft=c=>mix(c,bg,.22);return{bg,ink,a:soft(P.a),b:soft(P.b),c:soft(P.c),panel:bg,line:mix(bg,ink,.18)}}
 // Linocut: black ink and one deep accent on oatmeal paper.
 if(s==='lino'){const bg=mix(lt,'#ece2cc',.75),ink='#1a1613',a=contrast(P.a,bg)<3?mix(P.a,'#000000',.45):P.a;return{bg,ink,a,b:ink,c:a,panel:bg,line:ink}}
 // Anime: white cels outlined in navy on a pastel sky
 if(s==='anime')return{bg:mix(lt,'#fff4fa',.75),ink:'#1d2340',a:mix(P.a,'#ff4f9a',.55),b:mix(P.b,'#3ab8ff',.6),c:'#ffc21f',panel:'#ffffff',line:'#1d2340'};
 // Racing: carbon black, livery red and white; the scheme only tints the accent
 if(s==='racing')return{bg:'#0e0f12',ink:'#f5f5f5',a:'#e10600',b:'#f5f5f5',c:mix(P.c,'#ffd400',.6),panel:'#1a1b20',line:'#2e3038'};
 // Luxury: near black, cream type, gold
 if(s==='luxury')return{bg:'#0b0a08',ink:'#efe6d2',a:'#c9a45c',b:'#8a7346',c:'#f3d48b',panel:'#14120e',line:'#c9a45c'};
 // Sumi ink: black ink and grey wash on rice paper, a red seal
 if(s==='ink')return{bg:'#f1ebde',ink:'#141414',a:'#141414',b:'#5d5d5d',c:'#c8102e',panel:'#f1ebde',line:'#141414'};
 // Comic book: newsprint, black ink, process primaries
 if(s==='comic')return{bg:'#fff3d6',ink:'#111111',a:'#e8262c',b:'#1f6fd1',c:'#ffd400',panel:'#fffdf5',line:'#111111'};
 // Minimal: warm white, near black, one accent from the scheme
 if(s==='minimal'){const bg='#f6f5f2';return{bg,ink:'#1b1b1b',a:'#1b1b1b',b:'#a3a3a3',c:contrast(P.a,bg)>2.5?P.a:'#e0452b',panel:bg,line:'#dcdbd6'}}
 // Botanical: sage paper, moss, terracotta and ochre
 if(s==='nature')return{bg:'#e9ecdc',ink:'#24321f',a:'#4f7a3a',b:'#c56a3e',c:'#d9a441',panel:'#f5f4e9',line:'#b9c2a4'};
 // Haunted: midnight purple, pumpkin, slime and a violet glow
 if(s==='haunted')return{bg:'#140d1f',ink:'#ffe9c7',a:'#ff7a1a',b:'#8be04e',c:'#b066ff',panel:'#1f1530',line:'#3b2a52'};
 // Sci-fi: deep space, holo cyan, violet, amber warnings
 if(s==='scifi')return{bg:'#050d18',ink:'#dff6ff',a:'#3fe0ff',b:'#8d9bff',c:'#ffb547',panel:'#0a1a2b',line:'#1f4a66'};
 // Dot matrix: an amber LED board
 if(s==='dots')return{bg:'#0b0b0b',ink:'#ffb000',a:'#ffb000',b:'#ff5a00',c:'#ffe7a0',panel:'#111111',line:'#2a2a2a'};
 // Letterpress: aged paper, brown-black ink, oxblood, navy, mustard
 if(s==='classic')return{bg:'#e9dcc0',ink:'#2b2118',a:'#9e2a2b',b:'#2f4858',c:'#b8892a',panel:'#f3e8cf',line:'#2b2118'};
 return P}

/* ---------- pen: every part draws with these, so a style changes all of them ---------- */
let ST='print',boil=0;
const hash=(a,b)=>rng(Math.round(a*7)*73856093^Math.round(b*7)*19349663^boil*83492791);
// still: like hash but fixed in time, for things that were printed or cut once (paper, washes)
const still=(a,b)=>rng(Math.round(a*7)*73856093^Math.round(b*7)*19349663^7919);
// Glitch: each mark leaves cyan and magenta ghosts that jump on every boil
let GL=0;
function glitched(c,col,f){if(ST!=='glitch'||GL)return;GL=1;const q=hash(boil,7),d=2+q()*3;c.save();c.globalAlpha*=.45;c.translate(-d,0);f('#00e5ff');c.translate(d*2,q()<.5?1:0);f('#ff2bd6');c.restore();GL=0}
// Risograph: every mark is printed twice, the second drum's ink a little off register
let INKS=null,RIS=0,PEN={ink:'#000',bg:'#fff'};
function overprint(c,col,f){if(ST!=='riso'||RIS||!INKS)return;RIS=1;const o=col===INKS[1]?INKS[0]:INKS[1];c.save();c.globalCompositeOperation='multiply';c.globalAlpha*=.78;c.translate(2.6,-2.1);f(o);c.restore();RIS=0}
// Paper cut-out: a torn-edged piece of paper with a shadow under it
function paper(c,pts,col){const sh=c.globalAlpha;c.save();c.fillStyle='rgba(20,12,0,.28)';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x+3.5,y+4):c.moveTo(x+3.5,y+4));c.closePath();c.fill();c.restore();c.globalAlpha=sh;c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function tornRect(x,y,w,h){const q=still(x+w,y+h),a=(q()-.5)*.045,cx=x+w/2,cy=y+h/2,P=[],e=(X,Y)=>{const dx=X-cx,dy=Y-cy;P.push([cx+dx*Math.cos(a)-dy*Math.sin(a),cy+dx*Math.sin(a)+dy*Math.cos(a)])};
 for(const[x0,y0,x1,y1,nx,ny]of[[x,y,x+w,y,0,-1],[x+w,y,x+w,y+h,1,0],[x+w,y+h,x,y+h,0,1],[x,y+h,x,y,-1,0]]){const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/9));for(let i=0;i<n;i++){const k=i/n,j=(q()-.3)*1.8;e(x0+(x1-x0)*k+nx*j,y0+(y1-y0)*k+ny*j)}}return P}
// Watercolour: pigment pools at the edge of a wash, so a shape is a pale fill with a darker rim
function washShape(c,trace,col,q){const g=c.globalAlpha;c.fillStyle=col;for(let k=0;k<2;k++){c.globalAlpha=g*.42;trace((q()-.5)*3,(q()-.5)*3);c.fill()}c.globalAlpha=g*.55;c.strokeStyle=col;c.lineWidth=1.6;trace(0,0);c.stroke();c.globalAlpha=g}
function box(c,x,y,w,h,col,r=0){overprint(c,col,o=>box(c,x,y,w,h,o,r));glitched(c,col,o=>box(c,x,y,w,h,o,r));c.fillStyle=col;c.strokeStyle=col;
 // Swiss: everything sits on a 4px grid, flat and square
 if(ST==='swiss'){const S=v=>Math.round(v/4)*4;const X=S(x),Y=S(y);c.fillRect(X,Y,S(x+w)-X||(w<0?-4:4),S(y+h)-Y||(h<0?-4:4));return}
 if(ST==='glitch'&&Math.abs(h)>=6){const q=hash(x,y),n=3;for(let i=0;i<n;i++){const d=q()<.3?(q()-.5)*10:0;c.fillRect(x+d,y+h*i/n,w,h/n+.5)}return}
 if(ST==='scifi'&&Math.abs(w)>=4&&Math.abs(h)>=4){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const R=Math.min(w,h)/2,g=c.globalAlpha,tr=()=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,R);else c.rect(x,y,w,h)};
  // a glass capsule: tinted fill, a lit cap and a thin rim
  tr();c.globalAlpha=g*.3;c.fill();c.globalAlpha=g;c.lineWidth=1.2;tr();c.stroke();c.save();tr();c.clip();if(h>=w)c.fillRect(x,y,w,Math.min(4,h));else c.fillRect(x+w-Math.min(4,w),y,Math.min(4,w),h);c.restore();return}
 if(ST==='classic'&&Math.abs(w)>=3&&Math.abs(h)>=3){c.fillRect(x,y,w,h);const q=still(x,y),n=Math.min(30,Math.abs(w*h)/40|0);c.fillStyle=PEN.bg;c.globalAlpha*=.55;for(let i=0;i<n;i++)c.fillRect(x+q()*w,y+q()*h,1+q()*1.5,1+q()*1.5);c.globalAlpha/=.55;return}
 if(ST==='comic'&&Math.abs(w)>=4&&Math.abs(h)>=4){c.fillRect(x,y,w,h);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#ffffff55';c.beginPath();for(let j=Math.min(y,y+h);j<Math.max(y,y+h);j+=5)for(let i=Math.min(x,x+w)+(j/5%2)*2.5;i<Math.max(x,x+w);i+=5){c.moveTo(i+1.1,j);c.arc(i,j,1.1,0,TAU)}c.fill();c.restore();c.strokeStyle=PEN.ink;c.lineWidth=2.5;c.strokeRect(x,y,w,h);return}
 if(ST==='minimal'&&Math.abs(w)>=2){const k=Math.abs(w)>Math.abs(h)*1.5?1:.4;const W=w*k;c.fillRect(x+(w-W)/2,y,W,h);return}
 if(ST==='nature'&&Math.abs(w)>=4&&Math.abs(h)>=4){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const up=h>=w,cx=x+w/2,cy=y+h/2;
  // a leaf along the long side, with its midrib
  c.beginPath();if(up){c.moveTo(cx,y);c.quadraticCurveTo(x+w*1.1,cy,cx,y+h);c.quadraticCurveTo(x-w*.1,cy,cx,y)}else{c.moveTo(x,cy);c.quadraticCurveTo(cx,y-h*.1,x+w,cy);c.quadraticCurveTo(cx,y+h*1.1,x,cy)}c.fill();
  if(Math.min(w,h)>6){c.strokeStyle=PEN.bg;c.globalAlpha*=.6;c.lineWidth=1;c.beginPath();if(up){c.moveTo(cx,y+h*.08);c.lineTo(cx,y+h*.95)}else{c.moveTo(x+w*.05,cy);c.lineTo(x+w*.92,cy)}c.stroke();c.globalAlpha/=.6}return}
 if(ST==='haunted'&&Math.abs(w)>=4&&Math.abs(h)>=4){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}c.fillRect(x,y,w,h);const q=still(x,y+h);
  // wax drips running off the lower edge
  for(let i=0,n=Math.max(1,Math.round(w/14));i<n;i++){if(q()<.45)continue;const X=x+(i+.5)*w/n,L=3+q()*Math.min(18,h*.4),R=Math.min(w/n*.32,3.2);c.fillRect(X-R,y+h-1,R*2,L);c.beginPath();c.arc(X,y+h-1+L,R*1.15,0,TAU);c.fill()}return}
 if(ST==='anime'&&Math.abs(w)>=4&&Math.abs(h)>=4){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const R=Math.min(r||5,w/2,h/2),tr=()=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,R);else c.rect(x,y,w,h)};
  // cel: flat colour, a light band on top, a shade band on one side, navy line art
  tr();c.fill();c.save();c.clip();c.globalAlpha*=.32;c.fillStyle='#ffffff';c.fillRect(x,y,w,Math.max(2,h*.26));c.globalAlpha*=.6;c.fillStyle=PEN.ink;c.fillRect(x+w*.66,y,w*.34,h);c.restore();c.strokeStyle=PEN.ink;c.lineWidth=2;tr();c.stroke();return}
 if(ST==='racing'&&Math.abs(h)>=3){const k=Math.min(Math.abs(h)*.3,Math.abs(w)*.45)*Math.sign(h)*-1;c.beginPath();c.moveTo(x+k,y);c.lineTo(x+w+k,y);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fill();return}
 if(ST==='luxury'&&Math.abs(w)>=3&&Math.abs(h)>=3){const g=c.globalAlpha;c.globalAlpha=g*.2;c.fillRect(x,y,w,h);c.globalAlpha=g;c.lineWidth=1.1;c.strokeRect(x+.5,y+.5,w-1,h-1);return}
 if(ST==='ink'&&Math.abs(w)>=3&&Math.abs(h)>=3){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const q=still(x,y),g=c.globalAlpha,n=Math.max(2,Math.round((w+h)/14)),j=()=>(q()-.5)*2.4,pts=[];
  for(let i=0;i<n;i++)pts.push([x+w*i/n,y+j()]);for(let i=0;i<n;i++)pts.push([x+w+j(),y+h*i/n]);for(let i=0;i<n;i++)pts.push([x+w-w*i/n,y+h+j()]);for(let i=0;i<n;i++)pts.push([x+j(),y+h-h*i/n]);
  // a loaded brush: dense ink with dry streaks where the bristles ran out
  c.beginPath();pts.forEach(([X,Y],i)=>i?c.lineTo(X,Y):c.moveTo(X,Y));c.closePath();c.globalAlpha=g*.9;c.fill();c.save();c.clip();c.globalAlpha=g*.45;c.strokeStyle=PEN.bg;c.lineWidth=1;c.beginPath();for(let i=0;i<3;i++){const yy=y+q()*h;c.moveTo(x,yy);c.lineTo(x+w,yy+(q()-.5)*3)}c.stroke();c.restore();c.globalAlpha=g;return}
 if(ST==='cutout'&&Math.abs(w)>=4&&Math.abs(h)>=4){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}paper(c,tornRect(x,y,w,h),col);return}
 if(ST==='wash'&&Math.abs(w)>=3&&Math.abs(h)>=3){const q=still(x,y),R=Math.min(Math.abs(w),Math.abs(h))*.22;washShape(c,(dx,dy)=>{c.beginPath();if(c.roundRect)c.roundRect(Math.min(x,x+w)+dx,Math.min(y,y+h)+dy,Math.abs(w),Math.abs(h),R);else c.rect(x+dx,y+dy,w,h)},col,q);return}
 if(ST==='cyber'&&Math.abs(w)>6&&Math.abs(h)>6){const g=c.globalAlpha,k=Math.min(Math.abs(w),Math.abs(h))*.28,sx=Math.sign(w)*k,sy=Math.sign(h)*k,tr=()=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+w-sx,y);c.lineTo(x+w,y+sy);c.lineTo(x+w,y+h);c.lineTo(x+sx,y+h);c.lineTo(x,y+h-sy);c.closePath()};
  // HUD panel: a dim fill with scan stripes, a bright outline and a lit top edge
  tr();c.globalAlpha=g*.32;c.fill();c.save();c.clip();c.globalAlpha=g*.5;for(let i=Math.min(y,y+h);i<Math.max(y,y+h);i+=4)c.fillRect(x,i,w,1.4);c.restore();c.globalAlpha=g;c.lineWidth=1.6;tr();c.stroke();c.fillRect(x,Math.min(y,y+h),w-sx,2.5);return}
 if(ST==='sketch'){const q=hash(x,y),j=()=>(q()-.5)*3;c.lineWidth=2;c.beginPath();c.moveTo(x+j(),y+j());c.lineTo(x+w+j(),y+j());c.lineTo(x+w+j(),y+h+j());c.lineTo(x+j(),y+h+j());c.closePath();c.stroke();
  c.save();c.clip();c.lineWidth=1.8;c.beginPath();for(let i=-h;i<w;i+=6){c.moveTo(x+i+j(),y+h);c.lineTo(x+i+h+j(),y)}c.stroke();c.restore();return}
 if(ST==='blueprint'){const g=c.globalAlpha;c.globalAlpha=g*.25;c.fillRect(x,y,w,h);c.globalAlpha=g;c.lineWidth=1.5;c.strokeRect(x,y,w,h);return}
 if(ST==='neon'){r=Math.min(w,h)/2}
 if(ST==='cyber'&&Math.abs(w)>6&&Math.abs(h)>6){const k=Math.min(Math.abs(w),Math.abs(h))*.28,sx=Math.sign(w)*k,sy=Math.sign(h)*k;c.beginPath();c.moveTo(x,y);c.lineTo(x+w-sx,y);c.lineTo(x+w,y+sy);c.lineTo(x+w,y+h);c.lineTo(x+sx,y+h);c.lineTo(x,y+h-sy);c.closePath();c.fill();return}
 if(r>1&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));c.fill()}else c.fillRect(x,y,w,h)}
function path(c,pts,col,lw,close,fill){glitched(c,col||fill,o=>path(c,pts,col&&o,lw,close,fill&&o));
 if(ST==='swiss'){lw=Math.max(2,lw*1.35);c.lineCap='square';c.lineJoin='miter'}
 if(ST==='scifi'&&col&&pts.length>1){c.save();c.globalAlpha*=.22;c.strokeStyle=col;c.lineWidth=lw*3.5;c.lineJoin=c.lineCap='round';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();c.stroke();c.restore();lw=Math.max(1,lw*.7)}
 if(ST==='comic'&&pts.length>1){const tr=()=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath()};c.lineJoin='miter';c.lineCap='butt';if(fill){tr();c.fillStyle=fill;c.fill()}c.strokeStyle=PEN.ink;c.lineWidth=(col?lw:0)+3.2;tr();c.stroke();if(col){c.strokeStyle=col;c.lineWidth=lw;tr();c.stroke()}return}
 if(ST==='minimal')lw=Math.max(.75,lw*.45);
 if((ST==='anime'||ST==='ink')&&!RIS&&pts.length>1){const tr=()=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath()};c.lineJoin=c.lineCap='round';
  if(ST==='anime'){if(fill){tr();c.fillStyle=fill;c.fill()}c.strokeStyle=PEN.ink;c.lineWidth=(col?lw:0)+2.6;tr();c.stroke();if(col){c.strokeStyle=col;c.lineWidth=lw;tr();c.stroke()}return}
  // Sumi ink: the brush swells in the middle of a stroke and lifts at both ends
  if(fill){tr();c.fillStyle=fill;c.globalAlpha*=.92;c.fill();c.globalAlpha/=.92}if(!col)return;const q=still(pts[0][0],pts[0][1]),Q=close?[...pts,pts[0]]:pts,n=Q.length,g=c.globalAlpha;c.strokeStyle=col;
  for(let i=1;i<n;i++){const k=i/n;c.globalAlpha=g*(.72+q()*.28);c.lineWidth=Math.max(.6,lw*(.35+1.5*Math.sin(Math.PI*Math.min(1,k*1.1)))*(.8+q()*.4));c.beginPath();c.moveTo(Q[i-1][0],Q[i-1][1]);c.lineTo(Q[i][0],Q[i][1]);c.stroke()}c.globalAlpha=g;return}
 if(ST==='luxury')lw=Math.max(.8,lw*.55);
 if(ST==='racing'&&col&&pts.length>1){c.save();c.globalAlpha*=.22;c.strokeStyle=col;c.lineWidth=lw;for(const d of[12,6]){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x-d,y):c.moveTo(x-d,y));c.stroke()}c.restore()}
 if(ST==='riso'&&!RIS&&INKS){lw=Math.max(lw,2.6);overprint(c,col||fill,o=>path(c,pts,col&&o,lw,close,fill&&o))}
 if(ST==='wash'&&pts.length>1){const q=still(pts[0][0],pts[0][1]),g=c.globalAlpha,tr=(dx,dy)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));if(close)c.closePath()};
  if(fill){washShape(c,tr,fill,q)}if(col){c.strokeStyle=col;c.lineCap=c.lineJoin='round';for(const[k,a]of[[2.2,.18],[1.3,.32],[.7,.7]]){c.globalAlpha=g*a;c.lineWidth=lw*k;tr((q()-.5)*2,(q()-.5)*2);c.stroke()}c.globalAlpha=g}return}
 if(ST==='cutout'&&fill&&close&&pts.length>2){paper(c,pts,fill);if(col){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.stroke()}return}
 if(ST==='cutout'&&col&&!fill&&pts.length>1){c.save();c.globalAlpha*=.28;c.strokeStyle='#140c00';c.lineWidth=lw*1.7;c.lineJoin='round';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x+3,y+3.5):c.moveTo(x+3,y+3.5));if(close)c.closePath();c.stroke();c.restore()}
 const go=j=>{c.beginPath();const q=j?hash(pts[0][0],pts[0][1]+j):0;pts.forEach(([x,y],i)=>{if(j&&!(i%3)){x+=(q()-.5)*4;y+=(q()-.5)*4}i?c.lineTo(x,y):c.moveTo(x,y)});if(close)c.closePath()};
 go(ST==='sketch'?1:0);if(fill){c.fillStyle=fill;c.fill()}if(!col)return;c.strokeStyle=col;c.lineWidth=ST==='cutout'?lw*1.7:lw;c.lineJoin='round';c.stroke();if(ST==='sketch'){go(2);c.stroke()}}
function arc(c,x,y,r,a,b,col,lw){glitched(c,col,o=>arc(c,x,y,r,a,b,o,lw));
 if(ST==='swiss'){c.strokeStyle=col;c.lineCap='butt';c.lineWidth=Math.max(3,lw*1.6);c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();return}if(ST==='riso'){lw=Math.max(lw,2.6);overprint(c,col,o=>arc(c,x,y,r,a,b,o,lw))}c.strokeStyle=col;c.lineWidth=lw;
 if(ST==='cyber'){const L=Math.max(3,lw*2.5);c.setLineDash([L,L*.6]);c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();c.setLineDash([]);return}
 if(ST==='wash'){const g=c.globalAlpha,q=still(x+r,y);c.lineCap='round';for(const[k,al]of[[2.2,.18],[1.3,.32],[.7,.7]]){c.globalAlpha=g*al;c.lineWidth=lw*k;c.beginPath();c.arc(x+(q()-.5)*2,y+(q()-.5)*2,Math.max(0,r),a,b);c.stroke()}c.globalAlpha=g;return}
 if(ST==='anime'){c.lineCap='round';c.strokeStyle=PEN.ink;c.lineWidth=lw+2.6;c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();return}
 if(ST==='luxury')c.lineWidth=Math.max(.8,lw*.55);
 if(ST==='minimal')c.lineWidth=Math.max(.75,lw*.45);
 if(ST==='scifi'){const R=Math.max(0,r);c.lineCap='round';c.lineWidth=Math.max(1,lw*.7);c.beginPath();c.arc(x,y,R,a,b);c.stroke();c.save();c.globalAlpha*=.35;c.lineWidth=1;c.beginPath();c.arc(x,y,R+Math.max(3,lw),a,b);c.stroke();c.globalAlpha*=.6;c.lineWidth=lw*3;c.beginPath();c.arc(x,y,R,a,b);c.stroke();c.restore();return}
 if(ST==='comic'){c.strokeStyle=PEN.ink;c.lineWidth=lw+3.2;c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke();return}
 if(ST==='nature'&&r>14&&Math.abs(b-a)>.3){c.lineCap='round';c.beginPath();c.arc(x,y,r,a,b);c.stroke();const n=Math.floor(Math.abs(b-a)*r/34);c.fillStyle=col;for(let i=1;i<=n;i++){const t=a+(b-a)*i/(n+1),px=x+Math.cos(t)*r,py=y+Math.sin(t)*r,o=t+(i%2?.9:-.9)+Math.PI/2,L=Math.min(9,lw*3+3);c.save();c.translate(px,py);c.rotate(o);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-L*.45,L,0);c.quadraticCurveTo(L*.5,L*.45,0,0);c.fill();c.restore()}return}
 if(ST==='ink'){const n=Math.min(48,Math.max(6,Math.round(Math.abs(b-a)*r/8)));c.lineCap='round';for(let i=0;i<n;i++){c.lineWidth=Math.max(.6,lw*(.35+1.4*Math.sin(Math.PI*(i+.5)/n)));c.beginPath();c.arc(x,y,Math.max(0,r),a+(b-a)*i/n,a+(b-a)*(i+1)/n+.01);c.stroke()}return}
 if(ST==='cutout'&&lw>2){c.save();c.globalAlpha*=.28;c.strokeStyle='#140c00';c.beginPath();c.arc(x+3,y+3.5,Math.max(0,r),a,b);c.stroke();c.restore()}if(ST==='sketch'){for(let k=0;k<2;k++){const q=hash(r,k);c.beginPath();c.ellipse(x+(q()-.5)*4,y+(q()-.5)*4,Math.max(1,r+(q()-.5)*4),r,q()*.1,a,b);c.lineWidth=Math.min(lw,5);c.stroke()}return}c.beginPath();c.arc(x,y,Math.max(0,r),a,b);c.stroke()}
function dot(c,x,y,r,col){overprint(c,col,o=>dot(c,x,y,r,o));glitched(c,col,o=>dot(c,x,y,r,o));
 if(ST==='glitch'){c.fillStyle=col;const s=Math.max(2,Math.round(r*1.6/2)*2);c.fillRect(Math.round(x-s/2),Math.round(y-s/2),s,s);return}
 if(ST==='scifi'&&r>3){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1.2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.beginPath();c.arc(x,y,r*.38,0,TAU);c.fill();return}
 if(ST==='comic'&&r>2){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle=PEN.ink;c.lineWidth=Math.min(2.6,r*.45);c.stroke();return}
 if(ST==='minimal'){c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(1,r*.55),0,TAU);c.fill();return}
 if(ST==='nature'&&r>3){c.fillStyle=col;for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;c.beginPath();c.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.5,r*.32,a,0,TAU);c.fill()}c.fillStyle=PEN.c;c.beginPath();c.arc(x,y,r*.3,0,TAU);c.fill();return}
 if(ST==='haunted'&&r>7){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r*1.08,r*.94,0,0,TAU);c.fill();c.fillStyle=PEN.bg;const e=r*.28;for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*r*.42,y-r*.32);c.lineTo(x+s*r*.42+e*.8,y-r*.02);c.lineTo(x+s*r*.42-e*.8,y-r*.02);c.closePath();c.fill()}c.beginPath();c.moveTo(x-r*.5,y+r*.22);c.lineTo(x-r*.25,y+r*.36);c.lineTo(x,y+r*.24);c.lineTo(x+r*.25,y+r*.36);c.lineTo(x+r*.5,y+r*.22);c.lineTo(x,y+r*.55);c.closePath();c.fill();return}
 if(ST==='anime'&&r>2){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle=PEN.ink;c.lineWidth=Math.min(2,r*.4);c.stroke();c.fillStyle='#ffffff';c.beginPath();c.arc(x-r*.35,y-r*.35,r*.25,0,TAU);c.fill();return}
 if(ST==='racing'&&r>2){c.fillStyle=col;c.save();c.globalAlpha*=.3;c.fillRect(x-r*3.4,y-r*.3,r*2.4,r*.6);c.restore();c.beginPath();c.ellipse(x,y,r*1.25,r*.85,0,0,TAU);c.fill();return}
 if(ST==='luxury'&&r>2){c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.7,y);c.lineTo(x,y+r);c.lineTo(x-r*.7,y);c.closePath();c.fill();return}
 if(ST==='ink'&&r>1.5){const q=still(x,y);c.fillStyle=col;c.beginPath();c.arc(x,y,r*(.9+q()*.2),0,TAU);c.fill();for(let i=0;i<3;i++){const a=q()*TAU,d=r*(1.3+q()*.9);c.beginPath();c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r*(.1+q()*.18),0,TAU);c.fill()}return}
 if(ST==='cyber'&&r>2.5){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1.8;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath();c.stroke();c.fillRect(x-r*.3,y-r*.3,r*.6,r*.6);return}
 if(ST==='cutout'&&r>3){const n=Math.max(7,Math.min(16,Math.round(r*.9))),q=still(x,y),pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,R=r*(.94+q()*.1);pts.push([x+Math.cos(a)*R,y+Math.sin(a)*R])}paper(c,pts,col);return}
 if(ST==='wash'&&r>2){const q=still(x,y);washShape(c,(dx,dy)=>{c.beginPath();c.arc(x+dx,y+dy,r*(.95+q()*.12),0,TAU)},col,q);return}
 if(ST==='pixel'){c.fillStyle=col;c.fillRect(x-r,y-r,r*2,r*2);return}if(ST==='blueprint'||ST==='sketch'){arc(c,x,y,r,0,TAU,col,2);return}c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()}
const font=(z,small)=>{const s=STYLES[ST];return`${s.it&&!small?'italic ':''}${small?500:s.wt} ${Math.max(small&&s.min||0,z)}px ${small?s.small:s.font}${FB}`};
let HALO='';
function text(c,s,x,y,z,col,al='left',small){c.font=font(z,small);if(HALO){c.textAlign=al;c.strokeStyle=HALO;c.lineJoin='round';c.lineWidth=Math.max(5,z*.14);c.strokeText(s,x,y)}c.fillStyle=col;c.textAlign=al;c.fillText(s,x,y);c.textAlign='left'}
function fit(c,lines,w,h){let z=Math.min(h/(lines.length*1.05),400);c.font=font(z);const m=Math.max(1,...lines.map(l=>c.measureText(l).width));return Math.max(10,Math.min(z,z*w/m))}
const wrap=(s,n)=>{const o=[''];for(const k of s.split(/\s+/)){const l=o[o.length-1];if(l&&(l+' '+k).length>n)o.push(k);else o[o.length-1]=(l+' '+k).trim()}return o};
const chars=(w,h)=>Math.max(4,Math.round(Math.sqrt(w/h)*5.5));
const band=(T,f,x)=>{if(f<0||f>=T.F)return 0;x=clamp(x)*(BINS-1);const i=Math.floor(x),k=x-i,o=f*BINS;return T.spec[o+i]*(1-k)+(T.spec[o+i+1]||0)*k*(i<BINS-1)};
function cover(c,s,w,h,z,dx=0,dy=0){const k=Math.max(w/s.w,h/s.h)*z,W=s.w*k,H=s.h*k;try{c.drawImage(s.el,(w-W)/2+dx,(h-H)/2+dy,W,H)}catch{}}
const mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

/* ---------- parts: size is in 30px squares; draw(c,w,h,P,A,m,col) ---------- */
const PARTS={
 picture:{name:'Picture',size:[30,22],bare:1,kinds:['Cut between pictures','Slow zoom','Side by side'],draw(c,w,h,P,A,m){const n=scenes.length,at=(m.pic?m.pic-1:A.ci)%n;
  if(m.kind===2){const k=3;for(let i=0;i<k;i++){c.save();c.beginPath();c.rect(i*w/k+(i?4:0),0,w/k-(i?4:0),h);c.clip();c.translate(i*w/k,0);cover(c,scenes[(at+i)%n],w/k,h,1.1+A.rms*.06);c.restore()}}
  else cover(c,scenes[at],w,h,1.05+(m.kind===1?.18*(.5-.5*Math.cos(A.t*.25)):A.since*.008)+A.rms*.02,Math.sin(A.t*.3)*8,Math.cos(A.t*.2)*5)}},
 words:{name:'Words',size:[24,10],clear:1,text:1,kinds:['Type on','Pop','Stacked'],draw(c,w,h,P,A,m,col){const ls=(m.text||A.words.join('\n')).split('\n').map(s=>s.trim()).filter(Boolean);if(!ls.length)return;const s=ls[A.ci%ls.length],L=m.kind===2?s.split(/\s+/):wrap(s,chars(w,h)),z=fit(c,L,w*.94,h*.9)*(m.kind===1?.86+.14*Math.min(1,A.since*6)+A.on*.04:1);
  let left=m.kind===0?Math.floor(clamp(A.since/.5)*s.length+.01):999,y=h/2-(L.length-1)*z*.5+z*.35;for(const l of L){text(c,l.slice(0,Math.max(0,left)),w*.03,y,z,col);left-=l.length+1;y+=z}}},
 title:{name:'Title',size:[24,5],clear:1,text:1,kinds:['Left','Centred','Repeating'],draw(c,w,h,P,A,m,col){const s=(m.text||A.title).split('\n')[0]||' ';if(m.kind===2){const n=Math.max(2,Math.round(h/90)),z=Math.min(h/n*1.1,fit(c,[s],w*.98,h));for(let i=0;i<n;i++){c.globalAlpha=i===Math.floor(A.t*3)%n?1:.28;text(c,s,0,(i+.86)*h/n,z,col)}c.globalAlpha=1;return}
  const z=fit(c,[s],w*.98,h*.8);text(c,s,m.kind?w/2:0,h/2+z*.35,z,col,m.kind?'center':'left')}},
 roll:{name:'Piano roll',size:[24,13],kinds:['With keys','Notes only','Climbing'],draw(c,w,h,P,A,m,col){const{T,t,lo,hi}=A;const up=m.kind===2;c.save();if(up){c.translate(0,h);c.rotate(-Math.PI/2);[w,h]=[h,w]}
  const k0=m.kind?0:Math.min(44,w*.1),rh=h/(hi-lo+1),px=(w-k0)/6.4,hd=k0+(w-k0)*.28,ny=n=>(hi-n)*rh;c.fillStyle=P.line;for(let n=lo;n<=hi;n++){c.globalAlpha=[1,3,6,8,10].includes(n%12)?.8:.35;c.fillRect(k0,ny(n)+rh/2,w,1.5)}c.globalAlpha=1;
  if(k0)for(let n=lo;n<=hi;n++){const on=A.act.some(q=>q.m===n);if(on||[1,3,6,8,10].includes(n%12)){c.fillStyle=on?P.c:P.ink;c.fillRect(0,ny(n)+rh*.12,k0*(on?.85:.55),rh*.76)}}
  c.save();c.beginPath();c.rect(k0,0,w-k0,h);c.clip();const nh=clamp(rh*.8,4,16);for(const n of T.notes){if(n.s>t+6)break;if(n.e<t-3)continue;const live=n.s<=t&&n.e>t,x=hd+(n.s-t)*px,y=ny(n.m)+rh/2-nh/2;c.globalAlpha=live?1:n.e<=t?.45:.8;if(!live&&!n.role)c.globalAlpha*=.6;box(c,x,y,Math.max(5,(n.e-n.s)*px-3),nh,live?P.b:n.role==='bass'?P.c:col);
   const g=t-n.s;if(g>=0&&g<1.1){const q=rng(n.m*991+Math.round(n.s*100));c.fillStyle=P.c;for(let i=0;i<12;i++){const a=q()*TAU,v=(20+q()*80)*(1-Math.exp(-g*2.6)),s=3+q()*5;c.globalAlpha=1-g/1.1;c.fillRect(hd+Math.cos(a)*v,y+Math.sin(a)*v*.7,s,s)}}}c.globalAlpha=1;c.restore();c.fillStyle=P.b;c.fillRect(hd-1,0,3,h);c.restore()}},
 band:{name:'Band',size:[18,10],kinds:['Lanes','Drum kit','Melody line'],draw(c,w,h,P,A,m,col){const T=A.T,t=A.t,D=A.drum||{kick:0,snare:0,hat:0},H=T.hits||{kick:[],snare:[],hat:[]},fs=Math.max(9,Math.min(h*.07,w*.04));
  const ix=(L,f)=>{let lo=0,hi=L.length-1,r=-1;while(lo<=hi){const q=(lo+hi)>>1;if(L[q][0]<=f){r=q;lo=q+1}else hi=q-1}return r};
  if(m.kind===1){const R=Math.min(w*.14,h*.34);[['hat',w*.18,h*.4,.55,P.b],['snare',w*.48,h*.46,.78,col],['kick',w*.8,h*.5,1,P.c]].forEach(([k,x,y,s,cc])=>{const r=R*s,v=D[k];c.globalAlpha=.25+.75*v;dot(c,x,y,r*(1+v*.15),cc);c.globalAlpha=1;arc(c,x,y,r,0,TAU,P.ink,2);text(c,k==='hat'?'hi-hat':k,x,y+r+fs*1.3,fs,P.ink,'center',1)});return}
  const mel=T.notes.filter(n=>n.role==='mel'&&n.e>t-8&&n.s<=t),lo=A.lo,hi=A.hi,Y=(mm,y0,H2)=>y0+H2*(1-(mm-lo)/Math.max(1,hi-lo));
  if(m.kind===2){const sp=w*.92/8,pts=[];for(const n of mel){const y=Y(n.m,h*.12,h*.72);pts.push([w*.92-(t-n.s)*sp,y],[w*.92-(t-Math.min(n.e,t))*sp,y])}if(pts.length>1)path(c,pts,col,Math.max(3,h*.025));
   const cur=mel.find(n=>n.e>t);if(cur){const y=Y(cur.m,h*.12,h*.72);dot(c,w*.92,y,h*.035*(1+A.on*.6),P.c);text(c,nname(cur.m),w*.92,Math.max(fs,y-h*.07),fs*1.4,P.ink,'center')}else text(c,'melody',w*.92,h*.1,fs,P.ink,'right',1);return}
  const now=w*.8,px=now/5,ln=h/3,X=s=>now+(s-t)*px;
  for(const[role,y0,cc,lab]of[['mel',0,col,'melody'],['bass',ln,P.b,'bass']]){const ns=T.notes.filter(n=>n.role===role&&n.e>t-5.5&&n.s<t+1.2);let a=127,b=0;for(const n of ns){a=Math.min(a,n.m);b=Math.max(b,n.m)}b=Math.max(b,a+7);
   for(const n of ns){const on=n.s<=t&&n.e>t,y=y0+ln*.82-(n.m-a)/(b-a)*ln*.62;c.globalAlpha=on?1:n.e<=t?.5:.75;box(c,X(n.s),y-ln*.06,Math.max(4,(n.e-n.s)*px-2),ln*.12,on?P.c:cc)}c.globalAlpha=1;text(c,lab,0,y0+fs*1.1,fs,P.ink,'left',1)}
  for(const[k,yy,r,cc]of[['hat',.3,.06,P.b],['snare',.55,.1,col],['kick',.8,.14,P.c]]){const L=H[k];for(let i=ix(L,(t+1.2)*FPS);i>=0;i--){const s=L[i][0]/FPS,v=L[i][1];if(s<t-5.5)break;c.globalAlpha=s<=t?.5+.5*v:.3;dot(c,X(s),ln*2+ln*yy,ln*r*(.6+.4*v),cc)}}c.globalAlpha=1;text(c,'drums',0,ln*2+fs*1.1,fs,P.ink,'left',1);box(c,now-1,0,2,h,P.ink)}},
 bars:{name:'Bars',size:[18,9],kinds:['Rising','Mirrored','Sunburst'],draw(c,w,h,P,A,m,col){const f=A.f;if(m.kind===2){const R=Math.min(w,h)/2,n=56;for(let i=0;i<n;i++){const v=band(A.T,f,Math.abs(i-n/2)/(n/2)),a=i/n*TAU-Math.PI/2+A.t*.1,r=R*.36,q=r+R*.6*v+3;path(c,[[w/2+Math.cos(a)*r,h/2+Math.sin(a)*r],[w/2+Math.cos(a)*q,h/2+Math.sin(a)*q]],i%7?col:P.c,R*.045)}dot(c,w/2,h/2,R*(.2+A.rms*.1),P.b);return}
  const n=clamp(Math.round(w/26),6,48),p=w*.04,s=(w-p*2)/n;for(let i=0;i<n;i++){const v=band(A.T,f,i/n)*(h-p*2)+4,x=p+i*s;box(c,x+s*.12,m.kind?h/2-v/2:h-p-v,s*.76,v,v>h*.62?P.c:col,m.kind?s:0)}}},
 wave:{name:'Waveform',size:[21,8],kinds:['Trail','Whole song','Ribbon'],draw(c,w,h,P,A,m,col){const T=A.T,pr=SR/55,mid=h/2,p=w*.04,W=w-p*2;if(m.kind===1){const n=Math.floor(W/7);for(let i=0;i<n;i++){const a=Math.floor(i/n*T.pk.length),b=Math.floor((i+1)/n*T.pk.length);let v=0;for(let j=a;j<b;j+=5)v=Math.max(v,T.pk[j]);v=Math.max(4,v*h*.84);c.fillStyle=i/n<A.t/T.dur?col:P.line;c.fillRect(p+i*7,mid-v/2,4.5,v)}const x=p+W*A.t/T.dur;c.fillStyle=P.c;c.fillRect(x-2,h*.05,4,h*.9);return}
  const S=m.kind===2?6:3,a=[],b=[];for(let i=0;i<=W;i+=S){const k=Math.floor((A.t-i/W*5)*pr);let v=0;for(let j=0;j<(S===6?14:4);j++)v=Math.max(v,T.pk[k-j]||0);v=Math.max(1,v*h*.4);if(m.kind===2){const q=Math.sin(i/W*9+A.t*2)*h*.12;a.push([p+i,mid+q-v]);b.unshift([p+i,mid+q+v*.35])}else{c.globalAlpha=.35;c.fillStyle=col;c.fillRect(p+i,mid-v,2.4,v*2);c.globalAlpha=1;c.fillRect(p+i,mid-v/2,2.4,v)}}
  if(a.length)path(c,a.concat(b),P.b,2.5,1,col);dot(c,p,mid,6+A.rms*14,P.c)}},
 orbit:{name:'Orbit',size:[12,12],kinds:['Rings','Dots','Spokes'],draw(c,w,h,P,A,m,col){const x=w/2,y=h/2,R=Math.min(w,h)*.45,{t,lo,hi}=A;for(let i=1;i<=5;i++)arc(c,x,y,R*(.2+i*.16),0,TAU,P.line,1.5);
  for(const n of A.T.notes){if(n.s>t)break;const g=t-n.s;if(g>7.6)continue;const live=n.e>t,r=R*(.28+clamp((n.m-lo)/(hi-lo))*.7),a=n.s/8*TAU-Math.PI/2,b=Math.min(n.e,t)/8*TAU-Math.PI/2,k=live?P.c:col;c.globalAlpha=live?1:.9*(1-g/7.6);if(m.kind===1)dot(c,x+Math.cos(a)*r,y+Math.sin(a)*r,R*(live?.07:.045),k);else if(m.kind===2)path(c,[[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],k,R*(live?.05:.025));else arc(c,x,y,r,a,Math.max(b,a+.03),k,R*(live?.09:.055))}c.globalAlpha=1;
  const a=t/8*TAU-Math.PI/2;path(c,[[x+Math.cos(a)*R*.2,y+Math.sin(a)*R*.2],[x+Math.cos(a)*R*1.05,y+Math.sin(a)*R*1.05]],P.b,2.5);const z=R*.28;text(c,String(A.act.length),x,y+z*.35,z,P.b,'center')}},
 ridge:{name:'Mountains',size:[20,16],kinds:['Outlined','Filled','Calm'],draw(c,w,h,P,A,m,col){const n=m.kind===2?10:20,p=w*.07;for(let r=n-1;r>=0;r--){const y=h*(.94-.7*r/n),f=A.f-r*(m.kind===2?5:3),q=[];for(let i=0;i<=56;i++){const u=i/56,e=Math.sin(u*Math.PI)**1.6;q.push([p+u*(w-p*2),y-band(A.T,f,.08+u*.7)*e*h*.24])}
   path(c,q,null,0,0,m.kind===1?mix(col,P.bg,r/n*.85):P.panel);path(c,q,r?m.kind===1?P.panel:col:P.c,r?2.5:4)}}},
 lights:{name:'Light grid',size:[14,14],kinds:['Meters','Ripple','Checker'],draw(c,w,h,P,A,m,col){const n=clamp(Math.round(w/44),5,20),s=w/n,k=Math.max(2,Math.floor(h/s)),o=(h-k*s)/2;for(let i=0;i<n;i++)for(let j=0;j<k;j++){let v;if(m.kind===1){const d=Math.hypot(i-n/2+.5,j-k/2+.5)/Math.hypot(n,k)*2;v=clamp(band(A.T,A.f-Math.round(d*14),.12+d*.5)*1.5)}else if(m.kind===2)v=(i+j+A.ci)%2?band(A.T,A.f,i/n)*1.2:0;else v=band(A.T,A.f,i/n)*k*1.1>k-1-j+.2?1:0;dot(c,(i+.5)*s,o+(j+.5)*s,s*.36,v>.06?mix(P.line,j<k*.25&&!m.kind?P.c:col,clamp(v)):P.line)}}},
 record:{name:'Record',size:[14,14],bare:1,clear:1,kinds:['Vinyl','Picture disc','Tape reel'],draw(c,w,h,P,A,m,col){const R=Math.min(w,h)*.48,a=A.t*2;c.save();c.translate(w/2,h/2);if(m.kind===1){c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();c.rotate(a);c.translate(-R,-R);cover(c,scenes[A.ci%scenes.length],R*2,R*2,1.42);if(ST==='neon'){c.fillStyle=P.bg;c.globalAlpha=.55;c.fillRect(0,0,R*2,R*2);c.globalAlpha=1}c.restore();for(let i=3;i<10;i++)arc(c,0,0,R*i/10,0,TAU,'#0003',2)}
  else if(m.kind===2){dot(c,0,0,R,col);c.rotate(a*.6);for(let i=0;i<3;i++){c.rotate(TAU/3);dot(c,0,-R*.55,R*.27,P.bg)}arc(c,0,0,R*.94,0,TAU,P.b,R*.05)}
  else{const bd=ST==='neon'?mix(P.bg,col,.15):P.b;dot(c,0,0,R,bd);for(let i=0;i<18;i++){const v=band(A.T,A.f-i*2,.3);arc(c,0,0,R*(.42+i*.03),0,TAU,mix(bd,col,.15+v*.8),1+v*4)}c.rotate(a);c.globalAlpha=.3;for(const q of[0,Math.PI]){c.fillStyle=P.bg;c.beginPath();c.moveTo(0,0);c.arc(0,0,R*.97,q,q+.3);c.fill()}c.globalAlpha=1}
  if(m.kind!==2){dot(c,0,0,R*(.33+A.on*.02),P.c);c.fillStyle=P.bg;c.fillRect(-R*.2,-R*.18,R*.4,R*.05)}dot(c,0,0,R*.05,P.bg);c.restore()}},
 burst:{name:'Confetti',size:[18,18],clear:1,kinds:['Squares','Streamers','Bubbles'],draw(c,w,h,P,A,m,col){const D=2.4;for(const n of A.T.notes){if(n.s>A.t)break;const g=A.t-n.s;if(g>D)continue;const q=rng(n.m*77+Math.round(n.s*50)),x=w*(.12+.76*clamp((n.m-A.lo)/(A.hi-A.lo))),y=h*(.35+q()*.3);for(let i=0;i<11;i++){const a=q()*TAU,v=(.1+q()*.45)*Math.min(w,h)*(1-Math.exp(-g*2)),X=x+Math.cos(a)*v,Y=y+Math.sin(a)*v+(m.kind===2?-1:1)*g*g*h*.04,s=(4+q()*12)*(1-g/D)*Math.min(w,h)/420,k=[col,P.b,P.c][i%3];
   if(m.kind===1)path(c,[[x+(X-x)*.7,y+(Y-y)*.7],[X,Y]],k,Math.max(.5,s*.5));else if(m.kind===2)arc(c,X,Y,s*1.8,0,TAU,k,2.5);else{c.save();c.translate(X,Y);c.rotate(a+g*3);c.fillStyle=k;c.fillRect(-s,-s,s*2,s*1.3);c.restore()}}}}},
 keys:{name:'Keyboard',size:[24,9],kinds:['Keys','Falling notes'],draw(c,w,h,P,A,m,col){let lo=A.lo-A.lo%12,hi=Math.max(lo+23,A.hi+11-A.hi%12);const wh=[];for(let n=lo;n<=hi;n++)if(![1,3,6,8,10].includes(n%12))wh.push(n);const s=w/wh.length,X=n=>[1,3,6,8,10].includes(n%12)?(wh.indexOf(n-1)+1)*s:(wh.indexOf(n)+.5)*s,top=m.kind?h*.62:0,on=n=>A.act.some(q=>q.m===n);
  if(m.kind)for(const n of A.T.notes){if(n.s>A.t+2.5)break;if(n.e<A.t)continue;const y1=top*(1-(n.s-A.t)/2.5),y0=top*(1-(n.e-A.t)/2.5);c.save();c.beginPath();c.rect(0,0,w,top);c.clip();box(c,X(n.m)-s*.32,y0,s*.64,Math.max(4,y1-y0-3),n.s<A.t?P.c:col,4);c.restore()}
  wh.forEach((n,i)=>{c.fillStyle=on(n)?col:mix(P.bg,'#ffffff',ST==='neon'?.14:.5);c.fillRect(i*s+1,top,s-2,h-top);c.strokeStyle=P.ink;c.lineWidth=2;c.strokeRect(i*s+1,top+1,s-2,h-top-2)});for(let n=lo;n<=hi;n++)if([1,3,6,8,10].includes(n%12)){c.fillStyle=on(n)?P.c:ST==='neon'?P.bg:mix(P.b,'#000000',.5);c.fillRect(X(n)-s*.3,top,s*.6,(h-top)*.6)}}},
 blob:{name:'Blob',size:[14,14],clear:1,kinds:['Liquid','Ripples','Flower'],draw(c,w,h,P,A,m,col){const R=Math.min(w,h)*.33,L=m.kind===1?6:3;for(let l=L-1;l>=0;l--){const q=[],f=A.f-l*4;for(let i=0;i<90;i++){const u=i/90,a=u*TAU,z=.1+Math.abs(u-.5)*1.1;let v=0;for(let e=-3;e<4;e++)v+=band(A.T,f,z+e*.022)/7;let r=R*(m.kind===1?.3+l*.2:1-l*.27)*(1+v*.5);if(m.kind===2)r*=.72+.3*Math.cos(a*6+A.t*(l%2?-.7:.7));else r*=1+.07*Math.sin(a*3+A.t*1.3+l)+.05*Math.sin(a*5-A.t);q.push([w/2+Math.cos(a)*r,h/2+Math.sin(a)*r])}const k=[P.c,P.b,col][l%3];m.kind===1?path(c,q,l%2?col:P.c,4,1):path(c,q,null,0,1,k)}}},
 heat:{name:'Heat strip',size:[8,13],kinds:['Falling','Sideways','Blocks'],draw(c,w,h,P,A,m,col){const R=m.kind===2?16:90,C=m.kind===2?10:BINS,z=buf('heat',C,R),x=z.getContext('2d'),d=x.createImageData(C,R),p=hex(P.panel),q=hex(P.b),k=hex(col);for(let j=0;j<R;j++)for(let b=0;b<C;b++){const v=clamp(band(A.T,A.f-j*(m.kind===2?4:1),b/C)*1.3-.15),i=(j*C+b)*4;for(let e=0;e<3;e++)d.data[i+e]=v<.5?p[e]+(k[e]-p[e])*v*2:k[e]+(q[e]-k[e])*(v*2-1);d.data[i+3]=255}x.putImageData(d,0,0);c.imageSmoothingEnabled=m.kind!==2;c.save();if(m.kind===1){c.translate(0,h);c.rotate(-Math.PI/2);c.drawImage(z,0,0,h,w)}else c.drawImage(z,0,0,w,h);c.restore();c.imageSmoothingEnabled=true}},
 chord:{name:'Note names',size:[14,6],kinds:['Now playing','Loudest, large'],draw(c,w,h,P,A,m,col){const n=[...new Set(A.act.map(q=>NAMES[q.m%12]))];const s=m.kind?n[n.length-1]||'·':n.slice(0,5).join(' ')||'·';const z=Math.min(fit(c,[s],w*.88,h*.8),h*.8);text(c,s,w/2,h/2+z*.35,z,m.kind?P.c:col,'center')}},
 clock:{name:'Timer',size:[18,4],clear:1,kinds:['Bar','Big digits','Pie'],draw(c,w,h,P,A,m,col){const k=A.t/A.T.dur;if(m.kind===1){const z=fit(c,['00:00'],w*.96,h*.95);text(c,mm(A.t).padStart(5,'0'),w/2,h/2+z*.35,z,col,'center');return}if(m.kind===2){const R=Math.min(w,h)*.45;arc(c,w/2,h/2,R,0,TAU,P.line,3);c.fillStyle=col;c.beginPath();c.moveTo(w/2,h/2);c.arc(w/2,h/2,R*.92,-Math.PI/2,-Math.PI/2+k*TAU);c.fill();return}
  const z=Math.min(30,h*.4);text(c,mm(A.t),0,h*.42,z,col,'left',1);text(c,A.T.live?'live':mm(A.T.dur),w,h*.42,z,col,'right',1);c.fillStyle=P.line;c.fillRect(0,h*.62,w,h*.12);c.fillStyle=P.c;c.fillRect(0,h*.62,w*k,h*.12)}},
 meter:{name:'Needle meter',size:[14,9],kinds:['One','Pair'],draw(c,w,h,P,A,m,col){const n=m.kind?2:1;for(let i=0;i<n;i++){const W=w/n,x=W*(i+.5),y=h*.9,R=Math.min(W*.46,h*.74),v=i?A.on:clamp(A.rms*1.25);for(let k=0;k<=10;k++){const a=Math.PI*(1.17+k*.066);path(c,[[x+Math.cos(a)*R,y+Math.sin(a)*R],[x+Math.cos(a)*R*(k%5?.9:.82),y+Math.sin(a)*R*(k%5?.9:.82)]],k>7?P.c:P.ink,3)}arc(c,x,y,R*.76,Math.PI*1.17,Math.PI*1.17+Math.PI*.66*v,col,R*.07);const a=Math.PI*(1.17+.66*v);path(c,[[x,y],[x+Math.cos(a)*R*.95,y+Math.sin(a)*R*.95]],P.b,4);dot(c,x,y,R*.08,P.b)}}},
 sticker:{name:'Sticker',size:[8,8],clear:1,kinds:['Star','Sun','Checkerboard','Stripes','Circle','Arrow'],draw(c,w,h,P,A,m,col){const R=Math.min(w,h)*.44*(1+A.on*.08),x=w/2,y=h/2;if(m.kind===2){const s=Math.max(20,Math.min(w,h)/5);for(let i=0;i*s<w;i++)for(let j=0;j*s<h;j++)if((i+j+A.ci)%2){c.fillStyle=col;c.fillRect(i*s,j*s,s+.5,s+.5)}return}
  if(m.kind===3){c.save();c.beginPath();c.rect(0,0,w,h);c.clip();for(let i=-h;i<w+44;i+=44)path(c,[[i+A.t*20%44,h],[i+h+A.t*20%44,0]],col,18);c.restore();return}if(m.kind===4)return dot(c,x,y,R,col);
  if(m.kind===5){const d=A.on*w*.06,H=Math.min(h*.42,w*.3);path(c,[[w*.06,y-H*.4],[w*.5+d,y-H*.4],[w*.5+d,y-H],[w*.92+d*.5,y],[w*.5+d,y+H],[w*.5+d,y+H*.4],[w*.06,y+H*.4]],P.b,3,1,col);return}
  const n=m.kind?16:5,q=[];for(let i=0;i<n*2;i++){const a=i/n*Math.PI-Math.PI/2+A.t*(m.kind?.25:.12),r=i%2?R*(m.kind?.74:.46):R;q.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}path(c,q,P.b,3,1,col);if(m.kind)dot(c,x,y,R*.4,P.c)}},
 aurora:{name:'Aurora',size:[24,12],kinds:['Curtains','Ribbons','Calm'],draw(c,w,h,P,A,m,col){const K=[col,P.b,P.c,P.a],n=m.kind===2?3:5,sp=m.kind===2?.4:1;for(let r=0;r<n;r++){const y0=h*(.22+r*.6/n),top=[],bot=[],mid=[];for(let i=0;i<=48;i++){const u=i/48,v=band(A.T,A.f-r*2,.06+u*.7),y=y0+Math.sin(u*TAU*1.3+A.t*(.35+r*.11)*sp+r*1.7)*h*.09+Math.sin(u*TAU*3.1-A.t*.5*sp+r)*h*.03-v*h*.16;top.push([u*w,y]);bot.unshift([u*w,y+h*(.1+v*.22)]);mid.unshift([u*w,y+h*(.04+v*.08)])}
  const k=K[r%4];if(m.kind!==1){c.globalAlpha=.25;path(c,top.concat(bot),null,0,1,k);c.globalAlpha=.5;path(c,top.concat(mid),null,0,1,k);c.globalAlpha=1}path(c,top,k,m.kind===1?5:3)}}},
 skyline:{name:'Skyline',size:[24,14],kinds:['Windows','Roof lights','Rain'],draw(c,w,h,P,A,m,col){const q=rng(911),bs=[];let x=0;while(x<w){const bw=w*(.07+q()*.09),bh=h*(.3+q()*.55);bs.push([x,bw,bh,q()]);x+=bw+2}
  const mr=Math.min(w,h)*.09;dot(c,w*.8,h*.2,mr*(1+A.rms*.15),P.c);c.globalAlpha=.25;dot(c,w*.8,h*.2,mr*1.6,P.c);c.globalAlpha=1;
  bs.forEach(([x,bw,bh,s],i)=>{const v=band(A.T,A.f,i/bs.length*.8+.05),y=h-bh;box(c,x,y,bw,bh,mix(P.panel,P.ink,.22+s*.12));const ws=Math.max(5,bw/5),g=ws*.45,rq=rng(i*97+3);for(let wy=y+g*1.5;wy<h-ws;wy+=ws+g)for(let wx=x+g;wx<x+bw-ws;wx+=ws+g){const th=rq(),lit=v*1.6>th*(.35+(wy-y)/bh*.4);if(lit||th<.12)box(c,wx,wy,ws,ws*.9,lit?(th<.3?P.c:col):mix(P.panel,P.ink,.4))}
   if(m.kind===1&&s>.4){const ax=x+bw/2;path(c,[[ax,y],[ax,y-bh*.12]],P.ink,2);dot(c,ax,y-bh*.12,3+A.on*6,(i+Math.floor(A.t*2))%3?P.c:col)}});
  if(m.kind===2){const r=rng(Math.floor(A.t*12));c.globalAlpha=.5;for(let i=0;i<60;i++){const x=r()*w,y=r()*h;path(c,[[x,y],[x-4,y+16]],P.b,1.5)}c.globalAlpha=1}}},
 tempo:{name:'Tempo',size:[14,6],kinds:['Beat lights','Metronome','Sections'],draw(c,w,h,P,A,m,col){const T=A.T,bpm=T.bpm?T.bpm+' BPM':'';
  if(m.kind===2){const S=T.sections||[],y=h*.3,H=h*.55;S.forEach((s,i)=>{const x=s.s/T.F*w,W=(s.e-s.s)/T.F*w,k=.3+.7*s.energy;box(c,x+1,y+H*(1-k),Math.max(2,W-2),H*k,i===A.sec?P.c:i%2?P.b:col)});box(c,A.t/T.dur*w-1.5,h*.14,3,h*.72,P.ink);text(c,`part ${A.sec+1} of ${S.length}`,0,h*.2,Math.max(10,h*.16),P.ink,'left',1);return}
  if(m.kind===1){const cx=w*.3,cy=h*.94,L=h*.82,a=.55*Math.cos(Math.PI*(A.bi+A.phase)),x=cx+Math.sin(a)*L,y=cy-Math.cos(a)*L;path(c,[[cx-L*.35,cy],[cx-L*.12,cy-L*1.02],[cx+L*.12,cy-L*1.02],[cx+L*.35,cy]],P.line,2,1);path(c,[[cx,cy],[x,y]],col,4);dot(c,x,y,h*.07*(1+A.kick*.6),P.c);
   const z=fit(c,['000'],w*.38,h*.5);text(c,String(T.bpm||'–'),w*.8,h*.55,z,col,'center');text(c,'BPM',w*.8,h*.85,Math.max(10,h*.14),P.ink,'center',1);return}
  const s=Math.min(w*.13,h*.45),g=s*.35;for(let i=0;i<4;i++){const on=i===A.inBar;c.globalAlpha=on?.45+.55*A.kick:.25;box(c,i*(s+g),(h-s)/2,s,s,on?(i?col:P.c):P.line,s*.2)}c.globalAlpha=1;
  const z=fit(c,['000 BPM'],w-4*(s+g)-g,h*.45);text(c,bpm,w,h/2+z*.35,z,col,'right')}},
 mandala:{name:'Mandala',size:[14,14],kinds:['Petals','Lace','Starburst'],draw(c,w,h,P,A,m,col){const x=w/2,y=h/2,R=Math.min(w,h)*.47,K=[col,P.b,P.c,P.a];for(let l=3;l>=0;l--){const k=6+l*2,r0=R*(.12+l*.2),v=band(A.T,A.f-l*2,.08+l*.2),L=R*(.16+v*.3),rot=A.t*.12*(l%2?1:-1)+l*.3,kc=K[l%4];
  for(let p=0;p<k;p++){const a=rot+p/k*TAU,s=Math.PI/k*.8,pt=(ang,r)=>[x+Math.cos(ang)*r,y+Math.sin(ang)*r];if(m.kind===2)path(c,[pt(a,r0),pt(a,r0+L*1.5)],kc,3+v*5);else if(m.kind===1){arc(c,...pt(a,r0+L*.5),L*.45,0,TAU,kc,2.5);dot(c,...pt(a,r0+L*1.05),3+v*4,P.c)}else path(c,[pt(a-s,r0),pt(a-s*.6,r0+L*.6),pt(a,r0+L*1.15),pt(a+s*.6,r0+L*.6),pt(a+s,r0)],P.bg,2,1,kc)}
  if(m.kind!==2)arc(c,x,y,r0,0,TAU,P.line,2)}dot(c,x,y,R*.1*(1+A.on*.4),P.c);dot(c,x,y,R*.04,P.bg)}},
 tunnel:{name:'Tunnel',size:[14,14],kinds:['Squares','Circles','Triangles'],draw(c,w,h,P,A,m,col){const x=w/2,y=h/2,M=Math.hypot(w,h)*.6,N=14;for(let i=N-1;i>=0;i--){const z=((i+A.t*.9)%N)/N,s=M*z*z,a=z*1.2+A.t*.08,lw=1.5+z*7*(1+A.on*.8),k=i%3===0?P.c:i%2?P.b:col;c.globalAlpha=Math.min(1,z*3);
  if(m.kind===1)arc(c,x,y,s,0,TAU,k,lw);else{const n=m.kind===2?3:4;path(c,Array.from({length:n},(_,j)=>{const b=a+j/n*TAU-Math.PI/2;return[x+Math.cos(b)*s,y+Math.sin(b)*s]}),k,lw,1)}}c.globalAlpha=1;dot(c,x,y,Math.min(w,h)*.03*(1+A.rms*2),P.c)}},
 stars:{name:'Constellation',size:[18,14],clear:1,kinds:['Stars','Network','Shooting stars'],draw(c,w,h,P,A,m,col){const q=rng(4242),n=42,S=[];for(let i=0;i<n;i++){const f=q(),ph=q()*TAU;S.push([q()*w+Math.sin(A.t*.15+ph)*w*.02,q()*h+Math.cos(A.t*.12+ph)*h*.02,f,ph])}
  const lit=new Set(A.act.map(a=>a.m%n));if(m.kind===1){const d=Math.min(w,h)*.28;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const e=Math.hypot(S[i][0]-S[j][0],S[i][1]-S[j][1]);if(e<d){c.globalAlpha=(1-e/d)*(.25+band(A.T,A.f,S[i][2]*.8)*.9);path(c,[S[i],S[j]].map(p=>[p[0],p[1]]),lit.has(i)||lit.has(j)?P.c:P.line,1.5)}}c.globalAlpha=1}
  S.forEach(([x,y,f,ph],i)=>{const b=.35+.65*band(A.T,A.f,f*.8)+.15*Math.sin(A.t*3+ph),r=1.5+b*4.5;if(lit.has(i)){c.globalAlpha=.3;dot(c,x,y,r*3.5,P.c);c.globalAlpha=1;dot(c,x,y,r*1.6,P.c)}else dot(c,x,y,r,i%5?col:P.b)});
  if(m.kind===2)for(const t of[0,1,2]){const T=A.t*.5+t*.37,k=Math.floor(T),g=T-k,r=rng(k*31+t);if(g<.35){const sx=r()*w,sy=r()*h*.5,L=Math.min(w,h)*.3,u=g/.35;c.globalAlpha=1-u;path(c,[[sx+u*L,sy+u*L*.5],[sx+u*L-L*.3,sy+u*L*.5-L*.15]],P.c,3);c.globalAlpha=1}}}},
 spiro:{name:'Spirograph',size:[14,14],kinds:['Rose','Gears','Lissajous'],draw(c,w,h,P,A,m,col){const x=w/2,y=h/2,R=Math.min(w,h)*.46,n=A.act.length?A.act[0].m:60+A.ci*5,k=2+n%5,q=3+(n>>2)%4,N=480,lw=1.6+A.rms*5,K=[col,P.b,P.c];
  for(let L=2;L>=0;L--){const pts=[],ph=L*.9+A.t*.2*(L%2?-1:1),amp=(.6+band(A.T,A.f,.15+L*.3)*.4)*(1-L*.18),rr=q/(q+k),d=rr*(.55+.4*band(A.T,A.f,.5));for(let i=0;i<=N;i++){const u=i/N*TAU*(m.kind===0?1:q)+ph;let X,Y;if(m.kind===2){X=Math.sin(k*u/q+A.t*.7);Y=Math.sin(u)}else if(m.kind===1){X=(1-rr)*Math.cos(u)+d*Math.cos(k/q*u);Y=(1-rr)*Math.sin(u)-d*Math.sin(k/q*u)}else{const r1=Math.cos(k/q*u*q);X=r1*Math.cos(u);Y=r1*Math.sin(u)}pts.push([x+X*R*amp,y+Y*R*amp])}c.globalAlpha=1-L*.25;path(c,pts,K[L],lw*(1-L*.3))}c.globalAlpha=1;dot(c,x,y,R*.05*(1+A.on),P.c)}},
 ripple:{name:'Ripples',size:[18,14],kinds:['Pond','Sonar','Rain'],draw(c,w,h,P,A,m,col){const life=2.6,lo=A.lo||36,hi=A.hi||96,M=Math.hypot(w,h)*.5,K=[col,P.b,P.c];
  if(m.kind===1){for(let i=1;i<5;i++)arc(c,w/2,h/2,M*i/5,0,TAU,P.line,1.5);const a=A.t*1.4;c.globalAlpha=.4;path(c,[[w/2,h/2],[w/2+Math.cos(a)*M,h/2+Math.sin(a)*M]],P.c,3);c.globalAlpha=1}
  for(const n of A.T.notes){if(n.s>A.t||n.s<A.t-life)continue;const g=(A.t-n.s)/life,u=(n.m-lo)/Math.max(1,hi-lo),q=rng(Math.round(n.s*997)+n.m),k=K[n.m%3];let X,Y;if(m.kind===1){const a=u*TAU*.97,d=M*(.15+q()*.7);X=w/2+Math.cos(a)*d;Y=h/2+Math.sin(a)*d}else{X=w*(.06+u*.88);Y=h*(.2+q()*.65)}
   const rad=g*Math.min(w,h)*(m.kind===2?.4:.6)*(.6+n.v);c.globalAlpha=Math.pow(1-g,1.4);
   if(m.kind===2){if(g<.12){const f=1-g/.12;path(c,[[X,Y-f*h*.5-8],[X,Y-f*h*.5]],k,2.5)}else{c.save();c.translate(X,Y);c.scale(1,.38);arc(c,0,0,rad,0,TAU,k,3);arc(c,0,0,rad*.55,0,TAU,k,2);c.restore()}}
   else{arc(c,X,Y,rad,0,TAU,k,2.5+5*(1-g));if(m.kind===0)arc(c,X,Y,rad*.6,0,TAU,K[(n.m+1)%3],1.5);if(g<.1)dot(c,X,Y,4+n.v*5,P.c)}}c.globalAlpha=1}},
 silk:{name:'Silk',size:[21,12],clear:1,kinds:['Silk','Smoke','Strings'],draw(c,w,h,P,A,m,col){const n=m.kind===2?24:18,K=[col,P.b,P.c],S=m.kind===2?3:8;for(let j=0;j<n;j++){const v=band(A.T,A.f,j/n),pts=[],y0=h*(.1+.8*j/(n-1));for(let x=0;x<=w+S;x+=S){const k=x/w;let y;if(m.kind===2)y=y0+Math.sin(k*Math.PI)*Math.sin(k*(4+j)*TAU+A.t*12)*v*h*.09;else y=y0+Math.sin(k*3.1+A.t*.6+j*.45)*h*.12*(1+v*1.5)+Math.sin(k*7.3-A.t*.9+j)*h*.05*(m.kind===1?2:1)*v;pts.push([x,y])}c.globalAlpha=m.kind===1?.22+v*.4:.45+v*.55;path(c,pts,K[j%3],m.kind===1?6+v*10:1.4+v*3)}c.globalAlpha=1}},
 bloom:{name:'Sunburst',size:[14,14],kinds:['Rays','Petals','Rings'],draw(c,w,h,P,A,m,col){const x=w/2,y=h/2,R=Math.min(w,h)*.48,r0=R*.22*(1+A.rms*.5),n=m.kind===2?10:48,rot=A.t*.15,pt=(b,r)=>[x+Math.cos(b)*r,y+Math.sin(b)*r];
  if(m.kind===2)for(let i=n-1;i>=0;i--){const v=band(A.T,A.f,i/n),b=rot*(i%2?-1:1)+i;arc(c,x,y,r0+(R-r0)*(i+.5)/n,b,b+.4+v*5.4,[col,P.b,P.c][i%3],(R-r0)/n*.75)}
  else for(let i=0;i<n;i++){const k=i<n/2?i/(n/2):(n-i)/(n/2),v=band(A.T,A.f,k*.95),a=rot+i/n*TAU,L=r0+(R-r0)*(.12+v*.88),cl=v>.75?P.c:i%2?P.b:col;if(m.kind===1){const s=Math.PI/n*.95;path(c,[pt(a-s,r0),pt(a,L),pt(a+s,r0)],cl,1,1,cl)}else path(c,[pt(a,r0),pt(a,L)],cl,Math.max(2,TAU*r0/n*.55))}
  dot(c,x,y,r0*.85,P.c);dot(c,x,y,r0*.55,P.bg);for(const nn of A.act.slice(0,6))dot(c,...pt(nn.m/12*TAU,r0*.7),3+nn.v*3,col)}},
 garden:{name:'Note garden',size:[21,12],kinds:['Flowers','Bubbles','Lanterns'],draw(c,w,h,P,A,m,col){const span=8,lo=A.lo||36,hi=A.hi||96,g0=h*.94,K=[col,P.b,P.c];if(m.kind===0)path(c,[[0,g0],[w,g0]],P.line,3);
  for(const n of A.T.notes){if(n.s>A.t||n.s<A.t-span)continue;const age=A.t-n.s,x=w*(.97-age/span*.94),u=(n.m-lo)/Math.max(1,hi-lo),grow=clamp(age/.4),held=n.e>A.t,rad=(3+n.v*7+Math.min(2,n.e-n.s)*4)*(held?1+A.rms:1)*grow,k=K[n.m%3];if(rad<.5)continue;
   if(m.kind===0){const y=g0-(h*.12+u*h*.7)*grow;path(c,[[x,g0],[x,y]],P.line,2);for(let i=0;i<5;i++){const a=i/5*TAU+n.m+A.t*.3;dot(c,x+Math.cos(a)*rad*.8,y+Math.sin(a)*rad*.8,rad*.6,k)}dot(c,x,y,rad*.45,P.c)}
   else if(m.kind===1){const y=g0-(h*.1+u*h*.6)-age*h*.06+Math.sin(age*3+n.m)*3;arc(c,x,y,rad,0,TAU,k,2);dot(c,x-rad*.35,y-rad*.35,rad*.2,P.c)}
   else{const y=h*.08+(1-u)*h*.7*grow;path(c,[[x,0],[x,y-rad]],P.line,1.2);if(held){c.globalAlpha=.3;dot(c,x,y,rad*2,P.c);c.globalAlpha=1}box(c,x-rad*.7,y-rad,rad*1.4,rad*2,k,rad*.4)}}}}
};

/* ---------- finishing: what a style does to a part once it is drawn ---------- */
const bufs={};function buf(k,w,h){w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));const c=bufs[k]||(bufs[k]=mk(w,h));if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c}
function small(cv,s){const b=buf('small',cv.width/s,cv.height/s),x=b.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,b.width,b.height);x.drawImage(cv,0,0,b.width,b.height);return b}
const lumMap=(b,f)=>{const d=b.getContext('2d',{willReadFrequently:true}).getImageData(0,0,b.width,b.height).data;for(let j=0,i=0;j<b.height;j++)for(let k=0;k<b.width;k++,i+=4)f(k,j,(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255)};
// Re-ink a drawn part pixel by pixel from its lightness: f(g,i,x,y,W,out) fills out with RGB.
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const grain=(x,y,k)=>(((x*73856093)^(y*19349663)^(k*83492791))>>>0)%1024/1023,OUT=[0,0,0];
function inks(cv,c,s,f){const b=small(cv,s),x=b.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,b.width,b.height),o=d.data,W=b.width,g=new Float32Array(o.length/4);
 for(let i=0;i<g.length;i++)g[i]=(o[i*4]*.3+o[i*4+1]*.59+o[i*4+2]*.11)/255;
 for(let i=0;i<g.length;i++){f(g,i,i%W,i/W|0,W,OUT);o[i*4]=OUT[0];o[i*4+1]=OUT[1];o[i*4+2]=OUT[2];o[i*4+3]=255}
 x.putImageData(d,0,0);c.imageSmoothingEnabled=s>2;c.drawImage(b,0,0,cv.width,cv.height);c.imageSmoothingEnabled=true}
function finish(cv,c,st,P,A,m,pic,opaque,power){const w=cv.width,h=cv.height,r=rng(Math.floor(A.t*11)*31+(m.id||1)*7);
 if(st==='pixel'){const b=small(cv,pic?6:4);if(opaque){const x=b.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,b.width,b.height),o=d.data,W=b.width,ks=[P.bg,P.ink,P.a,P.b,P.c,P.panel].filter((v,i,a)=>a.indexOf(v)===i).map(hex);
   // a fixed palette with 4x4 ordered dithering, like a 16-bit console
   for(let i=0;i<o.length;i+=4){const p=i/4,t=(BAYER[(p/W|0)%4*4+p%W%4]/16-.47)*56;let best=ks[0],bd=1e9;for(const k of ks){const dd=(k[0]-o[i]-t)**2+(k[1]-o[i+1]-t)**2+(k[2]-o[i+2]-t)**2;if(dd<bd){bd=dd;best=k}}o[i]=best[0];o[i+1]=best[1];o[i+2]=best[2];o[i+3]=255}x.putImageData(d,0,0)}
  c.clearRect(0,0,w,h);c.imageSmoothingEnabled=false;c.drawImage(b,0,0,w,h);c.imageSmoothingEnabled=true}
 else if(st==='glitch'){const amt=power*(.2+A.on*1.1+Math.exp(-A.since*3.2));
  if(pic&&opaque){const rs=rng(Math.floor(A.t*2.2)*17+A.ci*101+(m.id||1));for(let g=1;g<3;g++){c.save();c.beginPath();for(let i=0,k=Math.round(amt*3+rs()*2*power);i<k;i++){const x=rs()*w,y=Math.round(rs()*h/8)*8,W=40+rs()*w*.4,n=2+rs()*16|0;for(let j=0;j<n;j++)c.rect(Math.round((x+(rs()-.5)*80)/8)*8,y+j*8,W+Math.round(rs()*12)*8,8)}c.clip();cover(c,scenes[(A.ci+g)%scenes.length],w,h,1.25);c.restore()}}
  if(!opaque||pic||A.on>.35)for(let i=0,k=Math.round(amt*(pic?11:4));i<k;i++){const y=r()*h|0,H=Math.max(2,r()*r()*h*.08|0),dx=(r()-.5)*150*amt*(pic?1:.4);const b=buf('row'+w,w,h*.08+3),x=b.getContext('2d');x.clearRect(0,0,w,H+1);x.drawImage(cv,0,y,w,H,0,0,w,H);c.clearRect(0,y,w,H);if(opaque)c.drawImage(b,0,0,w,H,0,y,w,H);c.drawImage(b,dx,y)}
  if(opaque){const b=buf('red',w,h),x=b.getContext('2d'),d=1.5+amt*(pic?9:4);x.globalCompositeOperation='source-over';x.drawImage(cv,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#f00';x.fillRect(0,0,w,h);c.globalCompositeOperation='multiply';c.fillStyle='#0ff';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';c.drawImage(b,-d,0);c.globalCompositeOperation='source-over'}
  c.globalCompositeOperation='source-atop';c.fillStyle='#0000001c';for(let y=0;y<h;y+=5)c.fillRect(0,y,w,2);c.globalCompositeOperation='source-over'}
 else if(st==='halftone'){if(pic&&opaque){const s=11,b=small(cv,s),dark=lum(P.ink)<lum(P.bg)?P.ink:P.bg,lite=dark===P.ink?P.bg:P.ink;c.fillStyle=lite;c.fillRect(0,0,w,h);for(const[col,o,g]of[[P.a,0,1.05],[dark,s*.35,.62]]){c.fillStyle=col;c.beginPath();lumMap(b,(x,y,l)=>{const q=Math.sqrt(clamp(g-l*1.05))*s*.72;if(q>.8){const X=(x+.5+(y%2)*.5)*s+o,Y=(y+.5)*s+o;c.moveTo(X+q,Y);c.arc(X,Y,q,0,TAU)}});c.fill()}}
  else{c.globalCompositeOperation='source-atop';c.fillStyle=mix(P.panel,P.a,.5);c.globalAlpha=.4;c.beginPath();for(let y=0,j=0;y<h;y+=14,j++)for(let x=(j%2)*7;x<w;x+=14){const q=3.4*(1-y/h*.8);c.moveTo(x+q,y);c.arc(x,y,q,0,TAU)}c.fill();c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
 else if(st==='neon'){if(pic&&opaque){c.globalCompositeOperation='multiply';c.fillStyle=P.a;c.globalAlpha=.8;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';c.fillStyle=P.bg;c.globalAlpha=.4;c.fillRect(0,0,w,h);c.globalAlpha=1}const b=small(cv,10);if(opaque){const x=b.getContext('2d');x.globalCompositeOperation='multiply';x.drawImage(b,0,0);x.drawImage(b,0,0);x.globalCompositeOperation='source-over'}c.globalCompositeOperation='lighter';c.globalAlpha=.55+A.on*.4;c.drawImage(b,0,0,w,h);const e=buf('tiny',w/34,h/34);e.getContext('2d').clearRect(0,0,e.width,e.height);e.getContext('2d').drawImage(b,0,0,e.width,e.height);c.drawImage(e,0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 else if(st==='sketch'){if(pic&&opaque){const s=9,b=small(cv,s),dark=lum(P.ink)<lum(P.bg)?P.ink:P.bg,lite=dark===P.ink?P.bg:P.ink;c.fillStyle=lite;c.fillRect(0,0,w,h);const L=[];lumMap(b,(x,y,l)=>L.push(l));c.lineWidth=1.7;for(const[th,dx,col]of[[.62,1,P.a],[.4,-1,dark],[.2,1,dark]]){c.strokeStyle=col;c.beginPath();const q=rng(boil+dx);L.forEach((l,i)=>{if(l<th){const x=i%b.width*s,y=(i/b.width|0)*s,j=q()*3;c.moveTo(x+j,y+(dx>0?s+2:0));c.lineTo(x+s+2+j,y+(dx>0?0:s+2))}});c.stroke()}
   c.strokeStyle=dark;c.lineWidth=2.4;c.beginPath();const W=b.width;L.forEach((l,i)=>{const x=i%W*s,y=(i/W|0)*s;if(i%W&&Math.abs(l-L[i-1])>.17){c.moveTo(x,y);c.lineTo(x+1,y+s)}if(i>=W&&Math.abs(l-L[i-W])>.17){c.moveTo(x,y);c.lineTo(x+s,y+1)}});c.stroke()}}
 else if(st==='cyber'){if(pic&&opaque){c.globalCompositeOperation='multiply';c.fillStyle=mix(P.a,P.b,.35);c.globalAlpha=.75;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';c.fillStyle=P.bg;c.globalAlpha=.3;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  const b=small(cv,8),bx=b.getContext('2d');bx.globalCompositeOperation='multiply';bx.drawImage(b,0,0);bx.drawImage(b,0,0);bx.globalCompositeOperation='source-over';c.globalCompositeOperation='lighter';c.globalAlpha=.5+A.on*.3;c.drawImage(b,0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(opaque){const d=1.5+power*(2+A.on*6),x=buf('red',w,h).getContext('2d');x.globalCompositeOperation='source-over';x.drawImage(cv,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#f00';x.fillRect(0,0,w,h);c.globalCompositeOperation='multiply';c.fillStyle='#0ff';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';c.drawImage(bufs.red,-d,0);c.globalCompositeOperation='source-over'}
  c.globalCompositeOperation='source-atop';c.fillStyle='#00000030';for(let y=(A.t*24|0)%4;y<h;y+=4)c.fillRect(0,y,w,1.5);c.globalCompositeOperation='source-over';
  if(opaque){const L=Math.min(w,h)*.12,o=6;c.strokeStyle=P.c;c.lineWidth=3;c.beginPath();for(const[X,Y,sx,sy]of[[o,o,1,1],[w-o,o,-1,1],[o,h-o,1,-1],[w-o,h-o,-1,-1]]){c.moveTo(X,Y+sy*L);c.lineTo(X,Y);c.lineTo(X+sx*L,Y)}c.stroke()}}
 else if(st==='blueprint'){if(pic&&opaque){const b=small(cv,3),x=b.getContext('2d'),d=x.getImageData(0,0,b.width,b.height),p=hex(P.bg),q=hex(P.ink),o=d.data,W=b.width*4;const g=new Uint8Array(o.length/4);for(let i=0;i<g.length;i++)g[i]=o[i*4]*.3+o[i*4+1]*.59+o[i*4+2]*.11;for(let i=0;i<g.length;i++){const e=clamp((Math.abs(g[i]-(g[i+1]||0))+Math.abs(g[i]-(g[i+b.width]||0)))/70),v=clamp(g[i]/255*.3+e);for(let k=0;k<3;k++)o[i*4+k]=p[k]+(q[k]-p[k])*v}x.putImageData(d,0,0);c.drawImage(b,0,0,w,h)}
  if(opaque){c.strokeStyle=P.ink;c.globalAlpha=.13;c.lineWidth=1;c.beginPath();for(let x=30;x<w;x+=30){c.moveTo(x,0);c.lineTo(x,h)}for(let y=30;y<h;y+=30){c.moveTo(0,y);c.lineTo(w,y)}c.stroke();c.globalAlpha=1}}
 else if(st==='riso'&&opaque){const p=hex(P.bg),a=hex(P.a),b=hex(P.b),k=(m.id||1)*13;
  // pink drum takes every tone, blue only the darks, printed 2px off register; grain where the ink starves
  inks(cv,c,2,(g,i,x,y,W,o)=>{const d=1-g[i],j=i-2*W-2,dB=1-(j>=0?g[j]:g[i]),n=grain(x,y,k),cA=clamp(d*1.35-.04)*(.6+.7*n),cB=clamp((dB-.36)*2)*(.6+.7*grain(y,x,k+1));for(let q=0;q<3;q++)o[q]=p[q]*(1-cA*(1-a[q]/255))*(1-cB*(1-b[q]/255))})}
 else if(st==='swiss'&&opaque){if(pic){const p=hex(P.bg),k=hex(P.ink),r2=hex(P.a);inks(cv,c,2,(g,i,x,y,W,o)=>{const v=g[i],q=v<.33?k:v<.52?r2:p;o[0]=q[0];o[1]=q[1];o[2]=q[2]})}
  // the heavy rule a Swiss layout hangs from, and a flush-left red index mark
  c.fillStyle=P.ink;c.fillRect(0,0,w,Math.max(6,h*.035));c.fillStyle=P.a;c.fillRect(0,Math.max(6,h*.035),Math.max(10,w*.06),Math.max(10,w*.06))}
 else if(st==='wash'&&opaque){const q=rng((m.id||1)*977),mn=Math.min(w,h);
  // pigment bleeds past its edges, then dries in rings (static per part, like real paper)
  const b=small(cv,7);c.globalCompositeOperation='multiply';c.globalAlpha=.32;c.drawImage(b,-6,4,w+12,h+8);c.globalAlpha=1;
  {const gr=c.createLinearGradient(0,0,w*(.6+q()*.4),h);gr.addColorStop(0,P.a);gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,P.b);c.globalAlpha=.1;c.fillStyle=gr;c.fillRect(0,0,w,h)}
  c.globalAlpha=1;c.globalCompositeOperation='source-over';if(pic){const s2=small(cv,5);c.globalAlpha=.6;c.drawImage(s2,0,0,w,h);c.globalAlpha=1}}
 else if(st==='lino'&&opaque){const p=hex(P.bg),k=hex(P.ink),a=hex(P.a);
  // three cuts: solid black, an accent band carved into wavy gouge lines, bare paper
  inks(cv,c,2,(g,i,x,y,W,o)=>{const t=g[i]+.07*Math.sin(x*.21+y*.05),q=t<.36?k:t<.64?(Math.sin(y*1.35+Math.sin(x*.06)*2.4)>.15?a:p):(grain(x,y,5)<.015?k:p);o[0]=q[0];o[1]=q[1];o[2]=q[2]})}
 else if(st==='anime'&&opaque){if(pic){const b=small(cv,2),x=b.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,b.width,b.height),o=d.data,W=b.width,L=new Float32Array(o.length/4),ik=hex(P.ink);
   for(let i=0;i<L.length;i++)L[i]=o[i*4]*.3+o[i*4+1]*.59+o[i*4+2]*.11;
   // cel: saturate, three flat steps per channel, navy where the tone jumps
   for(let i=0;i<L.length;i++){const e=Math.abs(L[i]-(L[i+1]??L[i]))+Math.abs(L[i]-(L[i+W]??L[i]));if(e>38){o[i*4]=ik[0];o[i*4+1]=ik[1];o[i*4+2]=ik[2];continue}const av=(o[i*4]+o[i*4+1]+o[i*4+2])/3;for(let k=0;k<3;k++)o[i*4+k]=Math.round(clamp((av+(o[i*4+k]-av)*1.5)/255)*3)/3*255}
   x.putImageData(d,0,0);c.imageSmoothingEnabled=false;c.drawImage(b,0,0,w,h);c.imageSmoothingEnabled=true;
   if(A.on>.4){const q=rng(A.ci*131+(m.id||1)),cx=w*(.3+q()*.4),cy=h*(.3+q()*.4),R=Math.hypot(w,h);c.strokeStyle='#ffffff';c.globalAlpha=Math.min(.75,A.on-.3);c.lineWidth=2;c.beginPath();for(let i=0;i<44;i++){const a=q()*TAU,r0=Math.min(w,h)*(.34+q()*.2);c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R)}c.stroke();c.globalAlpha=1}}
  // four-point sparkles that twinkle on the beat
  const q=rng((m.id||1)*53);for(let i=0,n=pic?5:3;i<n;i++){const X=q()*w,Y=q()*h,ph=q(),s=Math.min(w,h)*(.03+.04*q())*(.35+A.on+.3*Math.sin(A.t*4+ph*TAU));if(s<1.5)continue;c.fillStyle=pic?'#ffffff':i%2?P.c:P.a;c.beginPath();c.moveTo(X,Y-s);c.quadraticCurveTo(X,Y,X+s,Y);c.quadraticCurveTo(X,Y,X,Y+s);c.quadraticCurveTo(X,Y,X-s,Y);c.quadraticCurveTo(X,Y,X,Y-s);c.fill()}}
 else if(st==='racing'&&opaque){if(pic){const b=buf('rc',w,h),x=b.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(cv,0,0);c.globalAlpha=.22;for(const d of[18,10,4])c.drawImage(b,-d,0);c.globalAlpha=1;c.globalCompositeOperation='overlay';c.fillStyle='#e1060050';c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'}
  // livery: a red and white stripe pair at the corner, a checker band along the foot
  const s=Math.max(6,Math.min(w,h)*.03),T=h*.14;c.fillStyle=P.a;c.beginPath();c.moveTo(w*.8,0);c.lineTo(w*.87,0);c.lineTo(w*.8,T);c.lineTo(w*.73,T);c.closePath();c.fill();c.fillStyle=P.ink;c.beginPath();c.moveTo(w*.89,0);c.lineTo(w*.92,0);c.lineTo(w*.85,T);c.lineTo(w*.82,T);c.closePath();c.fill();
  for(let x=0,i=0;x<w;x+=s,i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#f5f5f5':'#111111';c.fillRect(x,h-s*2+j*s,s,s)}}
 else if(st==='luxury'&&opaque){if(pic){const g0=hex('#0b0a08'),g1=hex(P.a),g2=hex(P.ink);inks(cv,c,2,(g,i,x,y,W,o)=>{const v=clamp((g[i]-.5)*1.5+.5);for(let k=0;k<3;k++)o[k]=v<.55?g0[k]+(g1[k]-g0[k])*v/.55:g1[k]+(g2[k]-g1[k])*(v-.55)/.45})}
  // a double gold rule with small diamonds at the corners
  const o=Math.min(w,h)*.035;c.strokeStyle=P.a;c.lineWidth=1.4;c.strokeRect(o,o,w-o*2,h-o*2);c.lineWidth=.8;c.strokeRect(o+4,o+4,w-o*2-8,h-o*2-8);c.fillStyle=P.c;for(const[X,Y]of[[o,o],[w-o,o],[o,h-o],[w-o,h-o]]){c.beginPath();c.moveTo(X,Y-4);c.lineTo(X+4,Y);c.lineTo(X,Y+4);c.lineTo(X-4,Y);c.closePath();c.fill()}}
 else if(st==='ink'&&opaque){if(pic){const p=hex(P.bg),k=hex(P.ink);inks(cv,c,3,(g,i,x,y,W,o)=>{const v=g[i],a=v<.3?1:v<.55?.6-(v-.3)*.8+.1*grain(x,y,9):v<.75?.14*grain(y,x,3):0;for(let q=0;q<3;q++)o[q]=p[q]+(k[q]-p[q])*a})}
  // the artist's red seal
  if(pic||m.type==='title'){const s=Math.max(14,Math.min(w,h)*.09),X=w-s*1.5,Y=h-s*1.5;c.fillStyle=P.c;c.globalAlpha=.9;c.fillRect(X,Y,s,s);c.strokeStyle=P.bg;c.lineWidth=Math.max(1.5,s*.08);c.beginPath();c.moveTo(X+s*.3,Y+s*.2);c.lineTo(X+s*.3,Y+s*.8);c.moveTo(X+s*.55,Y+s*.2);c.lineTo(X+s*.75,Y+s*.5);c.lineTo(X+s*.55,Y+s*.8);c.stroke();c.globalAlpha=1}}
 else if(st==='comic'&&opaque){if(pic){const b=small(cv,3),x=b.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,b.width,b.height),o=d.data,W=b.width,ks=[P.ink,P.a,P.b,P.c,P.panel].map(hex),L=new Float32Array(o.length/4);for(let i=0;i<L.length;i++)L[i]=o[i*4]*.3+o[i*4+1]*.59+o[i*4+2]*.11;
   // flat process colours: nearest of ink, red, blue, yellow, paper; outlines where the tone jumps
   for(let i=0;i<L.length;i++){const e=Math.abs(L[i]-(L[i+1]??L[i]))+Math.abs(L[i]-(L[i+W]??L[i]));let best=ks[0];if(e<46){let bd=1e9;for(const k of ks){const dd=(k[0]-o[i*4])**2*1.2+(k[1]-o[i*4+1])**2*1.5+(k[2]-o[i*4+2])**2;if(dd<bd){bd=dd;best=k}}}o[i*4]=best[0];o[i*4+1]=best[1];o[i*4+2]=best[2]}
   x.putImageData(d,0,0);c.imageSmoothingEnabled=false;c.drawImage(b,0,0,w,h);c.imageSmoothingEnabled=true}
  // a jagged burst with a sound word on the big hits
  if(A.on>.45&&(pic||m.type==='title'||m.type==='words')){const q=rng(A.ci*71+(m.id||1)*3),X=w*(.25+q()*.5),Y=h*(.25+q()*.4),R=Math.min(w,h)*(.18+A.on*.12),n=14,pts=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU,rr=i%2?R*.62:R*(1+q()*.15);pts.push([X+Math.cos(a)*rr*1.3,Y+Math.sin(a)*rr])}
   c.fillStyle=P.c;c.strokeStyle=P.ink;c.lineWidth=3;c.beginPath();pts.forEach(([a,b2],i)=>i?c.lineTo(a,b2):c.moveTo(a,b2));c.closePath();c.fill();c.stroke();const wd=['POW!','BAM!','ZAP!','WHAM!','BOOM!'][Math.floor(q()*5)];c.save();c.translate(X,Y);c.rotate(-.12);c.font=`400 ${R*.62}px "Bangers"${FB}`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=4;c.strokeStyle=P.ink;c.strokeText(wd,0,0);c.fillStyle=P.a;c.fillText(wd,0,0);c.restore()}}
 else if(st==='minimal'&&pic&&opaque){const p=hex(P.panel),k=hex(P.ink);inks(cv,c,2,(g,i,x,y,W,o)=>{const v=clamp((g[i]-.5)*1.25+.55);for(let q=0;q<3;q++)o[q]=k[q]+(p[q]-k[q])*v})}
 else if(st==='nature'&&opaque){if(pic){const sh=hex('#24321f'),hi=hex('#f5f0d6'),mid=hex(P.a);inks(cv,c,2,(g,i,x,y,W,o)=>{const v=g[i];for(let q=0;q<3;q++)o[q]=v<.5?sh[q]+(mid[q]-sh[q])*v*2:mid[q]+(hi[q]-mid[q])*(v-.5)*2})}
  // a couple of leaves curling in from the corners
  const q=still(w,h*3),L=Math.min(w,h)*.16;c.fillStyle=P.a;c.globalAlpha=.85;for(const[X,Y,rt]of[[0,h,-.7+q()*.3],[w,0,2.4+q()*.3]]){for(let i=0;i<3;i++){c.save();c.translate(X,Y);c.rotate(rt+i*.38);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-L*.3,L*(1-i*.15),0);c.quadraticCurveTo(L*.5,L*.3,0,0);c.fill();c.restore()}}c.globalAlpha=1}
 else if(st==='haunted'&&opaque){if(pic){const p=hex(P.bg),v1=hex(P.c),v2=hex(P.a);inks(cv,c,2,(g,i,x,y,W,o)=>{const v=g[i];for(let q=0;q<3;q++)o[q]=v<.45?p[q]+(v1[q]-p[q])*v/.45:v1[q]+(v2[q]-v1[q])*(v-.45)/.55});
   // bats crossing the moon
   for(let i=0;i<4;i++){const q=rng(i*91),sp=.04+q()*.05,ph=(A.t*sp+q())%1,X=w*(1.1-ph*1.2),Y=h*(.15+q()*.35)+Math.sin(A.t*3+i)*h*.03,s=Math.min(w,h)*(.03+q()*.02),f=Math.sin(A.t*14+i*2)*.6;c.fillStyle='#0a0612';c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X-s,Y-s*(1+f),X-s*2,Y-s*.2*f);c.quadraticCurveTo(X-s,Y+s*.2,X,Y+s*.3);c.quadraticCurveTo(X+s,Y+s*.2,X+s*2,Y-s*.2*f);c.quadraticCurveTo(X+s,Y-s*(1+f),X,Y);c.fill()}}
  // fog drifting low and a glow from below
  c.globalCompositeOperation='source-atop';for(let i=0;i<3;i++){const X=((A.t*(12+i*7)+i*w*.4)%(w*1.6))-w*.3,Y=h*(.72+i*.09),R=w*.45,g=c.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(210,190,255,.16)');g.addColorStop(1,'rgba(210,190,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
  const g=c.createLinearGradient(0,h,0,h*.55);g.addColorStop(0,rgba(P.a,.22));g.addColorStop(1,rgba(P.a,0));c.fillStyle=g;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'}
 else if(st==='scifi'&&opaque){if(pic){const p=hex(P.panel),a=hex(P.a),wh=hex('#f2fdff');inks(cv,c,2,(g,i,x,y,W,o)=>{const v=g[i];for(let q=0;q<3;q++)o[q]=v<.6?p[q]+(a[q]-p[q])*v/.6:a[q]+(wh[q]-a[q])*(v-.6)/.4});c.globalAlpha=.85;c.drawImage(cv,0,0);c.globalAlpha=1}
  // a hologram: fine scanlines and a bright band rolling down
  c.globalCompositeOperation='source-atop';c.fillStyle='#00000026';for(let y=0;y<h;y+=3)c.fillRect(0,y,w,1);const Y=((A.t*.25)%1.3-.15)*h,g=c.createLinearGradient(0,Y-24,0,Y+24);g.addColorStop(0,rgba(P.a,0));g.addColorStop(.5,rgba(P.a,.16));g.addColorStop(1,rgba(P.a,0));c.fillStyle=g;c.fillRect(0,Y-24,w,48);c.globalCompositeOperation='source-over'}
 else if(st==='dots'&&opaque){const s=Math.max(5,Math.round(Math.min(w,h)/34)),b=small(cv,s),d=b.getContext('2d',{willReadFrequently:true}).getImageData(0,0,b.width,b.height).data,bg=hex(P.panel),R=s*.42;
  // every cell is an LED: lit by how far it is from the dark board, dim when off
  c.fillStyle='#0a0a0a';c.fillRect(0,0,w,h);c.fillStyle='#1d1912';c.beginPath();const on=[];for(let j=0,i=0;j<b.height;j++)for(let k=0;k<b.width;k++,i+=4){const e=(Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2]))/3/255;const X=(k+.5)*s,Y=(j+.5)*s;if(e<.08){c.moveTo(X+R,Y);c.arc(X,Y,R,0,TAU)}else on.push([X,Y,e,i])}c.fill();
  for(const[X,Y,e,i]of on){const k=Math.min(1,.35+e*1.4);c.fillStyle=`rgb(${Math.min(255,d[i]*k+60)},${Math.min(255,d[i+1]*k+20)},${d[i+2]*k*.6|0})`;c.beginPath();c.arc(X,Y,R*(.7+.3*k),0,TAU);c.fill()}}
 else if(st==='classic'&&opaque){if(pic){const p=hex(P.panel),k=hex(P.ink),mid=hex('#8a6a45');inks(cv,c,2,(g,i,x,y,W,o)=>{const v=clamp(g[i]+(grain(x,y,4)-.5)*.12);for(let q=0;q<3;q++)o[q]=v<.5?k[q]+(mid[q]-k[q])*v*2:mid[q]+(p[q]-mid[q])*(v-.5)*2})}
  // worn ink, a foxing stain or two, darker edges, a thick-and-thin rule with corner dots
  const q=still(w,h*7);c.globalCompositeOperation='source-atop';c.fillStyle=P.panel;c.globalAlpha=.5;for(let i=0,n=w*h/900;i<n;i++)c.fillRect(q()*w,q()*h,1+q()*2,1);c.globalAlpha=1;
  for(let i=0;i<2;i++){const X=q()*w,Y=q()*h,R=Math.min(w,h)*(.1+q()*.15),g=c.createRadialGradient(X,Y,R*.3,X,Y,R);g.addColorStop(0,'rgba(140,95,40,.05)');g.addColorStop(.85,'rgba(140,95,40,.1)');g.addColorStop(1,'rgba(140,95,40,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
  const v=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.hypot(w,h)*.6);v.addColorStop(0,'rgba(60,40,20,0)');v.addColorStop(1,'rgba(60,40,20,.28)');c.fillStyle=v;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';
  const o=Math.min(w,h)*.03;c.strokeStyle=P.ink;c.lineWidth=3;c.strokeRect(o,o,w-o*2,h-o*2);c.lineWidth=.9;c.strokeRect(o+5,o+5,w-o*2-10,h-o*2-10);c.fillStyle=P.ink;for(const[X,Y]of[[o+5,o+5],[w-o-5,o+5],[o+5,h-o-5],[w-o-5,h-o-5]]){c.beginPath();c.arc(X,Y,2.6,0,TAU);c.fill()}}
 else if(st==='cutout'&&pic&&opaque){const b=small(cv,3),x=b.getContext('2d'),d=x.getImageData(0,0,b.width,b.height),o=d.data,k=[P.bg,P.ink,P.a,P.b,P.c].filter((v,i,a)=>a.indexOf(v)===i).sort((p,q)=>lum(p)-lum(q)).map(hex);for(let i=0;i<o.length;i+=4){const v=clamp((o[i]*.3+o[i+1]*.59+o[i+2]*.11)/255*1.15)*(k.length-.01)|0,q=k[Math.min(v,k.length-1)];o[i]=q[0];o[i+1]=q[1];o[i+2]=q[2]}x.putImageData(d,0,0);c.drawImage(b,0,0,w,h)}}

function pace(A,st){const fps=STYLES[st].fps;let t=A.t;if(fps)t=Math.floor(t*fps)/fps;
 // Glitch: now and then the picture freezes for a beat, like a stalled stream
 if(st==='glitch'){const k=Math.floor(A.t*2.5);if(rng(k*977+13)()<.22)t=k/2.5}
 if(t===A.t)return A;const f=clamp(Math.round(t*FPS),0,A.T.F-1);return{...A,t,f,since:A.since-(A.t-t),rms:A.T.rms[f],...A.beatAt?.(f,t)}} // beats step with the frames too
function drawPart(m,w,h,P0,gst,A0,power,key){const K=PARTS[m.type],st=m.style||gst,A=pace(A0,st),back=m.back||(K.clear?'clear':'panel');let P=stylePal(P0,st);const cv=buf(key,w,h),c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);ST=st;boil=Math.floor(A.t*5);INKS=st==='riso'?[P.a,P.b]:null;PEN={ink:P.ink,bg:P.bg,c:P.c};const fx=STYLES[st].fx;
 const pic=m.type==='picture',opaque=pic||back!=='clear';if(back==='solid'&&!pic&&(st==='neon'||st==='cyber'))P={...P,panel:mix(P[m.col||'a'],'#000000',st==='cyber'?.8:.74)};else if(back==='solid'&&!pic){const k=P[m.col||'a'];P={...P,panel:k,line:mix(k,P.bg,.35),a:readable(k,P.bg),b:readable(k,P.ink),c:contrast(P.c,k)<1.6?P.bg:P.c,ink:readable(k,P.ink),bg:P.bg}}
 if(opaque&&!pic){c.fillStyle=P.panel;c.fillRect(0,0,w,h);panelTex(c,st,P,w,h)}c.lineCap=st==='neon'||st==='sketch'?'round':'butt';c.textBaseline='alphabetic';
 let col=back==='solid'?P.a:P[m.col||(['words','title','clock'].includes(m.type)?'ink':'a')];const pad=!opaque||K.bare||['roll','keys','heat'].includes(m.type)?0:Math.min(w,h)*(fx?.pad??.05);
 if(!pic&&back==='clear')HALO=contrast(col,P.bg)>2?P.bg:P.ink;c.save();c.translate(pad,pad);K.draw(c,cv.width-pad*2,cv.height-pad*2,P,A,m,col);c.restore();HALO='';c.globalAlpha=1;
 if(pic&&m.tint){c.globalCompositeOperation='color';c.fillStyle=P0.a;c.globalAlpha=.9;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 finish(cv,c,st,P,A,m,pic,opaque,power);
 if(fx&&opaque)depth(c,st,fx,P,A,w,h);
 else if(opaque&&st!=='swiss'&&st!=='wash'){c.strokeStyle=st==='cutout'||st==='sketch'||st==='lino'?P.ink:P.line;c.lineWidth=st==='cutout'?10:st==='lino'?7:st==='sketch'?5:3;if(st==='sketch'){const L=c.lineWidth;path(c,[[4,4],[w-4,4],[w-4,h-4],[4,h-4]],P.ink,L*.6,1)}else if(!pic||st==='cutout'||st==='neon'||st==='cyber'||st==='lino'){if(st==='cyber')c.strokeStyle=P.line;c.strokeRect(0,0,w,h)}}
 return{cv,st,opaque,P}}
// surface of a panel before anything is drawn on it
let WEAVE=null;
function panelTex(c,st,P,w,h){
 if(st==='racing'){if(!WEAVE){const t=mk(12,12),x=t.getContext('2d');x.fillStyle='#ffffff0c';x.fillRect(0,0,6,6);x.fillRect(6,6,6,6);x.fillStyle='#00000055';x.fillRect(0,4,6,2);x.fillRect(6,10,6,2);WEAVE=t}c.fillStyle=c.createPattern(WEAVE,'repeat');c.fillRect(0,0,w,h)}
 else if(st==='anime'){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,mix(P.panel,P.b,.14));g.addColorStop(1,P.panel);c.fillStyle=g;c.fillRect(0,0,w,h)}
 else if(st==='ink'){const q=still(w,h);c.strokeStyle='#0000000e';c.lineWidth=1;c.beginPath();for(let i=0,n=w*h/2500;i<n;i++){const x=q()*w,y=q()*h,a=q()*TAU,L=6+q()*14;c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L)}c.stroke()}
 else if(st==='nature'){const q=still(h,w);c.strokeStyle='#4f7a3a12';c.lineWidth=1.2;c.beginPath();for(let i=0,n=w*h/4000;i<n;i++){const x=q()*w,y=q()*h,L=8+q()*16,a=q()*TAU;c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a+.6)*L*.6,y+Math.sin(a+.6)*L*.6,x+Math.cos(a)*L,y+Math.sin(a)*L)}c.stroke()}
 else if(st==='scifi'){const q=still(w*3,h);c.fillStyle='#ffffff';for(let i=0,n=w*h/1800;i<n;i++){c.globalAlpha=.15+q()*.5;const s=q()<.1?1.8:1;c.fillRect(q()*w,q()*h,s,s)}c.globalAlpha=1;c.strokeStyle='#3fe0ff14';c.lineWidth=1;c.beginPath();for(let x=0;x<w;x+=40){c.moveTo(x,0);c.lineTo(x,h)}c.stroke()}
 else if(st==='haunted'){const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.2,w/2,h/2,Math.hypot(w,h)*.6);g.addColorStop(0,'#00000000');g.addColorStop(1,'#00000070');c.fillStyle=g;c.fillRect(0,0,w,h)}
 else if(st==='luxury'){const g=c.createRadialGradient(w/2,h*.4,0,w/2,h*.4,Math.hypot(w,h)*.6);g.addColorStop(0,'#ffffff08');g.addColorStop(1,'#00000038');c.fillStyle=g;c.fillRect(0,0,w,h)}}
// depth after drawing: a reflection that sweeps across glossy styles, then rounded corners
function depth(c,st,fx,P,A,w,h){if(fx.sheen){const t=(A.t*.12)%1.8-.4,g=c.createLinearGradient(w*(t-.35),0,w*(t+.15),h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(255,255,255,${fx.sheen*.3})`);g.addColorStop(1,'rgba(255,255,255,0)');c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(0,0,w,h);
  const g2=c.createLinearGradient(0,0,0,h*.45);g2.addColorStop(0,`rgba(255,255,255,${fx.sheen*.22})`);g2.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g2;c.fillRect(0,0,w,h*.45);c.globalCompositeOperation='source-over'}
 if(fx.r&&c.roundRect){c.globalCompositeOperation='destination-in';c.fillStyle='#000';c.beginPath();c.roundRect(0,0,w,h,fx.r);c.fill();c.globalCompositeOperation='source-over'}
 if(st==='pixel'){const s=4;c.fillStyle='#ffffff55';c.fillRect(0,0,w,s);c.fillRect(0,0,s,h);c.fillStyle='#00000066';c.fillRect(0,h-s,w,s);c.fillRect(w-s,0,s,h);c.fillStyle=P.ink;c.fillRect(0,0,w,2);c.fillRect(0,h-2,w,2);c.fillRect(0,0,2,h);c.fillRect(w-2,0,2,h)}
 if(st==='comic'){c.strokeStyle=P.ink;c.lineWidth=6;c.strokeRect(3,3,w-6,h-6)}
 if(st==='anime'){c.strokeStyle=P.ink;c.lineWidth=3;c.beginPath();if(c.roundRect)c.roundRect(1.5,1.5,w-3,h-3,fx.r);else c.rect(1.5,1.5,w-3,h-3);c.stroke()}}
// put a drawn part on the sheet, with the style's shadow under it
const rgba=(k,a)=>{const q=hex(k);return`rgba(${q[0]},${q[1]},${q[2]},${a})`};
function place(g,r,x,y){const w=r.cv.width,h=r.cv.height,sh=r.opaque&&STYLES[r.st]?.fx?.sh;if(r.st==='cutout'&&r.opaque){g.fillStyle=r.P.ink;g.fillRect(x+12,y+12,w,h)}
 if(sh==='long'){const L=Math.min(w,h)*.12;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+L,y+L);g.lineTo(x+w+L,y+h+L);g.lineTo(x+L,y+h+L);g.lineTo(x,y+h);g.closePath();g.fill()}
 if(sh==='soft'||sh==='deep'||sh==='hard'||sh==='glow'){g.save();if(sh==='soft'){g.shadowColor=rgba(r.P.ink,.26);g.shadowBlur=24;g.shadowOffsetY=10}else if(sh==='deep'){g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=44;g.shadowOffsetY=20}else if(sh==='hard'){g.shadowColor=r.P.ink;g.shadowOffsetX=g.shadowOffsetY=8}else{g.shadowColor=r.P.a;g.shadowBlur=26}g.drawImage(r.cv,x,y);g.restore();return}
 g.drawImage(r.cv,x,y)}
