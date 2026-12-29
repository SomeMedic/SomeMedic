// Four painted windows, botanical frames and desk companions for the night lab.
// Draw the stationary layers once. Only the weather and little lights move.
import {Sprite, random} from './pixel.mjs'
import {seq, motion} from './common.mjs'

const palettes = {
  winter: {
    leaves: ['112741','235276','539cbd','95d3e6','e3faff'], glow:'9befff',
    sky: ['101537','154768','28a7ad','f6b8be'], hills: ['5886a2','396286','223c64','111e3e']
  },
  spring: {
    leaves: ['291936','764364','cd5984','ff96ae','fff4da'], glow:'ff9ec2',
    sky: ['453d8a','999be3','ffbbd1','ffe7bb'], hills: ['cb86b0','a75f97','77467f','3f2a5c']
  },
  summer: {
    leaves: ['071e2a','0d5049','248662','7ab94f','d0e865'], glow:'f8e956',
    sky: ['154579','368cc0','ffd577','f7775b'], hills: ['ae786f','73546c','343b60','15243c']
  },
  autumn: {
    leaves: ['381329','80222f','cb4325','ff8429','ffcd56'], glow:'ff9e32',
    sky: ['301f50','864066','ff7d4e','ffc771'], hills: ['b85555','873442','522237','281527']
  }
}
const tan = ['361a25','753829','ac5835','e99855','ffd99d']
const blue = ['111b38','28457b','3c7bb0','74c8ed','d2edff']
const green = ['102d36','13654d','57a650','a8d551','ebed82']
const snow = ['21325f','577fb0','93c5e2','cdf2ff','fffefa']
const red = ['471025','80202e','c52740','ff5350','ffa778']
const amber = ['683220','b6591c','ec9827','ffda58','fffbaf']
const tau = Math.PI*2
const blend = (a,b,t)=>[0,2,4].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')

function gem(p,x,y,r,c) {
  p.oval(x,y,r,r,c[0])
  p.oval(x,y-.5,r-1,r-1,c[1])
  p.oval(x-.5,y-1,r-1.5,r-1.5,c[2])
  p.oval(x-1,y-1,r*.57,r*.54,c[3])
  p.rect(x-r/2,y-r/2,Math.ceil(r/3),1,c[4])
}

function leaf(p,x,y,a,r,c,maple=false) {
  const at=(u,v)=>[x+r*(u*Math.cos(a)-v*Math.sin(a)),y+r*(u*Math.sin(a)+v*Math.cos(a))]
  const shapes=maple?[[0,0],[.13,.56],[.25,.42],[.51,.54],[.43,.22],[.67,.31],[1,0]]
    :[[0,0],[.25,.3],[.55,.36],[.8,.22],[1,0]]
  const edge=shapes.map(([u,v])=>at(u,v))
  const underside=shapes.map(([u,v])=>at(u,-v))
  p.poly([...edge,...underside.toReversed()],c[2])
  p.poly(a>0?underside:edge,c[3])
  p.line(x,y,...at(.83,0),c[1])
  p.line(...at(.22,0),...at(.53,0),c[4])
  if (r>7) {
    p.line(...at(.28,0),...at(.55,-.25),c[4])
    p.line(...at(.28,0),...at(.55,.23),c[1])
  }
}

function bloom(p,x,y,r,petals=palettes.spring.leaves,count=5) {
  const offset=p.rng()*tau
  for(let i=0;i<count;i++){
    const a=offset+tau*i/count
    const dx=x+Math.cos(a)*r*.63, dy=y+Math.sin(a)*r*.63
    p.oval(dx,dy+1,r*.44,r*.44,petals[1])
    p.oval(dx,dy,r*.43,r*.41,petals[3])
    p.oval(dx-.3,dy-.8,r*.35,r*.31,p.pick([petals[3],petals[4],petals[4]]))
    p.line(x,y,(x+dx)/2,(y+dy)/2,petals[2])
  }
  p.oval(x,y,r*.27,r*.27,'ae483d')
  p.oval(x,y,r*.19,r*.19,'ffca56')
  p.put(x,y-1,'fffbd2')
}

function sunflower(p,x,y,r) {
  for(let i=0;i<18;i++) {
    const a=i*tau/18
    leaf(p,x+r*.2*Math.cos(a),y+r*.2*Math.sin(a),a,r*(i%2?.72:.86),amber)
  }
  p.oval(x,y,r*.48,r*.48,'8c4725')
  p.oval(x,y,r*.39,r*.39,'411d27')
  for(let i=0;i<50;i++) {
    const a=i*2.4, z=Math.sqrt(i/50)*r*.44
    p.put(x+Math.cos(a)*z,y+Math.sin(a)*z,p.pick(['7b3523','c26621','512827']))
  }
}

function snowBank(p,x,y,w,h,icicles=false) {
  for(let i=0;i<w;i++){
    const b=Math.floor((1+Math.cos(i*.25)*.22+Math.cos(i*.9)*.1)*h)
    const k=icicles&&p.rng()<.15?Math.round(p.rng()*12):0
    p.rect(x+i,y-b+1,1,b+2+k,'5b8cc4')
    p.rect(x+i,y-b,1,b+1+Math.round(k*.68),snow[2])
    p.rect(x+i,y-b,1,Math.ceil(b*.73),snow[3])
    p.put(x+i,y-b,p.pick([snow[4],snow[3]]))
  }
}

