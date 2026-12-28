// Stained glass, drawn in code: panes of coloured glass held by black lead.
const H={w:'#fff0c2',i:'#e6f5ff',c:'#c9f0ea',y:'#ffc928',o:'#f77f1b',r:'#d61f3c',p:'#f685ac',v:'#7a3cb8',b:'#1e62d6',s:'#62c0f5',t:'#0fa39b',g:'#1c9c4c',l:'#9fd43a',e:'#0d5c3b',a:'#cf7a1d',n:'#94501f',m:'#4d2611',d:'#1b2560',k:'#6d1030',h:'#b4acd9',skin:'#f3c08d'};
const LEAD='#15141a';
let B='',T=[],lead=true,uid=0,seed=1;
const rnd=()=>{seed=(seed*16807)%2147483647;return (seed&0xffffff)/0x1000000};
const col=t=>typeof t==='string'?t:T[t];
const probe=document.body.appendChild(document.createElementNS('http://www.w3.org/2000/svg','svg')).appendChild(document.createElementNS('http://www.w3.org/2000/svg','path'));
const line=(d,w)=>`<path d="${d}" fill="none" stroke="${LEAD}" stroke-width="${w}"/>`+(w>=6?`<path d="${d}" fill="none" stroke="#8d8b9a" stroke-width="${w*.17}" opacity=".6"/>`:'');
// voronoi cells inside a box: irregular panes
const cells=(x,y,w,h,pts)=>pts.map((p,i)=>{let q=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];pts.forEach((o,j)=>{if(i===j||!q.length)return;const mx=(p[0]+o[0])/2,my=(p[1]+o[1])/2,nx=o[0]-p[0],ny=o[1]-p[1],f=a=>(a[0]-mx)*nx+(a[1]-my)*ny,out=[];
  q.forEach((a,k)=>{const b=q[(k+1)%q.length],fa=f(a),fb=f(b);if(fa<=0)out.push(a);if(fa*fb<0){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});q=out});return q});
