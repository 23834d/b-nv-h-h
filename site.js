/* SNIKIDOS */
(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const D=studioGallery, H=D.thumbs;
const svg=(name,cls='')=>'<svg class="'+cls+'" aria-hidden="true"><use href="#'+name+'"/></svg>';
const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b};
const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=n=>String(n).padStart(2,'0');
const wide=[
 {id:'DUj2UoeCFvs',kind:'ig',title:'Hanuman: The Awakening',tag:'AI short film',credit:'Snikidos · @snikidos_02',description:'A mythological short built around a single moment of stillness before Hanuman rises. Character animation, sound design and cinematic lighting.'},
 {id:'Atl3Mh6f1pg',kind:'yt',title:'How AI Actually Works',tag:'Hindi explainer · 4:31',credit:'Vaynex · @vaynex-02',description:'From the Turing test to today’s language models, a Hindi explainer told through animation, narration and graphics.'},
 {id:'PyzBdQ8lNlE',kind:'yt',title:'Rheumatoid Arthritis 3D Explained',tag:'3D documentary · 4:05',credit:'Vaynex · @vaynex-02',description:'A full 3D medical documentary explaining how the immune system attacks joints, with anatomical cutaways, narration and sound design.'}
];
const reels=[
 ['Dgw0DrTPa4w','Inside an ATM'],
 ['Dgrk8Trv3LK','The 70 km/h seed'],
 ['Dgo1rMpvlNj','Engineering by the sea'],
 ['DgPNhMsv9qp','A study in silhouettes'],
 ['Df-hXYnPh_c','The backyard build']
].map(([id,title])=>({id,title,kind:'ig',credit:'Vaynex',tag:'Claude animation',vertical:true}));
const shorts=[
 ['MdhnjCSuM3g','Movie theatre revenge','3D comedy','M6 22V12a4 4 0 014-4h12a4 4 0 014 4v10M6 20a3 3 0 00-3 3v3h26v-3a3 3 0 00-6 0H9a3 3 0 00-3-3ZM7 26v3m18-3v3M12 10v9m8-9v9'],
 ['MZ_txfpSvYI','The Chenab Rail Bridge','Engineering','M2 11h28M2 15h28M3 27Q16 3 29 27M6 15v7m5-7v3m10-3v3m5-3v7M7 11V6h9v5m0-5h5l4 5'],
 ['P3tlp9KBoDQ','Chicken coop engineering','3D explainer','M3 14 16 4l13 10M6 13v13h20V13L16 6ZM12 26v-8h8v8M16 11v3m-2-1h4'],
 ['3ctxXP6Q4NU','Hanuman Chalisa and the Sun','Mythology','M23 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14 3 3M26 6l-3 3M9 23l-3 3'],
 ['6Zy-JwIkoS4','The 376 mph jet truck','Motion & science','M6 23V12h12v11m0-8h6l5 5v3h-3m-6 0h-6m-6 0H5m3 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0m12 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0M2 7h14M1 16h3m-2 4h2'],
 ['aun_y_hEsdg','Carving Kailash Temple','Architecture','M3 27h26M6 27V16h20v11M4 16l12-12 12 12M10 16v11m12-11v11m-8 0v-6a2 2 0 014 0v6m-8-16h12M16 1v3'],
 ['hN9Tv1n7LyI','World’s Largest 2-Body Plane','Aviation 3D','M3 17h26M11 6v20M21 6v20M7 11h18'],
 ['EbXoQJO1g_E','Underground Missile Silo','Engineering 3D','M8 28V10l8-6 8 6v18M12 28v-8h8v8M5 28h22'],
 ['UdI6QawqF9s','Why Pilots Dump Fuel Mid-Air','Aviation 3D','M4 14l24-6-10 10 2 10-6-7-10-7Z']
].map(([id,title,tag,d])=>({id,title,kind:'yt',credit:'Vaynex',tag,vertical:true,d}));
const campaigns=[
  {
    "id": "Oriva-Morning",
    "kind": "extra",
    "title": "Oriva · Morning",
    "credit": "Orange juice · A first sip in the morning sun",
    "tag": "Concept ad · 0:12",
    "poster": "./media/Oriva-Morning-Wide.jpg",
    "source": "./media/Oriva-Morning-Wide.mp4",
    "adDrive": "https://drive.google.com/file/d/1QT7Hd_ZLCwBl8ku3lpDbkAiYspjG-wm2/view"
  },
  {
    "id": "Garam-Masala",
    "kind": "extra",
    "title": "Garam Masala",
    "credit": "Spice blend · From the mortar to the pan",
    "tag": "Concept ad · 0:15",
    "poster": "./media/Garam-Masala-Wide.jpg",
    "source": "./media/Garam-Masala-Wide.mp4",
    "adDrive": "https://drive.google.com/file/d/14dZgUjxVHVmV6LcPztZVnfUa_QXlahm5/view"
  },
  {
    "id": "Oriva-For-Dad",
    "kind": "extra",
    "title": "Oriva · For Dad",
    "credit": "Orange juice · A little surprise after work",
    "tag": "Concept ad · 0:15",
    "poster": "./media/Oriva-For-Dad-Wide.jpg",
    "source": "./media/Oriva-For-Dad-Wide.mp4",
    "adDrive": "https://drive.google.com/file/d/1IDm2ePTidsyadoMauffqb8fHzYcT1L82/view"
  },
  {
    "id": "Rasova",
    "kind": "extra",
    "title": "Rasova",
    "credit": "Masala · A pinch of spice, cut to the beat",
    "tag": "Concept ad · 0:10",
    "poster": "./media/Rasova-Wide.jpg",
    "source": "./media/Rasova-Wide.mp4",
    "adDrive": "https://drive.google.com/file/d/1w1l5CpxZrhrF7qhoTjgrmVCoLtkrdfbH/view"
  }
];
const online=/^https?:$/.test(location.protocol)&&self.origin!=='null';
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const toggle=$('.theme');
function themeLabel(){
 const label=root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode';
 toggle.title=label;toggle.setAttribute('aria-label',label)
}
toggle.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';themeLabel();try{localStorage.setItem('snikidos-theme',root.dataset.theme)}catch{}};
themeLabel();
const nav=$('#nav'),menu=$('.menu');
function navOpen(state){nav.classList.toggle('open',state);menu.setAttribute('aria-expanded',String(state));menu.querySelector('use').setAttribute('href',state?'#close':'#menu')}
menu.onclick=()=>navOpen(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu)&&nav.classList.contains('open'))navOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){navOpen(false);menu.focus()}});
nav.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!nav.contains(document.activeElement)&&document.activeElement!==menu)navOpen(false)}));
let activeFilter='all',busy=false;
function progress(){
 const n=Math.max(1,root.scrollHeight-innerHeight);
 $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/n))+')';
 let current='';
 for(const id of ['work','thumbnails','skills','connect'])if($('#'+id).getBoundingClientRect().top<innerHeight*.34)current='#'+id;
 if(current==='#work'&&activeFilter==='yt') current='#youtube';
 if(current==='#work'&&activeFilter==='ads')current='#ads';
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===current));busy=false;
}
function refresh(){if(!busy){busy=true;requestAnimationFrame(progress)}}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',()=>{if(innerWidth>900)navOpen(false);refresh()});
const eyes=all('.eyes');
let look=0;
addEventListener('pointermove',e=>{
 if(look||reduced.matches||e.pointerType==='touch')return;
 look=requestAnimationFrame(()=>{for(const eye of eyes){const r=eye.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
 const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.max(50,Math.hypot(x,y));
 eye.style.setProperty('--x',x/l*34+'%');eye.style.setProperty('--y',y/l*30+'%')}look=0})
},{passive:true});
$('.craft').innerHTML=[['Video editing','AI filmmaking','Motion design'],['Sound design','Thumbnails','Scripting & hooks']].map(g=>'<span class="craft-line">'+g.map(n=>'<span>'+n+'</span>').join(svg('asterisk'))+'</span>').join(svg('asterisk'));
const hi=[
 {title:wide[0].title,type:'Featured film',image:D.film,project:wide[0]},
 {title:campaigns[0].title,type:'Concept ad',image:campaigns[0].poster,project:campaigns[0]},
 {title:H[0].title,type:'Podcast cover',image:H[0].img,thumb:0},
 {title:wide[1].title,type:'YouTube explainer',image:H[1].img,project:wide[1]},
 {title:H[2].title,type:'Documentary cover',image:H[2].img,thumb:2},
 {title:reels[0].title,type:'Motion study',image:D.ig[reels[0].id],project:reels[0]},
 {title:H[5].title,type:'Horror cover',image:H[5].img,thumb:5},
 {title:H[6].title,type:'Travel cover',image:H[6].img,thumb:6}
];
let index=-1;
const strip=$('#strip'),timeline=$('.timeline');
const frames=hi.map((item,i)=>{
 const node=button('',()=>select(i));node.title=item.title;
 node.setAttribute('aria-label','Show '+item.title);node.style.backgroundImage='url("'+item.image+'")';strip.append(node);
 node.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?hi.length-1:i+(e.key==='ArrowRight'?1:-1));frames[index].focus()}};
 return node;
});
function select(n){
 const i=(n+hi.length)%hi.length;if(index===i)return;
 index=i;const a=hi[i],isVideo=!!a.project;
 frames.forEach((f,j)=>{f.setAttribute('aria-pressed',String(i===j));f.tabIndex=i===j?0:-1});
 $('#pin').style.left=(100*(i+.5)/hi.length)+'%';
 $('.shot').innerHTML=(a.project?.vertical?'<img class="blur" alt="" src="'+a.image+'">':'')+'<img alt="" src="'+a.image+'">';
 $('#screen-type').textContent=a.type;
 $('#screencount').textContent=num(i+1)+' / '+num(hi.length);
 $('#screen-action').innerHTML=svg(isVideo?'play':'expand');
 $('#screen-name').textContent=isVideo?(i===0?'Play film':a.project.vertical?'Play reel':'Play video'):'View artwork';
 $('#showcase').setAttribute('aria-label',(isVideo?'Play ':'View ')+a.title);
 $('#showcase').title=a.title;
}
select(0);
$('#prevshot').onclick=()=>select(index-1);$('#nextshot').onclick=()=>select(index+1);
$('#showcase').onclick=()=>{const a=hi[index];if(a.project)openWork(a.project);else openArt(a.thumb)};
let dragging=false;
function seek(e){const r=strip.getBoundingClientRect();select(Math.min(hi.length-1,Math.max(0,Math.floor((e.clientX-r.left)*hi.length/r.width))))}
timeline.onpointerdown=e=>{if(e.button!==0)return;dragging=true;timeline.setPointerCapture(e.pointerId);seek(e)};
timeline.onpointermove=e=>{if(dragging)seek(e)};
timeline.onpointercancel=timeline.onpointerup=timeline.onlostpointercapture=()=>dragging=false;
let swipeX,swipeY;
$('#showcase').ontouchstart=e=>{swipeX=e.touches[0].clientX;swipeY=e.touches[0].clientY};
$('#showcase').ontouchend=e=>{const dx=e.changedTouches[0].clientX-swipeX;if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-swipeY)*1.25){e.preventDefault();select(index+(dx<0?1:-1))}};
const dial=$('#viewer'),stage=$('#stage'),note=$('#notice'),actions=$('#actions');
let cleanup=()=>{},active=null,art=-1,focusBack,session=0;
function notice(t){note.textContent=t;note.hidden=!t}
function release(){
 ++session;cleanup();cleanup=()=>{};
 stage.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});
 stage.replaceChildren();actions.replaceChildren();notice('');
}
function prepare(title,type,cls){
 release();dial.className=cls;$('#viewtitle').textContent=title;$('#viewtype').textContent=type;
 if(!dial.open){focusBack=document.activeElement;dial.showModal();$('#dismiss').focus({preventScroll:true})}
 dial.scrollTop=0;
}
$('#dismiss').onclick=()=>dial.close();
dial.addEventListener('click',e=>{if(e.target===dial){const r=dial.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dial.close()}});
dial.addEventListener('close',()=>{if(dial.open)return;release();active=null;art=-1;focusBack?.focus({preventScroll:true})});
function linkTo(label,href){const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ';a.insertAdjacentHTML('beforeend',svg('external'));actions.append(a)}
function externalURL(t){
 return t.kind==='yt'?'https://www.youtube.com/watch?v='+t.id:'https://www.instagram.com/reel/'+t.id+'/'
}
function frame(src,title){
 const f=document.createElement('iframe');f.title=title;f.allowFullscreen=true;
 f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope; web-share';
 f.referrerPolicy='strict-origin-when-cross-origin';f.src=src;stage.append(f);return f
}
function problem(title,text){
 stage.replaceChildren();const box=document.createElement('div');box.className='problem';
 const b=document.createElement('b'),p=document.createElement('p');b.textContent=title;p.textContent=text;
 box.append(b,p);stage.append(box);
}
function altSource(val){
 if(!val||typeof val!=='string')return null;
 try{
  const url=new URL(val,document.baseURI);
  if(url.hostname==='drive.google.com'){
   const id=url.pathname.match(/\/d\/([\w-]+)/)?.[1]||url.searchParams.get('id');
   if(!id||!/^[\w-]{8,}$/.test(id))return null;
   const u=new URL('https://drive.google.com/file/d/'+id+'/preview');
   if(url.searchParams.has('resourcekey'))u.searchParams.set('resourcekey',url.searchParams.get('resourcekey'));
   return {drive:true,url:u.href}
  }
  if(url.protocol==='https:'||url.origin===location.origin&&['http:','file:'].includes(url.protocol))return {url:url.href}
 }catch{}
 return null
}
function youtube(t){
 if(!online){
  problem('Open the published site to play here','YouTube needs a website address. Use the GitHub Pages link in your browser or watch this video on YouTube.');
  return;
 }
 // Use a native iframe, without depending on an extra player script or a third-party cookie.
 const host=t.standard?'www.youtube.com':'www.youtube-nocookie.com';
 const u=new URL('https://'+host+'/embed/'+encodeURIComponent(t.id));
 u.search=new URLSearchParams({playsinline:1,controls:1,rel:0,autoplay:1}).toString();
 const f=frame(u.href,t.title);
 f.onerror=()=>{if(f.isConnected)notice('This player could not load. Try the other player below.')};
 const swap=button(t.standard?'Privacy player':'Try other player',()=>openWork({...t,standard:!t.standard},false));
 swap.title=t.standard?'Play here using youtube-nocookie.com':'Play here using youtube.com';
 swap.dataset.player=host;
 actions.append(swap);
}
function openWork(t,useBackup=true){
 active=t;art=-1;
 const viaDrive=t.adDrive&&(!useBackup||!t.source);
 const alt=altSource(viaDrive?t.adDrive:t.source||portfolioMedia.replacements[t.id]);
 const custom=(useBackup||!!t.adDrive)&&alt;
 const platform=custom?(alt.drive?'Google Drive':'Studio video'):(t.kind==='ig'?'Instagram':t.kind==='yt'?'YouTube':'Studio');
 const cls=t.kind==='ig'&&!custom?(t.vertical?'insta':'cinema'):t.vertical?'shortform':'';
 prepare(t.title,platform+' / '+t.tag,cls);
 if(custom){
  if(alt.drive){
   frame(alt.url,t.title);
   linkTo('Open Drive',alt.url.replace('/preview','/view'));
  } else {
   const v=document.createElement('video');
   v.controls=true;v.playsInline=true;v.autoplay=true;v.preload='metadata';
   if(t.poster)v.poster=t.poster;
   const current=session;
   v.onerror=()=>{
    if(!v.isConnected||current!==session||!dial.open)return;
    if(t.adDrive){openWork(t,false);notice('The local video was unavailable. Press play in Google Drive.')}
    else notice('The video file could not be loaded. Try the original player below.');
   };
   stage.append(v);v.src=alt.url;
  }
  if(t.adDrive&&t.source){
   const swap=button(alt.drive?'Play MP4':'Google Drive',()=>openWork(t,!useBackup));
   swap.dataset.drive='';actions.prepend(swap);
  }
 }else if(t.kind==='yt')youtube(t);
 else if(t.kind==='ig'){
  frame(externalURL(t)+'embed/',t.title);
  if(!t.vertical)actions.append(button('Post view',e=>{
   const film=dial.className==='cinema';
   dial.className=film?'insta':'cinema';e.currentTarget.textContent=film?'Film view':'Post view'
  }))
 }else problem('Video unavailable','Check the video source.');
 if(alt&&t.kind!=='extra')actions.prepend(button(custom?'Original player':alt.drive?'Play via Drive':'Play file',()=>openWork(t,!useBackup)));
 if(online||custom||t.kind!=='yt')actions.prepend(button('Retry',()=>openWork(t,useBackup)));
 if(t.kind!=='extra'&&!(custom&&alt.drive))linkTo(t.kind==='yt'?'YouTube':'Instagram',externalURL(t))
}
function openArt(i,collection){
 art=i;active=null;const a=H[i];prepare(a.title,a.tag,'art');
 const image=new Image();image.alt=a.title;image.src=a.img;stage.append(image);
 const arr=collection||(visibleArt.includes(art)?visibleArt:H.map((_,k)=>k));
 function adjacent(dir){openArt(arr[(arr.indexOf(art)+arr.length+dir)%arr.length],arr);actions.children[dir===1?1:0].focus({preventScroll:true})}
 actions.append(button('Previous',()=>adjacent(-1)),button('Next',()=>adjacent(1)));
 const info=document.createElement('span');info.className='mono';info.textContent=num(arr.indexOf(i)+1)+' / '+num(arr.length);actions.append(info)
}
dial.onkeydown=e=>{if(art!==-1&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();actions.children[e.key==='ArrowLeft'?0:1].click()}};
function workCard(t,target,cover){
 const b=button('',()=>openWork(t));b.className='workcard';b.setAttribute('aria-label','Play '+t.title);
 b.innerHTML='<span class="coverbox">'+cover+(t.vertical?'':'<span class="chip">'+svg(t.kind==='extra'?'play':t.kind)+escapeHtml(t.tag)+'</span>')+'<span class="go">'+svg('play')+'</span></span><span class="caption"><b>'+escapeHtml(t.title)+'</b>'+(t.vertical?'':'<small>'+escapeHtml(t.credit)+'</small><span class="about">'+escapeHtml(t.description||'')+'</span>')+'</span>';
 $(target).append(b);return b;
}
function ytPoster(t,box,wideMode){
 const i=new Image();i.loading='lazy';i.alt='';i.className='cover';i.referrerPolicy='strict-origin-when-cross-origin';
 i.onerror=()=>{if(wideMode&&i.src.includes('maxresdefault')){i.src=i.src.replace('maxresdefault','hqdefault');return}i.remove()};
 box.insertBefore(i,box.querySelector('.chip'));i.src='https://i.ytimg.com/vi/'+t.id+'/'+(wideMode?'maxresdefault':'hqdefault')+'.jpg'
}
// 1) Featured Hanuman AI Short Film — Inline 1-Tap Pass-Through with HANUMAN — THE AWAKENING Poster
const filmCard=document.createElement('article');
filmCard.className='workcard ig-inline-card ig-wide-card';
filmCard.innerHTML=`<div class="coverbox ig-cinema-stage" id="ig-cinema-stage">
  <div class="ig-rot-clip" id="ig-rot-clip">
    <iframe id="ig-hanuman-iframe" src="https://www.instagram.com/reel/${wide[0].id}/embed/" title="${escapeHtml(wide[0].title)}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen loading="lazy" scrolling="no"></iframe>
  </div>
  <div class="ig-hanuman-cover" id="ig-hanuman-cover" aria-hidden="true">
    <img src="${D.film}" alt="HANUMAN — THE AWAKENING Poster">
    <span class="ig-hanuman-shade"></span>
    <span class="chip">${svg('ig')}${escapeHtml(wide[0].tag)}</span>
    <span class="go ig-hanuman-play">${svg('play')}</span>
  </div>
</div>
<div class="caption"><b>${escapeHtml(wide[0].title)}</b><small>${escapeHtml(wide[0].credit)}</small><span class="about">${escapeHtml(wide[0].description)}</span></div>`;
$('#features').append(filmCard);
function postLink(card,item){
 const a=document.createElement('a');a.className='reel-link';a.href=externalURL(item);a.target='_blank';a.rel='noopener noreferrer';
 const label=card.querySelector('.caption small');
 a.textContent=label.textContent;a.insertAdjacentHTML('beforeend',svg('external'));label.replaceChildren(a);
}
postLink(filmCard,wide[0]);

// 2) Featured YouTube Long-Form Films (How AI Actually Works + Rheumatoid Arthritis 3D Explained)
const ytWideCards=[];
[wide[1],wide[2]].forEach((w,idx)=>{
  const backup=idx===0?'<img class="cover" src="'+H[1].img+'" alt="">':
  `<span class="anatomy" aria-hidden="true"><b>Rheumatoid<span>Arthritis</span></b><svg viewBox="0 0 100 140"><g transform="rotate(-20 50 70)"><path d="M34 -12L35 30Q35 36 23 43C6 59 25 78 44 64Q50 60 56 64C75 78 94 59 77 43Q65 36 65 30L66 -12M34 152L35 110Q35 104 23 97C6 81 25 62 44 76Q50 80 56 76C75 62 94 81 77 97Q65 104 65 110L66 152" fill="#7ce7ff48"/><circle cx="50" cy="70" r="26" fill="#ff582c55" stroke="#ff895a"/><circle cx="50" cy="70" r="40" stroke-dasharray="3 5"/></g></svg></span>`;
  const c=workCard(w,'#features',backup);
  ytPoster(w,c.querySelector('.coverbox'),true);
  ytWideCards.push(c);
});

// 3) All 5 @vaynex_01 Claude Code-to-Video Instagram Reels — Direct 1-Tap Borderless Inline Embeds
reels.forEach((t,i)=>{
  const card=document.createElement('article');
  card.className='workcard ig-vert-card';
  card.innerHTML=`<div class="coverbox ig-vert-viewport">
    <div class="ig-loading" aria-hidden="true"><img loading="lazy" alt="" src="${D.ig[t.id]}"></div>
    <div class="ig-vert-inner">
      <iframe src="https://www.instagram.com/reel/${t.id}/embed/" title="${escapeHtml(t.title)} — @vaynex_01" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen loading="lazy" scrolling="no"></iframe>
    </div>
    <span class="ig-vert-badge mono">REEL ${num(i+1)}</span>
  </div>
  <div class="caption"><b>${escapeHtml(t.title)}</b><small>@vaynex_01 · ${escapeHtml(t.tag)}</small></div>`;
  const loading=card.querySelector('.ig-loading');
  const embedded=card.querySelector('iframe');
  embedded.addEventListener('load',()=>setTimeout(()=>loading.remove(),450),{once:true});
  embedded.addEventListener('error',()=>{loading.remove()},{once:true});
  postLink(card,t);
  $('#reels').append(card);
});
// Tag IG reel cards with data-kind="ig" for clean filtering
all('#reels .ig-vert-card').forEach(c=>{c.dataset.kind='ig'});

// Add all YouTube Shorts right into the unified Short-Form grid (#reels) as vertical cards!
shorts.forEach((t,j)=>{
 const b=button('',()=>openWork(t));
 b.className='workcard yt-short-card';
 b.dataset.kind='yt';
 b.setAttribute('aria-label','Play YouTube Short: '+t.title);
 b.innerHTML='<span class="coverbox yt-short-box"><span class="yt-short-fallback"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+t.d+'"/></svg></span><span class="yt-short-badge mono">'+svg('yt')+'SHORT '+num(j+1)+'</span><span class="go">'+svg('play')+'</span></span><span class="caption"><b>'+escapeHtml(t.title)+'</b><small>@vaynex-02 · '+escapeHtml(t.tag)+'</small></span>';
 $('#reels').append(b);
 ytPoster(t,b.querySelector('.yt-short-box'),false);
});
campaigns.forEach(t=>{
 workCard(t,'#campaign-grid','<img class="cover" loading="lazy" decoding="async" alt="" src="'+escapeHtml(t.poster)+'">');
});
portfolioMedia.extraWork.forEach((t,i)=>{
 if(!altSource(t.source)||!t.title)return;
 if(!$('#other h3')){
  const heading=document.createElement('h3');heading.textContent='Brand films & ads';$('#other').append(heading)
 }
 const p=altSource(t.poster);
 workCard({...t,id:'extra-'+i,kind:'extra',credit:'Snikidos',tag:'Brand film'},'#other',p?'<img class="cover" loading="lazy" alt="" src="'+escapeHtml(p.url)+'">':'<span class="genericposter">'+svg('mark')+'</span>')
});
function mark(group,key){
 all(group+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));
}
function selectWork(key){
 if((key==='ads'||key==='yt')&&activeIgFrame)stopInstagram();
 activeFilter=key;mark('#work-filters',key);
 $('#longform-section').hidden=key==='ads';
 $('#reels-section').hidden=key==='ads';
 $('#brand-films').hidden=key!=='all'&&key!=='ads';
 $('#work').classList.toggle('yt-only',key==='yt');
 $('#work').classList.toggle('campaigns-only',key==='ads');
 $('#longform-section h3').textContent=key==='ig'?'Featured film':key==='yt'?'YouTube films & explainers':'Long-Form Films & Explainers';
 $('#longform-section .textlink').hidden=key==='ig';
 $('#reels-section h3').textContent=key==='yt'?'YouTube Shorts':key==='ig'?'Instagram Reels':'Short-Form · Instagram Reels & YouTube Shorts';
 $('#reels-section .group-links a:first-child').hidden=key==='yt';
 $('#reels-section .group-links a:last-child').hidden=key==='ig';
 ytWideCards.forEach(c=>{c.hidden=key==='ig'});
 filmCard.hidden=key==='yt';
 $('#features').classList.toggle('single',key==='ig');
 all('#reels > [data-kind]').forEach(c=>{c.hidden=(key!=='all'&&c.dataset.kind!==key)});
 $('#other').hidden=key!=='all';
 requestAnimationFrame(syncIgEmbeds);
 refresh()
}
const sections={yt:'#youtube',ig:'#ai-work',ads:'#ads',all:'#work'};
all('#work-filters button').forEach(b=>b.onclick=()=>{
 selectWork(b.dataset.filter);
 try{history.replaceState(null,'',sections[b.dataset.filter])}catch{}
});
function route(hash,scroll){
 const k=Object.keys(sections).find(x=>sections[x]===hash);
 if(!k)return;
 selectWork(k);if(scroll)$('#work').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
}
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(Object.values(sections).includes(a.hash)){e.preventDefault();try{if(location.hash!==a.hash)history.pushState(null,'',a.hash)}catch{}route(a.hash,true)}
}));
addEventListener('hashchange',()=>route(location.hash,true));
let visibleArt=[];
function showArt(key){
 mark('#thumb-filters',key);$('#thumbs').replaceChildren();visibleArt=[];
 H.forEach((t,i)=>{
  if(key!=='all'&&t.cat!==key)return;
  visibleArt.push(i);const b=button('',()=>openArt(i));b.className='thumbnail';
  b.innerHTML='<span class="thumbimg"><img alt="" src="'+t.img+'">'+svg('expand')+'</span><b>'+escapeHtml(t.title)+'</b><small>'+escapeHtml(t.tag)+'</small>';
  $('#thumbs').append(b)
 });refresh();
}
all('#thumb-filters button').forEach(b=>b.onclick=()=>showArt(b.dataset.filter));showArt('all');
$('#after').src=H[0].img;$('#before').src=D.before;
const split=$('#split');
function compare(){
 $('#compare').style.setProperty('--cut',split.value+'%');
 split.setAttribute('aria-valuetext',split.value+'% original, '+(100-split.value)+'% final')
}
split.oninput=compare;compare();
function modes(grid,gray){
 $('.guides').hidden=!grid;$('#gridbtn').setAttribute('aria-pressed',String(grid));$('#gridbtn').textContent=grid?'Hide grid':'Show grid';
 $('#compare').classList.toggle('gray',gray);$('#graybtn').setAttribute('aria-pressed',String(gray));$('#graybtn').textContent=gray?'Show colour':'Check contrast'
}
$('#gridbtn').onclick=()=>modes($('.guides').hidden,$('#compare').classList.contains('gray'));
$('#graybtn').onclick=()=>modes(!$('.guides').hidden,!$('#compare').classList.contains('gray'));
$('#reset').onclick=()=>{split.value=43;compare();modes(false,false)};
const copy={
 'Edit & design':['Editing & design','We cut long-form stories, add motion graphics and design the thumbnail that introduces each film.'],
 Video:['AI filmmaking','We turn keyframes into moving shots, comparing camera motion and character continuity before the edit.'],
 Images:['Art direction','We explore a scene’s lighting, design the characters and build references for the next shot.'],
 Writing:['Research & scripting','We start with the question the viewer is asking, then map the answer into narration and a storyboard.'],
 Sound:['Music & voice','We build the voice track first, then shape the score and sound effects around it.'],
 Code:['Creative coding','We use code to explain how things move, from a seed bursting open to the mechanics inside an ATM.']
};
function setTools(k){
 mark('#groups',k);$('#tool-info h3').textContent=copy[k][0];$('#tool-info p').textContent=copy[k][1];
 $('#tools').replaceChildren();
 D.tools[k].forEach(([n,r,im,url],idx)=>{
  const a=document.createElement(url?'a':'div');a.className='tool-tile tool-enter';
  a.style.animationDelay=(idx*38)+'ms';
  if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',n+' — '+r+' (external site)')}
  a.innerHTML='<i>'+(im?'<img src="'+im+'" alt="">':escapeHtml(n[0]))+'</i><div><b>'+escapeHtml(n)+'</b><small>'+escapeHtml(r)+'</small></div>'+(url?svg('external'):'');
  $('#tools').append(a)
 });refresh()
}
Object.keys(D.tools).forEach(k=>{const b=button(k,()=>setTools(k));b.dataset.filter=k;b.insertAdjacentHTML('beforeend',svg('arrow'));$('#groups').append(b)});
setTools('Edit & design');
const form=$('#brief');
function brief(){
 const d=new FormData(form),name=d.get('name').trim(),contact=d.get('contact').trim(),description=d.get('brief').trim();
 return 'Hi Snikidos! I’m '+name+'.'+(contact?'\nChannel: '+contact:'')+'\n\n'+description
}
for(const field of form.querySelectorAll('[required]'))field.addEventListener('input',()=>field.setCustomValidity(field.value.trim()?'':'Please enter a value.'));
form.onsubmit=e=>{
 e.preventDefault();window.open('https://wa.me/918057008128?text='+encodeURIComponent(brief()),'_blank','noopener,noreferrer');
 $('#feedback').textContent='Send the draft in WhatsApp. If the tab was blocked, use Copy brief.'
};
$('#copy').onclick=async()=>{
 if(!form.reportValidity())return;
 try{await navigator.clipboard.writeText(brief());$('#feedback').textContent='Brief copied.'}
 catch{$('#feedback').textContent='Select and copy your draft below.';const ta=document.createElement('textarea');ta.value=brief();ta.readOnly=true;$('#feedback').append(ta);ta.select()}
};