// The stems are independent so the crown can hang just above the text block.
function bough(p,id,x,y,len,dir=1,rise=0,amplitude=8,scale=1) {
  const c=palettes[id].leaves
  const center=i=>[x+dir*i,y+rise*i/len+Math.sin(4*i/len)*amplitude+3*Math.sin(i/21)]
  for(let i=0;i<len;i++){
    const [u,v]=center(i)
    const r=1+Math.floor((1-i/len)*4)
    p.rect(u,v,1,r+1,'291425')
    p.rect(u,v,1,r,i%7?'65352e':'9c4c31')
    p.put(u,v,'c47a4a')
  }
  for(let side of [-1,1]) for(let i=1;i<len-5;i+=5+Math.round(p.rng()*5)){
    const [u,v]=center(i)
    const r=scale*(5+p.rng()*12)*(1-.3*i/len)
    const a=(dir===1?0:Math.PI)+dir*side*(.3+p.rng()*.9)
    const ex=u+Math.cos(a)*r,ey=v+Math.sin(a)*r
    p.line(u,v,ex,ey,'492331',2)
    p.line(u,v,ex,ey,'985139')
    if(id==='winter') {
      for(let k=0;k<10;k++) {
        const t=k/10,angle=a+(k%2?1:-1)*(.5+p.rng()*.56)
        const nx=u+t*(ex-u),ny=v+t*(ey-v)
        const color=p.pick(['164154','1f5c6d','2a7985','37788a'])
        p.line(nx,ny,nx+Math.cos(angle)*9,ny+Math.sin(angle)*10,color,2)
      }
      if(side>0||p.rng()<.46)snowBank(p,ex-4,ey,7+p.rng()*5,2+p.rng()*3)
      if(i%3===1){gem(p,ex,ey+2,2.5,red);gem(p,ex+3,ey+5,2.7,red)}
    } else if(id==='spring'){
      for(let k=0;k<5;k++) {
        const col=p.pick([c[1],c[2],c[3]])
        p.oval(ex+p.rng()*15-8,ey+p.rng()*14-7,2+2*p.rng(),2+p.rng()*2,col)
      }
      if(i%2)leaf(p,u,v,a+.8,9,green)
      bloom(p,ex,ey,3+p.rng()*4)
      if(i%3===1)bloom(p,ex+6,ey-5,3.8)
    } else {
      const ac=p.pick([c,c,c,id==='autumn'?amber:green])
      leaf(p,u,v,a+.38,10*scale,c)
      leaf(p,ex,ey,a+(i%2?-.6:.3),scale*(7+p.rng()*10),ac,id==='autumn')
      if(id==='summer'&&p.rng()<.18)bloom(p,ex,ey,4,snow,7)
      if(id==='autumn'&&i%3===1){gem(p,ex,ey,3,tan);p.rect(ex-3,ey-3,7,2,'462022')}
    }
  }
}

// The same valley in five kinds of light. Keep its geometry independent of
// sky effects so the peaks, trees and houses line up across time changes.
const skylight = {
  dawn:   {sky:['565fba','d992b6','ffb285','ffe29b'], glow:'ffe496', disc:[30,60,12], hills:['b4728c','75557a','563f6b','302648']},
  day:    {sky:['1762cb','339fea','7cddff','fffaca'], glow:'fff9cb', disc:[42,32,11], hills:['779fc8','447797','234573','152541']},
  sunset: {sky:['682e76','d0526d','ff933b','ffe278'], glow:'ffcb44', disc:[92,58,14], hills:['c46557','853b58','55254d','271938']},
  dusk:   {sky:['191952','463b99','9560b0','ff9963'], glow:'ff9970', hills:['76508a','493974','282452','141731']},
  night:  {sky:['070d29','101b48','1a376b','337198'], glow:'98f0ff', disc:[35,41,11], hills:['2b4676','182d58','121d40','080e24']}
}

