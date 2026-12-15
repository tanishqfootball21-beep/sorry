const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EM=['🥺','😭','💐','🍫','🙏','💗','🥹','🌸','✨','🥰'],C=CONFIG,P=C.pages;
function lily(c='',vb='0 0 200 340'){let p='',s='';for(let i=0;i<6;i++){p+=`<g class="p" style="--r:${i*60}deg"><path d="M100 100C85 80 86 40 100 20C114 40 115 80 100 100Z" fill="url(#pg)" stroke="#E58AA5" stroke-width=".6"/><path d="M100 96V34" stroke="#E58AA5" stroke-width=".7" fill="none"/><circle cx="96" cy="66" r="1.6" fill="#C0506B"/><circle cx="104" cy="54" r="1.6" fill="#C0506B"/></g>`;const a=(i*60+30)*Math.PI/180,x=100+34*Math.sin(a),y=100-34*Math.cos(a);s+=`<line x1="100" y1="100" x2="${x}" y2="${y}" stroke="#E7A9B8" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="#D99A2B" transform="rotate(${i*60+30} ${x} ${y})"/>`}
return `<svg class="lily ${c}" viewBox="${vb}" aria-hidden="true"><path d="M100 100C97 190 103 270 100 340" stroke="#6E9A68" stroke-width="5" fill="none"/><path d="M100 250C58 240 40 268 36 292C72 292 96 276 100 250Z" fill="#6E9A68"/><path d="M100 230C140 222 158 246 162 268C128 268 104 254 100 230Z" fill="#7BA874"/>${c.includes('ring')?'<circle class="ring" cx="100" cy="100" r="92"/>':''}${p}<g class="st">${s}</g></svg>`}
const corner=()=>`<span class="cl2 l">${lily('','10 10 180 180')}</span><span class="cl2 r">${lily('','10 10 180 180')}</span>`;
const show=id=>{document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==id));document.body.dataset.s=id};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t.k);t.k=setTimeout(()=>t.classList.remove('show'),1800)};
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const vib=n=>navigator.vibrate&&navigator.vibrate(n);
$('#ll').innerHTML=[1,2,3,4,5].map(()=>lily()).join('');

/* cover */
$('#cover').innerHTML=`<p class="cl">${C.coverLine}</p><h1>${C.friendName},<br>I owe you<br>something.</h1><p class="sub">Made only for you. Tap the lily to open it.</p><button id="bigL" aria-label="Open the card">${lily('closed ring')}</button><button class="open" id="openB">Open</button>`;
let opened=0;
function openCard(){if(opened)return;opened=1;vib(25);$('#bigL .lily').classList.remove('closed');$('#bigL .ring').style.display='none';setTimeout(()=>{idx=0;show('page');page('in')},reduce?0:1500);startMusic()}
$('#bigL').onclick=$('#openB').onclick=openCard;

/* letter pages */
let idx=0,busy=0,timer;
function page(dir){const p=P[idx],last=idx==P.length-1;
let firstWord=true;
const words=p.text.split(/(\s+)/).map(part=>{
if(!part)return'';
if(/^\s+$/.test(part))return part.replace(/\r?\n/g,'<br>').replace(/[ \t\r\f]+/g,' ');
const w=part.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
if(firstWord){firstWord=false;return`<span class="w"><b class="cap">${w[0]}</b>${w.slice(1)}</span>`}
return`<span class="w">${w}</span>`;
}).join('');
$('#page').innerHTML=`<div class="card ${dir||''}" id="card">${corner()}<div class="dots">${P.map((_,i)=>`<i class="${i==idx?'on':''}"></i>`).join('')}</div><div class="scroll"><div class="pg">page ${idx+1}</div><h2>${p.heading}</h2><div class="div">◆</div><p class="hw">${words}</p>${p.signoff?`<p class="sign">${p.signoff} ${C.yourName}</p>`:''}</div><div class="nav">${idx?'<button class="btn ghost" id="back" aria-label="Back">←</button>':''}<button class="btn" id="next">${p.btn||'Next'}</button></div></div>`;
$('#next').onclick=()=>last?toForgive():go(idx+1);if(idx)$('#back').onclick=()=>go(idx-1);reveal()}
function reveal(){clearInterval(timer);const ws=[...document.querySelectorAll('#card .w')],sg=$('#card .sign');let i=0;
const done=()=>{clearInterval(timer);ws.forEach(w=>w.classList.add('s'));sg&&sg.classList.add('s')};
if(reduce||!ws.length)return done();
const pace=Math.max(8,Math.min(55,1800/ws.length));
timer=setInterval(()=>{ws[i++].classList.add('s');if(i>=ws.length){clearInterval(timer);sg&&sg.classList.add('s')}},pace);
$('#card').onclick=e=>{if(!e.target.closest('button'))done()}}
function go(n){if(busy||n<0)return;busy=1;$('#card').classList.add(n>idx?'outL':'outR');setTimeout(()=>{const d=n>idx?'inR':'inL';idx=n;page(d);busy=0},reduce?0:260)}
let tx,ty;addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(document.body.dataset.s!='page')return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>70&&Math.abs(dy)<50){if(dx<0)idx==P.length-1?toForgive():go(idx+1);else go(idx-1)}},{passive:true});

