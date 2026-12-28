// Small hand-painted objects share one transparent plane. The independently
// moving elements are SVG so the still scene needs no second illustration.
import { Festive, red, gold } from './holiday.mjs'
import { motion, seq } from './common.mjs'

const tau = Math.PI * 2
const cream = 'fff4c8'
const berry = ['4c0f32','96113b','d82256','ff5682','ffc5a6']
const blue = ['1b1754','343c95','4267dc','6fcaff','deffff']
const teal = ['062b44','125464','15989e','42eabe','eeffd1']
const candy = [berry,blue,gold,teal]
const blush = ['732348','b03962','ed689a','ff98bb','ffeddb']
const white = ['503344','ab7a79','eeccbc','ffecd8','fff7e0']
const ginger = ['451e2d','91372a','d9672d','ffab4e','fff1b2']
const night = ['090e20','202239','35344d','656083','c4adc5']
const sprite = (s, x, y, w=s.w, h=s.h) => s.image(x,y,w,h,'style="image-rendering:pixelated"')
const animated = (art,animation) => '<g '+motion(animation)+'>'+art+'</g>'
const styles = `<style>
@keyframes driftUp{0%,100%{transform:translate(0,0)}40%{transform:translate(2px,-5px)}70%{transform:translate(-2px,-3px)}}
@keyframes flick{0%,100%{opacity:1}55%{opacity:.44}68%{opacity:.9}}
@keyframes peek{0%,16%,52%,100%{transform:translateY(0)}27%,40%{transform:translateY(3px)}70%{transform:translateY(-1px)}}
@keyframes keyPress{0%,4%,31%,35%,100%{transform:translateY(0);opacity:0}8%,25%{transform:translateY(4px);opacity:1}}
@keyframes scatter{0%{transform:translate(0,-10px);opacity:0}15%,78%{opacity:.95}100%{transform:translate(6px,49px);opacity:0}}
@keyframes boom{0%,4%{transform:scale(0);opacity:0}12%{opacity:1}25%{transform:scale(.88);opacity:1}43%,100%{transform:scale(1.16);opacity:0}}
@keyframes systole{0%,28%,60%,100%{transform:scale(1)}10%{transform:scale(1.06)}36%{transform:scale(1.035)}}
@keyframes cardio{0%{transform:translateX(0)}100%{transform:translateX(-95px)}}
</style>`

function stroke(s,path,c,width=1,a=1) {
  for(let i=1;i<path.length;i++)s.line(...path[i-1],...path[i],c,width,a)
}
function heart(s,x,y,z,p=berry) {
  const rows=['01100110','13311331','13433321','13333221','01232210','00122100','00011000']
  rows.forEach((line,j)=>[...line].forEach((k,i)=>{if(+k)s.rect(x+(i-4)*z,y+(j-3)*z,z,z,p[+k])}))
}
function rose(s,x,y,r) {
  for(let i=0;i<6;i++){
    const a=i*tau/6,dx=Math.cos(a),dy=Math.sin(a)
    s.oval(x+dx*r,y+dy*r,r*.78,r*.47,'122238')
    s.oval(x+dx*r,y+dy*r-1,r*.65,r*.36,i%2?'247064':'154844')
    s.line(x+dx*r,y+dy*r,x+dx*r*1.5,y+dy*r*1.15,'6bb47a')
  }
  const p=s.pick([blush,berry,berry])
  s.oval(x,y+1,r+1,r,'3e1034')
  for(let i=0;i<8;i++){
    const a=i*tau/8,px=x+Math.cos(a)*r*.61,py=y+Math.sin(a)*r*.61
    s.oval(px,py,r*.52,r*.5,p[1])
    s.oval(px-.5,py-1,r*.43,r*.36,p[2])
    s.line(px-2,py-2,px+1,py-2,p[3])
  }
  s.oval(x,y,r*.62,r*.66,p[1])
  for(let i=0;i<58;i++){
    const d=.58*r*(1-i/58), a=i*.193
    s.rect(x+d*Math.sin(a),y+d*Math.cos(a),2,2,p[i%28<7?4:3])
  }
}
function roses(s,x,y,length,bend=12) {
  for(let dx=0;dx<=length;dx+=2){
    const h=y+bend*Math.sin(dx*Math.PI/length)
    s.rect(x+dx,h-2,3,4,'18503f')
    if(dx%6===0){
      s.line(x+dx,h,x+dx+5,h+s.pick([-6,5,8]),s.pick(['145147','288369','43946c']),3)
      if(dx%18===6)s.bulb(x+dx,h-3+s.rng()*12,'gold')
    }
  }
  for(let dx=13;dx<length;dx+=32+s.rng()*16){
    const cy=y+bend*Math.sin(dx*Math.PI/length)
    rose(s,x+dx,cy,6+s.rng()*3)
    rose(s,x+dx+9,cy+6,4)
  }
}

