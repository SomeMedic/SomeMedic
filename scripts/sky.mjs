// Embroidered pixel badges, desk dioramas and transparent orbital layers.
import {Sprite,random} from './pixel.mjs'
import {seq,dot,text,box,motion} from './common.mjs'
import {flurry} from './holiday.mjs'

export const skyCSS=`
@keyframes skyGlint{0%,100%{opacity:.3}40%{opacity:1}70%{opacity:.55}}
@keyframes skyDrift{0%,100%{transform:translate(0,-2px)}50%{transform:translate(0,3px)}}
@keyframes skyPass{0%{transform:translate(-88px,96px) rotate(-16deg)}38%{transform:translate(62px,48px) rotate(-5deg)}74%{transform:translate(163px,58px) rotate(9deg)}100%{transform:translate(247px,95px) rotate(13deg)}}
@keyframes skySpin{to{transform:rotate(360deg)}}
@keyframes skyScan{to{transform:translateY(200px)}}
@keyframes skyFlash{0%,100%{transform:scale(.8)}15%,43%{transform:scale(1.18)}30%,60%{transform:scale(.9)}}
@keyframes skyBurst{0%{opacity:0;transform:translateY(45px) scale(.03)}10%{opacity:1;transform:scale(.05)}40%{opacity:1;transform:scale(.98)}75%,100%{opacity:0;transform:translateY(20px) scale(1.14)}}
@keyframes skyLeaves{0%{transform:translate(0,-25px) rotate(0)}50%{transform:translate(13px,99px) rotate(115deg)}100%{transform:translate(-8px,237px) rotate(320deg)}}
@keyframes skySignal{from{stroke-dashoffset:200}to{stroke-dashoffset:0}}
`
const star=(x,y,c,s=2)=>`<path d="M${x-s} ${y}h${s*2}m-${s} -${s}v${s*2}" stroke="${c}"/>`
const place=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
const moving=(anim,body)=>`<g ${motion(anim)}>${body}</g>`
const twinkle=(i,body)=>moving('skyGlint '+(2+i%4)+'s ease-in-out -'+(i*.47).toFixed(2)+'s',body)
const dash=(d,color,extra='')=>`<path d="${d}" fill="none" stroke="${color}" ${extra}/>`
const cap=(id,body)=>`<g clip-path="url(#${id})">${body}</g>`
const tau=2*Math.PI

