import { Sprite, random } from './pixel.mjs'
import { box, dot, motion, seq } from './common.mjs'

// A 1.5x pixel grid keeps the peak between the title and the floating browser.
// Colours run from the sky to the sunlit snow, shaded rock, tree line and water.
const hours = {
  dawn:   ['454691','f89392','ffe7ae','fff6dc','ffaa8e','a082ae','514e87','333660','141d37','5983a3','ffe6ba'],
  day:    ['217ad3','6bd9f8','fff9d8','ffffff','cbebff','6dadd9','375d96','175671','0a283f','1e9abf','a1fffc'],
  sunset: ['67368c','fa6671','ffe08c','fff1b6','ff9558','b35670','603569','432552','151631','874464','ffd485'],
  dusk:   ['1a2058','785cd3','ff94ab','ffbfdd','c89cfc','6254a5','393576','252152','0c122e','4752a6','ff9cce'],
  night:  ['060f32','183c76','58acc5','dbf7ff','8bccff','3b6ca7','223d73','142953','060e25','195b8f','6deee3']
}
const clamp = f => Math.min(1,Math.max(0,f))
function mix(a,b,t) {
  return [0,2,4].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t)
    .toString(16).padStart(2,'0')).join('')
}
function ramp(stops,n) {
  return Array.from({length:n},(_,i)=>{
    const x=(stops.length-1)*i/(n-1), j=Math.floor(x)
    return mix(stops[j],stops[j+1]||stops[j],x-j)
  })
}
function pathY(points,x) {
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[u,v]=points[i]
    if(x<=u) return b+(x-a)*(v-b)/(u-a)
  }
  return points.at(-1)[1]
}
const pixel='style="image-rendering:pixelated"'
const W=484, H=148
const plane = p=>p.image(0,0,727,222,pixel)

function firmament(t,light,p) {
  const s=new Sprite(W,82,28), r=s.rng
  const [high,mid,low]=p
  const night=light==='night', evening=light==='dusk'
  const [cx,cy]=({dawn:[181,37],day:[197,21],sunset:[185,38],dusk:[265,20],night:[184,26]})[light]
  const sky=ramp([high,mid,low],72)
  for(let y=0;y<82;y++)s.rect(0,y,W,1,sky[Math.min(y,71)])
  s.light(cx,cy,57,night?'43caff':evening?'f192ff':'fff797',.65)
  const cloud=new Sprite(W+44,80,453)
  for(let i=0;i<34;i++){
    const x=cloud.rng()*cloud.w, y=3+cloud.rng()*58
    const width=7+cloud.rng()*46
    for(let k=0;k<8;k++){
      const left=x+cloud.rng()*width*.65
      const len=2+cloud.rng()*width*.53
      cloud.rect(left,y-cloud.rng()*4,len,1+cloud.rng()*2,k%3===0?p[3]:low,.23)
    }
    cloud.rect(x-4,y+2,width*.87,1,p[3],.5)
  }
  let skyArt=s.image(0,0,727,123)
  if(night||evening){
    const glow=new Sprite(W+32,78,87)
    for(let x=0;x<glow.w;x++){
      const y=25+10*Math.sin(x*.036)+6*Math.sin(x*.066)+2*Math.cos(x*.17)
      const opacity=.53+.24*Math.sin(.096*x)+r()*.19
      for(let j=-38;j<=10;j++){
        const c=j< -10 ? (t.id==='halloween'?'e266ff':'7061ff') : (t.id==='valentine'?'ff95bc':'39ffd1')
        glow.put(x,y+j,c,opacity*clamp(j< -10?(j+38)/28:j<0?1+j/22:1-j/10))
      }
    }
    skyArt+='<g opacity="'+(night?.88:.26)+'"><g '+motion('curtain 14s ease-in-out')+'>'+glow.image(-22,0,776,117)+'</g></g>'
    skyArt+=seq(3,k=>'<g '+motion('glint '+(k+3)+'s ease-in-out -'+k+'s')+'>'+seq(27,i=>{
      const x=Math.floor(r()*727),y=Math.floor(r()*91)
      return i%7 ? box(x,y,1.3,1.3,0,'white') : '<path d="M'+x+' '+y+'h5m-2.5 -2.5v5" stroke="#fafff8"/>'
    })+'</g>')
  }
  const sunX=1.5*cx, sunY=1.5*cy
  const crescent=(evening||night)&&t.id!=='halloween'
  skyArt+=dot(sunX,sunY,42,'url(#halo)',crescent?'opacity=".58"':'')
  skyArt+=crescent
    ? '<path transform="translate('+sunX+' '+sunY+')" d="M1 -13A13 13 0 1 0 13 3A12 12 0 0 1 1 -13" fill="#efffff"/>'
    : dot(sunX,sunY,night||evening?12:15,'#ffffdb')
  skyArt+='<g opacity="'+(night?.21:.73)+'"><g '+motion('winds 36s ease-in-out')+'>'+cloud.image(-36,0,793,120,pixel)+'</g></g>'
  return skyArt
}