// Edge-to-edge cover scaling for borderless Instagram embeds (clips header, likes, comments & View more bar)
const igStage=$('#ig-cinema-stage');
function syncIgEmbeds(){
 const igClip=$('#ig-rot-clip');
 if(igStage&&igClip&&igStage.clientWidth>0&&igStage.clientHeight>0){
  const s=Math.max(igStage.clientWidth/430,igStage.clientHeight/356);
  igClip.style.transform='translate(-50%,-50%) rotate(-90deg) scale('+s+')';
 }
 all('.ig-vert-viewport').forEach(vp=>{
  const inner=vp.querySelector('.ig-vert-inner');
  if(inner&&vp.clientWidth>0&&vp.clientHeight>0){
   const s=Math.max(vp.clientWidth/356,vp.clientHeight/430);
   inner.style.transform='translate(-50%,-50%) scale('+s+')';
  }
 });
}
syncIgEmbeds();
addEventListener('resize',syncIgEmbeds);
addEventListener('orientationchange',()=>setTimeout(syncIgEmbeds,150));
if(window.ResizeObserver){
 const igRo=new ResizeObserver(()=>syncIgEmbeds());
 if(igStage)igRo.observe(igStage);
 all('.ig-vert-viewport').forEach(vp=>igRo.observe(vp));
}

