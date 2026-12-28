/* Bauhaus pictures for Daily Book, drawn as SVG from plain shapes.
   MOTIFS holds one 100 by 100 picture per name. A book's JSON names a motif for its cover and one for each idea.
   Around the motif, small tiles are laid out from a seed, so each book looks different but always the same way.
   To add a motif, add a line "  name: () => ..." below. tools/add_book.py reads the names from this file. */
const Bauhaus = (() => {
// black, white and grays only; the letters are tones, dark to light: K B G R S P Y W
const K='#111111',B='#454545',G='#5f5f5f',R='#7d7d7d',S='#a6a6a6',P='#bcbcbc',Y='#d8d8d8',W='#fafafa';
const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const o=(x,y,r,s,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const r=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w=4)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const bg=f=>r(0,0,100,100,f);
// half disc: flat side at x,y, bulging u, d, l or r
const h=(x,y,q,dir,f)=>p({u:`M${x-q} ${y}A${q} ${q} 0 0 1 ${x+q} ${y}Z`,d:`M${x-q} ${y}A${q} ${q} 0 0 0 ${x+q} ${y}Z`,l:`M${x} ${y-q}A${q} ${q} 0 0 0 ${x} ${y+q}Z`,r:`M${x} ${y-q}A${q} ${q} 0 0 1 ${x} ${y+q}Z`}[dir],f);
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const MOTIFS = {
  hourglass: () => bg(Y)+r(16,8,68,8,K)+r(16,84,68,8,K)+p('M24 16H76L50 50Z',W)+p('M24 84H76L50 50Z',W)+p('M35 30H65L50 50Z',R)+p('M24 84H76L62 66H38Z',R)+r(49,48,2,20,R),
  clock: () => bg(R)+c(50,50,40,W)+p('M50 50V10A40 40 0 0 1 90 50Z',Y)+r(47,20,6,33,K)+r(47,47,28,6,B)+c(50,50,6,K),
  sun: () => bg(B)+each(8,i=>`<g transform="rotate(${i*45} 50 50)">${p('M44 22L50 6L56 22Z',i%2?R:W)}</g>`)+c(50,50,24,Y)+h(50,50,24,'r',R),
  moon: () => bg(K)+c(52,46,34,Y)+c(66,38,28,K)+r(0,82,100,18,B)+c(18,20,3,W)+c(82,70,3,W)+c(28,68,2,W),
  three: () => bg(W)+c(38,40,28,R)+p('M66 18L94 70H38Z',Y)+`<g style="mix-blend-mode:multiply">${r(22,50,40,40,B)}</g>`,
  steps: () => bg(S)+r(0,76,100,24,B)+r(25,56,75,20,R)+r(50,36,50,20,Y)+r(75,16,25,20,K)+c(37,45,11,W),
  ladder: () => bg(Y)+r(28,6,7,94,K)+r(65,6,7,94,K)+each(5,i=>r(28,18+i*17,44,6,i===1?R:K))+c(50,8,0,R)+c(84,18,10,R),
  target: () => bg(Y)+c(50,50,42,K)+c(50,50,32,W)+c(50,50,22,R)+c(50,50,10,W)+p('M50 50L92 4L96 14L54 54Z',B),
  train: () => bg(P)+r(0,80,100,4,K)+r(10,40,46,30,B)+r(56,20,30,50,R)+r(62,28,18,16,W)+r(18,22,10,18,K)+h(23,22,10,'u',Y)+c(22,72,10,K)+c(46,72,10,K)+c(74,70,12,K)+c(22,72,4,Y)+c(46,72,4,Y)+c(74,70,5,Y),
  jars: () => bg(B)+r(10,34,36,54,W)+r(14,24,28,8,K)+r(54,34,36,54,W)+r(58,24,28,8,R)+r(10,68,36,20,Y)+r(54,46,36,42,Y)+c(72,12,8,Y)+c(28,60,6,R)+c(66,56,6,R)+c(80,66,6,K),
  drawers: () => bg(W)+each(9,i=>{const x=8+i%3*29,y=8+(i/3|0)*29;return r(x,y,26,26,[B,Y,K,R,W,B,Y,K,R][i])+(i===4?r(x,y,26,26,S)+r(x+4,y+10,18,16,R):c(x+13,y+13,3.5,i%3===1&&i!==7?K:W))}),
  signpost: () => bg(S)+r(46,10,8,90,K)+p('M50 16H82L94 27L82 38H50Z',R)+p('M50 44H18L6 55L18 66H50Z',Y)+h(50,100,26,'u',G),
  bird: () => bg(Y)+h(50,52,34,'d',B)+p('M84 52L50 52L70 18Z',R)+c(24,44,14,B)+p('M12 40L0 46L12 50Z',K)+c(22,41,3,W)+p('M84 52L98 38V60Z',K),
  plane: () => bg(B)+c(76,24,14,Y)+p('M6 54L94 40L44 66Z',W)+p('M44 66L94 40L52 90Z',R)+p('M44 66L52 90L36 80Z',K),
  coin: () => bg(G)+c(50,56,36,Y)+o(50,56,28,K,3)+r(46,38,8,36,K)+r(38,44,24,5,K)+r(38,63,24,5,K)+h(50,20,20,'u',R),
  coins: () => bg(R)+each(3,i=>each(2+i*2,j=>`<rect x="${10+i*29}" y="${82-j*12}" width="24" height="10" rx="5" fill="${j%2?W:Y}"/>`))+r(0,92,100,8,K),
  bowl: () => bg(W)+h(50,46,40,'d',B)+r(8,42,84,6,K)+r(34,86,32,6,K)+c(34,34,8,R)+c(52,30,12,Y)+c(70,35,7,G),
  wheel: () => bg(S)+c(50,46,38,W)+o(50,46,36,K,5)+each(4,i=>`<g transform="rotate(${i*45} 50 46)">${r(48,10,4,72,K)}</g>`)+each(8,i=>`<g transform="rotate(${i*45} 50 46)">${c(50,10,7,[R,Y,B][i%3])}</g>`)+c(50,46,8,R)+p('M50 46L70 100H30Z',B),
  kite: () => bg(B)+p('M56 8L56 40L30 40Z',Y)+p('M56 8L82 40H56Z',R)+p('M30 40H56V78Z',W)+p('M82 40H56V78Z',K)+l('M56 78Q40 84 48 90T34 100',Y,3),
  umbrella: () => bg(S)+h(50,50,42,'u',R)+p('M36 50A14 42 0 0 1 64 50Z',W)+r(48,50,4,34,K)+l('M50 82A9 9 0 0 1 32 82',K,4)+each(4,i=>r(12+i*24,62+i%2*12,3,12,B)),
  owl: () => bg(P)+r(22,30,56,60,B)+h(50,30,28,'u',B)+p('M22 30V6L44 16Z',B)+p('M78 30V6L56 16Z',B)+c(37,36,14,W)+c(63,36,14,W)+c(37,36,6,K)+c(63,36,6,K)+p('M44 46H56L50 58Z',Y)+each(3,i=>h(36+i*14,68,7,'d',Y))+r(8,90,84,6,K),
  suitcase: () => bg(Y)+l('M36 30V16H64V30',K,6)+r(10,30,80,56,R)+r(24,30,7,56,K)+r(69,30,7,56,K)+c(50,58,11,W)+c(50,58,5,B),
  seed: () => bg(G)+r(0,72,100,28,K)+r(47,34,6,48,Y)+p('M50 50A28 28 0 0 1 22 22A28 28 0 0 1 50 50Z',W)+p('M50 50V22A28 28 0 0 0 22 22A28 28 0 0 0 50 50Z',W)+p('M50 42A26 26 0 0 0 76 16H50Z',Y)+c(50,84,8,R),
  tree: () => bg(S)+r(45,50,10,40,K)+c(50,34,28,G)+h(50,34,28,'l',Y)+c(50,34,9,R)+r(0,88,100,12,B),
  flower: () => bg(P)+r(47,50,6,50,G)+each(4,i=>`<g transform="rotate(${i*90} 50 38)">${c(50,20,14,i%2?R:B)}</g>`)+c(50,38,11,Y)+p('M53 90A24 24 0 0 0 77 66H53Z',G),
  chain: () => bg(Y)+o(28,50,18,B,8)+o(72,50,18,R,8)+r(32,45,36,10,K),
  trophy: () => bg(B)+o(28,30,12,Y,6)+o(72,30,12,Y,6)+r(28,12,44,24,Y)+h(50,36,22,'d',Y)+h(50,12,22,'d',R)+r(46,56,8,18,W)+r(30,74,40,14,K),
  knot: () => bg(W)+l('M0 64H42A22 22 0 1 0 20 42V100',R,9)+l('M100 36H58A22 22 0 1 0 80 58V0',B,9)+c(20,14,8,Y),
  butterfly: () => bg(K)+p('M48 48V8A34 34 0 0 0 14 42V48Z',R)+p('M52 48V8A34 34 0 0 1 86 42V48Z',Y)+h(48,70,20,'l',B)+h(52,70,20,'r',S)+r(47,20,6,68,W)+c(38,30,6,W)+c(62,30,6,K),
  chair: () => bg(R)+l('M26 10V92H70',K,5)+l('M70 56V92',K,5)+r(24,14,10,38,W)+r(26,52,48,9,Y)+c(82,20,10,B),
  house: () => bg(S)+r(18,46,64,46,W)+p('M10 46L50 12L90 46Z',R)+r(42,62,16,30,B)+r(24,56,12,12,Y)+r(64,56,12,12,Y)+r(66,14,8,18,K)+r(0,92,100,8,K),
  door: () => bg(B)+r(26,14,48,86,W)+p('M26 14L58 24V100H26Z',R)+c(50,60,4,Y)+p('M74 100L100 100L74 74Z',Y),
  mountain: () => bg(P)+c(74,24,13,R)+p('M-6 100L38 22L82 100Z',B)+p('M38 22L52 47L38 54L25 45Z',W)+p('M44 100L76 52L106 100Z',K),
  wave: () => bg(Y)+each(3,i=>each(3,j=>h(j*50-(i%2?0:-25)-(i%2?0:25)+(i%2?0:25),56+i*16,25,j%2?'u':'u',[S,B,K][i])))+r(0,56,100,2,S)+r(0,88,100,12,K)+c(24,20,11,R),
  hills: () => bg(S)+l('M4 78L24 40L40 62L62 22L76 48L96 12',K,6)+[[24,40,R],[62,22,Y],[96,12,B]].map(q=>c(q[0],q[1],7,q[2])).join('')+r(0,86,100,14,B),
  bridge: () => bg(W)+r(0,44,100,10,R)+h(25,84,18,'u',S)+h(75,84,18,'u',S)+p('M0 54H100V84H93A18 18 0 0 0 57 84H43A18 18 0 0 0 7 84H0Z',K)+r(0,84,100,16,B)+c(50,24,10,Y),
  boat: () => bg(S)+r(0,74,100,26,B)+p('M14 66H86L74 84H26Z',R)+r(48,10,4,56,K)+p('M54 12L84 60H54Z',W)+p('M46 22L22 60H46Z',Y),
  eye: () => bg(R)+p('M4 50A56 56 0 0 1 96 50A56 56 0 0 1 4 50Z',W)+c(50,50,20,B)+c(50,50,9,K)+c(57,43,4,Y),
  head: () => bg(Y)+p('M26 100V78A36 36 0 1 1 82 40L90 56H80V76H62V100Z',B)+c(50,38,18,W)+h(50,38,18,'r',R)+c(50,38,5,K),
  mind: () => bg(P)+p('M22 100V72A34 34 0 1 1 80 44L88 58H78V76H60V100Z',K)+r(34,24,14,14,R)+c(58,32,7,Y)+p('M34 44H50L42 58Z',S)+c(60,50,6,W),
  pair: () => bg(S)+c(32,26,13,R)+h(32,92,28,'u',R)+r(4,90,56,10,R)+c(68,34,11,Y)+`<g style="mix-blend-mode:multiply">${h(68,92,26,'u',Y)}</g>`+r(0,92,100,8,K),
  family: () => bg(Y)+c(24,24,11,B)+p('M24 36L42 92H6Z',B)+c(76,28,11,R)+p('M76 40L94 92H58Z',R)+c(50,56,8,K)+p('M50 65L61 92H39Z',K)+r(0,92,100,8,W),
  speech: () => bg(B)+r(8,14,58,40,Y)+p('M18 54H36L18 72Z',Y)+r(40,46,52,34,R)+p('M82 80H66L82 94Z',R)+each(3,i=>c(24+i*13,34,4,K))+each(3,i=>c(54+i*12,63,3.5,W)),
  book: () => bg(R)+p('M50 26L10 16V76L50 88Z',W)+p('M50 26L90 16V76L50 88Z',Y)+r(48,26,4,62,K)+each(3,i=>r(18,34+i*12,24,4,B))+c(70,46,9,K),
  key: () => bg(G)+o(30,34,17,Y,10)+`<g transform="rotate(45 30 34)">${r(47,29,58,10,Y)}${r(78,38,8,13,Y)}${r(92,38,8,16,Y)}</g>`+c(80,20,9,R),
  scales: () => bg(W)+r(47,14,6,72,K)+r(26,86,48,7,K)+l('M14 34L86 22',K,5)+h(16,50,15,'d',R)+h(84,38,15,'d',B)+l('M14 34L3 50M14 34L29 50M86 22L71 38M86 22L97 38',K,1.5)+c(50,14,7,Y),
  bulb: () => bg(K)+c(50,40,28,Y)+h(50,40,28,'r',W)+r(38,64,24,8,R)+r(38,74,24,6,W)+r(42,82,16,6,B)+l('M42 64V44L50 52L58 44V64',K,3),
  heart: () => bg(P)+p('M50 88V34A21 21 0 0 0 14 54Z',R)+p('M50 88V34A21 21 0 0 1 86 54Z',B)+c(33,42,7,Y),
  envelope: () => bg(Y)+r(8,26,84,54,W)+p('M8 26H92L50 58Z',R)+p('M8 80L42 52L50 58L58 52L92 80Z',S)+c(84,20,10,B),
  city: () => bg(Y)+c(72,24,14,R)+r(8,40,22,60,B)+r(32,22,20,78,K)+r(54,52,18,48,W)+r(74,44,20,56,G)+each(4,i=>r(37,30+i*14,10,6,Y))+each(3,i=>r(13,48+i*14,12,5,S)),
  blocks: () => bg(S)+r(10,60,32,32,R)+r(44,60,32,32,B)+r(28,28,32,32,Y)+p('M28 28L44 4L60 28Z',K)+c(86,82,10,W)+r(0,92,100,8,K),
  fish: () => bg(B)+p('M12 50A40 34 0 0 1 72 50A40 34 0 0 1 12 50Z',R)+p('M68 50L94 26V74Z',Y)+c(28,46,5,W)+h(44,50,14,'r',W)+c(82,14,5,S)+c(70,8,3,S),
  star: () => bg(K)+p('M50 6L62 38L96 40L69 60L78 92L50 73L22 92L31 60L4 40L38 38Z',Y)+c(50,52,14,R),
  cup: () => bg(R)+o(74,54,13,W,7)+r(20,36,52,34,W)+h(46,68,26,'d',W)+r(10,92,76,5,K)+r(20,36,52,8,K)+each(3,i=>r(30+i*14,12,5,16,Y)),
  lock: () => bg(S)+l('M32 48V34A18 18 0 0 1 68 34V48',K,9)+r(20,46,60,44,Y)+c(50,62,8,K)+p('M50 62L58 82H42Z',K),
  maze: () => bg(W)+l('M8 8H92V92H8V26H74V74H26V44H56V58',B,8)+c(46,58,7,R)+c(8,8,0,K),
  gears: () => bg(Y)+each(8,i=>`<g transform="rotate(${i*45} 38 42)">${r(33,8,10,14,K)}</g>`)+c(38,42,25,K)+c(38,42,10,R)+each(8,i=>`<g transform="rotate(${i*45+22} 74 76)">${r(70,53,8,10,B)}</g>`)+c(74,76,17,B)+c(74,76,6,W),
  magnifier: () => bg(G)+`<g transform="rotate(45 42 42)">${r(68,36,40,12,K)}</g>`+c(42,42,32,K)+c(42,42,24,W)+h(42,42,24,'u',S)+c(42,42,9,R),
  arrow: () => bg(R)+p('M10 62L52 20L38 6H94V62L80 48L38 90Z',W)+p('M10 62L38 90H10Z',K)+c(78,82,10,Y),
  apple: () => bg(S)+c(38,56,26,R)+c(62,56,26,R)+r(38,56,24,26,R)+h(62,56,26,'r',Y)+r(48,14,5,22,K)+p('M53 26A22 22 0 0 0 75 4H53Z',G),
  music: () => bg(P)+r(34,18,6,56,K)+r(74,10,6,56,K)+p('M34 18L80 10V24L34 32Z',R)+c(28,76,13,B)+c(68,68,13,Y),
};
const TILE=[(a,b)=>p('M0 0H25A25 25 0 0 1 0 25Z',a),(a,b)=>p('M25 25H0A25 25 0 0 1 25 0Z',a),(a)=>h(12.5,25,12.5,'u',a)+h(12.5,12.5,12.5,'u',a),(a,b)=>c(12.5,12.5,9,a),(a)=>p('M0 0L25 25H0Z',a),(a)=>p('M0 0H25V25Z',a),
  (a)=>r(0,0,25,5,a)+r(0,10,25,5,a)+r(0,20,25,5,a),(a)=>r(0,0,5,25,a)+r(10,0,5,25,a)+r(20,0,5,25,a),(a,b)=>p('M0 0H25A25 25 0 0 1 0 25Z',a)+p('M0 0H14A14 14 0 0 1 0 14Z',b),(a)=>p('M0 25A25 25 0 0 1 25 0A25 25 0 0 1 0 25Z',a),(a,b)=>r(0,0,12.5,12.5,a)+r(12.5,12.5,12.5,12.5,a),(a,b)=>c(12.5,12.5,12.5,a)+c(12.5,12.5,5,b)];
const PAIRS=[[K,W],[R,W],[B,W],[Y,B],[Y,K],[W,R],[W,B],[W,K],[R,Y],[B,Y],[K,Y],[R,P],[B,S],[K,S],[G,W],[W,G],[K,P],[Y,R]];
const rng=s=>{let n=2166136261;for(const q of s)n=Math.imul(n^q.charCodeAt(0),16777619);return()=>{n=Math.imul(n^n>>>15,2246822507)+0x6d2b79f5|0;return((n^n>>>13)>>>0)/4294967296}};
// w by hgt cells of 25; the motif fills a square of m cells at mx,my (m = 0 for a plain pattern)
function draw(name,seed,w,hgt,m,mx,my){
  const u=rng(seed),grid={};let s='';
  for(let y=0;y<hgt;y++)for(let x=0;x<w;x++){if(m&&x>=mx&&x<mx+m&&y>=my&&y<my+m)continue;
    let q,t,n=0;do{q=PAIRS[u()*PAIRS.length|0];t=u()*TILE.length|0;n++}while(n<12&&[grid[(x-1)+','+y],grid[x+','+(y-1)]].some(g=>g&&(g[0]===q[1]||g[1]===t)));
    grid[x+','+y]=[q[1],t];s+=`<g transform="translate(${x*25} ${y*25})">${r(0,0,25.2,25.2,q[1])}${TILE[t](q[0],q[1]===Y?R:Y)}</g>`}
  if(m)s+=`<svg x="${mx*25}" y="${my*25}" width="${m*25}" height="${m*25}" viewBox="0 0 100 100">${(Object.hasOwn(MOTIFS,name)?MOTIFS[name]:MOTIFS.three)()}</svg>`;
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w*25} ${hgt*25}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block">${s}</svg>`}
return{names:Object.keys(MOTIFS),
  cover:(name,seed)=>{const u=rng(seed+'c');return draw(name,seed,4,4,3,u()<.5?0:1,u()<.5?0:1)},
  strip:(name,seed)=>draw(name,seed,4,2,2,[0,1,2][rng(seed+'s')()*3|0],0),
  page:seed=>draw('',seed,4,6,0,0,0)}
})();
if(typeof module!=='undefined')module.exports=Bauhaus;
