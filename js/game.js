const $=id=>document.getElementById(id),R=Math.random;
const cv=$('cv'),cx=cv.getContext('2d'),ui=$('ui'),W=1240,H=720,GY=655,KX=1030,FT=4800,IV=1150,X0=170,H0=52;
cv.width=W;cv.height=H;
let S={};
const fit=()=>$('wrap').style.fontSize=$('wrap').clientWidth/60+'px';addEventListener('resize',fit);fit();
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const lum=c=>{const[a,b,d]=hex(c);return .299*a+.587*b+.114*d};
const txt=c=>lum(c)>150?'#111':'#fff';
const dist=(a,b)=>{const x=hex(a),y=hex(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
const bd=(t,s=2.4)=>`<span class="bd" data-c="${t.code}" style="--a:${t.c1};--b:${t.c2};font-size:${s}em"></span>`;
const show=(h,c)=>{ui.className=c;ui.innerHTML=h;ui.style.display='flex'};
const rec=(a,b,x,y)=>[[a,x,y],[b,y,x]].forEach(([t,f,c])=>{t.g++;t.gf+=f;t.ga+=c;f>c?(t.w++,t.p+=3):f==c?(t.d++,t.p++):t.l++});
const srt=()=>[...S.T].sort((a,b)=>b.p-a.p||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.name.localeCompare(b.name));
const cols=(h,a)=>{let c=a.c1;if(dist(h.c1,c)<120)c=a.c2;if(dist(h.c1,c)<120)c='#111111';return[h.c1,c]};

function menu(){S={cf:false};$('cf').style.display='none';
 show(`<h1>Liga striel</h1><p>Vyber súťaž</p>${Object.keys(COMPS).map(k=>`<button onclick="pick('${k}')">${COMPS[k].name} ${COMPS[k].season}</button>`).join('')}`,'dark')}
function pick(k){const C=COMPS[k];S={k,C,T:C.teams.map((a,i)=>({id:i,name:a[0],code:a[1],c1:a[2],c2:a[3],r:a[4],p:0,g:0,w:0,d:0,l:0,gf:0,ga:0}))};
 show(`<h2>Vyber svoj tím</h2><div class="grid">${S.T.map(t=>`<button onclick="start(${t.id})">${bd(t,1.6)}${t.name}</button>`).join('')}</div>`,'dark')}
function start(i){S.me=S.T[i];const ids=S.T.map(t=>t.id).sort(()=>R()-.5),n=ids.length,rs=[];
 for(let r=0;r<n-1;r++){const m=[];for(let j=0;j<n/2;j++){const a=ids[j],b=ids[n-1-j];m.push(r%2?[b,a]:[a,b])}rs.push(m);ids.splice(1,0,ids.pop())}
 S.rounds=rs.concat(rs.map(m=>m.map(([a,b])=>[b,a])));S.rd=0;S.scores=[];round()}
function round(){const f=S.rounds[S.rd].find(x=>x.includes(S.me.id)),h=S.T[f[0]],a=S.T[f[1]];
 show(bar(h,a,0,0,`Kolo ${S.rd+1} - Výkop`),'dark');setTimeout(()=>play(h,a),2500)}
const bar=(h,a,x,y,l,st)=>`<div class="bw"><div class="bar">${bd(h,3.4)}<div class="bl" style="background:${h.c1};color:${txt(h.c1)}">${h.name}${st?`<small>${st[0].m.join(' ')}</small>`:''}</div><div class="sc">${x}-${y}</div><div class="br" style="background:${a.c1};color:${txt(a.c1)}">${a.name}${st?`<small>${st[1].m.join(' ')}</small>`:''}</div>${bd(a,3.4)}</div><div class="lab">${l}</div></div>`;

function genShots(A,B){const o=[];let g=0;const f=(x,y)=>Math.min(1.5,Math.max(.6,x.r/y.r));
 for(let i=0;i<50;i++){const s=R()<A.r**2/(A.r**2+B.r**2)?0:1,at=s?B:A,df=s?A:B;let k;
  if(g<5&&R()<.085*f(at,df)){k='goal';g++}else k=R()<.42?'save':'miss';
  o.push({s,k,num:1+Math.floor(R()*30)})}return o}

function mkBg(h,ad){const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d');
 let g=c.createLinearGradient(0,0,0,330);g.addColorStop(0,'#1a8cff');g.addColorStop(1,'#a8dcff');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.filter='blur(14px)';c.fillStyle='#fff';for(let i=0;i<9;i++){c.beginPath();c.ellipse(120+i*140,110+Math.sin(i*2)*50,110,45,0,0,7);c.fill()}
 c.filter='blur(1.5px)';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(0,215);for(let x=0;x<=W;x+=40){c.lineTo(x,x%80?250:215)}c.stroke();
 c.filter='blur(4px)';c.fillStyle='#20242b';c.fillRect(0,255,W,75);
 c.filter='blur(5px)';c.fillStyle=lum(h.c1)>170?h.c2:h.c1;c.fillRect(0,330,W,315);
 for(let y=335;y<640;y+=10)for(let x=0;x<W;x+=14){c.fillStyle=R()<.5?'rgba(0,0,0,'+R()*.3+')':'rgba(255,255,255,'+R()*.25+')';c.fillRect(x,y,12,8)}
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=8;for(let x=-200;x<W;x+=180){c.beginPath();c.moveTo(x,640);c.lineTo(x+220,340);c.stroke()}
 c.filter='none';c.fillStyle='#fff';c.fillRect(0,640,W,28);c.fillStyle=ad;c.font='bold 18px Arial';c.textBaseline='middle';
 for(let x=10;x<W;x+=260)c.fillText(S.C.name.toUpperCase(),x,654);
 for(let i=0;i<8;i++){c.fillStyle=i%2?'#0d6e2c':'#12852f';c.fillRect(0,668+i*7,W,7)}return o}

function sb(h,a,x,y,el,tot,ad){const X=40,Y=38;cx.font='bold 26px Arial';cx.textBaseline='middle';cx.textAlign='left';
 cx.fillStyle=h.c1;cx.fillRect(X,Y,100,38);cx.fillStyle=txt(h.c1);cx.fillText(h.code,X+12,Y+20);
 cx.fillStyle='#fff';cx.fillRect(X+100,Y,90,38);cx.fillStyle='#111';cx.textAlign='center';cx.fillText(x+' : '+y,X+145,Y+20);
 cx.fillStyle=a.c1;cx.fillRect(X+190,Y,100,38);cx.fillStyle=txt(a.c1);cx.textAlign='left';cx.fillText(a.code,X+202,Y+20);
 const s=Math.min(5400,Math.floor(el/tot*5400)),m=Math.floor(s/60),q=s%60;
 cx.fillStyle=ad;cx.fillRect(X+100,Y+38,90,26);cx.fillStyle='#fff';cx.font='bold 18px Arial';cx.textAlign='center';cx.fillText(String(m).padStart(2,'0')+':'+String(q).padStart(2,'0'),X+145,Y+52)}

function keeper(j,K){const x=KX,b=GY-j;cx.fillStyle='#f2c9a0';cx.fillRect(x-9,b-34,7,34);cx.fillRect(x+2,b-34,7,34);
 cx.fillStyle='#d82b2b';cx.fillRect(x-9,b-8,7,8);cx.fillRect(x+2,b-8,7,8);cx.fillRect(x-10,b-100,20,48);
 cx.fillStyle='#8a1515';cx.fillRect(x-10,b-54,20,22);cx.fillStyle='#f5a85a';cx.beginPath();cx.arc(x,b-112,12,0,7);cx.fill();
 let dx=K.x-x,dy=K.h-92-j,l=Math.hypot(dx,dy);if(l>72){dx*=72/l;dy*=72/l}
 cx.strokeStyle='#d82b2b';cx.lineWidth=8;cx.lineCap='round';cx.beginPath();cx.moveTo(x,b-92);cx.lineTo(x+dx,b-92-dy);cx.stroke();
 cx.fillStyle='#fff';cx.beginPath();cx.arc(x+dx,b-92-dy,5,0,7);cx.fill()}

function play(h,a){ui.style.display='none';const shots=genShots(h,a),col=cols(h,a),ad=S.C.ad,bg=mkBg(h,ad),
 st=[0,1].map(()=>({g:0,on:0,off:0,sv:0,m:[]})),sc=[0,0],K={x:KX+25,h:50},TOT=49*IV+FT+1200,
 pos=(b,p)=>[X0+(b.xT-X0)*p,H0+(b.hT-H0)*p+b.arc*4*p*(1-p)];
 let B=[],t0,last,nx=0,rc=-1e9;
 function f(ts){t0??=ts;last??=ts;const el=ts-t0,dt=Math.min(.05,(ts-last)/1000);last=ts;
  while(nx<50&&el>=nx*IV){const s=shots[nx],r=R(),x={goal:[1100,140+r*18],save:[KX,35+r*85],miss:[1100,210+r*110]}[s.k];
   B.push({...s,t0:nx*IV,xT:x[0],hT:x[1],arc:70+R()*70,x:X0,h:H0,hit:0,col:col[s.s],vx:0,vh:0,g:0,p:0});nx++;rc=el}
  B.forEach(b=>{if(!b.hit){const p=(el-b.t0)/FT;
    if(p>=1){b.hit=1;b.x=b.xT;b.h=b.hT;b.vx=(b.xT-X0)/(FT/1000);b.vh=(b.hT-H0-4*b.arc)/(FT/1000);const o=st[b.s];
     if(b.k=='goal'){o.g++;o.on++;sc[b.s]++;o.m.push(Math.max(1,Math.round(el/TOT*90))+"'");b.vx*=.25;b.vh=-40;b.g=900}
     else if(b.k=='save'){o.on++;st[1-b.s].sv++;b.vx*=-.3;b.vh=260;b.g=1100}else o.off++}
    else{[b.x,b.h]=pos(b,p);b.p=p}}
   else{b.vh-=b.g*dt;b.x+=b.vx*dt;b.h+=b.vh*dt;if(b.h<0){b.h=0;b.vh=-b.vh*.45;b.vx*=.7}if(b.k=='goal'&&b.x>1222){b.x=1222;b.vx=0}}});
  B=B.filter(b=>el-b.t0<FT+3500&&b.x<W+60);
  const tg=B.find(b=>!b.hit&&b.k!='miss'&&b.p>.8),kt=tg?{x:tg.x,h:tg.k=='goal'?Math.min(122,tg.h):tg.h}:{x:KX+25,h:50},
   j=tg?Math.min(8,(tg.p-.8)*60):0,e=Math.min(1,dt*14);K.x+=(kt.x-K.x)*e;K.h+=(kt.h-K.h)*e;
  cx.drawImage(bg,0,0);
  cx.save();cx.translate(115,GY-30);cx.strokeStyle='#222';cx.fillStyle='#222';cx.lineWidth=7;cx.beginPath();cx.moveTo(-40,32);cx.lineTo(0,0);cx.moveTo(30,32);cx.lineTo(0,0);cx.stroke();
  cx.rotate(-.35-Math.max(0,1-(el-rc)/180)*.12);cx.fillRect(-10,-9,75,18);cx.fillStyle='#777';cx.beginPath();cx.arc(0,0,6,0,7);cx.fill();cx.restore();
  keeper(j,K);
  B.forEach(b=>{const y=GY-b.h;let tx,ty;if(b.hit){tx=b.x-b.vx*.04;ty=GY-(b.h-b.vh*.04)}else{const q=pos(b,Math.max(0,b.p-.03));tx=q[0];ty=GY-q[1]}
   cx.globalAlpha=.4;cx.strokeStyle=b.col;cx.lineWidth=14;cx.lineCap='round';cx.beginPath();cx.moveTo(b.x,y);cx.lineTo(tx,ty);cx.stroke();cx.globalAlpha=1;
   cx.fillStyle=b.col;cx.strokeStyle='rgba(0,0,0,.55)';cx.lineWidth=2;cx.beginPath();cx.arc(b.x,y,14,0,7);cx.fill();cx.stroke();
   cx.fillStyle=txt(b.col);cx.font='bold 13px Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(b.num,b.x,y+1)});
  cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1;cx.beginPath();for(let x=1082;x<=1232;x+=10){cx.moveTo(x,GY-175);cx.lineTo(x,GY)}for(let y=GY-175;y<=GY;y+=10){cx.moveTo(1082,y);cx.lineTo(1232,y)}cx.stroke();
  cx.lineWidth=4;cx.beginPath();cx.moveTo(1080,GY-175);cx.lineTo(1234,GY-175);cx.moveTo(1234,GY-175);cx.lineTo(1234,GY);cx.stroke();
  sb(h,a,sc[0],sc[1],el,TOT,ad);
  if(el>TOT)return ft(h,a,sc,st);requestAnimationFrame(f)}
 requestAnimationFrame(f)}

function ft(h,a,sc,st){finishRound(h,a,sc);
 const r=(l,k)=>`<tr><td>${st[0][k]}</td><th>${l}</th><td>${st[1][k]}</td></tr>`;
 show(`${bar(h,a,sc[0],sc[1],'Koniec zápasu',st)}<table class="st">${r('Góly','g')}${r('Strely na bránu','on')}${r('Strely mimo brány','off')}${r('Zachytené strely','sv')}</table><button onclick="results()">Pokračovať</button>`,'dark')}

function finishRound(home,away,score){
 if(S.scores[S.rd]) return;
 const matches=S.rounds[S.rd].map(([a,b])=>{
  if(a===home.id && b===away.id) return [a,b,...score];
  const goals=[0,0];
  for(const shot of genShots(S.T[a],S.T[b])){
   if(shot.k==='goal') goals[shot.s]++;
  }
  return [a,b,...goals];
 });
 for(const [a,b,x,y] of matches) rec(S.T[a],S.T[b],x,y);
 S.scores[S.rd]=matches;
}

function results(){
 const out=S.scores[S.rd];
 show(`<div class="side">KOLO ${S.rd+1}</div><div class="list">${out.map(([a,b,x,y])=>`<div class="row ${a==S.me.id||b==S.me.id?'me':''}"><span>${S.T[a].name}</span>${bd(S.T[a],1.4)}<b>${x} - ${y}</b>${bd(S.T[b],1.4)}<span>${S.T[b].name}</span></div>`).join('')}</div><button onclick="table()">Tabuľka</button>`,'light')}

function table(){const fin=S.rd==S.rounds.length-1;
 show(`<div class="side">${fin?'KONEČNÁ TABUĽKA':'TABUĽKA PO '+(S.rd+1)+'. KOLE'}</div><div class="tbl"><div class="tr h"><span></span><span></span><span></span><span>Z</span><span>V</span><span>R</span><span>P</span><span>Skóre</span><span>GR</span><span>B</span></div>${srt().map((t,i)=>`<div class="tr ${t==S.me?'me':''}"><span>${i+1}</span>${bd(t,1.3)}<span>${t.name}</span><span>${t.g}</span><span>${t.w}</span><span>${t.d}</span><span>${t.l}</span><span>${t.gf}:${t.ga}</span><span>${t.gf-t.ga}</span><span>${t.p}</span></div>`).join('')}</div><div class="round-actions"><button onclick="results()">Výsledky kola</button><button onclick="${fin?'trophy()':'S.rd++;round()'}">${fin?'Odovzdanie pohára':'Ďalšie kolo'}</button></div>`,'light')}

function trophy(){const w=srt()[0];
 show(`<div class="tro"><div class="cup"><svg viewBox="0 0 100 120"><path d="M25 10h50v30c0 20-12 32-25 34-13-2-25-14-25-34z" fill="#f5c518" stroke="#b8860b" stroke-width="3"/><path d="M25 18H8c0 20 8 30 20 34M75 18h17c0 20-8 30-20 34" fill="none" stroke="#f5c518" stroke-width="6"/><rect x="45" y="72" width="10" height="22" fill="#f5c518"/><rect x="28" y="92" width="44" height="14" rx="3" fill="#b8860b"/></svg>${bd(w,5)}</div><h2>${w.name}</h2><p>Víťaz ${S.C.name} ${S.C.season}</p><button onclick="menu()">Nová hra</button></div>`,'dark');
 const c=$('cf'),x=c.getContext('2d');c.width=W;c.height=H;c.style.display='block';S.cf=true;
 const P=Array.from({length:160},()=>({x:R()*W,y:-R()*H,v:2+R()*4,w:6+R()*6,c:`hsl(${R()*360},90%,60%)`,a:R()*6}));
 (function f(){if(!S.cf){c.style.display='none';return}x.clearRect(0,0,W,H);P.forEach(p=>{p.y+=p.v;p.a+=.1;p.x+=Math.sin(p.a);if(p.y>H)p.y=-10;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.w,p.w*.5)});requestAnimationFrame(f)})()}
menu();