// Single-Active-Reel Auto-Stop + 1-Tap Hanuman Poster Reveal (NEVER triggers on hover)
const igHanumanFrame=$('#ig-hanuman-iframe');
const allIgFrames=all('#ig-cinema-stage iframe, .ig-vert-inner iframe');
let activeIgFrame=null;
function handleActiveIgFrame(){
 const cur=document.activeElement;
 if(!cur||cur.tagName!=='IFRAME'||!allIgFrames.includes(cur))return;
 if(cur===igHanumanFrame&&igStage)igStage.classList.add('is-playing');
 if(activeIgFrame&&activeIgFrame!==cur){
  const prevFrame=activeIgFrame;
  const prevSrc=prevFrame.getAttribute('src');
  if(prevSrc)prevFrame.setAttribute('src',prevSrc);
  if(prevFrame===igHanumanFrame&&igStage)igStage.classList.remove('is-playing');
 }
 activeIgFrame=cur;
}
addEventListener('blur',()=>{handleActiveIgFrame();setTimeout(handleActiveIgFrame,35)});
document.addEventListener('focusout',()=>setTimeout(handleActiveIgFrame,25));
setInterval(handleActiveIgFrame,150);

// Stop an inline post before hiding it or opening a different player.
function stopInstagram(){
 if(!activeIgFrame)return;
 const old=activeIgFrame;activeIgFrame=null;
 if(old===igHanumanFrame)igStage.classList.remove('is-playing');
 if(old.getAttribute('src'))old.src=old.getAttribute('src');
}
const origOpenWork=openWork;
openWork=function(t,useBackup=true){
 stopInstagram();
 return origOpenWork(t,useBackup);
};

// Kinetic sliding pill highlight in navbar
const navPill=$('#nav-pill-bg');
const navLinks=all('#nav a');
function moveNavPill(el){
 if(!navPill||!el||innerWidth<=900){if(navPill)navPill.style.opacity='0';return}
 navPill.style.opacity='1';
 navPill.style.width=el.offsetWidth+'px';
 navPill.style.transform='translateX('+el.offsetLeft+'px)';
}
navLinks.forEach(a=>{
 a.addEventListener('mouseenter',()=>moveNavPill(a));
 a.addEventListener('focus',()=>moveNavPill(a));
});
nav.addEventListener('mouseleave',()=>{
 const act=nav.querySelector('a.active');
 if(act)moveNavPill(act);else if(navPill)navPill.style.opacity='0';
});
const origProgress=progress;
progress=function(){
 origProgress();
 const act=nav.querySelector('a.active');
 if(act&&!nav.matches(':hover'))moveNavPill(act);
};

route(location.hash,!!location.hash);refresh();
document.fonts.ready.then(()=>{syncIgEmbeds();refresh()});
})();