function kitten(fur,patches=false) {
  const s = new Festive(55,49)
  for (const side of [0,1]) {
    const x=side?46:8, k=side?-1:1
    s.poly([[x,2],[x+k*3,2],[x+k*18,16],[x-k*3,23]],fur[0])
    s.poly([[x,4],[x+k*4,4],[x+k*16,16],[x-k*1,21]],fur[3])
    s.poly([[x+k*2,8],[x+k*10,16],[x+k*2,19]],'df8185')
  }
  s.oval(27,26,24,16,fur[0])
  s.oval(27,25,23,16,fur[2])
  s.oval(27,23,22,14,fur[3])
  s.oval(29,27,15,10,fur[4])
  if(patches) {
    s.poly([[9,4],[12,4],[22,10],[28,11],[24,13],[21,18],[15,20],[11,25],[5,27],[6,19],[8,16]],'d87e3a')
    s.poly([[48,4],[42,6],[36,11],[33,12],[38,19],[45,20],[50,24]],'393043')
    s.rect(12,13,7,2,'ffbd64')
    s.rect(16,16,3,2,'ffbd64')
  }
  for (const x of [17,38]) {
    s.oval(x,24,3,4,'11132a')
    s.rect(x-1,25,3,2,'47cfc0')
    s.rect(x-2,21,2,2,'ffffff')
    s.rect(x-2,29,5,2,'f78887')
    s.oval(x,41,7,5,fur[0])
    s.oval(x,40,6,5,fur[3])
    s.oval(x,39,5,3,fur[4])
    for(const z of [-2,2])s.rect(x+z,41,1,4,fur[2])
  }
  for(const k of [-1,1]){
    for(const y of [27,30])s.line(27+k*17,y,27+k*26,y+(y===27?-2:2),fur===night?'ac9bac':'e2c4ad')
    s.line(27,29,27+3*k,31,'5d344b')
  }
  s.rect(25,27,5,2,'bd4a70')
  s.rect(26,27,2,1,'ff958d')
  return s
}
function cat(x,y,w,fur,patches=false) {
  return animated(sprite(kitten(fur,patches),x,y,w,Math.round(w*49/55)),'peek 7s steps(5) -'+(x%7)+'s')
}
function shelf(s,x,y,w) {
  s.rect(x+2,y+4,w-4,5,'111022')
  s.rect(x,y,w,6,'643630')
  s.rect(x,y,w,2,'c27f58')
  s.rect(x+3,y+2,w-8,1,'a86a48')
  for (const a of [x+9,x+w-12])s.poly([[a-3,y+6],[a+5,y+6],[a,y+13]],'4b2831')
}
function envelope(s,x,y,w) {
  const h=Math.round(w*.59),m=x+w*.5
  s.rect(x-1,y-1,w+2,h+3,'73233b')
  s.rect(x,y,w,h,'ebac92')
  s.poly([[x,y+h],[m,y+8],[x+w,y+h]],'ffdec1')
  s.poly([[x,y],[m,y+h*.69],[x+w,y]],'b55366')
  s.poly([[x,y],[m,y+h*.58],[x+w,y]],'fff0cc')
  heart(s,m,y+h*.57,Math.floor(w/23))
}
function love(s,room,ide) {
  const w=s.w
  let art=''
  if(room) {
    roses(s,0,-3,320,13)
    roses(s,428,-4,305,16)
    roses(s,-9,288,206,7)
    roses(s,516,287,214,7)
    s.light(628,111,104,'fe3378',.46)
    for(const [x,y] of [[34,35],[185,50],[282,78],[480,61],[693,82]]){
      s.line(x,9,x,y,'c27c72')
      s.light(x,y,17,'ff466a',.76)
      heart(s,x,y,2,blush)
    }
    // A neon heart hanging from the bookshelf.
    const outline=[[637,100],[624,87],[609,87],[598,98],[598,113],[637,153],[676,113],[676,98],[665,87],[650,87],[637,100]]
    for(const x of [609,665])s.line(x,66,x,87,'894762')
    for(const [c,d,a] of [['ff0e77',9,.08],['e91b5e',6,.42],['ff5484',4,1],['ffe5d8',2,1]])
      stroke(s,outline.map(([x,y])=>[x-Math.floor(d/2),y-Math.floor(d/2)]),c,d,a)
    s.candle(40,226,12,13,blush)
    s.candle(59,226,11,9,berry)
    envelope(s,120,219,65)
    rose(s,105,244,10);rose(s,116,252,7)
    rose(s,568,247,11);rose(s,586,251,7)
    art+=cat(258,200,35,white)
    art+='<g clip-path="url(#window)">'+seq(12,i=>animated('<path d="M'+(322+(i*29)%106)+' '+(46+i*29%133)+'h2v-2h2v2h2v3l-3 3-3-3Z" fill="#ff8baa"/>','scatter 5s steps(34) -'+(i*.43).toFixed(2)+'s'))+'</g>'
    art+=animated('<path d="M620 108h12v-4h10v4h12v17h-34Z" fill="#ff6489" opacity=".25"/><path d="M620 108l17 13 17-13m-34 0h34v17h-34Z" fill="none" stroke="#ffb1b4" stroke-width="2"/>','flick 3s ease-in-out')
  } else {
    roses(s,-4,0,w+9,8)
    roses(s,-3,195,98,2);roses(s,w-75,196,83,1)
    envelope(s,ide?19:280,ide?143:140,50)
    rose(s,ide?70:279,166,9)
    s.candle(ide?91:42,143,11,27,berry)
    s.candle(ide?79:58,145,8,16,blush)
    shelf(s,ide?272:55,69,62)
    art+=cat(ide?280:63,33,46,white)
  }
  return art
}

