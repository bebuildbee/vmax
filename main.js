const LOGIN='https://vmaxads.com/';
const I='<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#ffaf03"/><circle cx="20" cy="20" r="11" fill="none" stroke="#023047" stroke-width="3.5"/><path d="M14.5 16.5l5.5 8.5 5.5-8.5" fill="none" stroke="#023047" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const L=[['index.html','What is VMax','home'],['docs.html','Documentation','docs'],['support.html','Support','support'],['discover.html','Discover','discover']];
const p=document.body.dataset.page,n=document.getElementById('nav');
const B='';
n.innerHTML=`<a class="logo" href="${B}index.html">${I}<b>VMax</b></a><button class="dotb" id="dotb" type="button" aria-label="Show Issues" aria-pressed="false"></button><ul><li class="iss" hidden><a href="${B}issues-4b7e2d.html">Issues</a></li>${L.map(l=>`<li><a href="${B}${l[0]}"${l[2]==p?' aria-current="page"':''}>${l[1]}</a></li>`).join('')}</ul><a class="btn" href="${LOGIN}">Sign in</a><button class="fs" id="fs" type="button" aria-label="Enter full screen" title="Full screen"></button>`;
{const db=document.getElementById('dotb'),is=n.querySelector('.iss');let on=false;try{on=localStorage.getItem('vmaxIssues')==='1'}catch(e){}
const ap=()=>{is.hidden=!on;db.setAttribute('aria-pressed',on);db.setAttribute('aria-label',on?'Hide Issues':'Show Issues')};ap();
db.addEventListener('click',()=>{on=!on;ap();try{localStorage.setItem('vmaxIssues',on?'1':'0')}catch(e){}})}
const sc=()=>n.classList.toggle('solid',p!=='home'||scrollY>40);sc();addEventListener('scroll',sc,{passive:true});
document.getElementById('foot').innerHTML=`<img src="assets/allobank.png" alt="Allo Bank"><span>VMax is in use at Allo Bank.</span><nav><a href="${LOGIN}">Sign in</a><a href="support.html">Support</a></nav>`;
document.querySelectorAll('.vid').forEach(v=>{const m=v.querySelector('.media'),h=m.innerHTML;
const play=()=>{const im=m.querySelector('img');if(im&&im.naturalWidth)m.style.aspectRatio=im.naturalWidth+'/'+im.naturalHeight;m.innerHTML=`<iframe src="https://drive.google.com/file/d/${v.dataset.drive}/preview" allow="autoplay" allowfullscreen title="VMax video"></iframe>`};
v.shut=()=>{v.classList.remove('open');m.innerHTML=h;m.style.aspectRatio=''};
v.addEventListener('click',e=>{if(v.hasAttribute('data-lb')){openLB(v);return}if(v.classList.contains('open')){if(e.target.closest('.x'))v.shut();return}
if(m.querySelector('iframe'))return;
document.querySelectorAll('.vid.open').forEach(o=>o.shut());
const bp=v.querySelector('.bp');if(bp)v.classList.add('open');play();if(bp)v.scrollIntoView({behavior:'smooth',block:'start'})})});

document.querySelectorAll('.toc .par').forEach(b=>{const s=document.getElementById(b.getAttribute('aria-controls'));if(!s)return;
const set=o=>{b.setAttribute('aria-expanded',o);s.hidden=!o};
b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';set(o);if(o&&b.dataset.go)location.hash=b.dataset.go});
const chk=()=>{const h=location.hash;if(h&&(s.querySelector('a[href="'+h+'"]')||h==='#'+b.dataset.go||(b.dataset.also||'').split(' ').indexOf(h.slice(1))>-1))set(true)};chk();addEventListener('hashchange',chk)});

