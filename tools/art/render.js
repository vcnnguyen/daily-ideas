// node tools/art/render.js [names...]  -> g/<name>.webp and g/<name>-1..3.webp
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const here=__dirname,out=path.join(here,'../../g');fs.mkdirSync(out,{recursive:true});
const page0=`<canvas id=c width=1000 height=583></canvas><script>${fs.readFileSync(here+'/lib.js')}\n${fs.readFileSync(here+'/motifs.js')}

const defs='<defs><linearGradient id="shine" x1=".1" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0838" stop-opacity=".3"/></linearGradient></defs>';
// background glass: cool sets sit behind warm subjects, warm sets behind cool ones
const COOL=[['#2a7de1','#1c5fc4','#4aa3ef','#2f8be8','#7cc4f7'],['#0f8f92','#18a9a0','#0b7480','#3cc0b4','#7ad9cd'],['#5a35a8','#7449c4','#46288c','#8f68d8','#b395ea'],['#2f4fc0','#5a6fe0','#2338a0','#6fa0f0','#8a7fe0']];
const WARM=[['#ffb52e','#ff9a1f','#ffd05a','#f7821b','#ffe08a'],['#f58aa8','#ee6a90','#f9b0c4','#e2527e','#ffd0d8'],['#ff9d6b','#f9804e','#ffbd8f','#ef6a40','#ffd9b0'],['#ffcf3f','#f9b01f','#ffe27a','#f59a35','#fff0b0']];
const cool={b:1,s:1,t:1,g:1,l:1,e:1,d:1,v:1,h:1,i:1};
const soft=new Set('lion bearsplay owl penguins foxsleep piggy sofa kintsugi abacus lotus vase stars girlballoons peapod'.split(' '));
const pane=(d,c,w=6)=>{B+=\`<path d="\${d}" fill="\${c}"/>\`+line(d,w)};
function build(name,v){const n=Object.keys(Q).indexOf(name);seed=n*97+v*13+11;uid=0;B='';lead=true;T=[...PAL[name]].map(k=>H[k]);
 const isCool=[...PAL[name].slice(1,4)].filter(k=>cool[k]).length>=2,K=(isCool?WARM:COOL)[(n+v)%4],lay=(v+n*3+(n>>2))%4,x=500,y=262,pick=()=>K[Math.floor(rnd()*4)];
 const pt=(r,a)=>(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1);
 const ring=(r0,r1,k,o,c)=>rng(k,i=>{const a=(i+o)*2*Math.PI/k,b=(i+1+o)*2*Math.PI/k;pane(\`M\${pt(r0,a)}L\${pt(r1,a)}A\${r1} \${r1} 0 0 1 \${pt(r1,b)}L\${pt(r0,b)}\${r0?\`A\${r0} \${r0} 0 0 0 \${pt(r0,a)}\`:''}Z\`,c(i))});
 if(lay===0){ring(420,720,24,.5,i=>K[i%2?0:1]);ring(262,420,24,0,i=>K[i%3]);ring(226,262,36,0,i=>i%2?H.y:H.r);ring(0,226,12,.5,i=>K[4])}
 if(lay===1){for(let j=-1;j<10;j++)for(let i=-1;i<12;i++){const a=i*92+(j%2?46:0),b=j*76;pane(\`M\${a} \${b}L\${a+46} \${b-76}L\${a+92} \${b}L\${a+46} \${b+76}Z\`,rnd()<.16?K[4]:pick(),5)}ring(244,276,40,0,i=>i%2?H.o:H.y);ring(0,244,10,0,i=>K[4])}
 if(lay===2){cells(-10,-10,1020,603,grid(0,0,1000,583,118)).forEach(q=>pane(poly(q),pick(),7));C(500,240,232,K[4],'b',9);const hl=isCool?['#e2527e','#c2183a']:[H.g,H.l];
  S('M-20 470Q180 400 420 470T1020 440V600H-20Z',hl[0],'b',9);S('M-20 540Q260 470 560 535T1020 520V600H-20Z',hl[1],'b',9)}
 if(lay===3){const wave=(b,ph)=>{let d='';for(let a=0;a<=1000;a+=50)d+=(a?'L':'')+a+' '+(b+26*Math.sin(a/150+ph)).toFixed(1)+' ';return d};const N=9;for(let j=N;j>=0;j--){const b=j*72-20;pane('M'+wave(b,j*.5)+\`L1000 -40L0 -40Z\`,K[j%4],8)}
  rng(9,j=>rng(6,i=>{const a=Math.floor(i*180+(j%2?90:20)+rnd()*40),f=(b,ph)=>b+26*Math.sin(a/150+ph);L(\`M\${a} \${f(j*72-20,j*.5).toFixed(1)}L\${a+(j%2?14:-14)} \${f(j*72+52,(j+1)*.5).toFixed(1)}\`,6)}));
  ring(230,250,1,0,()=>K[4]);C(500,262,246,K[4],'b',10);[[150,470,1],[850,470,-1]].forEach(([a,b,m])=>G(a,b,[m,1],0,()=>{leaf(40,30,10,1.1);leaf(30,-30,-50,1);leaf(-30,-40,-130,1);rose(0,0,1.05)}))}
 lead=!soft.has(name);G(x,y,lay===2?[-.93,.93]:.93,0,()=>Q[name]());
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="583" stroke-linejoin="round" stroke-linecap="round">'+defs+B+'</svg>'}
// rippled glass and light from behind
const tex=new Image();tex.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="583"><filter id="f" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".008 .022" numOctaves="3" seed="8"/><feColorMatrix values="1.9 0 0 0 -.45  1.9 0 0 0 -.45  1.9 0 0 0 -.45  0 0 0 0 1"/></filter><rect width="1000" height="583" filter="url(#f)"/></svg>');
async function shot(n,v){await tex.decode();const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(build(n,v));await i.decode();const g=c.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(i,0,0);
 g.globalCompositeOperation='soft-light';g.globalAlpha=.6;g.drawImage(tex,0,0);g.globalAlpha=1;const r=g.createRadialGradient(470,190,20,500,262,620);r.addColorStop(0,'rgba(255,250,225,.6)');r.addColorStop(.45,'rgba(255,250,225,.12)');r.addColorStop(1,'rgba(20,5,50,.5)');g.fillStyle=r;g.fillRect(0,0,1000,583);
 return c.toDataURL('image/webp',.72)}
</script>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(page0);
 const all=await p.evaluate(()=>Object.keys(Q)),names=process.argv.slice(2).length?process.argv.slice(2):all;console.log(all.length,'motifs');
 for(const n of names)for(const v of [0,1,2,3]){try{const u=await p.evaluate(([n,v])=>shot(n,v),[n,v]);fs.writeFileSync(path.join(out,n+(v?'-'+v:'')+'.webp'),Buffer.from(u.split(',')[1],'base64'))}catch(e){console.log(n,v,e.message.slice(0,200))}}
 await b.close()})();
