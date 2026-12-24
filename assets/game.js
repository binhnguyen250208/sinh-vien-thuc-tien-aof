/* Game "Hứng quà Giáng sinh". Chỉ tải khi mở trang #tro-choi. Vẽ bằng canvas, không dùng thư viện ngoài.
   app.js gọi SVGame.mount(khung, {robot, onEnd}); điểm và bảng xếp hạng do app.js lo. */
(()=>{
const TIME=45,LIVES=3,MAXS=9999;
/* p: điểm, w: tỉ lệ xuất hiện */
const KIND={gift:{p:10,w:46},book:{p:20,w:20},star:{p:50,w:5},tea:{p:5,w:7},dl:{p:0,w:22}};
const G='#0f7a3d',GD='#0b5e2f',R='#c8323c',Y='#f5b81c',INK='#17231c';
const draw={
 gift(c,s){c.fillStyle=this.v?R:G;c.beginPath();c.roundRect(-s,-s*.62,s*2,s*1.62,s*.18);c.fill();c.fillStyle='#fff';c.fillRect(-s*.17,-s*.62,s*.34,s*1.62);c.fillRect(-s,-s*.1,s*2,s*.24);
  c.strokeStyle=Y;c.lineWidth=s*.2;c.beginPath();c.ellipse(-s*.36,-s*.86,s*.34,s*.2,.5,0,7);c.ellipse(s*.36,-s*.86,s*.34,s*.2,-.5,0,7);c.stroke()},
 book(c,s){c.fillStyle='#fff';c.strokeStyle=GD;c.lineWidth=s*.14;c.beginPath();c.roundRect(-s*.8,-s,s*1.6,s*2,s*.16);c.fill();c.stroke();c.fillStyle=GD;c.fillRect(-s*.8,-s,s*.26,s*2);c.fillStyle=R;c.font=`800 ${s*.95}px "Be Vietnam Pro",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('A+',s*.14,s*.06)},
 star(c,s){c.fillStyle=Y;c.strokeStyle='#b97f00';c.lineWidth=s*.1;c.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.5:s*1.12,a=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke()},
 tea(c,s){c.strokeStyle=INK;c.lineWidth=s*.16;c.beginPath();c.moveTo(s*.1,-s*.8);c.lineTo(s*.42,-s*1.4);c.stroke();c.fillStyle='#e9c79b';c.strokeStyle='#8a5a2b';c.lineWidth=s*.12;c.beginPath();c.moveTo(-s*.7,-s*.8);c.lineTo(s*.7,-s*.8);c.lineTo(s*.48,s);c.lineTo(-s*.48,s);c.closePath();c.fill();c.stroke();c.fillStyle='#4a2c12';[[-.24,.7],[.08,.76],[.32,.62],[-.08,.46],[.2,.36]].forEach(([x,y])=>{c.beginPath();c.arc(x*s,y*s,s*.13,0,7);c.fill()})},
 dl(c,s){c.fillStyle='#fff';c.strokeStyle=R;c.lineWidth=s*.14;c.beginPath();c.roundRect(-s*1.3,-s*.75,s*2.6,s*1.5,s*.2);c.fill();c.stroke();c.fillStyle=R;c.font=`800 ${s*.5}px "Be Vietnam Pro",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('DEADLINE',0,s*.05)}
};
const pick=(t)=>{let sum=0;const e=Object.entries(KIND).map(([k,v])=>{const w=k==='dl'?v.w*(.75+t*.8):v.w;sum+=w;return[k,w]});let r=Math.random()*sum;for(const[k,w]of e){if((r-=w)<0)return k}return 'gift'};
const mount=(box,o)=>{
 box.innerHTML=`<div class="gm"><div class="gmh"><span>Điểm <b data-g="s">0</b></span><span data-g="c" class="gmc"></span><span>Tim <b data-g="l" aria-label="3"></b></span><span>Còn <b data-g="t">${TIME}</b> giây</span></div>
  <div class="gmw"><canvas tabindex="0" aria-label="Khung trò chơi. Dùng phím mũi tên trái, phải hoặc kéo để di chuyển robot."></canvas><div class="gmo" data-g="o"></div></div>
  <div class="gmf"><button type="button" class="btn sm" data-g="p" disabled>Tạm dừng</button><button type="button" class="btn sm" data-g="m" aria-pressed="false">Bật âm thanh</button></div><p class="sr-only" role="status" data-g="r"></p></div>`;
 const $=k=>box.querySelector(`[data-g="${k}"]`),cv=box.querySelector('canvas'),c=cv.getContext('2d'),ov=$('o');
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o.robot);
 const S={on:false,pause:false,W:0,H:0,x:0,tx:0,key:0,items:[],fx:[],flakes:[],score:0,combo:0,best:0,lives:LIVES,t:TIME,next:0,last:0,hit:0};
 let ac=null,snd=false,raf=0;
 const beep=(f,d,ty)=>{if(!snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const a=ac.createOscillator(),g=ac.createGain();a.type=ty||'sine';a.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);a.connect(g).connect(ac.destination);a.start();a.stop(ac.currentTime+d)}catch(e){}};
 const mul=()=>Math.min(3,1+Math.floor(S.combo/6));
 const hud=()=>{$('s').textContent=S.score;$('t').textContent=Math.max(0,Math.ceil(S.t));$('l').textContent='♥'.repeat(S.lives)+'♡'.repeat(LIVES-S.lives);$('l').setAttribute('aria-label',S.lives);$('c').textContent=mul()>1?`x${mul()} điểm`:''};
 const size=()=>{const w=cv.parentElement.clientWidth;if(!w)return;const h=Math.round(Math.max(380,Math.min(500,innerHeight-230,w*1.15))),d=Math.min(2,devicePixelRatio||1),k=S.W?w/S.W:1;S.W=w;S.H=h;S.x=S.x?S.x*k:w/2;S.tx=S.x;S.items.forEach(i=>i.x*=k);cv.width=w*d;cv.height=h*d;cv.style.height=h+'px';c.setTransform(d,0,0,d,0,0);
  S.flakes=Array.from({length:26},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.4,v:14+Math.random()*22}));paint()};
 const tree=(x,y,s)=>{c.fillStyle='#d5e9dc';for(let i=0;i<3;i++){c.beginPath();c.moveTo(x,y-s*(2.3-i*.55));c.lineTo(x+s*(.45+i*.2),y-s*(1.45-i*.55));c.lineTo(x-s*(.45+i*.2),y-s*(1.45-i*.55));c.fill()}c.fillStyle='#c9b8a4';c.fillRect(x-s*.09,y-s*.36,s*.18,s*.36)};
 const paint=()=>{const{W,H}=S;c.fillStyle='#fff';c.fillRect(0,0,W,H);
  tree(W*.1,H-26,38);tree(W*.23,H-20,26);tree(W*.88,H-26,42);tree(W*.75,H-20,24);
  c.fillStyle='#eaf1f7';c.beginPath();c.moveTo(0,H);c.lineTo(0,H-30);c.quadraticCurveTo(W*.25,H-52,W*.5,H-30);c.quadraticCurveTo(W*.78,H-10,W,H-34);c.lineTo(W,H);c.fill();
  c.fillStyle='#cfdfea';S.flakes.forEach(f=>{c.beginPath();c.arc(f.x,f.y,f.r,0,7);c.fill()});
  S.items.forEach(i=>{c.save();c.translate(i.x,i.y);c.rotate(Math.sin(i.y/46+i.a)*.14);draw[i.k].call(i,c,i.s);c.restore()});
  const rw=78,rh=rw*124/120,y=H-rh-4;c.save();if(S.hit>0)c.globalAlpha=.45+.55*Math.abs(Math.sin(S.hit*18));if(img.complete&&img.naturalWidth)c.drawImage(img,S.x-rw/2,y,rw,rh);
  c.restore();
  c.strokeStyle='#8a5a2b';c.lineWidth=3;c.fillStyle='#f3dfc4';c.beginPath();c.moveTo(S.x-36,H-34);c.lineTo(S.x+36,H-34);c.lineTo(S.x+27,H-8);c.lineTo(S.x-27,H-8);c.closePath();c.fill();c.stroke();
  c.textAlign='center';c.textBaseline='middle';S.fx.forEach(f=>{c.globalAlpha=Math.max(0,f.l);c.fillStyle=f.c;c.font='800 18px "Be Vietnam Pro",sans-serif';c.fillText(f.t,f.x,f.y);c.globalAlpha=1})};
 const spawn=()=>{const t=1-S.t/TIME,k=pick(Math.max(0,Math.min(1,t))),s=k==='dl'?21:17;S.items.push({k,s,v:0+(Math.random()<.5),a:Math.random()*6,x:32+Math.random()*(S.W-64),y:-24,sp:S.H*(.3+t*.24+Math.random()*.1)})};
 const say=(t,x,c)=>S.fx.push({t,x,y:S.H-96,l:1,c});
 const take=i=>{const k=i.k;if(k==='dl'){S.lives--;S.combo=0;S.hit=.7;say('Trễ deadline! −1 tim',i.x,R);beep(150,.3,'square');if(S.lives<=0)end();return}
  S.combo++;S.best=Math.max(S.best,S.combo);const p=KIND[k].p*mul();S.score=Math.min(MAXS,S.score+p);if(k==='tea'){S.t=Math.min(TIME,S.t+3);say('+3 giây',i.x,'#8a5a2b')}else say('+'+p,i.x,k==='star'?'#9a6a00':G);beep(k==='star'?880:k==='book'?660:520,.14)};
 const step=now=>{if(!cv.isConnected){stop();return}if(!S.on||S.pause)return;const dt=Math.min(.05,(now-S.last)/1000||0);S.last=now;S.t-=dt;S.hit=Math.max(0,S.hit-dt);
  if(S.key){S.tx+=S.key*S.W*.95*dt}S.tx=Math.max(34,Math.min(S.W-34,S.tx));S.x+=(S.tx-S.x)*Math.min(1,dt*18);
  S.next-=dt;if(S.next<=0){spawn();S.next=.62-.27*(1-S.t/TIME)}
  S.flakes.forEach(f=>{f.y+=f.v*dt;if(f.y>S.H){f.y=-4;f.x=Math.random()*S.W}});S.fx.forEach(f=>{f.l-=dt*1.2;f.y-=38*dt});S.fx=S.fx.filter(f=>f.l>0);
  const top=S.H-40;for(let n=S.items.length-1;n>=0;n--){const i=S.items[n];i.y+=i.sp*dt;if(i.y>top-10&&i.y<top+26&&Math.abs(i.x-S.x)<(i.k==='dl'?40:48)){S.items.splice(n,1);take(i);if(!S.on)return}else if(i.y>S.H+30){S.items.splice(n,1);if(i.k==='gift'||i.k==='book')S.combo=0}}
  hud();paint();if(S.t<=0){end();return}raf=requestAnimationFrame(step)};
 const start=()=>{Object.assign(S,{on:true,pause:false,items:[],fx:[],score:0,combo:0,best:0,lives:LIVES,t:TIME,next:.2,hit:0,key:0,last:performance.now()});ov.hidden=true;box.dataset.playing='1';$('p').disabled=false;$('p').textContent='Tạm dừng';hud();cv.focus({preventScroll:true});const r=cv.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({block:'center'});raf=requestAnimationFrame(step)};
 const stop=()=>{S.on=false;cancelAnimationFrame(raf);delete box.dataset.playing;removeEventListener('resize',size);removeEventListener('keyup',ku);document.removeEventListener('visibilitychange',vis);if(ac)try{ac.close()}catch(e){}};
 const end=()=>{S.on=false;cancelAnimationFrame(raf);delete box.dataset.playing;$('p').disabled=true;hud();paint();$('r').textContent=`Hết lượt. Bạn được ${S.score} điểm.`;beep(392,.4);o.onEnd({score:S.score,combo:S.best,lives:S.lives,overlay:ov,start,add:n=>{S.score=Math.min(MAXS,S.score+n);hud();return S.score}})};
 const pause=v=>{if(!S.on||S.pause===v)return;S.pause=v;$('p').textContent=v?'Chơi tiếp':'Tạm dừng';if(!v){S.last=performance.now();raf=requestAnimationFrame(step);cv.focus({preventScroll:true})}else cancelAnimationFrame(raf)};
 const vis=()=>{if(document.hidden)pause(true)},ku=e=>{if(/^(Arrow(Left|Right)|[adAD])$/.test(e.key))S.key=0};
 const move=e=>{if(!S.on||S.pause)return;S.tx=e.clientX-cv.getBoundingClientRect().left};
 cv.addEventListener('pointerdown',e=>{if(S.on){move(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}}});cv.addEventListener('pointermove',move);
 cv.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A'){S.key=-1;e.preventDefault()}else if(k==='ArrowRight'||k==='d'||k==='D'){S.key=1;e.preventDefault()}else if(k==='p'||k==='P'||k==='Escape')pause(!S.pause)});
 cv.addEventListener('blur',()=>{S.key=0});
 $('p').addEventListener('click',()=>pause(!S.pause));
 $('m').addEventListener('click',e=>{snd=!snd;e.currentTarget.setAttribute('aria-pressed',String(snd));e.currentTarget.textContent=snd?'Tắt âm thanh':'Bật âm thanh';beep(660,.12)});
 addEventListener('resize',size);addEventListener('keyup',ku);document.addEventListener('visibilitychange',vis);
 img.onload=paint;size();hud();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!S.on)paint()});
 return{overlay:ov,start,stop,icon:(k,s)=>{const e=document.createElement('canvas'),d=2;e.width=e.height=s*d;const x=e.getContext('2d');x.scale(d,d);x.translate(s/2,s/2+(k==='gift'?2:0));draw[k].call({v:0},x,k==='dl'?s*.34:s*.32);e.style.width=e.style.height=s+'px';e.setAttribute('aria-hidden','true');return e}}};
window.SVGame={mount};
})();
