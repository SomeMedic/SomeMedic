// The same street viewed through the two narrow lights of the arched window.
// Keep the architecture fixed as the sky and the materials change colour.
import { Sprite } from './pixel.mjs'
import { motion } from './common.mjs'

const looks = {
  dawn: {
    sky:['6868b6','f39aa5','ffc683','fff2bb'], cloud:['df8599','ffe6bd'],
    ridge:['cc8c9e','996d8e','795779'], skyLight:[51,63,9,'fff8b7','ffbf68'],
    wall:['734162','d58072','faaf82'], snow:['ac87b3','f7ced5','fff0dd'],
    roof:['673350','bd535d','ff9e67'], leaf:['29414b','608154','f6bd66']
  },
  day: {
    sky:['1882de','59bbf3','91dafa','ecfcff'], cloud:['b4e4ff','ffffff'],
    ridge:['98c7db','6b9ec2','476e94'], skyLight:[42,31,11,'fffce2','fff999'],
    wall:['683a49','d4875c','ffe5af'], snow:['6896cc','c2e3fb','fffefc'],
    roof:['81364a','c55335','ff9061'], leaf:['17474b','519a46','bad951']
  },
  sunset: {
    sky:['763972','f06854','ff9d36','ffe19a'], cloud:['c95559','ffc070'],
    ridge:['db765c','994764','683256'], skyLight:[93,61,11,'fff9ae','ffad22'],
    wall:['552b48','a44e49','ff9754'], snow:['a46493','ffac9b','ffeaba'],
    roof:['602140','a83d34','ff7d3b'], leaf:['29354b','85533b','fba23d']
  },
  dusk: {
    sky:['22215d','5546ae','9a64b5','ffac81'], cloud:['71479e','ff988c'],
    ridge:['a66695','654e8b','443774'], skyLight:[86,103,0,'ffd59d','f98596'],
    wall:['291d4b','4c386b','90618b'], snow:['4e4f96','9580d0','e59acf'],
    roof:['291841','65314e','b55961'], leaf:['152640','2c4764','9e6284']
  },
  night: {
    sky:['070d27','0a173c','112755','254b83'], cloud:['142b53','2c5390'],
    ridge:['1f4077','132f63','0f2347'], skyLight:[42,36,12,'eeffff','67b8ff'],
    wall:['0a112a','172041','263968'], snow:['223f70','356199','70a0d2'],
    roof:['111630','24234c','434478'], leaf:['09152c','122f47','2c526c']
  }
}
const fall = {
  dawn:['683052','cf4a39','ffbb48'], day:['722535','e35926','ffc732'],
  sunset:['692037','cb3722','ff9e17'], dusk:['351c47','93344c','ff7954'],
  night:['180f2e','542340','944641']
}
const mix=(a,b,t)=>[0,2,4].map(i=>Math.round((1-t)*parseInt(a.slice(i,i+2),16)+t*parseInt(b.slice(i,i+2),16)).toString(16).padStart(2,'0')).join('')
const styles=`<style>
@keyframes villageWind{0%,100%{transform:translateX(-3px)}50%{transform:translateX(5px)}}
@keyframes villageSmoke{0%{opacity:0;transform:translate(0,3px)}20%{opacity:.53}65%{opacity:.25}100%{opacity:0;transform:translate(8px,-18px)}}
@keyframes villageGlow{0%,100%{opacity:.23}50%{opacity:.97}}
</style>`
const moving=(art,animation)=>'<g '+motion(animation)+'>'+art+'</g>'