/* group toggles (Discover) */
document.querySelectorAll('.gt').forEach(b=>{const s=document.getElementById(b.getAttribute('aria-controls')),lab=b.querySelector('.gl'),quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
const text=o=>{if(lab)lab.textContent=o?'Hide':'Show'};text(b.getAttribute('aria-expanded')==='true');
b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);text(o);
if(s._a)s._a.cancel();
if(o){s.hidden=false;if(!quiet){const h=s.scrollHeight;s._a=s.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:280,easing:'ease-out'});s._a.onfinish=()=>{s._a=null}}}
else if(quiet){s.hidden=true}
else{const h=s.offsetHeight;s._a=s.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:220,easing:'ease-in'});s._a.onfinish=()=>{s.hidden=true;s._a=null}}})});
/* Thai Style Commercial: collapsed until its heading is clicked; hidden items are skipped by next/previous */
document.querySelectorAll('.thb').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';document.querySelectorAll('.thb').forEach(x=>{x.setAttribute('aria-expanded',o);x.querySelector('.thl').textContent=o?'Hide':'Show';x.closest('.sub').querySelector('.wall').hidden=!o})}));
/* video counts */
const cnt=(el,n,w)=>{w=w||'video';el.textContent=n?n+' '+w+(n>1?'s':''):'Coming soon'};
document.querySelectorAll('.gt small').forEach(sm=>{const b=document.getElementById(sm.closest('.gt').getAttribute('aria-controls'));cnt(sm,b?b.querySelectorAll('.vid:not(.thai .vid)').length:0)});
document.querySelectorAll('.sh small').forEach(sm=>{const sb=sm.closest('.sub');cnt(sm,sb.querySelectorAll('.vid,.pic').length,sb.closest('.pane[data-pane=image]')?'set':'video')});
/* Video / Image switch inside a group */
document.querySelectorAll('.seg').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});const gb=g.parentNode;gb.querySelectorAll(':scope>.pane').forEach(pn=>{pn.hidden=pn.dataset.pane!==b.dataset.pane})}));
/* image thumbnails: a missing file shows a placeholder */
document.querySelectorAll('.pic').forEach(v=>{const ms=[...v.querySelectorAll('.media')],chk=()=>{if(ms.every(m=>m.classList.contains('soon')))v.classList.add('soon')};
ms.forEach(m=>{const im=m.querySelector('img'),bad=()=>{const d=im.dataset.d;if(d&&!im.dataset.tried){im.dataset.tried='1';im.src='https://drive.google.com/thumbnail?id='+d+'&sz=w800'}else{m.classList.add('soon');chk()}};im.addEventListener('error',bad);im.addEventListener('load',()=>{if(im.naturalWidth)m.style.aspectRatio=im.naturalWidth+'/'+im.naturalHeight});if(im.complete&&!im.naturalWidth)bad()});
v.addEventListener('click',()=>{if(!v.classList.contains('soon'))openLB(v)})});
/* full-screen lightbox over a blurred page, with previous / next in page order */
function openLB(v){const isImg=v.classList.contains('pic'),list=[...document.querySelectorAll(isImg?'.pic[data-lbi]:not(.soon)':'.vid[data-lb]')].filter(e=>!e.closest('[hidden]'));let k=list.indexOf(v);
const o=document.createElement('div');o.className='lb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
const nm=isImg?'image':'video';
o.innerHTML='<button class="lbx" type="button" aria-label="Close">&times;</button><button class="lbn lbp" type="button" aria-label="Previous '+nm+'">&#8249;</button><div class="lbf'+(isImg?' lbi':'')+'"></div><button class="lbn lbq" type="button" aria-label="Next '+nm+'">&#8250;</button><div class="lbc" aria-live="polite"></div>';
const f=o.querySelector('.lbf'),P=o.querySelector('.lbp'),N=o.querySelector('.lbq'),C=o.querySelector('.lbc');let r=9/16;
const fit=()=>{if(isImg)return;const w=Math.min(innerWidth*.86,innerHeight*.92*r);f.style.width=w+'px';f.style.height=(w/r)+'px'};
const show=i=>{k=i;const e=list[k],t=e.dataset.title||('VMax '+nm);o.setAttribute('aria-label',t);
if(isImg){f.innerHTML='';[['v','lv'],['h','lh']].forEach(([o,c])=>{const im=new Image(),d=e.dataset[o+'d'];im.alt=t+(o==='v'?' vertical':' horizontal');im.className=c;im.onerror=()=>{if(d&&!im.dataset.tried){im.dataset.tried='1';im.src='https://drive.google.com/thumbnail?id='+d+'&sz=w2000'}else im.remove()};im.src=e.dataset[o];f.appendChild(im)})}
else{const im=e.querySelector('img');r=im&&im.naturalWidth?im.naturalWidth/im.naturalHeight:9/16;
if(e.dataset.video){f.innerHTML='';const vd=document.createElement('video');vd.controls=true;vd.autoplay=true;vd.playsInline=true;vd.title=t;vd.src=e.dataset.video;vd.addEventListener('loadedmetadata',()=>{if(vd.videoWidth){r=vd.videoWidth/vd.videoHeight;fit()}});f.appendChild(vd)}
else{f.innerHTML='<iframe allow="autoplay" allowfullscreen title="'+t.replace(/"/g,'&quot;')+'" src="https://drive.google.com/file/d/'+e.dataset.drive+'/preview"></iframe>'}}
P.disabled=k===0;N.disabled=k===list.length-1;C.textContent=t+'  \u00b7  '+(k+1)+' / '+list.length;fit()};
const prev=document.activeElement,close=()=>{removeEventListener('resize',fit);removeEventListener('keydown',key);o.remove();document.documentElement.classList.remove('lb-on');if(prev&&prev.focus)prev.focus()},
go=d=>{const i=k+d;if(i>=0&&i<list.length)show(i)},
key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)};
o.addEventListener('click',e=>{if(e.target.closest('.lbn,.lbf,.lbx'))return;close()});
o.querySelector('.lbx').onclick=close;P.onclick=()=>go(-1);N.onclick=()=>go(1);
addEventListener('resize',fit);addEventListener('keydown',key);
document.body.appendChild(o);document.documentElement.classList.add('lb-on');show(k);o.querySelector('.lbx').focus()}

/* hidden dots button (Discover): offline copy of the whole site as .zip, built in the browser from this site's own files */
(()=>{const b=document.getElementById('offl');if(!b)return;if(location.protocol==='file:'){b.parentNode.hidden=true;return}
const PAGES=['index.html','docs.html','support.html','discover.html','issues-4b7e2d.html'];
const st=document.getElementById('offs'),say=t=>{if(st)st.textContent=t};let busy=false;
const local=u=>u&&!/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u),clean=u=>u.split('#')[0].split('?')[0];
const has=async u=>{try{const r=await fetch(u,{method:'HEAD',cache:'no-store'});return r.ok}catch(e){return false}};
const get=async u=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error(u);return r.arrayBuffer()};
const txt=async u=>{const r=await fetch(u,{cache:'no-store'});return r.ok?r.text():''};
const RX=/assets\/[A-Za-z0-9_.\-\/]+\.(?:jpe?g|png|gif|webp|svg|mp4|webm|txt|pdf|otf|ttf|woff2?|ico)/g;
b.addEventListener('click',async()=>{if(busy)return;busy=true;b.classList.add('busy');
try{say('Preparing…');
if(!window.JSZip)await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='assets/vendor/jszip.min.js';sc.onload=ok;sc.onerror=()=>no(new Error('zip library'));document.head.appendChild(sc)});
const need=new Set(),pages=[],code=new Map();let nv=0,ni=0,skipV=[];
const add=u=>{if(local(u)){const c=clean(u);if(c&&!/\.html?$/i.test(c))need.add(c)}};
for(const pg of PAGES){say('Reading '+pg+'…');const t=await txt(pg);if(!t)continue;
const doc=new DOMParser().parseFromString(t,'text/html');
doc.querySelectorAll('[src],link[href],a[href]').forEach(el=>{const a=el.hasAttribute('src')?'src':'href',u=el.getAttribute(a);if(local(u)&&!/\.html?$/i.test(clean(u))){el.setAttribute(a,clean(u));need.add(clean(u))}});
(t.match(RX)||[]).forEach(u=>need.add(u));
for(const a of doc.querySelectorAll('.vid[data-lb]')){const sl=a.dataset.slug,vp='assets/discover/videos/'+sl+'.mp4',pp='assets/discover/posters/'+sl+'.jpg';
if(sl&&await has(vp)){a.setAttribute('data-video',vp);need.add(vp);nv++;if(await has(pp)){const im=a.querySelector('img');if(im)im.setAttribute('src',pp);need.add(pp)}}else skipV.push(a.dataset.title||sl)}
for(const a of doc.querySelectorAll('.pic[data-v]')){let any=false;for(const at of ['data-v','data-h']){if(await has(a.getAttribute(at))){need.add(a.getAttribute(at));any=true}}if(any)ni++}
const btn=doc.getElementById('offl');if(btn&&btn.parentNode)btn.parentNode.remove();
doc.documentElement.setAttribute('data-offline','1');pages.push([pg,'<!doctype html>\n'+doc.documentElement.outerHTML])}
for(const f of ['style.css','main.js']){const c=await txt(f);code.set(f,c);(c.match(RX)||[]).forEach(u=>need.add(u));[...c.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].forEach(m=>add(m[1]))}
need.add('favicon.ico');
const zip=new JSZip(),list=[...need];let done=0;
for(const u of list){try{const buf=await get(u);zip.file(u,buf,{compression:/\.(mp4|webm|jpe?g|png|woff2?|otf|ttf|gif|webp|ico)$/i.test(u)?'STORE':'DEFLATE'})}catch(e){}done++;if(done%10===0||done===list.length)say('Collecting files '+done+' / '+list.length)}
for(const [n,h] of pages)zip.file(n,h);
for(const [n,c] of code)zip.file(n,c);
zip.file('README.txt','VMax, offline copy of the whole site\n\nOpen index.html in a browser. No internet is needed for the pages, images, prompts and the videos packaged here.\nPages: '+pages.map(p=>p[0]).join(', ')+'.\nVideos packaged: '+nv+'. Image versions packaged: '+ni+'.\n'+(skipV.length?'Videos not packaged (they play from Google Drive when online): '+skipV.join(', ')+'.\n':'')+'Videos in Early Production, and the Sign in link, need internet.\nCreated '+new Date().toISOString().slice(0,10)+'.\n');
say('Building zip…');
const blob=await zip.generateAsync({type:'blob',streamFiles:true},m=>say('Building zip '+Math.round(m.percent)+'%'));
const url=URL.createObjectURL(blob),dl=document.createElement('a');dl.href=url;dl.download='vmax-offline.zip';document.body.appendChild(dl);dl.click();dl.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
say('Downloaded '+(blob.size/1048576).toFixed(1)+' MB · '+pages.length+' pages, '+list.length+' files · '+nv+' videos, '+ni+' images'+(skipV.length?' · '+skipV.length+' videos stay online':''))
}catch(e){say('Could not build the zip: '+e.message)}
finally{busy=false;b.classList.remove('busy')}})})();

/* full-screen toggle (nav) */
(()=>{const b=document.getElementById('fs'),d=document,de=d.documentElement;if(!b)return;
const can=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled);if(!can){b.hidden=true;return}
const IN='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
OUT='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const on=()=>!!(d.fullscreenElement||d.webkitFullscreenElement),sync=()=>{const o=on();b.innerHTML=o?OUT:IN;b.setAttribute('aria-label',o?'Exit full screen':'Enter full screen');b.title=o?'Exit full screen':'Full screen'};sync();
b.addEventListener('click',()=>{if(on()){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const r=de.requestFullscreen||de.webkitRequestFullscreen;if(r){const p=r.call(de);if(p&&p.catch)p.catch(()=>{})}}});
d.addEventListener('fullscreenchange',sync);d.addEventListener('webkitfullscreenchange',sync)})();