// Each pixel is a stitch, with the highlights on the upper left.
const icons={
 winter:['......x......','..x..wxw..x..','...x..w..x...','.wwwx.w.xwww.','....xxwxx....','..x..www..x..','xwwwwwwwwwwwx','..x..www..x..','....xxwxx....','.wwwx.w.xwww.','...x..w..x...','..x..wxw..x..','......x......'],
 spring:['....ww.ww....','....wxxxw....','.....xxx.....','ww...wxw...ww','wxxw.xyx.wxxw','.wxxxyyyxxxw.','..xxxyyyxxx..','...wxyyyxw...','..wxxx.xxxw..','..xxxw.wxxx..','.wxxx...xxxw.','.wxw.....wxw.','..w.......w..'],
 summer:['.....xyx.....','..xy.xwx.yx..','..yxxxyxxxy..','...xyyyxyx...','.xxxydddyxxx.','xyyyddydxdyyx','.xxxdyddyxxx.','...xyyyxyx...','..yxxxyxxxy..','..xy.xwx.yx..','.....xyx.....','......g..gg..','......ggg....'],
 autumn:['......w......','.....wxw.....','...w.xyx.w...','...xwxyxwx...','.w.xxyyyxx.w.','wxxxyyyyyxxxw','.wxxxyyyxxxw.','..xxxyyyxxx..','..xxxxxyxxx..','.xxxxxyyxxxx.','.....yg......','.....g.......','....g........'],
 valentine:['.............','..xxx...xxx..','.xwwxx.xxwxx.','xwwxxxxxxxxxx','xwxxxxxxxxxxb','xxxxxxxxxxxbb','.xxxxxxxxxbb.','..xxxxxxxbb..','...xxxxxbb...','....xxxbb....','.....xbb.....','......b......','.............'],
 heart:['....xxxxx....','....xwwwx....','....xwwwx....','xxxxxwwwxxxxx','xwwwwwwwwwwwx','xwwwwwwwwwwwx','xwwwwwwwwwwwx','xxxxxwwwxxxxx','....xwwwx....','....xwwwx....','....xxxxx....'],
 birthday:['......w......','.....ywy.....','......y......','......w......','......w......','..wwwwwwwww..','.wwxwwywwxww.','.wbwwbbbbwbw.','.xxbwxxxxxxx.','.yyyyyyyyyyy.','.bbbbbbbbbbb.','wwwwwwwwwwwww'],
 cats:['...ww...ww...','..www...www..','..www...www..','.............','ww....x....ww','ww...xxx...ww','ww..xxwwx..ww','...xxwxxxx...','..xxxxxxxxx..','..xxxxxxxxx..','...xxx.xxx...'],
 code:['....wwwww....','...wxxxxxw...','..wxxdxdxxw..','..wxxxxxxxw..','..wdxxxxxdw..','..wwwwwwwww..','...dxxyxxd...','..dxxxxxxxd..','.yxwxxxxwxxy.','.wxdxxxyxdxw.','...xxyyyxx...','..ww.....ww..'],
 space:['.........xwww','.......xxwwww','......xxwwwwx','.....xwwwdwwx','..xxwwwddwwx.','.xxxwwwwwwx..','..xxwwwwwx...','...xxxxxx....','....xxxxy....','..yy..xxy....','.ywwy..yy....','yyw.....y....','y............'],
 halloween:['......g......','.....gg......','..yyygyyyy...','.yxyxxxxxyxx.','yxxxxxxxxxxxb','yxxwxxxxxwxxb','yxdwwxxwwddxb','yxxxxxxxxxxxb','.xywxxwxxwxbb','.bxxwwwwwxxb.','..bxxxxxxbb..','....bbbbb....']
}
const palettes={
 spring:['ff9fc5','ffe782','e55396'],summer:['ffba32','fff15d','ee642c'],autumn:['f68126','ffc53f','ae3615'],
 valentine:['ff547a','ffc78a','c92460'],heart:['f03152','ffd3a0','a62b4c'],halloween:['ff7219','ffaf2d','b63e1f'],
 cats:['ffac81','84f3d6','fa7873'],code:['3be5b5','fa60fb','2c59aa'],space:['5ab4ff','ff9035','3264e3'],
 birthday:['ff9cb7','ffcf72','a43474'],winter:['83dafa','bdfbff','579dee']
}
function emblem(id,size,x,y) {
  const [a,b,c]=palettes[id]
  const p=new Sprite(25,25)
  p.light(12,12,12,a,.5)
  for(const [r,line] of icons[id].entries()) for(const [i,k] of [...line].entries()) if(k!=='.'){
    p.put(i+6,r+7,'180d28',.75)
    p.put(i+6,r+6,{w:'fff8e6',g:'6fbb60',d:'512337',x:a,y:b,b:c}[k])
  }
  return p.image(x-size/2,y-size/2,size,size,'style="image-rendering:pixelated"')
}
export function skyBadge(t){
  return emblem(t.id,35,27,15)+star(11,18,t.secondary)+star(43,9,t.accent,3)
}
function scatter(t){
  const r=random(513)
  return seq(25,i=>{
    const x=Math.floor(r()*247),y=Math.floor(r()*209),color=i%2?t.accent:t.secondary
    return twinkle(i,i%5===0?star(x,y,color):dot(x,y,.8,color))
  })
}
function firework(x,y,n,color){
  const rays=seq(18,i=>{
    const a=i*tau/18,dx=Math.cos(a),dy=Math.sin(a),r=i%2?26:19
    return dash('M'+(dx*8).toFixed(1)+' '+(dy*8).toFixed(1)+'L'+(dx*r).toFixed(1)+' '+(dy*r).toFixed(1),color,'stroke-width="1.5"')+
      dot((dx*(r+4)).toFixed(1),(dy*(r+4)).toFixed(1),1.1,'#fff6c7')
  })
  return place(x,y,n%2?.82:1,moving('skyBurst 4.6s ease-out -'+(.8+n*1.08)+'s',rays))
}
function witch(){
  const p=new Sprite(85,58,12)
  p.light(63,33,15,'ff9121',.92)
  p.poly([[3,35],[24,37],[34,43],[1,54],[7,45]],'902e1f')
  for(let i=0;i<21;i++)p.line(3+p.rng()*10,36+p.rng()*17,29,41,p.pick(['dc6e23','ffb945','dc7025','ffe487']))
  p.line(26,37,27,44,'eb436b',2)
  p.line(29,39,79,29,'975338',3);p.line(29,39,79,29,'e8ac60')
  p.poly([[21,18],[46,20],[51,33],[27,35],[8,24],[24,27]],'41216a')
  p.poly([[12,21],[37,26],[48,19],[43,33],[25,30]],'9540cf')
  p.oval(48,19,8,8,'ad401f')
  p.rect(49,16,8,7,'ffbd71');p.rect(54,17,2,3,'321039')
  p.line(43,16,39,23,'eb7729',3);p.line(39,22,34,23,'ffae4a',2)
  p.poly([[30,14],[39,12],[41,5],[30,7],[41,1],[48,3],[55,12],[64,13],[62,16],[38,17]],'241039')
  p.line(40,11,52,10,'cc4581',3);p.rect(48,10,4,3,'ffd054')
  p.line(33,14,48,12,'ae67cb');p.line(43,2,51,8,'995ac2')
  p.poly([[44,22],[52,23],[50,29],[60,34],[35,39]],'33155e')
  p.line(46,24,42,32,'9451cc',4);p.line(51,26,62,29,'d176ef',2)
  p.line(49,35,54,48,'45205a',3);p.line(49,38,50,40,'ff8c45',3)
  p.line(52,44,54,46,'ff8543',3);p.rect(54,48,7,3,'331345')
  p.line(69,32,70,39,'e0b88d');p.oval(70,42,5,5,'ca4c28')
  p.rect(67,41,7,4,'ff9942');p.rect(69,41,3,3,'fff8a9')
  return p.image()
}
function station(){
  const p=new Sprite(90,54)
  p.line(4,26,84,26,'a6bfdf',3);p.line(4,25,84,25,'f2f8ff')
  for(const x of [7,17,28,54,65,75]){
    for(const y of [5,29]) {
      p.rect(x,y,9,20,'283779');p.rect(x,y,9,1,'cceaff')
      p.line(x,y,x,y+19,'ffc079');p.line(x+8,y,x+8,y+19,'bd8153')
      for(let j=1;j<6;j++)p.rect(x+1,y+j*3,7,1,'698de1')
    }
  }
  p.rect(39,9,12,34,'819abe');p.rect(40,11,4,30,'fafff4')
  p.rect(44,9,4,34,'c6e1ff')
  for(const y of [13,22,31,39])p.rect(39,y,12,2,'40527c')
  p.rect(33,21,24,9,'819abe');p.rect(33,21,24,4,'fbffff')
  p.line(44,0,44,10,'c4d3e7',2);p.line(50,40,53,48,'bdd7f6')
  p.rect(40,5,10,5,'aebdc7');p.rect(39,5,10,2,'ffffff')
  p.light(9,6,8,'5efbff',1);p.light(72,45,8,'ffbc44',1)
  return '<g transform="rotate(24 45 26)">'+p.image()+'</g>'
}