function sky(p,c,light) {
  const [x,y,r,disc,halo]=c.skyLight
  for(let j=0;j<p.h;j++){
    const f=Math.min(3,j/37), i=Math.min(2,Math.floor(f))
    p.rect(0,j,p.w,1,mix(c.sky[i],c.sky[i+1],f-i))
  }
  const moon=light==='night'
  p.light(x,y,moon?37:68,halo,moon?.47:.8)
  if(r){
    p.light(x,y,21,disc,moon?.22:.54)
    for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
      if(dx*dx+dy*dy>r*r || (moon && (dx-5)**2+(dy+4)**2<(r-1)**2))continue
      if(moon && (dx+dy)%2===0)p.light(x+dx,y+dy,4,'b1efff',.21)
      p.put(x+dx,y+dy,disc)
    }
  }
  const clouds=new Sprite(p.w,82,172)
  const shapes=light==='day'?[[9,59,12],[98,52,13],[56,77,6]]:
    [[5,69,7],[107,43,7],[74,72,4],[31,34,4],[11,56,3]]
  for(const [a,b,h] of shapes){
    const puffs=[[-2.2,.28],[-1.55,.46],[-.85,.76],[0,1.12],[.98,.58],[1.65,.43],[2.2,.22]]
    // Paint the overlapping lobes in two passes, stopping at a flat cloud base.
    for(const shadow of [0,1])for(const [offset,size] of puffs){
      const x=a+h*offset+2*shadow,r=Math.ceil(h*size)
      for(let j=0;j<=r;j++){
        const yy=b-j+shadow*Math.ceil(r*.49)
        if(yy>b)continue
        const half=Math.round(Math.sqrt(r*r-j*j)*.92)
        clouds.rect(x-half,yy,half*2+1,1,c.cloud[1-shadow])
      }
    }
    clouds.rect(a-3*h,b+1,5*h,1,c.cloud[1],.9)
    clouds.rect(a+h,b+4,1.5*h,1,c.cloud[1],.6)
  }
  let art=moving(clouds.image(0,0,p.w,82,'opacity="'+(moon?.21:light==='day'?.96:.6)+'"'),'villageWind 24s steps(8) -8s')
  if(moon||light==='dusk'){
    const stars=new Sprite(p.w,81,9)
    for(let k=0;k<(moon?68:29);k++){
      const a=Math.floor(stars.rng()*118),b=Math.floor(stars.rng()*80)
      if((a-x)**2+(b-y)**2<(r+4)**2)continue
      p.put(a,b,'c6eeff',.42+.49*stars.rng())
    }
    for(const [a,b] of [[23,55],[56,24],[85,38],[101,65],[48,74]]){
      p.light(a,b,5,'b9eaff',.51)
      stars.rect(a-1,b,3,1,'ccfaff'); stars.rect(a,b-1,1,3,'ffffff')
    }
    art+=moving(stars.image(),'villageGlow 4.9s ease-in-out')
  }
  return art
}

function backdrop(p,c,snow) {
  for(let layer=0;layer<3;layer++){
    for(let x=0;x<p.w;x++){
      const y=105+layer*10+Math.sin(x*.062+layer)*8+Math.sin(x*.21)*3+p.rng()*3
      p.rect(x,y,1,96,c.ridge[layer])
      if(snow&&layer===0)p.rect(x,y,1,3+p.rng()*4,c.snow[1],.64)
      if(layer===1&&x%4===1)p.poly([[x-3,y+2],[x,y-p.rng()*11],[x+3,y+2]],c.ridge[layer])
    }
  }
  // A bell tower on the far bank, visible just above the monitor.
  const tower=c.ridge[2]
  p.rect(83,110,15,27,tower)
  p.rect(84,111,8,26,c.wall[2],.64)
  p.poly([[80,111],[90,90],[100,111]],tower)
  p.poly([[81,110],[90,90],[88,110]],snow?c.snow[1]:c.roof[1])
  p.rect(90,89,1,5,tower);p.put(90,89,c.snow[2])
  p.oval(88,116,3,3,tower)
  p.oval(88,116,2,2,'ffcd79')
  p.rect(88,114,1,3,tower); p.put(89,116,tower)
  for(let x=-4;x<p.w;x+=7){
    const y=124+Math.floor(p.rng()*12)
    p.rect(x,y,8,24,c.ridge[2])
    p.poly([[x-1,y],[x+3,y-4-p.rng()*8],[x+8,y]],c.ridge[2])
    if(p.rng()>.33)p.rect(x+2,y+3,1,2,'ffd790',.78)
  }
}

