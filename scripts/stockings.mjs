import {Festive,gold,green,red,flurry} from './holiday.mjs'
import {box,text,dot,motion} from './common.mjs'

function snowman(s,x,y) {
  s.oval(x,y-10,11,11,'81a1b8')
  s.oval(x-1,y-11,9,10,'e7f6ff')
  s.oval(x,y-25,8,7,'bedce9')
  s.oval(x-1,y-26,7,6,'f9faf3')
  s.rect(x-7,y-40,13,10,'345069')
  s.rect(x-3,y-40,9,10,'1b304b')
  s.rect(x-7,y-34,13,3,'c12533')
  s.rect(x-11,y-31,21,3,'192234')
  s.rect(x-4,y-26,2,2,'1a1e39')
  s.rect(x+2,y-26,2,2,'1a1e39')
  s.line(x-2,y-23,x-10,y-22,'fa9231',2)
  s.rect(x-8,y-20,16,4,'bb1727')
  s.line(x+6,y-17,x+12,y-12,'ed4236',3)
  s.rect(x-2,y-13,2,2,'3a2331');s.rect(x-2,y-8,2,2,'3a2331')
}

export function mantel(small) {
  const h=small?212:154
  const scenery=new Festive(582,h,65)
  const start=small?224:173
  const step=(577-start)/3
  for(let i=0;i<3;i++){
    const x=start+i*step
    scenery.garland(x,-4,x+step,-4,small?24:15,6)
    scenery.pendant(x+step*.32,small?14:10,i%2?6:10,small?7:5,i===1?red:gold)
    scenery.pendant(x+step*.65,small?15:10,i%2?13:5,small?7:5,i===1?gold:red)
    if(i)scenery.bow(x,4,.76)
  }
  const base=h-7
  for(let x=148;x<583;x++){
    const fade=Math.min(1,(x-148)/20,(582-x)/12)
    const y=Math.round((7+2.5*Math.sin(x*.058)+1.7*Math.cos(x*.092)+scenery.rng())*fade)
    if(!y)continue
    scenery.rect(x,h-y,1,y,'324569')
    scenery.rect(x,h-y,1,2,'91b6d5')
    scenery.rect(x,h-y,1,1,'cae4f1')
  }
  const gifts=small?220:172
  scenery.gift(gifts,base-20,29,21,green)
  scenery.gift(gifts+25,base-27,24,28,red)
  scenery.gift(gifts+39,base-15,20,17,gold,red)
  snowman(scenery,554,h-5)
  scenery.twig(531,h-4,501,h-13,4)
  scenery.twig(527,h-5,542,h-18,4)
  scenery.ball(526,h-9,4);scenery.bulb(516,h-12)
  for(const [x,y] of [[152,39],[301,44],[414,34],[467,43],[570,48]]){
    scenery.light(x,y,12,'ff9629',.21)
    scenery.line(x-2,y,x+2,y,'f1be81')
    scenery.line(x,y-3,x,y+3,'ffe89b')
    scenery.glimmer(x,y,7)
  }
  // Keep snowfall off the cat's eyes and the status text.
  return flurry(small?400:331,0,small?180:250,h-4,15,38)+scenery.render()
}

export function bulbs() {
  const b=new Festive(246,57)
  for(const [x,i] of [12,29,50,86,104,124,139,166,200,221,235].map((x,i)=>[x,i])){
    const y=i%2?44:41
    b.rect(x,37,1,y-35,'946644')
    b.bulb(x,y+3,['gold','red','mint'][i%3],true)
  }
  return b.render(329,84)
}

// Icons are drawn in a 2× grid so the labels can remain live SVG text.
export function action(name) {
  const colors={feed:['#10362d','#76dfab'],pet:['#411624','#ff827a'],play:['#38241b','#ffcb76']}
  const [fill,stroke]=colors[name]
  const icon=new Festive(117,37)
  icon.snow(9,4,36,2)
  icon.snow(89,4,18,2)
  if(name==='feed'){
    icon.oval(26,18,9,3,'7c3121')
    for(let i=0;i<7;i++)icon.oval(18+i*2.4,17-i%2*2,2,2,icon.pick(gold.slice(1,4)))
    icon.poly([[17,18],[35,18],[38,27],[14,27]],'38846d')
    icon.rect(17,18,19,2,'c1ffcf')
    icon.rect(15,26,23,2,'94ddb5')
    icon.star(26,23,4)
  }else if(name==='pet'){
    const rows=['01110001110','11111011111','11111111111','11111111111','01111111110','00111111100','00011111000','00001110000','00000100000']
    rows.forEach((r,y)=>[...r].forEach((v,x)=>{
      if(v==='1')icon.rect(16+x*2,11+y*2,2,2,y>5?'c72432':x===2&&y<3?'ffbea1':'ff5251')
    }))
    icon.glimmer(20,14,10)
  }else{
    icon.ball(26,21,8,red)
    icon.bow(26,11,.46,gold)
    icon.glimmer(22,18,7)
  }
  return box(1,4,115,31,9,fill,'stroke="'+stroke+'" stroke-width="1.4"')+icon.render()+
    text(72,24.6,name[0].toUpperCase()+name.slice(1),15.7,'#fff5db','text-anchor="middle" font-weight="600" class="mono"')+
    dot(104,19,4,'url(#amber)',motion('twinkle 3.1s ease-in-out'))
}