// Foreground tree lines with light catching individual leaf clusters.
function tree(p,x,y,h,id) {
  const colors = {
    winter:['14254c','315879','8acbdd','dbf3ff'],
    spring:['7a3557','e071aa','ffbfd2','fff2ed'],
    summer:['104355','167f66','6ab748','c0ed73'],
    autumn:['882a21','c8481c','fa8322','ffd45c'],
    halloween:['221932','48234c','692753','e88727']
  }[id]
  const w=Math.floor(h/3)
  p.line(x,y,x,y-h+3,'492832',2)
  for(let k=0;k<4;k++) {
    const j=y-h+h*.17*k,d=w*(k+1)*.24
    p.poly([[x-d,j+h*.27],[x,j],[x+d,j+h*.28]],colors[1])
    p.poly([[x,j+h*.05],[x,j+h*.26],[x+d,j+h*.28]],colors[0])
    for(let n=0;n<d*3;n++){
      const u=p.rng()*2-1,v=j+h*.21*Math.abs(u)
      p.rect(x+u*d,v+p.rng()*h*.07,2,2,p.pick(u<0?colors.slice(1):colors.slice(0,3)))
    }
  }
}
const nature=['winter','spring','summer','autumn']
function ridge(t,width,height,seed){
  const p=new Sprite(width,height,seed),id=t.id
  const ink=t.accent.slice(1), lit=t.secondary.slice(1)
  const random=()=>p.rng()
  if (nature.includes(id)||id==='halloween') {
    const dark={winter:'284777',spring:'653756',summer:'0b464b',autumn:'773523',halloween:'3a1c59'}[id]
    for(let i=0;i<width;i++){
      const y=height*(.7-.14*Math.sin(i*.052)-.048*Math.sin(i*.14))
      p.rect(i,y,1,height, dark,.7)
    }
    for(let i=0;i<width/8;i++){
      const x=random()*width
      const edge=Math.abs(x-width/2)*2/width
      tree(p,x,height-3,((random()+.16)*.69*edge+.12)*height,id)
    }
    for(let i=0;i<width;i++){
      const y=height-4-Math.round(Math.sin(i*.09)*1.5)
      p.rect(i,y,1,9,dark);p.rect(i,y,1,2,ink,.5)
      if(random()<.11)p.put(i,y,lit)
    }
    if(id==='halloween'){
      for(const x of [23,width-50]){p.rect(x,height-15,5,12,'120c20');p.rect(x-3,height-12,11,3,'120c20')}
    }
    for(let i=0;i<width/18;i++){
      const x=random()*width,y=height-random()*height*.75
      p.light(x,y,6,lit,.47);p.put(x,y,'ffefa9')
    }
  } else if(id==='code'||id==='heart'||id==='space'){
    for(let i=0;i<width;i+=8){
      const y=Math.ceil(random()*height*.67+height*.24)
      p.rect(i,y,7,height,'193049');p.rect(i,y,7,1,ink,.45)
      for(let j=y+2;j<height;j+=4)for(let k=0;k<2;k++)if(random()<.64)p.rect(i+k*3+1,j,2,2,p.pick([ink,lit]),.62)
    }
    if(id==='heart')for(let x=0;x<width;x+=54){
      let y=height-8
      for(const [a,b,i,j] of [[0,0,15,0],[15,0,20,-3],[20,-3,23,0],[23,0,26,0],[26,0,30,-13],[30,-13,34,5],[34,5,37,0],[37,0,53,0]]){
        p.line(x+a,y+b,x+i,y+j,'ff7288')
      }
    }
  } else if(id==='cats'){
    for(let x=0;x<width;x+=8) {
      const y=height-6-3*Math.sin(x/14),c=x%48===0?ink:lit
      p.line(x,y,x+8,height-6-3*Math.sin((x+8)/14),c,1)
      if(random()<.24){
        const r=3+random()*5
        p.oval(x,y-3,r,r,c)
        for(let i=-1;i<=1;i++)p.line(x-r*.55+i*2,y-3-r*.46,x+r*.5+i*2,y-3+r*.56,'be4860')
      }
    }
  } else {
    for(let i=0;i<width;i+=4) {
      const y=random()*height
      if(id==='birthday'){
        p.rect(i,y,2,3,p.pick([ink,lit,'5ee1d5','ff82ab']),.86)
      } else {
        const y2=height-4-4*Math.sin(i/26)
        p.line(i,y2,i+4,height-4-4*Math.sin((i+4)/26),'5d977e',2)
        p.line(i,y2,i+4,y2-4,'296e4c',2)
        if(i%12===0) {
          p.oval(i,y2-2,4,3,'9e2357');p.oval(i,y2-3,3,2,ink)
          p.rect(i-2,y2-4,2,2,'ffe1e6')
        }
      }
    }
  }
  return p
}
export function skyFooter(t){
  return ridge(t,456,23,12).image(4,1)+box(9,24,446,1,0,t.accent,'opacity=".48"')
}