function paw(s,x,y,p) {
  s.oval(x,y,5,3,p[3],.9)
  for(let i=0;i<4;i++)s.oval(x-6+i*4,y-5-(i===1||i===2?3:0),1.5,2,p[4])
}
function yarn(s,x,y,r,p) {
  s.ball(x,y,r,p)
  for(let j=0;j<5;j++) {
    const k=j/5
    s.line(x-r*(.84-.64*k),y+(.22+.69*k)*r,x+r*(.24+.6*k),y-r*(.95-.68*k),p[j%2?2:3],2)
    s.line(x-r*(.8-.6*k),y-r*(.42+.44*k),x-r*(.52-.58*k),y-r*(.1+.4*k),p[3])
    s.line(x+r*(.88-.4*k),y+r*(.35+.5*k),x+r*(.56-.6*k),y+r*(.11+.54*k),p[4],1,.8)
  }
}
function takeover(s,room,ide) {
  let art=''
  const h=s.h
  const x=room?92:ide?12:285, y=room?230:h-42, w=room?76:56, side=Math.round(w*.24)
  const height=room?27:h-y
  s.rect(x,y,w,height,'9b4b28')
  s.rect(x,y,w-side,height,'d48a4a')
  s.rect(x,y+2,w-side,4,'76432a')
  s.rect(x+w*.45,y,7,height,'e39f5c')
  s.poly([[x,y],[x+w-side,y],[x+w-side-5,y+10],[x-6,y+10]],'f1b969')
  s.poly([[x+w-side,y],[x+w,y],[x+w+5,y+8],[x+w-side+4,y+8]],'ac6432')
  s.rect(x,y,w,2,'ffd386')
  paw(s,x+13,y+20,night)
  if(room) {
    art+=cat(103,201,39,white,true)+cat(594,111,91,ginger)+cat(452,94,49,night)
    yarn(s,198,236,20,berry)
    yarn(s,559,246,13,teal)
    s.light(641,151,52,'f27925',.25)
    shelf(s,567,178,144)
    for(const [a,b,p] of [[55,215,blue],[36,215,ginger],[703,242,berry],[227,214,teal]])yarn(s,a,b,11,p)
    const trail=[[30,31],[62,14],[90,24],[122,13],[151,32],[179,18],[206,39],[235,27],[263,51],[292,49],[302,78],[311,92],[470,18],[498,38],[518,19],[567,40],[599,20],[625,41],[652,25]]
    for (const [i,[a,b]] of trail.entries())paw(s,a,b,i%3===0?blush:ginger)
    for(const [a,b,p] of [[690,74,berry],[661,98,teal],[587,79,gold]]){
      s.line(a,0,a,b,'e4aa84')
      yarn(s,a,b,9,p)
    }
    s.light(614,139,90,'fc8b3c',.19)
    art+='<g clip-path="url(#window)">'+cat(319,59,39,white,true)+'</g>'
  } else {
    art+=cat(x+3,y-31,44,white,true)
    shelf(s,ide?266:20,85,73)
    art+=cat(ide?270:25,36,62,ginger)
    yarn(s,ide?301:44,163,18,teal)
    yarn(s,ide?74:273,182,13,berry)
    for(let i=0;i<12;i++)paw(s,14+i*29,15+i%2*15,i%3===0?blush:ginger)
  }
  if(room||ide) {
    const taps = new Festive(28,26)
    taps.light(14,13,13,'ff9674')
    paw(taps,14,16,ginger)
    for(const side of [0,1]){
      const x=room?445+39*side:143+55*side
      art+=animated(sprite(taps,x,room?224:139),'keyPress 1.75s steps(4) -'+side*.66+'s')
    }
  }
  const fade=room?7:2
  for(let i=0;i<s.w;i++){
    const j=h-(room?13:6)+fade*Math.sin(i*.043)
    s.rect(i,j,2,2,'f67879')
    if(i%105===15)paw(s,i,j-6,i%2?ginger:teal)
  }
  return art
}