// Strata follow the angle of the ridge. Short ledges break up the snowfields
// and throw much deeper shadows on the side facing away from the sun.
function peaks(s,p,snow) {
  const r=s.rng
  const horizon=[[0,47],[106,30],[139,58],[175,43],[204,55],[283,36],[306,53],[360,32],[484,58]]
  for(let x=0;x<W;x++){
    const y=pathY(horizon,x)+Math.cos(x*.36)*2+r()*2
    s.rect(x,y,1,100,mix(p[2],p[5],.64))
    s.rect(x,y,1,r()*5,p[3],.61)
  }
  function mountain(cx,top,left,right,shade) {
    const face=[[cx-left,top+left*.81],[cx-left*.63,top+left*.52],[cx-left*.42,top+left*.38],
      [cx-left*.34,top+left*.36],[cx-left*.2,top+left*.15],[cx-left*.14,top+left*.16],
      [cx,top],[cx+right*.18,top+right*.25],[cx+right*.26,top+right*.21],[cx+right*.54,top+right*.51],
      [cx+right*.59,top+right*.5],[cx+right,top+right*.87]]
    const rock=ramp([p[6],p[5],p[4],p[3]],10)
    const cut=Array.from({length:220},()=>r()-.5)
    for(let x=cx-left;x<cx+right;x++){
      const y0=Math.floor(pathY(face,x)+Math.sin(x*.89)+r()*2)
      for(let y=y0;y<90;y++){
        const d=y-top, dx=x-cx
        const ridge=dx<(.22*d+2*Math.sin(.28*d)+r()*1.7)
        const u=dx+(ridge?.54:-.71)*d+Math.sin(d*.25+cx)
        const folds= Math.sin(.40*u)+.65*Math.sin(.9*u)+cut[Math.floor(u)+88]+.4*Math.sin(.7*y)
        const ice=(d<((snow?31:21)+folds*6-Math.abs(dx)*.14+r()*3) || y<=y0+2)
        const intensity=(ridge?3.8:.6)+(ice?3.3:0)+folds*1.18+r()*1.1-shade
        s.put(x,y,rock[Math.max(0,Math.min(9,Math.floor(intensity)))])
      }
    }
  }
  mountain(148,39,64,76,1)
  mountain(278,32,55,72,1)
  mountain(230,16,75,68,0)
  mountain(197,46,54,51,2)
  mountain(256,51,45,43,2)
  for(let y=47;y<87;y++) s.rect(0,y,W,1,p[2],(y-47)*.011)
}

function conifer(s,x,y,h,c,tip,snow) {
  s.rect(x,y-h,h>36?2:1,h,c)
  for(let i=2;i<h;i++){
    const d=i/h, w=(.6+.4*Math.sin(i*26/h))*i*.22
    const left=Math.round(w*(.68+s.rng()*.58)),right=Math.round(w*(.6+s.rng()*.6))
    s.rect(x-left,y-h+i,left+right+1,1,c)
    if(d>.14&&s.rng()>.26){
      s.rect(x-left,y-h+i,1+left*s.rng(),1,tip,.84)
      if(snow&&s.rng()>.4)s.rect(x-left,y-h+i-1,1+left*.68,1,snow,.73)
    }
  }
}

// A split channel recedes into the valley, then curves toward the viewer.
// Reuse the actual bank coordinates for the moving glints and reflected sky.
function water(s,p,frost) {
  const r=s.rng
  const bed=ramp([p[10],p[9],p[7]],73)
  const ripples=[[],[],[]]
  const arms=[
    [[0,167,172],[9,189,201],[17,200,215],[26,218,239]],
    [[0,286,290],[9,253,269],[17,233,251],[26,218,240]],
    [[26,218,240],[31,218,247],[37,206,239],[47,178,222],[53,177,223],[65,193,257],[73,182,251]]
  ]
  for(const arm of arms) {
    const bank=i=>arm.map(q=>[q[0],q[i]])
    const a=bank(1), b=bank(2)
    for(let d=arm[0][0];d<arm.at(-1)[0];d++){
      const x=Math.round(pathY(a,d)+r()*1.8), z=Math.round(pathY(b,d)+r()*2), y=d+79
      const w=z-x
      s.rect(x-3,y,w+6,1,p[8])
      s.rect(x,y,w,1,bed[d])
      const shift=Math.round(w*(.29+r()*.24))
      s.rect(x+shift,y,w*(.1+r()*.27),1,p[10],.18+r()*.45)
      for(let k=0;k<w/6;k++){
        const pos=Math.floor(r()*(w-4))
        s.rect(x+pos,y,1+r()*4,1,r()>.65?p[6]:p[10],.1+r()*.26)
      }
      if(d%2===0&&d>7)ripples[d%3].push('M'+(x+shift)+' '+y+'h'+(1+Math.round(r()*w*.18)))
      if(frost) for (const edge of [x-4,z+1])s.rect(edge,y,4,1,p[4],.82)
    }
  }
  return '<g transform="scale(1.502 1.5)">'+ripples.map((row,i)=>
    '<path d="'+row.join('')+'" stroke="#'+p[3]+'" stroke-width=".8" '+motion('flow 4.5s ease-in-out -'+i*1.5+'s')+'/>').join('')+'</g>'
}