function yarn(){
  const strands=[]
  for(let i=0;i<5;i++){
    const white=['#ff9b85','#ff886f','#ffcf99','#f59190','#ec7675'][i]
    strands.push(`<g transform="rotate(${72*i} 123 109)">`+
      seq(15,k=>dash(`M5 ${74-k*6}Q123 ${132-k*4} 244 ${53-k*6}`,'#922951','stroke-width="8"')+
        dash(`M5 ${74-k*6}Q123 ${132-k*4} 244 ${53-k*6}`,white,'stroke-width="4"'))+'</g>')
  }
  return `<defs><clipPath id="yarn"><circle cx="123" cy="108" r="101"/></clipPath>
<radialGradient id="ball-light" cx=".35" cy=".24" r=".76"><stop stop-color="#ffffbc" stop-opacity=".31"/><stop offset=".58" stop-color="#a83269" stop-opacity=".1"/><stop offset="1" stop-color="#390738" stop-opacity=".76"/></radialGradient></defs>`+
  cap('yarn',dot(123,108,101,'#bc4054')+'<g style="transform-origin:123px 108px;animation:skySpin 23s linear infinite">'+strands.join('')+'</g>'+dot(123,108,101,'url(#ball-light)'))+
  dash('M112 187Q182 225 195 184C212 151 237 175 217 184Q198 189 214 163T246 127','#fb9778','stroke-width="4"')
}
function wireframe(){
  const green='#37f7aa'
  return dot(123,108,102,'#031b20','opacity=".85"')+
    '<g transform="rotate(-18 123 108)" fill="none" stroke="#34ffc3" stroke-width=".72">'+
    seq(9,i=>`<ellipse cx="123" cy="108" rx="${(101*Math.cos(i*Math.PI/18)).toFixed(2)}" ry="101"/>`)+
    seq(17,i=>{
      const u=(i-8)*Math.PI/18
      return `<ellipse cx="123" cy="${(108-101*Math.sin(u)).toFixed(2)}" rx="${(101*Math.cos(u)).toFixed(2)}" ry="${(16*Math.cos(u)).toFixed(2)}"/>`
    })+'</g>'+box(16,8,211,2,0,green,motion('skyScan 4s linear')+' class="motion" opacity=".86"')+
    dash('M3 194H241M8 199H236M10 206H234M11 214H233M0 202L247 147','#d756ff','opacity=".8"')+
    seq(15,k=>dash(`M${k*11+45} 194L${k*18-4} 215`,'#b348ef'))+
    dot(123,108,101,'none','stroke="'+green+'" stroke-width="1.6"')
}
function cities(t){
  const points=[[49,102],[78,126],[112,73],[130,101],[158,68],[189,85],[201,156],[156,143]]
  return points.map(([x,y],i)=>{
    const [a,b]=points[(i+2)%points.length]
    const d=`M${x} ${y}Q${(a+x)/2} ${Math.min(y,b)-34} ${a} ${b}`
    return dash(d,'#fb355b','stroke-width="1.3"')+dash(d,'#ffeabf','stroke-dasharray="9 91" style="animation:skySignal 3.7s linear infinite"')+
      place(x,y,1,moving('skyFlash 2.72s ease-in-out -'+i*.08+'s',dot(0,0,9,'#fe344f','opacity=".36"')+dot(0,0,4,'#ff4165')+dot(0,0,2,t.secondary)))
  }).join('')
}
function orbiting(t) {
  const bodies=t.id==='space'?'<g transform="rotate(-7 123 108)">'+station()+'</g>':witch()
  return '<g style="transform:translate(76px,29px);animation:skyPass 19s linear -9s infinite">'+bodies+'</g>'
}
function branches(t) {
  const id=t.id
  const forest=ridge(t,247,51,16)
  const mist=seq(14,i=>{
    const x=i*19%234+6
    return place(x,0,1,moving('skyLeaves '+(11+i%7)+'s linear -'+(i*7%13)+'s',emblem(id,id==='spring'?13:18,0,0)))
  })
  return forest.image(0,164)+(id==='winter'?flurry(0,0,247,205,33,16):
    id==='halloween' ? '' :
    id==='summer'?seq(24,i=>place(8+i*31%235,116+i*17%87,1,moving('skyDrift 3s ease-in-out -'+i*.33+'s',twinkle(i,dot(0,0,5,'#c9f447','opacity=".19"')+dot(0,0,1.4,'#faff97'))))):
    '<g class="motion">'+mist+'</g>')
}
function partner(){
  return seq(2,i=>'<g style="transform-origin:123px 108px;animation:skySpin 18s linear -'+i*9+'s infinite">'+
    place(57,27,1,'<g style="animation:skySpin 18s linear -'+i*9+'s reverse infinite">'+emblem('valentine',45,0,0)+'</g>')+'</g>')
}
export function skyOrbit(t){
  const id=t.id
  const terrain=nature.includes(id)||id==='halloween'?branches(t):''
  const effects={
    space:()=>dash('M4 143Q97 12 242 58','#d2e7fa','opacity=".56" stroke-dasharray="3 4"')+orbiting(t)+
      place(187,148,.6,moving('skyDrift 7s ease-in-out',emblem(id,77,0,0))),
    halloween:()=>dot(171,44,32,'#ff892c','opacity=".22"')+dot(171,44,26,'#ffe7a7')+orbiting(t),
    heart:()=>cities(t),cats:yarn,code:wireframe,
    valentine:()=>dash('M57 27A104.5 104.5 0 1 0 189 189A104.5 104.5 0 1 0 57 27','#ffbbcf','opacity=".76" stroke-dasharray="2 4"')+partner(),
    birthday:()=>firework(49,63,0,t.accent)+firework(184,56,1,'#ffe065')+firework(200,157,2,t.secondary)+firework(62,143,3,'#81ffee')
  }
  return '<svg width="247" height="215" overflow="hidden">'+scatter(t)+(effects[id]?.()||'')+terrain+'</svg>'
}

