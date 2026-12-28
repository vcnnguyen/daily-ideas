// Calm artwork: pale shapes with one plant. node tools/art/render.js -> s/<deck>-0..47.webp
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const out=path.join(__dirname,'../../s');fs.mkdirSync(out,{recursive:true});
const N=48;
// wash A, wash B, wash C, plant
const PAL=[['#c6d3bd','#c3cfdb','#e6ebe0','#7f9a7c'],['#d3c4d0','#d5dac6','#ece6ee','#8f7f97'],['#e4cab6','#cddbd9','#f3e6da','#ad8a74'],['#bdd0d3','#e2d3c6','#e2ecec','#73939a'],['#e6d6b0','#c9d4c6','#f4ecd6','#a08f62'],['#bccbdb','#dccad2','#e4eaf2','#7489a2'],['#e2c5c2','#d9d8c4','#f4e5e2','#a87f80']];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,r,s,b)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const LEAF='M0 0C22 -30 70 -32 100 -4C70 20 24 20 0 0Z',SLIM='M0 0C30 -16 80 -16 116 0C80 12 30 12 0 0Z';
// each plant grows up from 0,0 to about -340. s = stem, l = leaf, a = accent
const PLANTS=[
function sprig(s,l){return stem('M0 0C8 -110 -8 -210 4 -330',s)+each(9,i=>at(0,-50-i*32,i%2?-28:208,1-i*.07,leaf(LEAF,l,i%2)))},
function eucalyptus(s,l,a){return stem('M0 0C-14 -110 16 -220 0 -330',s)+each(8,i=>[1,-1].map(m=>`<ellipse cx="${m*(44-i*3.4)}" cy="${-46-i*38}" rx="${34-i*2.6}" ry="${27-i*2}" transform="rotate(${-m*18} ${m*40} ${-46-i*38})" fill="${i%2?l:a}"/>`).join(''))+`<ellipse cx="0" cy="-346" rx="11" ry="17" fill="${l}"/>`},
function fern(s,l){return stem('M0 0C20 -110 20 -220 -30 -340',s)+each(15,i=>{const y=-34-i*20,x=9*Math.sin(-y/110)+(y<-200?(y+200)*.24:0),k=Math.sin((i+2.5)/17*Math.PI)*.85+.12;return at(x,y,-24-i*1.5,k,leaf(SLIM,l))+at(x,y,204-i*1.5,k,leaf(SLIM,l))})},
function olive(s,l,a){return stem('M0 0C30 -100 -26 -220 20 -330',s)+each(8,i=>{const y=-44-i*38,x=14*Math.sin(-y/60);return at(x,y,i%2?-44:224,.86-i*.045,leaf(SLIM,l))+(i%3==1?`<ellipse cx="${x+(i%2?-18:18)}" cy="${y+10}" rx="11" ry="15" fill="${a}"/>`:'')})+at(18,-326,-75,.55,leaf(SLIM,l))},
function lavender(s,l,a){return [[-46,-8,.86],[0,0,1],[48,9,.8]].map(([x,r,k])=>at(x*.3,0,r,k,stem('M0 0V-330',s,3.4)+each(8,i=>{const y=-190-i*21,w=15-i*1.1;return `<ellipse cx="-11" cy="${y}" rx="${w}" ry="10" transform="rotate(28 -11 ${y})" fill="${i%2?l:a}"/><ellipse cx="11" cy="${y-6}" rx="${w}" ry="10" transform="rotate(-28 11 ${y-6})" fill="${i%2?a:l}"/>`}))).join('')+at(0,-30,-60,.75,leaf(SLIM,l))+at(0,-30,-120,.7,leaf(SLIM,l))},
function tulip(s,l,a){return stem('M0 0C-8 -90 8 -170 0 -240',s,5)+at(0,-10,-70,2,leaf(SLIM,l))+at(0,-10,-112,1.75,leaf(SLIM,l))+`<path d="M-46 -318C-60 -260 -34 -226 0 -226C34 -226 60 -260 46 -318C32 -306 26 -296 20 -288C14 -308 8 -326 0 -336C-8 -326 -14 -308 -20 -288C-26 -296 -32 -306 -46 -318Z" fill="${a}"/><path d="M0 -336C26 -296 24 -250 0 -226C-24 -250 -26 -296 0 -336Z" fill="${l}" opacity=".6"/>`},
function wheat(s,l,a){return [[-9,.88],[3,1],[15,.8]].map(([r,k])=>at(0,0,r,k,stem('M0 0C4 -120 -4 -220 0 -320',s,3.4)+each(7,i=>[1,-1].map(m=>`<ellipse cx="${m*12}" cy="${-206-i*19}" rx="8" ry="17" transform="rotate(${m*28} ${m*12} ${-206-i*19})" fill="${m>0?l:a}"/>`).join(''))+`<ellipse cx="0" cy="-344" rx="7" ry="17" fill="${l}"/>`)).join('')},
function ginkgo(s,l,a){const g=c=>`<path d="M0 0V-34" stroke="${s}" stroke-width="4"/><path d="M0 -30C-20 -50 -66 -60 -72 -92C-50 -118 -16 -122 -3 -104L0 -88L3 -104C16 -122 50 -118 72 -92C66 -60 20 -50 0 -30Z" fill="${c}"/>`;return stem('M0 0C10 -90 -14 -170 6 -240',s)+at(4,-60,62,.72,g(a))+at(0,-110,-60,.85,g(l))+at(-2,-172,54,.86,g(l))+at(5,-232,-8,1,g(a))},
function berries(s,l,a){return stem('M0 0C-10 -120 14 -220 -4 -320',s)+each(7,i=>{const y=-80-i*36,m=i%2?1:-1,w=66-i*5;return stem(`M0 ${y}Q${m*w*.5} ${y-10} ${m*w} ${y-40}`,s,3)+`<circle cx="${m*w}" cy="${y-46}" r="${15-i*.8}" fill="${i%3?a:l}"/>`})+`<circle cx="-4" cy="-330" r="12" fill="${a}"/>`+at(0,-40,-30,.8,leaf(LEAF,l))+at(0,-56,206,.8,leaf(LEAF,l))},
function reeds(s,l,a){return [[-20,.8],[-8,1],[5,.9],[17,.72]].map(([r,k],i)=>at((i-1.5)*8,0,r,k,stem('M0 0C6 -110 -4 -200 0 -300',s,3.4)+`<rect x="-10" y="-330" width="20" height="82" rx="10" fill="${i%2?a:l}"/>`)).join('')+at(-6,0,-104,2.1,leaf(SLIM,l))+at(8,0,-66,1.7,leaf(SLIM,l))},
function palm(s,l){return stem('M0 0C4 -80 0 -130 0 -180',s,5)+each(11,i=>at(0,-176,-90+(i-5)*24,1.3-Math.abs(i-5)*.06,leaf(SLIM,l)))},
function poppy(s,l,a){return [[-14,.82,0],[2,1,1],[17,.72,2]].map(([r,k,i])=>at(0,0,r,k,stem('M0 0C12 -110 -8 -200 0 -286',s,3.6)+`<path d="M-27 -322C-32 -296 -14 -282 0 -282C14 -282 32 -296 27 -322Z" fill="${i%2?a:l}"/><path d="M-33 -324Q0 -346 33 -324Q0 -314 -33 -324Z" fill="${s}"/>`)).join('')+at(0,-40,-150,.8,leaf(LEAF,l))}
];
function stem(d,c,w=4){return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`}
function leaf(d,c,flip){return `<path d="${d}" fill="${c}"/>`}
function build(deck,n){let h=1013*(deck+1)+n*7919;const r=()=>{h=(h*16807)%2147483647;return (h&0xffffff)/0x1000000};for(let i=0;i<4;i++)r();
 const p=PAL[(n*3+deck*2)%7],bg=mix(p[2],'#fffdf8',.62);let b=`<rect width="1000" height="583" fill="${bg}"/>`;
 const blob=(x,y,R,c,o)=>{const k=9,pt=Array.from({length:k},(_,i)=>{const a=i*2*Math.PI/k,q=R*(.82+r()*.32);return [x+q*1.3*Math.cos(a),y+q*Math.sin(a)]}),mid=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];b+='<path d="'+pt.map((a,i)=>(i?'Q'+a+' ':'M')+mid(a,pt[(i+1)%k])).join('')+`Q${pt[0]} ${mid(pt[0],pt[1])}Z" fill="${c}" opacity="${o}"/>`};
 const m=r()<.5?-1:1;blob(500-m*(170+r()*70),150+r()*50,185+r()*30,p[0],.55);blob(500+m*(170+r()*80),240+r()*60,170+r()*35,p[1],.5);blob(500+(r()-.5)*120,440,200,p[2],.9);if(r()<.45){b+=`<circle cx="${500+m*(80+r()*70)}" cy="${110+r()*40}" r="${38+r()*16}" fill="#fffdf6" opacity=".8"/>`}
 const plant=PLANTS[(n*5+deck*4)%12];b+=`<g transform="translate(${500-m*(10+r()*50)} 418) rotate(${(r()-.5)*22}) scale(${m*.95} .95)" opacity=".66">${plant(p[3],mix(p[3],p[0],.4),mix(p[3],p[1],.62))}</g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="583" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`}
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent('<canvas id=c width=1000 height=583></canvas>');
 for(const [k,d] of ['ideas','parenting','ai'].entries())for(let n=0;n<N;n++){const u=await p.evaluate(async s=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s);await i.decode();c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.86)},build(k,n));fs.writeFileSync(`${out}/${d}-${n}.webp`,Buffer.from(u.split(',')[1],'base64'))}
 await b.close()})();
