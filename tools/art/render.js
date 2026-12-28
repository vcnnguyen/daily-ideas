// node tools/art/render.js [names...]  -> t/<name>.webp and t/<name>-1..3.webp
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const here=__dirname,out=path.join(here,'../../t');fs.mkdirSync(out,{recursive:true});
const page0=`<canvas id=c width=1000 height=583></canvas><script>${fs.readFileSync(here+'/lib.js')}\n${fs.readFileSync(here+'/motifs.js')}
const lg=(id,a)=>'<linearGradient id="g'+id+'" '+a+'><stop offset="0" stop-opacity=".95"/><stop offset=".3" stop-opacity=".55"/><stop offset=".72" stop-opacity="0"/></linearGradient>';
const defs='<defs>'+lg('b','x1=".4" y1="1" x2=".55" y2="0"')+lg('t','x1=".5" y1="0" x2=".5" y2="1"')+lg('l','x1="0" y1=".5" x2="1" y2=".5"')+lg('r','x1="1" y1=".5" x2="0" y2=".5"')
+'<radialGradient id="gc"><stop offset=".62" stop-opacity="0"/><stop offset="1" stop-opacity=".8"/></radialGradient><radialGradient id="gv"><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".62"/></radialGradient>'
+'<filter id="pep" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 0 0 0 -.8" result="n"/><feComposite in="SourceAlpha" in2="n" operator="arithmetic" k2="1" k3="1" k4="-1"/><feComponentTransfer><feFuncA type="linear" slope="5"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in"/><feColorMatrix values="0 0 0 0 .07  0 0 0 0 .07  0 0 0 0 .07  0 0 0 6 0"/></filter></defs>';
// each scene starts on a different layout, so neighbours on the wall do not match
function build(name,v){v=(v+Object.keys(Q).indexOf(name)*3)%4;B='';map=v===2?[0,2,1,3,4]:v===3?[0,1,3,2,4]:[0,1,2,3,4];
 const x=500,y=262,sub=(s,dy=0)=>G(x,y+dy,v===2?[-s,s]:s,0,()=>Q[name]());
 const dots=(pts,c)=>pts.forEach(([a,b])=>{D(a,b,6,c);D(a+16,b+10,4,c);D(a+4,b+20,3,c)});
 const paper='#f4f4f2';B+='<rect width="1000" height="583" fill="'+(v===3?'#1b1b1b':paper)+'"/>';
 if(v===0){G(x,y,1,0,()=>rays(258,340,40));leaf(210,500,20,1);leaf(790,500,160,1);sub(.93);rose(160,455,1);rose(840,455,1);star(120,130,40);star(880,130,40);dots([[60,260],[230,70],[930,250],[760,60]])}
 if(v===1){swallow(122,150,.95,-8);G(878,150,[-1,1],8,()=>swallow(0,0,.95));sub(.9,-14);G(x,y,1,0,()=>banner(196,250));star(120,420,34);star(880,420,34);dots([[60,330],[300,60],[690,50],[930,330],[220,350],[780,350]])}
 if(v===2){B+='<circle cx="500" cy="262" r="256" fill="#a3a3a1"/><circle cx="500" cy="262" r="256" fill="url(#gv)" filter="url(#pep)"/><circle cx="500" cy="262" r="256" fill="none" stroke="#111" stroke-width="10"/><circle cx="500" cy="262" r="272" fill="none" stroke="#111" stroke-width="4"/>';cloud(130,200,1.1);cloud(880,120,1.05);sub(.92);rose(210,470,.95,0);rose(790,470,.95,0);leaf(280,500,10,1);leaf(720,500,170,1);star(100,360,34);star(900,320,34);dots([[60,70],[230,90],[760,220],[930,430]])}
 if(v===3){B+='<rect width="1000" height="583" fill="url(#gv)"/>';G(x,y,1,0,()=>{B+='<path d="'+Array.from({length:72},(_,i)=>{const a=i*Math.PI/36,r=i%2?292:262;return (i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}).join('')+'Z" fill="'+paper+'"/>'});
  star(130,150,58);star(870,150,58);sub(.98);G(0,0,1,0,()=>{leaf(230,440,215,1.1,1);leaf(770,440,-35,1.1,1);rose(160,470,.9,0);rose(840,470,.9,0)});dots([[60,300],[240,60],[740,50],[930,300],[60,60],[920,50]],paper)}
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="583" stroke-linejoin="round" stroke-linecap="round">'+defs+B+'</svg>'}
async function shot(n,v){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(build(n,v));await i.decode();const g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,1000,583);for(let k=0;k<d.data.length;k+=4){const m=Math.round(d.data[k]*.3+d.data[k+1]*.59+d.data[k+2]*.11);d.data[k]=d.data[k+1]=d.data[k+2]=m}g.putImageData(d,0,0);return c.toDataURL('image/webp',.5)}
</script>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(page0);
 const all=await p.evaluate(()=>Object.keys(Q)),names=process.argv.slice(2).length?process.argv.slice(2):all;console.log(all.length,'motifs');
 for(const n of names)for(const v of [0,1,2,3]){try{const u=await p.evaluate(([n,v])=>shot(n,v),[n,v]);fs.writeFileSync(path.join(out,n+(v?'-'+v:'')+'.webp'),Buffer.from(u.split(',')[1],'base64'))}catch(e){console.log(n,v,e.message.slice(0,200))}}
 await b.close()})();