const notes={
  winter:['# Night log','Windows frosted','Tea on the desk'],
  spring:['# Blossom watch','Sakura in bloom','Petals on the keys'],
  summer:['# Summer log','Fireflies online','The window is open'],
  autumn:['# Autumn log','Maples turning gold','Rain after dark'],
  valentine:['# Pair programming','Two cats, one desk','Hearts connected'],
  space:['# Telemetry','Altitude    408 km','Speed     7.66 km/s'],
  birthday:['# Release notes','v4.0.0','SomeMedic since 2023'],
  cats:['# Terminal','> meow meow meow','Keyboard occupied'],
  code:['# Build complete','Level 256 unlocked','All tests passed'],
  heart:['# Cardiac monitor','ECG signal online','Pulse detected'],
  halloween:['# Ghost process','Candlelight mode','Bats in the attic']
}
export function editorNotes(t) {
  return notes[t.id]
}
function diorama(t) {
  const id=t.id
  const bottom=ridge(t,143,36,40).image(0,30)
  const badge=()=>moving('skyDrift 4s steps(6)',emblem(id,75,70,37))
  if(id==='space')return bottom+place(37,9,.68,moving('skyDrift 7s ease-in-out',station()))
  if(id==='code')return bottom+text(68,34,'256',30,t.ink,'class="mono" font-weight="bold" text-anchor="middle"')+
    dash('M32 13h-6v24h6M105 13h6v24h-6',t.secondary,'stroke-width="2"')
  if(id==='birthday')return bottom+firework(29,22,2,t.secondary)+firework(108,22,0,t.accent)+badge()
  if(id==='heart')return badge()+bottom
  if(id==='cats'||id==='halloween')return bottom+badge()
  if(nature.includes(id)) return bottom+badge()
  return bottom+moving('skyDrift 5s ease-in-out',emblem(id,47,50,32))+moving('skyDrift 5s ease-in-out -1s',emblem(id,59,80,25))
}
export function themeTrim(t,compact,interactive) {
  const id=t.id
  const trim=constellation(t)
  const marks=seq(4,i=>emblem(id,16,13,94+i*26))
  return trim+(!compact?marks+place(1,184,1,diorama(t)):'')+
    (interactive?place(0,250,1,skyFooter(t)):'')
}