function valleySky(p,id,light) {
  const {sky,glow,disc}=skylight[light]
  const night=light==='night', dark=night||light==='dusk'
  const [cx,cy,r]=disc||[99,86,0]
  const tint={winter:'7ffaff',spring:'ff97cf',summer:'ffd260',autumn:'ff7c3a'}[id]
  for(let y=0;y<=100;y++) {
    const t=Math.min(3,y/(light==='dusk'?26:30)), k=Math.min(2,Math.floor(t))
    const ink=blend(sky[k],sky[k+1],t-k)
    p.rect(0,y,p.w,1,blend(ink,tint,.15*(y/100)**2))
  }
  if(night&&id==='winter') {
    for(let x=0;x<p.w;x++) {
      const edge=48+9*Math.sin(x*.064)+6*Math.sin(x*.12)
      const ray=.62+.13*Math.sin(x*.41)+p.rng()*.23
      for(let n=-6;n<42;n++) {
        const ink=blend('42ffbd','654ce1',Math.max(0,n/42))
        p.put(x,edge-n,ink,ray*(1-Math.abs(n)/(n>0?42:6))**1.4)
      }
    }
  }
  if(dark) {
    for(let i=0;i<(night?96:34);i++) {
      const x=p.rng()*p.w,y=p.rng()*74
      if(Math.hypot(x-cx,y-cy)>r+2)p.put(x,y,p.pick(['a1cfff','ffe1e3','ffffff']),.3+p.rng()*.7)
    }
  }
  p.light(cx,cy,night?35:68,glow,night?.44:.84)
  if(night) {
    // Leave the sky visible through the dark limb, even over the aurora.
    for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)
      if(i*i+j*j<=r*r&&(i-5)**2+(j+4)**2>r*r)p.put(cx+i,cy+j,'e7ffff')
  } else if(disc) {
    p.light(cx,cy,24,'fff5ab',.98)
    p.oval(cx,cy,r,r,light==='day'?'ffffeb':'fff9c1')
    if(light!=='day') {
      p.rect(cx-r-9,cy+5,2*r+18,1,glow,.58)
      p.rect(cx-r-4,cy+9,2*r+15,2,glow,.64)
    }
  }
  // Thin clouds at golden hour, deeper cumulus in the blue daytime sky.
  if(!night)for(let i=0;i<10;i++) {
    const x=p.rng()*126-6,y=24+p.rng()*51
    const day=light==='day'
    if(Math.abs(x-cx)<r+18&&Math.abs(y-cy)<r+(day?16:8))continue
    const cloud=day?'fcfcff':light==='dusk'?'db85a3':'ffcbab'
    for(let k=0;k<5;k++) {
      const h=(day?7:3)*(1-Math.abs(k-2)/3)*(.6+p.rng()*.6)
      p.oval(x+k*5-10,y-h,4+p.rng()*4,h,cloud,day?.8:.34)
    }
    p.rect(x-18,y,34,1,day?'d2e5ff':glow,.75)
    p.rect(x-10,y+3,25,1,cloud,.6)
  }
  if(dark) {
    const positions=night?[[21,63],[80,35],[100,58],[54,22],[87,71]]:[[30,47],[53,20],[82,33]]
    return seq(positions.length,i=>{
      const [x,y]=positions[i]
      return '<path d="M'+(x-2)+' '+y+'h5v1h-5Z M'+x+' '+(y-2)+'h1v5h-1Z" fill="#fffcde" '+motion('valleyStar '+(3+i*.6)+'s ease-in-out -'+i+'s')+'/>'
    })
  }
  const [x,y]=light==='sunset'?[22,42]:[82,49]
  return '<g '+motion('valleyFlight 13s ease-in-out')+' fill="#382945">'+
    '<path d="M'+x+' '+y+'h3v1h3v-1h3v1h-2v1h-2v1h-1v-1h-2v-1H'+x+'Z"/>'+
    '<path d="M'+(x+11)+' '+(y-7)+'h2v1h1v-1h2v1h-1v1h-3v-1h-1Z M'+(x+13)+' '+(y+5)+'h2v1h1v-1h2v1h-1v1h-3v-1h-1Z"/></g>'
}

