// Live game source (ADR 0003): Backbeat sends its beat and how loud each role is, and this turns
// that into the same track shape the microphone fills, so every part works on it unchanged.
const GAME_S=600,ROLES4=['beats','bass','chords','voices'];
// where each role sits in the spectrum: [first bin, last bin, role]
const GAME_BANDS=[[0,9,'low'],[10,24,'bass'],[25,44,'chords'],[45,59,'voices'],[60,69,'hiss']];
function readGame(d){
 if(!d||typeof d!=='object'||d.type!=='backbeat'||d.v!==1||typeof d.playing!=='boolean')return null;
 const{bpm,beat,at,level}=d;
 if(typeof bpm!=='number'||!(bpm>=40&&bpm<=240)||!Number.isInteger(beat)||beat<-1e6||beat>1e7||typeof at!=='number'||!(at>=0&&at<=1)||!level||typeof level!=='object')return null;
 const lv={};for(const r of ROLES4){const v=level[r];lv[r]=typeof v==='number'&&v>0?Math.min(1,v):0}
 return{playing:d.playing,bpm,beat,at,level:lv}}
function gameTrack(){return{...frames(FPS*GAME_S),live:true,game:true,name:'Backbeat',dur:.1,F:1,raw:new Float32Array(FPS*GAME_S),pkAll:new Float32Array(Math.ceil(GAME_S*SR/55)+8),pk:new Float32Array(1),notes:[],exact:false,bpm:0,beats:[],bars:[],sections:[{s:0,e:1,energy:.5}],hits:{kick:[],snare:[],hat:[]},lo:45,hi:86}}
// writes frame f from message m; prev is the message before it (beats are found where the beat number changes)
function gameFrame(T,f,m,prev){
 const L=m.playing?m.level:{beats:0,bass:0,chords:0,voices:0},v={low:Math.max(L.beats,L.bass),bass:L.bass,chords:L.chords,voices:L.voices,hiss:L.beats*.6};
 for(const[a,b,k]of GAME_BANDS)for(let i=a;i<=b;i++)T.spec[f*BINS+i]=v[k]*(.6+.4*Math.sin(Math.PI*(i-a+.5)/(b-a+1)));
 T.rms[f]=T.raw[f]=(L.beats+L.bass+L.chords+L.voices)/4;T.flux[f]=f>0?Math.min(1,fluxAt(T.spec,f)/10):0;T.bpm=m.bpm;
 const per=60/m.bpm*FPS;
 if(!m.playing){T.beats=T.beats.filter(x=>x<=f);T.bars=T.bars.filter(x=>x<=f);return} // stopped: no beats ahead
 if(prev&&prev.playing&&prev.beat===m.beat)return;
 const bf=Math.max(0,Math.round(f-m.at*per)),bar=n=>((n%4)+4)%4===0;
 // the beats guessed ahead give way to the real one
 T.beats=T.beats.filter(x=>x<bf-per/2);T.bars=T.bars.filter(x=>x<bf-per/2);
 T.beats.push(bf);if(bar(m.beat))T.bars.push(bf);if(L.beats>.3)T.hits.kick.push(bf);
 for(let k=1;k*per<=FPS*3;k++){const g=Math.round(bf+k*per);T.beats.push(g);if(bar(m.beat+k))T.bars.push(g)}}