function balloons(x,y,scale) {
  const s=new Festive(77,116)
  for(const [a,b,r,p] of [[20,21,15,blue],[54,35,15,teal],[24,57,15,gold],[39,35,17,berry]]){
    s.line(a,b+r,38,111,p[3])
    s.poly([[a,b+r],[a-3,b+r+9],[a+4,b+r+9]],p[2])
    for(let i=0;i<4;i++)s.oval(a-i*2,b-i*2,r-i*3,r+4-i*3,p[i])
    s.oval(a-6,b-8,3,5,p[4])
    s.rect(a-10,b-3,2,3,cream)
    s.light(a-6,b-7,13,p[4],.5)
  }
  s.bow(39,106,.52)
  return animated(sprite(s,x,y,77*scale,116*scale),'driftUp 3.6s steps(8) -'+(x%3)+'s')
}
function bunting(s,x,y,w,rows) {
  for(let j=0;j<rows;j++){
    const at=i=>[x+(j+i/7)*w/rows,y+10*Math.sin(i*Math.PI/7)]
    for(let i=0;i<7;i++){
      const [a,b]=at(i),[c,d]=at(i+1),m=Math.round((a+c)*.5),z=s.w>400?17:12,p=candy[(i+j)%4]
      s.line(a,b,c,d,'ffbc75',2)
      s.poly([[a+2,b],[c-2,d],[m,b+z]],p[1])
      s.poly([[a+3,b],[c-4,d],[m-2,b+z-2]],p[3])
      s.line(a+6,b+3,m,b+z-4,p[4],1,.8)
      s.bulb(a,b+1,'gold')
    }
  }
}
function cake(s,x,y,r) {
  s.oval(x,y,r+7,6,'66334c')
  s.oval(x,y-2,r+9,5,'b1d8e4')
  s.oval(x,y-3,r+4,5,cream)
  for(let level=0;level<2;level++){
    const radius=r*(level?.71:1),h=r*.65,cy=y-level*h
    const p=level?berry:blue
    for(let i=-Math.floor(radius);i<=radius;i++){
      const depth=Math.sqrt(1-(i/radius)**2),a=x+i,b=cy+depth*6-5
      s.rect(a,b-h,1,h,p[i/radius>.5?1:2])
      s.rect(a,b-h*.5,1,3,'ffe0a1')
      s.rect(a,b-h,1,h*.18+Math.sin(i*.44)*2+i%3,cream)
      s.rect(a,b-h,1,2,'ffffff')
      if(i%6===0)s.oval(a,b-1,3,2,'f7b9ac')
      if(i%3===0)s.rect(a,b-h*.4+s.rng()*3,1,2,s.pick([cream,'ffa696']))
    }
    s.oval(x,cy-h-5,radius,5,'fff3c3')
    for(let i=0;i<6;i++){
      const px=x+Math.round(radius*(i-2.5)*.32)
      s.oval(px,cy-h-6,3,4,'e94060')
      s.rect(px-2,cy-h-8,2,2,'ffa57a')
    }
  }
}
function party(s,room,ide) {
  const w=s.w
  let art=''
  if(room) {
    bunting(s,-5,1,325,2);bunting(s,437,0,296,2)
    art+=balloons(647,62,.95)+balloons(542,63,.78)
    s.light(624,146,66,'ffad2a',.51)
    shelf(s,572,187,97)
    cake(s,621,183,35)
    s.oval(621,97,4,6,'ff8e26')
    s.oval(621,98,2,4,cream)
    s.rect(621,101,1,4,'fff3af')
    s.light(621,97,18,'ffae21',.76)
    art+='<text x="621" y="126" font-family="monospace" font-size="26" font-weight="900" text-anchor="middle" fill="#fff3ca" stroke="#ba3a65" stroke-width="3" paint-order="stroke">4</text>'
    s.gift(89,220,49,37,teal,berry);s.gift(127,231,38,25,berry,gold);s.gift(107,205,24,15,blue,gold)
    s.gift(555,239,28,20,blue,teal);s.gift(677,230,32,29,berry,gold)
    for(const x of [18,48,76,202,256,306,486,533,575,716])s.bulb(x,275,x%4?'mint':'gold',true)
    art+='<g clip-path="url(#window)">'+seq(4,i=>{
      const a=seq(17,j=>{
        const t=tau*j/17,co=Math.cos(t),si=Math.sin(t)
        return '<path d="M'+(co*10).toFixed(1)+' '+(si*10).toFixed(1)+'l'+(co*10).toFixed(1)+' '+(si*10).toFixed(1)+'m'+(co*4).toFixed(1)+' '+(si*4).toFixed(1)+'h1" stroke="#'+candy[i][3]+'" stroke-width="2"/>'
      })
      return '<g transform="translate('+[353,415,405,345][i]+' '+[122,65,115,89][i]+')">'+animated(a,'boom 5s steps(20) -'+i*1.3+'s')+'</g>'
    })+'</g>'
  } else {
    bunting(s,-3,0,w+9,2)
    art+=balloons(ide?270:24,27,.89)
    s.gift(ide?9:269,148,54,45,teal,berry)
    s.gift(ide?53:308,158,39,34,berry,gold)
    cake(s,ide?300:50,192,27)
  }
  for(let i=0;i<(room?185:96);i++){
    const x=s.rng()*w,y=s.rng()*s.h
    if(room ? (x<300 && y>62 && y<211) || (x>315 && x<540 && y>120 && y<260) : (x>92&&x<264&&y>24)) continue
    const color=s.pick(candy)[3]
    s.line(x,y,x+s.rng()*4-2,y+3,color,2)
    if(i%4===0)art+=animated('<rect x="'+Math.round(x)+'" y="'+Math.round(y-20)+'" width="3" height="4" fill="#'+color+'"/>','scatter 4s steps(40) -'+(i%31/8).toFixed(2)+'s')
  }
  return art
}