function valley(id,light) {
  const {hills,glow,disc,sky}=skylight[light]
  const p=new Sprite(120,190,861)
  const air=valleySky(p,id,light)
  const winter=id==='winter', day=light==='day', night=light==='night'
  const dark=night||light==='dusk'
  const [cx]=disc||[99]
  const paint=(color,depth)=>blend(hills[depth],color,day?.78:night?.08:dark?.19:.35)
  const foliage=palettes[id].leaves
  const sun=blend(sky[3],glow,.5)
  const rand=random(77)
  // A pair of folded ridges. The sun picks out opposite slopes at sunset.
  for(const [x,y,w] of [[35,78,30],[73,73,32],[107,80,31],[12,69,39],[48,81,25]]) {
    const side=cx<x?-1:1
    const lit=blend(hills[0],sun,night?.22:.44)
    p.poly([[x-w,y+34],[x,y],[x+w,y+34]],hills[0])
    p.poly([[x,y],[x+side*w,y+34],[x+side*5,y+23],[x+side*6,y+16],[x+side*2,y+12]],lit)
    if(winter||y<76) {
      const l=winter?16:9
      p.poly([[x-l*w/34,y+l],[x,y],[x+l*w/34,y+l],[x+4,y+l*.55],[x+1,y+l*.85],[x-2,y+l*.46]],blend(lit,'ffffff',night?.1:day?.85:.4))
    }
  }
  for(let k=1;k<=2;k++) {
    const shade=paint(foliage[4-k],k)
    const edge=blend(shade,sun,day?.31:.19)
    for(let x=0;x<120;x++) {
      const y=Math.round(98+k*8+6*Math.sin(x*.063+k*3)+3*Math.sin(x*.106+2*k))
      p.rect(x,y,1,40,shade)
      if(x%2)continue
      const size=Math.round(2+k*rand()*3)
      if(winter||id==='autumn') {
        p.poly([[x-3,y+2],[x,y-size],[x+3,y+2]],shade)
        p.line(x,y-size,x+Math.sign(cx-x),y-size+2,edge)
      } else {
        p.oval(x,y,3,size,shade)
        p.oval(x,y-size+1,2,1,edge,.8)
      }
    }
  }
  // A narrow stretch of water between the forest and the roofline.
  for(let y=120;y<148;y++) {
    p.rect(0,y,p.w,1,blend(sky[2],hills[2],.32+(y-120)*.023))
    for(let i=0;i<6;i++)p.rect(rand()*120,y,rand()*9+2,1,hills[1],.55)
    p.rect(cx-6+(rand()-.5)*20,y,5+rand()*13,1,sun,.35+rand()*.55)
  }
  const wall=paint('cf937a',3), roof=paint('984652',2)
  const lights=dark?['ffcb70','ff9c46','ffe6a7']:['eed190','98c7d9','5f8aa3']
  for(let x=-4;x<p.w;x+=16) {
    const y=135+Math.round(rand()*12)
    p.rect(x+2,y-10,3,10,hills[3])
    p.rect(x,y,16,54,wall)
    p.rect(x+(cx<x?0:10),y,6,54,hills[3],.64)
    p.poly([[x-1,y+1],[x+8,y-10],[x+17,y+1]],roof)
    p.line(x-1,y,x+8,y-10,winter?paint('ecffff',0):sun,winter?2:1,.84)
    p.line(x+8,y-10,x+16,y,winter?paint('bdeaff',1):hills[3],2)
    for(let r=0;r<6;r++)for(let c=0;c<3;c++) {
      const wx=x+2+c*5,wy=y+3+r*8
      p.rect(wx,wy,2,4,hills[3])
      const lit=rand(),ink=lights[Math.floor(rand()*3)]
      if(lit<.44) {
        p.rect(wx,wy,2,3,ink)
        if(dark)p.light(wx,wy+1,6,ink,.39)
      }
    }
  }
  // Close silhouettes anchor both sides of the pane.
  for(const [x,y] of [[1,125],[16,158],[56,165],[96,143]]) {
    p.rect(x,y+5,2,63,hills[3])
    for(let n=0;n<12;n++) {
      const w=3+n*.91, top=y+n*4
      const shade=paint(foliage[1],3), tip=paint(foliage[3],2)
      if(winter) {
        p.poly([[x-w,top+10],[x,top],[x+w,top+10]],shade)
        p.line(x,top,x-w,top+10,tip,2)
      } else {
        const tx=x+(rand()-.5)*w*1.5
        p.oval(tx,top+3,5,7,shade)
        p.oval(tx,top,4,3,tip)
        for(let j=0;j<9;j++)p.rect(tx+rand()*7-4,top+rand()*4-4,2,1,paint(foliage[4],1),.68)
      }
    }
  }
  return '<g clip-path="url(#window)"><style>@keyframes valleyFlight{50%{transform:translate(8px,-5px)}}@keyframes valleyStar{50%{opacity:.15}}</style>'+
    p.image(319,9)+'<g transform="translate(319 9)">'+air+'</g></g>'
}

function landscape(id,light) {
  if(light)return valley(id,light)
  const {sky,hills}=palettes[id]
  const p=new Sprite(120,190,446)
  for(let y=0;y<p.h;y++){
    const n=Math.min(2.995,y/42), i=Math.floor(n)
    p.rect(0,y,p.w,1,blend(sky[i],sky[i+1],n-i))
  }
  for(let i=0;i<64;i++)p.rect(p.rng()*120,p.rng()*80,1,1,'ffffdd',p.rng()*.91)
  const x=id==='summer'?86:36,y=id==='winter'?45:id==='spring'?53:67
  if(id==='winter'){
    for(let i=0;i<120;i++) {
      const high=42+13*Math.sin(i*.072)+5*Math.sin(i*.11)
      const contrast = .72+.18*Math.sin(i*.37)+p.rng()*.1
      for(let j=-7;j<42;j++)p.put(i,high-j,'4dffce',contrast*Math.max(0,1-Math.abs(j)/(j>0?38:7))**1.6)
    }
    p.light(x,y,32,'c7fcff',.5)
    p.oval(x,y,10,11,'f2ffff')
    p.oval(x+5,y-4,9,10,'2a667e')
  } else {
    p.light(x,y,45,'ffc35e',.79)
    p.oval(x,y,id==='spring'?13:16,id==='spring'?13:16,'fffad3')
    for(let i=0;i<16;i++)p.rect(p.rng()*126-15,37+p.rng()*50,8+p.rng()*43,1+p.rng()*3,'fff5cb',p.rng()*.62)
    for(let j=0;j<3;j++) {
      const ax=72+j*8,ay=(id==='summer'?26:51)-j*5
      p.line(ax,ay,ax+3,ay+2,'322046');p.line(ax+3,ay+2,ax+6,ay,'322046')
    }
  }
  for(let k=0;k<4;k++) {
    for(let i=0;i<120;i++) {
      const r=83+k*17+Math.sin(i*.062+k*6.9)*9+Math.sin(i*.018+3*k)*8+Math.sin(i*.13+k*4)*3
      p.rect(i,r,1,105,hills[k])
      if(!k&&id==='winter')p.rect(i,r,1,p.rng()*5+3,snow[3])
      if(k>0&&!(i%3)){
        const size=3+k*2+p.rng()*6
        if(id==='summer'||id==='spring')p.oval(i,r,4,size*.45,hills[k])
        else p.poly([[i-5,r+2],[i,r-size],[i+5,r+2]],hills[k])
      }
      if(k===3 && p.rng()<.24)p.rect(i,r+5+p.rng()*37,1,2,'ffca73',p.rng()*.86)
    }
  }
  // A row of warm windows catches the last light down in the valley.
  for(let i=0;i<10;i++){
    const x=12*i,y=Math.floor(p.rng()*15+130)
    p.rect(x,y,14,60,'171735')
    p.poly([[x-1,y],[x+6,y-9],[x+14,y]],hills[2])
    p.line(x,y-1,x+6,y-9,id==='winter'?snow[3]:'c07966',1)
    if(id==='winter')p.line(x+6,y-9,x+13,y-1,snow[2],2)
    for(let r=0;r<4;r++)for(let c=0;c<2;c++){
      if(p.rng()<.44)p.rect(x+c*5+2,y+r*8+2,2,4,p.pick(['ffac65','ffdf8a','627597']))
    }
  }
  return '<g clip-path="url(#window)">'+p.image(319,9)+
    (id==='winter'?'<path d="M317 53Q345 29 359 57T411 37T444 40" fill="none" stroke="#68ffc9" opacity=".5" stroke-width="9" filter="url(#bloom)" '+motion('drift 7s ease-in-out')+'/>':'')+'</g>'
}