function constellation(t) {
  const {id,accent:a,secondary:b}=t
  const p=new Sprite(176,76,422),rnd=()=>p.rng(),ink=a.slice(1),tint=b.slice(1)
  const glow=(x,y,c)=>{p.light(x,y,8,c,.8);p.rect(x-1,y-1,3,3,c);p.put(x,y,'ffffff')}
  let objects=''
  if(nature.includes(id)) {
    const leaves={
      spring:['668736','78b077','b9f283'],winter:['5f9cc4','a2d4f9','ebf8ff'],
      summer:['198060','55b663','9adc49'],autumn:['a13d1d','e5802f','f2c845']
    }[id]
    for(let k=0;k<7;k++){
      const x=10+24*k,y=Math.floor(11+rnd()*21)
      p.line(x,-1,x+12,y,leaves[0],2)
      for(let j=0;j<14;j++){
        const u=rnd(),v=x+12*u,w=y*u
        p.line(v,w,v+rnd()*17-8,w+7*rnd(),p.pick(leaves),2)
        if(id==='winter')p.line(v,w,v,w+12*rnd(),ink)
      }
      if(k%2===1||id==='spring')objects+=emblem(id,24+Math.floor(rnd()*15),x+10,y+5)
      glow(x,y,tint)
    }
  } else if(id==='space'){
    p.light(100,27,38,tint,.56);p.oval(100,27,18,18,'422b87')
    p.oval(98,24,16,15,'8850ce');p.oval(95,20,12,10,'ce91ff')
    for(let i=0;i<5;i++)p.line(84+i,16+i*5,100+i*4,13+i*5,ink,2,.54)
    for(let j=0;j<3;j++)for(let i=0;i<=120;i++){
      if(i>60&&i<104)continue
      const u=i*tau/120
      p.put(100+34*Math.cos(u),27+6*Math.sin(u)-9*Math.cos(u)+j,j===1?'eee7ff':'c278ff')
    }
    objects+=moving('skyDrift 6s ease-in-out',emblem('space',43,37,43))
  } else if(id==='code'){
    for(let i=0;i<5;i++){
      const x=6+i*25,y=6+i*7
      p.line(x,0,x,y,ink,1,.71);p.line(x,y,x+16,y+16,ink,1,.71)
      p.line(x+16,y+16,x+35,y+16,tint,1,.8)
      glow(x+35,y+16,i%2?ink:tint)
    }
    objects+=emblem(id,39,149,16)
  } else if(id==='heart'){
    objects+=dash('M10 18H45L48 14 51 18H58L64 6 74 38 80 19H108L111 13 119 21H124',b,'stroke-width="1.5"')+
      place(145,17,1,moving('skyFlash 2.72s linear',emblem(id,42,0,0)))
    glow(80,20,tint)
  } else if(id==='halloween'){
    for(let i=0;i<6;i++){
      const theta=(.03+.094*i)*Math.PI
      p.line(174,0,174-91*Math.cos(theta),73*Math.sin(theta),'c89af4',1,.45)
      for(let k=1;k<=5;k++)p.line(174-15*k*Math.cos(theta),12*k*Math.sin(theta),174-15*k*Math.cos(theta-.29),12*k*Math.sin(theta-.29),'d7b2ff',1,.45)
    }
    objects+=emblem(id,43,105,22)+emblem(id,33,142,52)
    for(let n=0;n<3;n++) {
      const x=22+n*24,y=20+Math.sin(n*3.8)*15
      p.poly([[x-9,y-4],[x,y],[x+9,y-4],[x+5,y+2],[x,y+5],[x-5,y+2]],tint)
    }
  } else if(id==='birthday'){
    objects+=dash('M0 0Q84 45 176 0','#edba96')
    for(let i=1;i<9;i++){
      const x=i*20,y=90*(x/176)*(1-x/176)
      p.poly([[x-7,y],[x+7,y],[x,y+14]],p.pick([ink,tint,'5bdcd7','ffa26c']))
      glow(x-8,y,ink)
    }
    objects+=emblem(id,35,139,44)
  } else if(id==='cats'){
    objects+=seq(5,i=>place(26+i*32,18+i%2*15,1,'<g transform="rotate(65)">'+emblem('cats',29,0,0)+'</g>'))
    objects+=dash('M19 0C25 14 4 39 34 48Q118 70 170 45',a,'opacity=".78"')
  } else {
    objects+=seq(4,i=>{
      const x=28+i*38,y=[23,39,25,48][i]
      return dash('M'+x+' 0v'+y,a,'opacity=".55" stroke-dasharray="2 2"')+
        place(x,y,1,moving('skyDrift '+(3+i)+'s ease-in-out -'+i*.8+'s',emblem(id,i%2?39:29,0,0)))
    })
  }
  return place(288,0,1,p.image()+objects+seq(8,i=>twinkle(i,star(8+i*31%155,9+i*19%52,i%2?a:b,i%3===0?2.5:1))))
}
