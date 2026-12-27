// Homelab extras: the shared library on the server, looks saved there, and the small player for Glance.
{
const $=i=>document.getElementById(i),B=window.Bash,embed=document.documentElement.classList.contains('embed');
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},mb=n=>n>1e6?(n/1048576).toFixed(1)+' MB':Math.ceil(n/1024)+' KB';
const url=n=>'media/'+encodeURIComponent(n),q=new URLSearchParams(location.search);
B.setSaver(async({filename,data})=>{const a=el('a',{href:URL.createObjectURL(new Blob([data])),download:filename});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)});
let lib={files:[],looks:{}};
const get=async()=>{const r=await fetch('api/library',{cache:'no-store'});if(!r.ok)throw Error('library '+r.status);lib=await r.json();return lib};
const fetchFile=async f=>{const r=await fetch(url(f.name));if(!r.ok)throw Error('file '+r.status);return new File([await r.blob()],f.name,{type:f.type})};
const songs=()=>lib.files.filter(f=>f.kind!=='picture');

if(embed&&q.has('bare')){document.documentElement.classList.add('bare');if(parent!==window){let o='';try{o=new URL(document.referrer).origin}catch{}if((document.querySelector('meta[name="game-origins"]')?.content||'').split(/\s+/).includes(o))parent.postMessage({type:'bashboard-ready'},o)}addEventListener('resize',()=>B.fit());B.fit()} // only the poster, for Backbeat's Mix & Bash
if(embed){
 const pickT=el('select',{id:'pickT',ariaLabel:'Song'}),next=el('button',{id:'next',textContent:'Next'}),open=el('a',{href:'./',target:'_blank',rel:'noopener',textContent:'Open studio'}),st=el('p',{id:'st',role:'status'});
 document.querySelector('.stage').append(el('div',{className:'bar'},pickT,next,open),st);B.hooks.say=s=>st.textContent=s;
 let loaded='',wanted=0;const cur=()=>songs().find(f=>f.name===pickT.value);
 async function play(){const f=cur();if(!f)return B.start();const me=++wanted;B.ensure().catch(()=>{});B.say('Fetching '+f.name+'…');try{const file=await fetchFile(f);if(me!==wanted)return;if(await B.loadSong(file)&&me===wanted){loaded=f.name;await B.start();st.textContent=f.name}}catch(e){B.say('Could not play '+f.name+'.')}}
 const old=$('play').onclick;$('play').onclick=()=>B.game().on||B.isPlaying()||(!cur()||loaded===cur().name)?old():play();
 next.onclick=()=>{if(pickT.options.length){pickT.selectedIndex=(pickT.selectedIndex+1)%pickT.options.length;play()}};pickT.onchange=play;B.hooks.end=()=>songs().length?next.onclick():0;
 get().then(()=>{pickT.replaceChildren(...songs().map(f=>el('option',{value:f.name,textContent:f.name})));if(!songs().length){pickT.hidden=next.hidden=true;st.textContent='The library is empty. Open the studio to add songs.'}
  const L=lib.looks,name=q.get('look')||'glance',o0=L[name]||Object.values(L)[0],tp=q.has('today')&&typeof todayScheme==='function'?todayScheme():null,o=o0&&tp&&SCHEMES[tp]?{...o0,pal:tp,colors:[...SCHEMES[tp]]}:o0;if(o)B.setLook(o);if(q.has('bare'))B.fit();const p=lib.files.filter(f=>f.kind==='picture').slice(0,8);if(p.length)Promise.all(p.map(fetchFile)).then(B.loadPics).catch(()=>{})}).catch(()=>{st.textContent='The library did not answer.'});
}else{
 const tab=el('button',{textContent:'Library'});tab.dataset.t='lib';tab.setAttribute('role','tab');tab.setAttribute('aria-selected','false');document.querySelector('.tabs').append(tab);
 const file=el('input',{type:'file',multiple:true,id:'up',accept:'audio/*,video/*,image/*,.mid,.midi'}),list=el('div',{id:'files'}),looks=el('div',{id:'slooks'}),info=el('p',{role:'status'}),name=el('input',{id:'lname',value:'glance',maxLength:40}),saveL=el('button',{textContent:'Save look to homelab'});
 const page=el('div',{className:'tab',id:'t-lib',hidden:true},el('h2',{textContent:'Homelab library'}),el('p',{textContent:'Everyone on the home network can play these. Adding and deleting needs your login.'}),el('div',{className:'row'},el('label',{className:'file'},'Upload songs, MP4, MIDI or pictures',file)),info,list,
  el('h2',{textContent:'Looks on the homelab'}),el('p',{textContent:'The one named “glance” is what the Glance dashboard shows.'}),el('label',{className:'f'},'Name',name),el('div',{className:'row',style:'margin-top:10px'},saveL),looks);
 document.querySelector('.side').append(page);tab.onclick=()=>{B.show('lib');refresh()};
 const login=()=>info.replaceChildren('Sign in to change the library: ',el('a',{href:'login',textContent:'Sign in'}));
 async function edit(method,path,body){const r=await fetch('api/edit/'+path,{method,body,headers:{'X-Bashboard':'1'},redirect:'manual'});if(r.type==='opaqueredirect'||r.status===401||r.status===403){login();throw Error('login')}if(!r.ok)throw Error((await r.text()).slice(0,200)||'error '+r.status)}
 const fail=e=>{if(e.message!=='login')info.textContent=e.message};
 async function refresh(){try{await get()}catch(e){return fail(e)}
  list.replaceChildren(...lib.files.map(f=>{const go=el('button',{textContent:f.name+' · '+mb(f.size)}),del=el('button',{textContent:'Delete'});go.title=f.kind==='picture'?'Add to the poster':'Play';
   go.onclick=async()=>{if(B.busy())return;info.textContent='Fetching '+f.name+'…';if(f.kind!=='picture')B.ensure().catch(()=>{});try{const x=await fetchFile(f);info.textContent='';if(f.kind==='picture')await B.loadPics([x]);else if(await B.loadSong(x))B.start()}catch(e){fail(e)}};
   let sure=0;del.onclick=async()=>{if(!sure){sure=1;del.textContent='Really delete?';setTimeout(()=>{sure=0;del.textContent='Delete'},4000);return}try{await edit('DELETE','media/'+encodeURIComponent(f.name));refresh()}catch(e){fail(e)}};return el('div',{className:'look'},go,del)}));
  if(!lib.files.length)list.replaceChildren(el('p',{textContent:'Nothing here yet.'}));
  looks.replaceChildren(...Object.keys(lib.looks).map(k=>{const go=el('button',{textContent:k}),del=el('button',{textContent:'Remove'});go.onclick=()=>B.setLook(lib.looks[k]);del.onclick=()=>edit('DELETE','looks/'+encodeURIComponent(k)).then(refresh).catch(fail);return el('div',{className:'look'},go,del)}))}
 file.onchange=async()=>{const fs=[...file.files];file.value='';for(const f of fs){info.textContent='Uploading '+f.name+' ('+mb(f.size)+')…';try{await edit('PUT','media/'+encodeURIComponent(f.name),f)}catch(e){return fail(e)}}info.textContent='Uploaded.';refresh()};
 saveL.onclick=()=>edit('PUT','looks/'+encodeURIComponent(name.value.trim()||'glance'),JSON.stringify(B.look())).then(()=>{info.textContent='Look saved.';refresh()}).catch(fail);
}
}