function snowman(p,x,y) {
  const sphere=(cx,cy,rx,ry)=>{
    p.oval(cx,cy,rx+1,ry+1,snow[0])
    p.oval(cx,cy,rx,ry,snow[1])
    p.oval(cx-1,cy-1,rx-1,ry-1,snow[2])
    p.oval(cx-2,cy-2,rx-3,ry-2,snow[3])
    p.oval(cx-4,cy-6,rx*.53,ry*.41,snow[4])
  }
  p.oval(x,y,27,3,'172331',.6)
  for(const a of [-1,1]){
    p.line(x,y-10,x+a*30,y-24,'934a2e',2)
    p.line(x+a*24,y-22,x+a*21,y-29,'bc7849',2)
  }
  sphere(x,y-15,20,16)
  sphere(x+1,y-40,15,14)
  for(let j=0;j<3;j++)gem(p,x+4,y-21+j*7,2.6,blue)
  p.rect(x-14,y-29,32,6,red[0])
  p.rect(x-14,y-30,31,5,red[2])
  p.rect(x-11,y-29,27,2,red[3])
  p.poly([[x-10,y-29],[x-2,y-29],[x-8,y-9],[x-17,y-12]],red[2])
  for(let i=0;i<3;i++)p.line(x-14+i,y-12,x-14+i,y-8,'ff9974')
  p.line(x-13,y-16,x-6,y-14,'ffd98d',2)
  for(let i=0;i<2;i++){
    const dx=x-2+12*i
    p.oval(dx,y-42,2,2,'292037')
    p.put(dx,y-43,snow[4])
    p.oval(dx-5+9*i,y-38,2.5,1.7,'f99688')
  }
  for(let i=-2;i<=2;i++)p.rect(x+3+i*3,y-33-i*i*.6,1.4,1.4,'48304c')
  p.poly([[x+3,y-41],[x+17,y-38],[x+4,y-36]],'f5651a')
  p.rect(x+4,y-40,6,2,'ffc75b')
  p.oval(x-1,y-54,14,7,blue[0])
  p.oval(x-2,y-54,13,6,blue[2])
  for(let i=0;i<6;i++)p.line(x-10+i*4,y-57,x-12+i*4,y-50,blue[3])
  p.rect(x-15,y-51,32,4,blue[1])
  p.rect(x-15,y-51,31,2,blue[4])
  sphere(x-6,y-63,5,5)
}

function lantern(p,x,y){
  p.light(x,y-12,43,'ff8d32',.74)
  p.oval(x,y-41,5,6,'ecb36b')
  p.oval(x,y-41,3,4,'2f2541')
  p.poly([[x-14,y-28],[x-5,y-37],[x+5,y-37],[x+14,y-28]],blue[1])
  p.rect(x-12,y-29,25,28,blue[0])
  p.rect(x-10,y-27,21,25,'ef6832')
  p.rect(x-8,y-26,17,23,'ffc33f')
  p.oval(x-2,y-13,5,9,'fff9b7')
  p.rect(x-10,y-25,2,21,'9f422a')
  p.rect(x+7,y-25,3,22,'77323b')
  p.line(x-8,y-26,x+8,y-3,'a7421a');p.line(x+8,y-26,x-8,y-3,'a7421a')
  p.rect(x-13,y-4,27,5,'38293f')
  p.rect(x-12,y-4,25,2,'e7944a')
  snowBank(p,x-13,y-29,27,4,true)
  p.light(x,y-14,23,'ffcb42',.7)
}