/* forgive */
let lvl=0;
function toForgive(){show('forgive');const f=C.forgive;lvl=0;
$('#forgive').innerHTML=`<div class="card in" id="fc">${corner()}<div class="scroll"><div class="pg">last page</div><h2>${f.heading}</h2><p class="note">Say yes, or let me keep begging. I will keep trying.</p><button class="btn" id="yes">Yes, I forgive you 💗</button><div id="lv">begging level 0 of 10</div><button class="btn sec" id="beg" style="width:100%">Pretty please 🥺</button><div class="chat" id="chat"></div><button id="noBtn" disabled>No (not available)</button></div></div>`;
$('#yes').onclick=thanks;
$('#beg').onclick=()=>{if(lvl<10)lvl++;const pl=f.pleas[Math.min(lvl,f.pleas.length)-1],b=document.createElement('div');b.className='bub';b.textContent=pl;const ch=$('#chat');ch.appendChild(b);ch.scrollTop=1e5;$('#lv').textContent=`begging level ${lvl} of 10`;$('#yes').style.setProperty('--g',lvl);const r=$('#beg').getBoundingClientRect();emo(lvl*2+3,r.left+r.width/2,r.top,-1);shake($('#fc'));vib(lvl*8)};
}
function toNo(){show('no');$('#no').innerHTML=`<div class="card in">${corner()}<div class="scroll"><h2>${C.noReply.heading}</h2><div class="div">◆</div><p class="hw s" style="background:none"><span class="w s">${C.noReply.text}</span></p></div><div class="nav"><button class="btn ghost" id="nb" aria-label="Back">←</button><button class="btn" id="ny">Actually… yes 💗</button></div></div>`;$('#ny').onclick=thanks;$('#nb').onclick=toForgive}

/* emoji + thanks */
function emo(n,x0,y0,dir){if(reduce)return;const cap=60-document.querySelectorAll('.emo').length;for(let i=0;i<Math.min(n,cap);i++){const e=document.createElement('div');e.className='emo';e.textContent=EM[R(0,EM.length)|0];e.style.cssText=`--x:${x0+R(-60,60)}px;--y:${y0}px;--s:${R(22,42)}px;--dx:${R(-90,90)}px;--dy:${dir*R(innerHeight*.3,innerHeight*.75)}px;--d:${R(1.8,3.2)}s;--rot:${R(-40,40)}deg`;document.body.appendChild(e);e.onanimationend=()=>e.remove()}}
function thanks(){show('thanks');vib([40,60,80]);const t=C.thankYou;$('#thanks').innerHTML=`<h1>${t.heading}</h1><p>${t.line}</p>`;
document.querySelectorAll('#ll .lily').forEach((l,i)=>{l.classList.add('closed');l.style.setProperty('--dl',i*.3+'s');setTimeout(()=>l.classList.remove('closed'),150)});
petalsOn=1;emo(30,innerWidth/2,innerHeight*.75,-1);setInterval(()=>emo(2,R(0,innerWidth),-30,1),700)}

/* fireflies + petals */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,ff=[],pt=[],petalsOn=0,raf;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
for(let i=0;i<26;i++)ff.push({x:R(0,W),y:R(0,H),r:R(1,2.6),a:R(0,6.3),s:R(.15,.45)});
function frame(){cx.clearRect(0,0,W,H);
for(const f of ff){f.a+=.012;f.x+=Math.sin(f.a)*.25;f.y-=f.s*.3;if(f.y<-5){f.y=H+5;f.x=R(0,W)}cx.shadowColor='#FFE9A8';cx.shadowBlur=10;cx.fillStyle=`rgba(255,233,168,${.35+.45*Math.sin(f.a*3)})`;cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill()}
cx.shadowBlur=0;
if(petalsOn&&pt.length<60&&Math.random()<.3)pt.push({x:R(0,W),y:-12,r:R(5,9),a:R(0,6),v:R(.8,1.8),w:R(0,6)});
pt=pt.filter(p=>p.y<H+20);
for(const p of pt){p.y+=p.v;p.x+=Math.sin(p.y/40+p.w)*.8;p.a+=.03;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle='rgba(244,169,192,.85)';cx.beginPath();cx.ellipse(0,0,p.r,p.r*.55,0,0,7);cx.fill();cx.restore()}
raf=requestAnimationFrame(frame)}
if(!reduce){frame();document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden)frame()})}

/* optional music */
let music;function startMusic(){if(!C.music||music)return;music=new Audio(C.music);music.loop=true;music.volume=.5;music.play().catch(error=>console.error('Background music could not be played:',error))}