// Muscular ventricles, branching coronary vessels and contrasting pulmonary arch.
function anatomy() {
  const s=new Festive(83,102)
  const pipe=(path,w,p)=>{
    for(const [size,c] of [[w+2,p[0]],[w,p[1]],[w-2,p[2]],[2,p[3]]]){
      stroke(s,path.map(([x,y])=>[x-Math.floor(size/2)-1,y-Math.floor(size/2)]),c,size)
      for(const [x,y] of path)s.oval(x-1,y,size/2,size/2,c)
    }
  }
  pipe([[19,10],[19,35],[35,48]],10,blue)
  pipe([[34,30],[30,19],[34,13],[43,12],[50,16],[54,32]],11,red)
  for(const [x,y] of [[31,5],[41,4],[51,5]])pipe([[x,y],[x+1,14]],5,red)
  for(const [x,y] of [[69,25],[72,36],[72,45]])pipe([[57,y+7],[x,y]],6,red)
  s.poly([[10,40],[17,32],[43,32],[62,40],[73,56],[72,76],[66,94],[60,96],[42,87],[21,75],[10,60]],'731232')
  s.oval(32,51,22,24,'be1c42')
  s.oval(24,46,14,15,'f34245')
  s.oval(21,43,10,9,'ff795b')
  s.oval(19,41,6,4,'ffad73')
  s.poly([[44,42],[60,40],[70,55],[71,68],[66,90],[59,90],[45,76],[37,55]],'da2447')
  s.poly([[48,45],[61,45],[68,58],[66,79],[62,83],[54,71]],'ff504a')
  s.oval(59,53,5,8,'ff945d')
  pipe([[36,50],[35,39],[47,27],[58,26],[69,18]],9,blue)
  pipe([[34,50],[41,54],[48,69],[52,81],[56,88]],4,berry)
  for(const path of [[[37,51],[23,58],[15,55]],[[45,63],[39,66],[35,75]],[[46,68],[52,64],[52,57]],[[48,73],[61,77]],[[25,58],[27,65]],[[60,76],[65,72]]]){
    stroke(s,path,'96133b',3)
    stroke(s,path,'ffbc8c',1)
  }
  return s
}
function stethoscope(s,x,y) {
  const path=[[x+1,y+20],[x+5,y+46],[x+12,y+54],[x+22,y+54],[x+29,y+46],[x+33,y+20]]
  const tube=[[x+17,y+54],[x+17,y+67],[x+24,y+74],[x+51,y+74],[x+58,y+67],[x+59,y+46],[x+53,y+40]]
  for(const p of [path,tube]){
    stroke(s,p,'071125',6);stroke(s,p,'0c9d98',4);stroke(s,p,'75fbdc',1)
  }
  for(const k of [-1,1]){
    const a=x+17+k*16
    stroke(s,[[a,y+23],[a,y+6],[a-5*k,y+2]],'6a829f',4)
    stroke(s,[[a,y+23],[a,y+6],[a-5*k,y+2]],'dfedfa',2)
    s.rect(a-8*k-1,y,5,6,'47d5c0')
  }
  for(const [i,c] of ['142035','7a91b6','e4f4ee','485470','8cabc1'].entries())s.oval(x+52,y+37,11-2*i,11-2*i,c)
}
function medical(s,room,ide) {
  const x=room?628:ide?46:304, y=room?121:ide?98:105
  s.light(x,y,room?90:68,'f63754',.48)
  const scale=room?1:.68
  const radius=room?56:41
  for(let i=0;i<60;i++){
    const a=i*tau/60,l=radius-(i%5===0?5:2)
    s.line(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a)*radius,y+Math.sin(a)*radius,'8aefea',i%5===0?2:1,.84)
  }
  let art='<g transform="translate('+x+' '+y+') scale('+scale+')">'+animated(sprite(anatomy(),-41,-51),'systole 2.72s steps(4)')+'</g>'
  const side=room?116:ide?267:16, base=room?254:184
  s.rect(side,base-31,52,34,'5a1530');s.rect(side,base-30,49,31,'cc2348');s.rect(side+1,base-30,46,2,'ff8d70')
  stroke(s,[[side+15,base-30],[side+15,base-38],[side+31,base-38],[side+31,base-30]],'e79d9c',3)
  s.rect(side+12,base-18,21,6,cream);s.rect(side+20,base-25,6,20,cream)
  for(const dx of [4,40]){
    s.rect(side+dx,base-30,4,31,'900f35')
    s.rect(side+dx,base-30,1,31,'e55652')
    s.rect(side+dx-1,base-28,6,7,'d3dded')
    s.rect(side+dx-1,base-25,6,2,'596a87')
  }
  if(room) {
    const stet = new Festive(70,81)
    stethoscope(stet,2,1)
    art+=sprite(stet,28,205,46,53)
    for(const [a,b] of [[221,211],[242,216]]){
      s.rect(a-3,b-1,11,14,'405275')
      s.rect(a-2,b,9,12,'bceff6')
      s.rect(a-1,b+4,7,7,'119f95')
      s.rect(a,b+4,1,5,'acf6ca')
      s.rect(a-3,b-4,11,4,'237e97')
      s.rect(a-3,b-4,10,1,'6bcbbc')
    }
    for(const [a,b] of [[708,95],[693,109],[233,50],[151,67],[560,228]]){
      s.light(a,b,18,'fe2a38',.55);heart(s,a,b,a>700?2:1)
    }
  } else stethoscope(s,ide?277:29,63)
  const span=s.w
  for(let a=0;a<span;a+=10)s.rect(a,0,1,25,'58bbcd',.24)
  for(let v=0;v<=24;v+=6)s.rect(0,v,span,1,'58bbcd',.16)
  const line='h24l3 -4 4 4h5l4 6 4 -17 4 22 5 -11h9l5 -4 5 4h23'
  const trace='<path d="M0 13'+line.repeat(Math.ceil(span/95)+2)+'" fill="none" stroke="#ff6e7e" stroke-width="1.7"/>'
  return art+animated(trace,'cardio 3.5s linear')
}

function paint(theme,room,ide=false) {
  const s=new Festive(room?727:ide?352:357,room?300:199,room?17:ide?43:46)
  const draw={valentine:love,cats:takeover,birthday:party,heart:medical}[theme.id]
  const motionLayer=draw(s,room,ide)
  const glows=seq(Math.min(s.glints.length,4),i=>animated(s.glints.filter((_,k)=>k%4===i).map(({x,y})=>
    '<path d="M'+(x-3)+' '+y+'h7m-3.5 -3.5v7" stroke="#fff6cd" stroke-width="1" />').join(''),'flick '+(1.7+i*.6)+'s ease-in-out -'+i+'s'))
  return styles+s.image()+glows+motionLayer
}

export const festivalRoom = theme => paint(theme,true)
export const festivalProject = (theme,ide) => paint(theme,false,ide)