function bird(p,x,y) {
  // Japanese white-eye, perched on the branch.
  for(const i of [-3,3]){
    p.line(x+i,y,x+i,y-7,'db7842')
    p.line(x+i-2,y,x+i+2,y,'db7842')
  }
  p.poly([[x-28,y-7],[x-7,y-15],[x-7,y-9],[x-25,y-4]],'4c7134')
  p.line(x-26,y-7,x-13,y-10,'b7dc5c')
  p.oval(x,y-12,13,9,'f5d573')
  p.oval(x+2,y-10,10,6,'fff2cb')
  p.oval(x-5,y-14,10,7,'649134')
  p.poly([[x-23,y-7],[x-10,y-18],[x+2,y-17],[x-4,y-10]],'85b546')
  p.line(x-17,y-11,x-4,y-16,'b5d956',2)
  p.line(x-15,y-9,x-4,y-12,'3f6843')
  p.oval(x+7,y-21,9,8,'8cbe42')
  p.oval(x+9,y-18,7,5,'f2cf53')
  p.line(x+4,y-28,x+10,y-28,'d7df60')
  p.oval(x+10,y-22,3,3,'fffbe0')
  p.oval(x+10,y-22,2,2,'24142e')
  p.put(x+11,y-23,'fffce1')
  p.poly([[x+15,y-22],[x+24,y-21],[x+15,y-19]],'38203b')
}

function vase(p,id,x,y,tall){
  const factor=tall?1.4:1
  const warm=id==='summer'
  const c=warm?amber:blue
  for(let i=0;i<7;i++){
    const dx=(i-3)*10
    const h=factor*(70-Math.abs(dx)*.89+p.rng()*11)
    const u=x+dx,v=y-h
    p.line(x,y-18,u,v,warm?'74a948':'b46754',2)
    leaf(p,(x+u)/2,y-h*.68,dx>0?-.65:3.77,15,green)
    if(warm) {
      if(!(i%2))bloom(p,u,v,6,snow,8)
      else sunflower(p,u,v,i===3?16:13)
    }else{
      bloom(p,u,v,7)
      for(let j=0;j<4;j++)bloom(p,u+p.rng()*15-7,v+p.rng()*17-8,3+p.rng()*2)
    }
  }
  p.oval(x,y,20,2,'140f21',.85)
  p.oval(x,y-16,16,15,c[0])
  p.oval(x,y-16,15,14,c[2])
  p.oval(x-2,y-15,12,12,c[3])
  p.oval(x-3,y-14,9,11,snow[4])
  p.rect(x-7,y-33,15,9,c[3])
  p.rect(x-9,y-34,19,3,c[1])
  p.rect(x-8,y-34,16,2,c[4])
  p.rect(x-10,y-4,20,4,c[1])
  p.rect(x-9,y-3,18,1,c[3])
  for(let j=-2;j<=2;j++)p.oval(x+5*j,y-15,1,1+Math.abs(2-Math.abs(j)),c[1])
}

function drink(p,x,y,cold){
  p.oval(x,y,26,4,'20142c')
  p.oval(x,y-1,24,3,'dfb780')
  p.oval(x,y-2,21,2,'fff6cf')
  if(!cold) {
    p.oval(x+13,y-19,11,10,tan[3])
    p.oval(x+14,y-20,9,8,tan[4])
    p.oval(x+14,y-20,7,6,'25182c')
  }
  const h=cold?48:34
  p.poly([[x-17,y-h],[x+17,y-h],[x+12,y-3],[x-12,y-3]],cold?'84c9bc':'e79753',.85)
  p.poly([[x-15,y-h+7],[x+15,y-h+7],[x+10,y-5],[x-10,y-5]],cold?'ffbe35':'af4217')
  p.rect(x-10,y-h+10,15,h-17,cold?'ffdf6c':'ea7621')
  p.oval(x,y-h,17,4,'fff9d4')
  p.oval(x,y-h,15,3,'ca7d42')
  p.oval(x,y-h+4,14,3,cold?'fff883':'f0943d')
  p.line(x-14,y-h+2,x-11,y-9,'fffdf3',2)
  p.rect(x+11,y-h+4,1,h-17,'ffe6a8')
  if(cold){
    p.line(x+4,y-22,x+10,y-52,'fc6656',3)
    p.line(x+10,y-52,x+18,y-55,'ffbdb5',3)
    for(let i=0;i<3;i++)p.rect(x-9+5*i,y-38+i%2*9,8,8,'fffeee',.72)
    p.oval(x-13,y-h+3,11,11,'f5b428')
    p.oval(x-13,y-h+3,9,9,'fffb90')
    p.oval(x-13,y-h+3,8,8,'ffcd25')
    for(let i=0;i<8;i++)p.line(x-13,y-h+3,x-13+Math.cos(i*tau/8)*8,y-h+3+Math.sin(i*tau/8)*8,'fffba1')
    leaf(p,x-3,y-h,-.55,11,green)
  }else{
    p.line(x+3,y-h+3,x-12,y-h-10,tan[2],4)
    p.line(x+3,y-h+3,x-12,y-h-10,tan[4])
    p.line(x+5,y-h+3,x+16,y-h,'ead5b1')
    p.line(x+16,y-h,x+17,y-20,'ead5b1')
    p.rect(x+13,y-22,9,10,'95283b')
    p.rect(x+14,y-21,7,8,'fcaf42')
    p.light(x,y-16,22,'ffb13a',.42)
  }
}