const poly=q=>q.length?'M'+q.map(a=>a.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z':'';
const grid=(x,y,w,h,s)=>{const o=[],nx=Math.max(1,Math.round(w/s)),ny=Math.max(1,Math.round(h/s));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)o.push([x+(i+.5+(j%2?.22:-.22)+(rnd()-.5)*.5)*w/nx,y+(j+.5+(rnd()-.5)*.5)*h/ny]);return o};
const S=(d,t=0,sh='b',w=8)=>{B+=`<path d="${d}" fill="${col(t)}"/>`;
  if(sh!=='n'){probe.setAttribute('d',d);const b=probe.getBBox();
    if(Math.max(b.width,b.height)>84&&Math.min(b.width,b.height)>34){const id='c'+(uid++);B+=`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
      cells(b.x-2,b.y-2,b.width+4,b.height+4,grid(b.x,b.y,b.width,b.height,74)).forEach(q=>{const k=rnd();B+=`<path d="${poly(q)}" fill="${k<.5?'#fff':'#1a0838'}" fill-opacity="${(k<.5?k*.5:(k-.5)*.42).toFixed(2)}" ${lead?`stroke="${LEAD}" stroke-width="3.6"`:''}/>`});B+='</g>'}
    B+=`<path d="${d}" fill="url(#shine)"/>`}
  B+=line(d,w)};
const L=(d,w=6,c)=>{B+=c?`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`:line(d,w)};
const W=(d,w=6)=>L(d,w,'#fffbe8');
const ed=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
const E=(x,y,a,b,t,sh,w)=>S(ed(x,y,a,b),t,sh,w),C=(x,y,r,t,sh,w)=>E(x,y,r,r,t,sh,w);
const D=(x,y,r=5,c=LEAD)=>{B+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`};
const R=(x,y,w,h,t,sh,r=0,sw)=>S(r?`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}Z`:`M${x} ${y}h${w}v${h}h${-w}Z`,t,sh,sw);
const P=(p,t,sh,w)=>S('M'+p+'Z',t,sh,w);
const G=(x,y,s,r,f)=>{const [a,b]=Array.isArray(s)?s:[s,s];B+=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${a} ${b})">`;f();B+='</g>'};
const M=f=>{f();G(0,0,[-1,1],0,f)};
const rng=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const star=(x,y,r,t,w=6)=>{let o='',i;const p=k=>{const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.46:r;return [x+q*Math.cos(a),y+q*Math.sin(a)].map(v=>v.toFixed(1)).join(' ')};
  for(i=0;i<10;i++)o+=(i?'L':'M')+p(i);B+=`<path d="${o}Z" fill="#ffe27a"/>`;for(i=0;i<10;i+=2)B+=`<path d="M${x} ${y}L${p(i)}L${p(i+1)}Z" fill="#f59a1c"/>`;B+=line(o+'Z',Math.min(w,r*.22))};
const leaf=(x,y,r,s=1,t)=>G(x,y,s,r,()=>{S('M0 0C18 -34 60 -40 104 -4C64 30 22 28 0 0Z',H.g,'n',7);B+=`<path d="M0 0Q50 -14 104 -4C64 30 22 28 0 0Z" fill="${H.l}" opacity=".75"/>`;L('M0 0Q50 -14 100 -4',5)});
const rose=(x,y,s=1)=>G(x,y,s,0,()=>{const c=['#e8274a','#f0557a','#c2183a','#f26d8d','#d92045'];rng(5,i=>G(0,0,1,i*72,()=>S('M-14 -20C-62 -44 -46 -92 0 -84C46 -92 62 -44 14 -20Z',c[i],'n',8)));
  rng(3,i=>G(0,0,1,i*120+30,()=>S('M-34 4C-50 -40 -22 -58 4 -52C38 -54 48 -28 32 6Z',['#f8a0b6','#ee4468','#f57f9b'][i],'n',8)));C(0,0,26,'#ffd0d8','n',8);L('M-12 4C-12 -12 10 -12 12 0C12 9 -2 10 -2 2',6)});
const swallow=(x,y,s=1,r=0)=>G(x,y,s,r,()=>{S('M-60 22L-150 26L-96 40L-140 74L-46 46Z',H.d,'n',7);S('M-6 -6C-20 -60 -70 -104 -128 -112C-112 -84 -98 -54 -76 -30C-54 -20 -40 0 -28 16Z',H.s,'n',7);
  S('M-70 34C-36 -4 10 -30 50 -30C76 -32 92 -16 92 -4C74 40 -10 62 -70 34Z',H.w,'n',7);S('M88 -12L116 -4L88 6Z',H.o,'n',5);S('M40 -30C76 -36 92 -20 92 -8C70 -2 56 -8 40 -30Z',H.r,'n',5);D(74,-16,4);
  S('M34 -8C40 -70 20 -120 -22 -150C-22 -110 -20 -36 -12 14C10 18 28 10 34 -8Z',H.b,'n',7)});
const cloud=(x,y,s=1)=>G(x,y,s,0,()=>{S('M-90 24C-120 20 -112 -20 -78 -14C-76 -50 -28 -58 -14 -32C6 -60 56 -46 54 -14C88 -26 112 8 88 24Z','#f2f8ff','n',8);L('M-46 22Q-40 -6 -14 -32M14 22Q20 -10 54 -14',5)});
const sun=(x,y,r)=>{rng(12,i=>G(x,y,1,i*30,()=>S(`M-11 ${-r+2}L0 ${-r-34}L11 ${-r+2}Z`,i%2?H.o:H.y,'n',5)));C(x,y,r,H.y,'n')};
const water=(y,w=230,n=3)=>rng(n,k=>{let d=`M${-w+k*12} ${y+k*24}`;const e=w-k*12,st=(2*e)/8;for(let i=0;i<8;i++)d+=`q${st/2} -22 ${st} 0`;S(d+`v24h${-2*e}Z`,[H.s,H.b,'#38a0ea'][k%3],'n',6);if(w>100)for(let i=1;i<8;i+=2)L(`M${(-e+i*st).toFixed(1)} ${y+k*24}v22`,4)});
const hill=(y,w=250)=>S(`M${-w} ${y+50}Q${-w*.6} ${y-12} 0 ${y}Q${w*.6} ${y-14} ${w} ${y+50}Q0 ${y+88} ${-w} ${y+50}Z`,H.g,'b');
const pine=(x,y,s=1)=>G(x,y,s,0,()=>{R(-7,0,14,26,H.n,'n');P('0 -110 -30 -60 -14 -62 -42 -26 -20 -30 -50 6 50 6 20 -30 42 -26 14 -62 30 -60',H.g,'n',7)});
const kid=(x,y,s,girl,arms=0)=>G(x,y,s,0,()=>{L('M-10 40V72M10 40V72',10);L(arms?'M-14 0L-40 -34M14 0L40 -34':'M-16 2L-36 26M16 2L36 26',10);
  if(girl){P('-14 -12 14 -12 34 46 -34 46','#f0477c','n',7);B+=`<path d="M0 -10L30 43H0Z" fill="#fff" opacity=".28"/>`}else{R(-22,-14,44,60,'#1f78e0','n',8,7);B+=`<path d="M0 -11H19V43H0Z" fill="#fff" opacity=".25"/>`}
  const hair=H.m;if(girl){C(-28,-46,11,hair,'n',4);C(28,-46,11,hair,'n',4)}C(0,-38,24,H.skin,'n',7);S('M-25 -38C-28 -72 28 -72 25 -38C10 -52 -8 -50 -25 -38Z',hair,'n',4);D(-8,-34,3);D(8,-34,3);L('M-7 -25Q0 -19 7 -25',3)});
const steam=(x,y)=>L(`M${x} ${y}c-22 -24 20 -36 0 -62M${x+36} ${y}c-22 -24 20 -36 0 -62M${x-36} ${y}c-22 -24 20 -36 0 -62`,6);
