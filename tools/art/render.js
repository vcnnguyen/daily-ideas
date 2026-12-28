// Calm artwork: pale shapes with one soft object. node tools/art/render.js [names] -> s/<object>-0..6.webp (one per colour)
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const out=path.join(__dirname,'../../s');fs.mkdirSync(out,{recursive:true});
// wash A, wash B, wash C, plant
const PAL=[['#c6d3bd','#c3cfdb','#e6ebe0','#7f9a7c'],['#d3c4d0','#d5dac6','#ece6ee','#8f7f97'],['#e4cab6','#cddbd9','#f3e6da','#ad8a74'],['#bdd0d3','#e2d3c6','#e2ecec','#73939a'],['#e6d6b0','#c9d4c6','#f4ecd6','#a08f62'],['#bccbdb','#dccad2','#e4eaf2','#7489a2'],['#e2c5c2','#d9d8c4','#f4e5e2','#a87f80']];
// a few things keep their own colour whatever the background
const NATURAL={broccoli:0,peapod:0,turtle:0,carrot:2,foxsleep:2,bread:2,pie:2};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const {Q,draw}=new Function(fs.readFileSync(__dirname+'/lib.js')+'\n'+fs.readFileSync(__dirname+'/motifs.js')+';return {Q,draw:(n,t,gap,ink)=>{B="";T=t;GAP=gap;INK=ink;Q[n]();return B}}')();
function build(name,c){let h=1013+Object.keys(Q).indexOf(name)*7919+c*31;const r=()=>{h=(h*16807)%2147483647;return (h&0xffffff)/0x1000000};for(let i=0;i<4;i++)r();
 const p=PAL[c],bg=mix(p[2],'#fffdf8',.62);let b=`<rect width="1000" height="583" fill="${bg}"/>`;
 const blob=(x,y,R,c,o)=>{const k=9,pt=Array.from({length:k},(_,i)=>{const a=i*2*Math.PI/k,q=R*(.82+r()*.32);return [x+q*1.3*Math.cos(a),y+q*Math.sin(a)]}),mid=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];b+='<path d="'+pt.map((a,i)=>(i?'Q'+a+' ':'M')+mid(a,pt[(i+1)%k])).join('')+`Q${pt[0]} ${mid(pt[0],pt[1])}Z" fill="${c}" opacity="${o}"/>`};
 const m=r()<.5?-1:1;blob(500-m*(170+r()*70),150+r()*50,185+r()*30,p[0],.6);blob(500+m*(170+r()*80),240+r()*60,170+r()*35,p[1],.55);blob(500+(r()-.5)*120,440,200,p[2],.9);
 const o=PAL[NATURAL[name]??c],paper=mix(bg,'#ffffff',.6);
 b+=`<g transform="translate(500 240) scale(.8)" opacity=".82">${draw(name,[paper,mix(o[0],'#ffffff',.12),mix(o[3],o[0],.5),mix(o[3],o[0],.12),mix(o[3],'#4a4f5a',.28)],paper,mix(o[3],'#4a4f5a',.15))}</g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="583" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`}
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent('<canvas id=c width=1000 height=583></canvas>');
 for(const d of process.argv[2]?process.argv.slice(2):Object.keys(Q))for(let n=0;n<7;n++){const u=await p.evaluate(async s=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s);await i.decode();c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.86)},build(d,n));fs.writeFileSync(`${out}/${d}-${n}.webp`,Buffer.from(u.split(',')[1],'base64'))}
 await b.close()})();