function mushroom(p,x,y,r) {
  p.oval(x,y,r,2,'361426',.82)
  p.oval(x,y-r*.68,r*.35,r*.7,'d29762')
  p.oval(x-1,y-r*.7,r*.23,r*.65,'ffedb5')
  p.oval(x,y-r*1.45,r,r*.7,'a82628')
  p.oval(x-1,y-r*1.54,r*.9,r*.57,'ed4831')
  p.oval(x-r*.25,y-r*1.77,r*.55,r*.29,'ff8128')
  p.oval(x,y-r*1.15,r,.24*r,'ffc06a')
  p.oval(x,y-r*1.13,r*.83,.17*r,'752731')
  for(const [a,b] of [[-.61,0],[-.3,-.4],[.2,.1],[.56,-.2]])p.oval(x+a*r,y-r*(1.59-b),r*.13,r*.1,'fffadb')
}


// Seeds keep the reduced-motion edition as carefully composed as the loop.
function breeze(id,w,h,main,ide=false) {
  const rng=random(main?108:ide?704:976)
  const fire=id==='summer', snowing=id==='winter'
  const glyph=fire
    ? '<path d="M-2 0h5M0 -2v5" stroke="#fffdb2"/><circle r="2" fill="#ffed50"/>'
    : snowing?'<path d="M-2 0h5M0 -2v5" stroke="#edfcff" stroke-width="1.3"/>'
    : id==='autumn'?'<path d="M-3 -2l3 1 1 -3 1 3 3 -1 -2 3 -3 2 -3 -2Z" fill="#ff9e2e"/><path d="M1 0l-2 4" stroke="#e0461e"/>'
    : '<path d="M-3 -2h2l1 1 1 -1h2v3l-3 2 -3 -3Z" fill="#ffafc4"/><path d="M-2 -2h2v2h-2Z" fill="#fff0cc"/>'
  const pause=fire?'gardenfly':'gardenfall'
  const motes=seq(main?(snowing?68:36):12,i=>{
    let x=rng()*w,y=rng()*h
    if(main && x<310 && y>1 && y<228)y=i%2?-6:249
    if(main && x>420&&x<551&&y>132&&y<215)x+=124
    if(!main && x>112&&x<250)x=i%2?69:w-32
    const scale=(.42+rng()*.87).toFixed(2)
    const speed=(fire?4:8)+Math.floor(rng()*7)
    return '<g transform="translate('+Math.round(x)+' '+Math.round(y)+') scale('+scale+')">'+
      '<g '+motion(pause+' '+speed+'s steps(52) -'+(rng()*speed).toFixed(2)+'s')+'>'+
      '<use xlink:href="#gardenMote"/></g></g>'
  })
  return `<defs><radialGradient id="gardenLight"><stop stop-color="#${palettes[id].glow}" stop-opacity=".87"/><stop offset="1" stop-color="#${palettes[id].glow}" stop-opacity="0"/></radialGradient>
  <g id="gardenMote"><circle r="${fire?11:4}" fill="url(#gardenLight)"/>${glyph}</g></defs>
  <style>
  @keyframes gardenfall{0%{opacity:0;transform:translate(8px,-25px) rotate(-49deg)}28%,74%{opacity:1}54%{transform:translate(-9px,3px) rotate(130deg)}100%{opacity:0;transform:translate(3px,44px) rotate(251deg)}}
  @keyframes gardenfly{0%,100%{opacity:.25;transform:translate(0,0)}23%{opacity:1;transform:translate(-5px,-8px)}66%{opacity:.85;transform:translate(8px,-14px)}84%{opacity:.15;transform:translate(4px,-2px)}}
  </style>`+motes
}

function scatter(p,id,x,y,w,n){
  for(let j=0;j<n;j++){
    const px=x+p.rng()*w,py=y+p.rng()*5
    if(id==='winter')p.oval(px,py,1+p.rng()*4,1.5,p.pick(snow.slice(2)))
    if(id==='summer'||id==='spring') {
      if(j%4===0)bloom(p,px,py,id==='summer'?4:3,id==='summer'?amber:palettes.spring.leaves)
      else p.oval(px,py,2,1,p.pick(id==='summer'?green:palettes.spring.leaves))
    }
    if(id==='autumn')leaf(p,px,py,p.rng()*Math.PI*2,4+p.rng()*10,p.pick([palettes.autumn.leaves,amber]),true)
  }
}

function halo(x,y,r){
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#gardenLight)" opacity=".48" '+motion('glow 3.7s ease-in-out')+'/>'
}

function teaSteam(x,y) {
  return seq(3,i=>'<g class="motion" transform="translate('+(x+i*5-4)+' '+y+')"><path d="M0 0l-2 -5 4 -4 -1 -3" stroke="#ffe3af" fill="none" stroke-width="2" opacity="0" '+motion('steam 3.2s steps(23) -'+i+'.1s')+'/></g>')
}