function cabin(s,p,snow) {
  s.rect(161,96,23,11,'401f32')
  s.rect(162,97,11,10,'873938')
  s.poly([[161,97],[167,89],[174,97]],'682b2e')
  s.rect(179,88,3,7,'221b32')
  s.poly([[167,89],[179,89],[187,98],[174,98]],'38233b')
  s.poly([[167,89],[179,89],[186,96],[174,96]],snow?p[4]:'ad4334')
  s.line(158,98,167,89,p[3],2)
  s.line(167,89,174,97,p[3],2)
  s.rect(166,99,4,8,'351e2c')
  for(const x of [162,171,176,181]){
    s.rect(x,99,2,4,'ffb555')
    s.light(x,101,7,'ff8323',.78)
    s.rect(x,99,2,2,'fff29b')
  }
  s.put(167,95,'fff592')
  s.rect(156,107,32,1,snow?p[3]:p[6])
  return seq(3,i=>'<g '+motion('smoke 6s ease-out -'+(i*2)+'s')+'>'+dot(271,130,3+i,'#faedff','opacity=".42"')+'</g>')
}

export function valley(t,light) {
  const p=hours[light], s=new Sprite(W,H,213), r=s.rng
  const snow=['noel','winter','valentine'].includes(t.id)
  const fall=['autumn','halloween','heart','code'].includes(t.id)
  const meadow=snow?p[4]:fall?'d37233':t.id==='spring'?'79b778':'398d6f'
  const leaves=snow?'9dc8ef':fall?'ffae37':t.id==='spring'?'ffacc4':'9bd163'
  const day=light==='day'
  const grass=mix(p[7],meadow,day?.93:.4)
  const canopy=mix(p[6],leaves,day?.86:.55)
  peaks(s,p,snow)
  for(let k=0;k<3;k++){
    const c=mix(p[6],p[7],k*.47)
    for(let x=0;x<W;x++){
      const y=76+7*k-Math.abs(Math.cos((x-217)*.03+k*1.7))*6-Math.min(37,Math.abs(x-217)*.13)
      s.rect(x,y,1,H,c)
      if(x%2===0)conifer(s,x,y+1,3+(k+1)*r()*4,c,p[5])
    }
  }
  for(let y=79;y<H;y++){
    const edge=(y-79)/70
    s.rect(0,y,W,1,mix(grass,p[8],edge*.75))
    for(let x=0;x<W;x+=2+r()*4) s.rect(x,y,1+r()*5,1,s.pick([canopy,p[8],p[6]]),r()*.26)
  }
  const glints=water(s,p,snow)
  for(let i=0;i<205;i++){
    const x=Math.floor(110+r()*212), d=Math.abs(224-x)
    if(d<9)continue
    const y=83+Math.max(0,29-d*.51)*r()
    if(y<83||d>(102-y)*1.6)continue
    conifer(s,x,y,3+r()*7,p[7],canopy)
  }
  for(let i=0;i<135;i++){
    const x=Math.floor(r()*W)
    if(x<160||x>266) conifer(s,x,100+r()*51,14+Math.min(96,Math.abs(x-225)*.5)*r(),p[8],p[7],snow&&p[5])
  }
  const plume=cabin(s,p,snow)
  const forest=[[151,114,42],[157,113,26],[148,122,41],[187,111,25],[192,113,19],[256,119,38],[268,117,43],[270,129,34],
    [139,134,59],[159,130,24],[254,145,28],[278,150,62],[12,149,92],[27,148,63],[469,147,103],[481,140,87]]
  for(const [x,y,h] of forest)conifer(s,x,y,h,p[8],grass,snow&&p[4])
  for(let i=0;i<40;i++){
    const x=i<20?162-r()*170:261+r()*223
    conifer(s,x,152+r()*12,12+r()*37,p[8],grass,snow&&p[5])
  }
  return firmament(t,light,p)+plane(s)+glints+'<g class="smoke">'+plume+'</g>'
}