function house(p,c,snow,x,y,w,lit,lamps,chimneys) {
  // x,y marks the front gable. The longer roof plane recedes to the right.
  const [shade,wall,plaster]=c.wall, roof=snow?c.snow:c.roof
  const eaves=y+w+2, end=x+w+9
  p.rect(x-w,eaves,2*w,54,wall)
  p.rect(x+w,eaves,w+9,54,shade)
  p.poly([[x-w,eaves],[x,y],[x+w,eaves]],plaster)
  p.rect(x-w+1,eaves,2*w-3,52,plaster)
  p.rect(x-w,eaves+12,w*2,2,wall)
  p.rect(x-w,eaves+14,w*2,1,shade)
  p.poly([[x,y],[end,y],[end+w,eaves],[x+w,eaves]],roof[1])
  for(let i=0;i<w*2;i++){
    const j=Math.floor(p.rng()*w)
    p.rect(x+j+1+p.rng()*(w+4),y+1+j,3,1,p.pick(roof),.52)
  }
  p.rect(x+w,eaves,end-x+2,3,shade)
  p.rect(x+w,eaves-1,end-x+3,2,roof[2])
  p.rect(x,y,end-x+1,2,roof[2])
  for(const side of [-1,1]) {
    p.line(x,y+2,x+side*(w+1),eaves+2,shade,2)
    p.line(x,y-1,x+side*(w+2),eaves,roof[2],2)
    p.line(x,y+2,x+side*(w+1),eaves+1,roof[0])
  }
  p.rect(x-2,eaves-7,5,5,shade)
  p.rect(x-1,eaves-6,3,3,lit?'ffd487':roof[0])
  const a=x+w+2
  p.rect(a,y-8,5,12,shade);p.rect(a,y-8,3,11,wall)
  p.rect(a-1,y-9,7,3,shade);p.rect(a-1,y-10,7,2,roof[2])
  chimneys.push([a+2,y-11])
  for(const xx of [x-7,x+3,x+w+4,x+w+12]){
    const on=lit && p.rng()>.19
    const yy=eaves+5
    p.rect(xx-1,yy-1,6,8,shade)
    p.rect(xx,yy,4,6,on?'ffa049':roof[0])
    p.rect(xx,yy+2,4,1,shade,.73);p.rect(xx+2,yy,1,6,shade,.65)
    p.rect(xx-1,yy+6,6,1,roof[2])
    if(on){
      p.light(xx+1,yy+3,8,'ffac42',.61)
      if(lamps&&xx<x+w)lamps.rect(xx,yy,1,5,'fff3ae',.82)
    }
  }
}

function tree(p,c,leaves,x,y,h,snow,noel) {
  p.rect(x-1,y-h+5,3,h,c.wall[0])
  if(snow){
    for(let i=0;i<7;i++){
      const w=4+i*1.65, b=y-h+i*h*.11
      p.poly([[x,b],[x-w,b+h*.31],[x+w,b+h*.31]],leaves[0])
      p.poly([[x,b],[x-w,b+h*.26],[x+w,b+h*.25]],c.snow[0])
      p.poly([[x,b],[x-w,b+h*.24],[x+2,b+h*.13],[x+w,b+h*.22]],c.snow[1])
      p.line(x,b,x-w,b+h*.24,c.snow[2])
      if(noel&&i>0)for(const side of [-1,1]){
        const a=x+side*w*.77,j=b+h*.25
        p.light(a,j,4,'ff9e31',.68);p.put(a,j,i%2?'ffefa1':'ff626a')
      }
    }
  } else {
    for(let i=0;i<22;i++){
      const a=x+Math.sin(i*2.33)*(4+p.rng()*8),b=y-h+9+p.rng()*(h-25)
      const r=5+p.rng()*4
      p.oval(a,b,r,r,leaves[0])
      p.oval(a-1,b-2,r-1,r-2,leaves[1])
      p.oval(a-2,b-4,r*.6,r*.42,leaves[2])
      for(let j=0;j<9;j++)p.rect(a+p.rng()*12-6,b+p.rng()*10-5,2,1,p.pick(leaves))
    }
  }
}

export function villageWindow(id,light) {
  const c=looks[light], snow=id==='noel'||id==='valentine'
  const p=new Sprite(123,191,27), lamps=new Sprite(123,191)
  const air=sky(p,c,light)
  backdrop(p,c,snow)
  const chimneys=[]
  for(const [x,y,w] of [[7,126,11],[53,121,12],[86,143,13],[30,131,14],[-3,157,13]]) {
    house(p,c,snow,x,y,w,light!=='day',x===30||x===86?lamps:null,chimneys)
  }
  const leaves=id==='heart'?fall[light]:c.leaf
  for(const [x,y,h] of [[5,166,61],[62,180,43],[99,197,52],[16,204,43]]){
    tree(p,c,leaves,x,y,h,snow,id==='noel')
  }
  const smoke=chimneys.filter(([x])=>x<=63).map(([x,y],i)=>
    '<g transform="translate('+x+' '+y+')">'+
    moving('<path d="M0 0h3v-3h-2v-2h-3v4h2Z" fill="#e8efff"/>','villageSmoke 6s steps(18) -'+i*1.7+'s')+'</g>').join('')
  const lights=light==='day'?'':moving(lamps.image(),'villageGlow 6.3s ease-in-out -2s')
  return styles+'<g transform="translate(317 9)" style="image-rendering:pixelated">'+p.image()+air+smoke+lights+'</g>'
}