export function natureRoom({id},light){
  const p=new Sprite(727,300,309)
  const c=palettes[id]
  p.light(403,93,109,c.glow,.11)
  p.light(595,191,124,c.glow,.16)
  p.light(112,251,93,c.glow,.15)
  bough(p,id,-4,8,301,1,-4,10)
  bough(p,id,256,2,44,-1,52,3)
  bough(p,id,729,6,264,-1,-15,7)
  bough(p,id,710,-2,47,-1,92,9)
  bough(p,id,728,274,192,-1,19,4,.83)
  bough(p,id,0,290,256,1,5,-8,.83)
  let highlights=''
  const detail=new Sprite(104,100)
  let foreground=''
  const scatterAt=(x,y,w,n)=>scatter(p,id,x,y,w,n)
  if(id==='winter'){
    snowBank(p,317,88,65,3,true)
    snowBank(p,392,88,46,3,true)
    snowBank(p,316,199,21,4)
    snowBank(p,382,199,29,4)
    for(const [x,y,w] of [[27,175,34],[102,175,46],[213,175,30],[425,132,97],[599,58,67],[37,225,58]])snowBank(p,x,y,w,3,y>200||y<150)
    lantern(detail,19,87)
    snowman(detail,72,87)
    foreground=detail.image(91,192,78,75,'style="image-rendering:pixelated"')
    lantern(p,574,256)
    for(const [x,w] of [[5,129],[178,123],[539,73],[679,47]])snowBank(p,x,262,w,4,true)
    for(const [x,w] of [[4,96],[156,139],[514,205]])snowBank(p,x,8,w,8,true)
    highlights=halo(576,244,28)+halo(106,246,18)
  }else if(id==='spring'){
    vase(detail,id,52,96,false)
    foreground=detail.image(114,198,65,62,'style="image-rendering:pixelated"')
    bird(p,80,228)
    bird(p,512,130)
    bough(p,id,725,67,54,-1,59,4,.88)
    for(const [x,y] of [[57,223],[83,222],[196,256],[555,252],[603,251],[702,254]])bloom(p,x,y,8)
    bough(p,id,727,250,70,-1,6,8,.74)
    scatterAt(12,253,263,34)
    scatterAt(489,129,52,6)
    highlights=halo(154,207,45)+halo(59,221,21)
  }else if(id==='summer'){
    drink(p,148,257,true)
    vase(p,id,652,180,false)
    sunflower(p,34,256,21);sunflower(p,61,258,13)
    sunflower(p,684,245,20)
    scatterAt(43,254,90,12)
    scatterAt(544,253,61,9)
    bough(p,id,727,223,32,-1,35,4)
    highlights=halo(685,245,34)+halo(148,238,23)
  }else{
    drink(p,153,256,false)
    mushroom(p,57,226,12);mushroom(p,78,226,8)
    mushroom(p,579,257,15);mushroom(p,560,258,9)
    bough(p,id,728,240,43,-1,8,4)
    scatterAt(5,252,121,18)
    scatterAt(179,251,106,15)
    scatterAt(430,128,90,4)
    scatterAt(556,253,140,24)
    highlights=halo(145,233,30)+teaSteam(154,221)
  }
  return landscape(id,light)+p.image()+foreground+breeze(id,727,300,true)+highlights
}

export function natureProject({id},ide){
  const w=ide?352:357
  const p=new Sprite(w,199,ide?517:1289)
  p.light(ide?66:332,151,124,palettes[id].glow,.2)
  bough(p,id,-3,2,ide?118:174,1,2,6,.84)
  bough(p,id,w+4,9,ide?107:100,-1,-9,5,.88)
  bough(p,id,w-1,-1,35,-1,ide?51:72,7,.9)
  if(ide)bough(p,id,23,-1,16,1,73,5,.86)
  let highlights=''
  if(id==='winter'){
    snowBank(p,0,4,118,6,true)
    snowBank(p,w-97,5,97,8,true)
    if(ide){
      snowman(p,55,174)
      snowBank(p,128,20,80,4,true)
      snowBank(p,0,181,103,6,true)
      snowBank(p,293,181,60,6,true)
    } else{
      lantern(p,35,92)
      snowBank(p,7,97,59,5,true)
      snowBank(p,0,174,117,7,true)
      snowBank(p,286,183,70,6,true)
      highlights=halo(35,77,31)
    }
  }else if(id==='spring'){
    if(ide){vase(p,id,60,174,false);bird(p,316,60)}
    else{bird(p,32,92);bough(p,id,0,166,115,1,8,-6,.85)}
    scatter(p,id,275,178,73,13)
    scatter(p,id,3,174,110,17)
  }else if(id==='summer'){
    if(ide)drink(p,65,176,true)
    else vase(p,id,45,91,false)
    sunflower(p,329,171,16)
    sunflower(p,306,179,11)
    scatter(p,id,2,175,113,19)
  }else{
    if(ide){drink(p,68,174,false);highlights=teaSteam(67,139)}
    else {mushroom(p,40,92,13);mushroom(p,60,92,8)}
    mushroom(p,ide?333:314,182,10)
    scatter(p,id,3,169,113,19)
    scatter(p,id,274,179,77,9)
  }
  return p.image()+breeze(id,w,199,false,ide)+highlights
}
