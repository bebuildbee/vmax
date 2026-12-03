const LOGIN='https://vmaxads.com/';
const I='<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#ffaf03"/><circle cx="20" cy="20" r="11" fill="none" stroke="#023047" stroke-width="3.5"/><path d="M14.5 16.5l5.5 8.5 5.5-8.5" fill="none" stroke="#023047" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const L=[['index.html','What is VMax','home'],['docs.html','Documentation','docs'],['support.html','Support','support'],['discover.html','Discover','discover']];
const p=document.body.dataset.page,n=document.getElementById('nav');
n.innerHTML=`<a class="logo" href="index.html">${I}<b>VMax</b></a><ul>${L.map(l=>`<li><a href="${l[0]}"${l[2]==p?' aria-current="page"':''}>${l[1]}</a></li>`).join('')}</ul><a class="btn" href="${LOGIN}">Sign in</a><button class="fs" id="fs" type="button" aria-label="Enter full screen" title="Full screen"></button>`;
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
/* video counts */
const cnt=(el,n)=>{el.textContent=n?n+(n>1?' videos':' video'):'Coming soon'};
document.querySelectorAll('.gt small').forEach(sm=>{const b=document.getElementById(sm.closest('.gt').getAttribute('aria-controls'));cnt(sm,b?b.querySelectorAll('.vid').length:0)});
document.querySelectorAll('.sh small').forEach(sm=>cnt(sm,sm.closest('.sub').querySelectorAll('.vid').length));
/* full-screen lightbox over a blurred page, with previous / next in page order */
function openLB(v){const list=[...document.querySelectorAll('.vid[data-lb]')];let k=list.indexOf(v);
const o=document.createElement('div');o.className='lb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
o.innerHTML='<button class="lbx" type="button" aria-label="Close">&times;</button><button class="lbn lbp" type="button" aria-label="Previous video">&#8249;</button><div class="lbf"><iframe allow="autoplay" allowfullscreen></iframe></div><button class="lbn lbq" type="button" aria-label="Next video">&#8250;</button><div class="lbc" aria-live="polite"></div>';
const f=o.querySelector('.lbf'),fr=o.querySelector('iframe'),P=o.querySelector('.lbp'),N=o.querySelector('.lbq'),C=o.querySelector('.lbc');let r=9/16;
const fit=()=>{const w=Math.min(innerWidth*.86,innerHeight*.92*r);f.style.width=w+'px';f.style.height=(w/r)+'px'};
const show=i=>{k=i;const e=list[k],im=e.querySelector('img');r=im&&im.naturalWidth?im.naturalWidth/im.naturalHeight:9/16;
fr.title=e.dataset.title||'VMax video';o.setAttribute('aria-label',fr.title);fr.src='https://drive.google.com/file/d/'+e.dataset.drive+'/preview';
P.disabled=k===0;N.disabled=k===list.length-1;C.textContent=fr.title+'  ·  '+(k+1)+' / '+list.length;fit()};
const prev=document.activeElement,close=()=>{removeEventListener('resize',fit);removeEventListener('keydown',key);o.remove();document.documentElement.classList.remove('lb-on');if(prev&&prev.focus)prev.focus()},
go=d=>{const i=k+d;if(i>=0&&i<list.length)show(i)},
key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)};
o.addEventListener('click',e=>{if(e.target.closest('.lbn,.lbf,.lbx'))return;close()});
o.querySelector('.lbx').onclick=close;P.onclick=()=>go(-1);N.onclick=()=>go(1);
addEventListener('resize',fit);addEventListener('keydown',key);
document.body.appendChild(o);document.documentElement.classList.add('lb-on');show(k);o.querySelector('.lbx').focus()}

/* full-screen toggle (nav) */
(()=>{const b=document.getElementById('fs'),d=document,de=d.documentElement;if(!b)return;
const can=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled);if(!can){b.hidden=true;return}
const IN='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
OUT='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const on=()=>!!(d.fullscreenElement||d.webkitFullscreenElement),sync=()=>{const o=on();b.innerHTML=o?OUT:IN;b.setAttribute('aria-label',o?'Exit full screen':'Enter full screen');b.title=o?'Exit full screen':'Full screen'};sync();
b.addEventListener('click',()=>{if(on()){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const r=de.requestFullscreen||de.webkitRequestFullscreen;if(r){const p=r.call(de);if(p&&p.catch)p.catch(()=>{})}}});
d.addEventListener('fullscreenchange',sync);d.addEventListener('webkitfullscreenchange',sync)})();
