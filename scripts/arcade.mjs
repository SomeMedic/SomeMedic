import { Sprite } from './pixel.mjs'

// These decorations are transparent layers in room coordinates. Separate moving
// subjects stay crisp when the site scales a card to half its original width.
const motion = `<style>
@keyframes swayArc {0%,100%{transform:translateY(2px) rotate(-3deg)}45%{transform:translateY(-5px) rotate(5deg)}}
@keyframes flareArc {0%,100%{opacity:.85}35%{opacity:.3}65%{opacity:1}73%{opacity:.56}80%{opacity:1}}
@keyframes rainArc {to{transform:translate(-7px,43px)}}
@keyframes batArc {0%,100%{transform:translate(5px,-4px)}50%{transform:translate(-18px,4px)}}
@keyframes wingArc {0%,100%{transform:scaleY(.5)}50%{transform:scaleY(1.1)}}
@keyframes gridArc {to {transform:translateY(7px)}}
@keyframes readArc {0%,100%{opacity:.95}73%,75%,82%{opacity:.88}74%,81%{opacity:.28}}
</style>`
const layer = (content,key,dur,offset=0,steps=12) =>
  '<g style="transform-box:fill-box;transform-origin:center;animation:'+key+'Arc '+dur+'s steps('+steps+') '+offset+'s infinite">'+content+'</g>'
const arc = (p,cx,cy,w,h,c='fff9bf')=>{
  p.rect(cx-w,cy,w*2+1,1,c,.8);p.rect(cx,cy-h,1,h*2+1,c)
  p.put(cx,cy,'ffffff')
}
const star = (p,cx,cy,c='66d6ff',r=9)=>{
  p.light(cx,cy,r,c,.78);arc(p,cx,cy,2,3)
}
const glow = (x,y,r,tone,time=2)=>layer('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+tone+')"/>','flare',time)
const local = (img,x,y,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+img+'</g>'
const withPixels = (w,h,seed=12)=>new Sprite(w,h,seed)
const shine = (p,x,y,w,h,ink)=>{p.oval(x,y,w,h,ink);p.oval(x-1,y-1,1,1,'fff5ce')}
function bat(x,y,s) {
  const wing = '<path fill="#140920" d="M0 0L4 -5H10L13 -2 9 -3 7 0 5 0 3 4 0 2Z"/>'
  return local(layer(layer(wing+'<g transform="scale(-1 1)">'+wing+'</g>','wing',.47,-x/20,4)+
    '<path fill="#0e071e" d="M-2-4L0-1 2-4V2L0 6 -2 2Z"/>','bat',4+x%5,-y/30),x,y,s)
}
function web(p,x,y,s=1) {
  const pos=(k,r)=>[x+Math.cos(k*Math.PI/12)*r*s,y+Math.sin(k*Math.PI/12)*r]
  for(let i=0;i<=6;i++){
    p.line(x,y,...pos(i,74+(i%2)*18),'e4cfff',1,.55)
    for(let r=14;r<=78 && i<6;r+=13){
      const m=pos(i+.5,r*.9)
      p.line(...pos(i,r),...m,'ddd4ff',1,.48)
      p.line(...m,...pos(i+1,r),'ddd4ff',1,.48)
    }
  }
}
function spider(p,x,y) {
  p.line(x,0,x,y,'dcd9f7',1,.6)
  for(const s of [-1,1]) for(let i=0;i<3;i++){
    p.line(x+s*2,y+i*2,x+s*(7+i),y+i*4-5,'281334',2)
    p.line(x+s*(7+i),y+i*4-5,x+s*(10+i),y+i*4,'703288')
  }
  p.oval(x,y,6,7,'100d1f')
  p.oval(x,y-2,4,4,'331b58')
  for(const d of [-2,2])p.rect(x+d-1,y+1,2,2,'ffa349')
}
function pumpkin(p,x,y,r) {
  p.light(x,y-r,Math.round(r*1.7),'ff6200',.38)
  p.oval(x,y-2,r+2,4,'1f0815',.8)
  p.line(x,y-r*1.4,x+1,y-r*1.94,'331622',Math.ceil(.2*r))
  p.line(x+1,y-r*1.91,x+5,y-r*2,'aab140',3)
  p.line(x,y-r*1.48,x+1,y-r*1.85,'6e8138',2)
  y-=.8*r
  for(const i of [2,-2,1,-1,0]){
    const dx=x+i*r*.29,rx=(.43-.07*(2-Math.abs(i)))*r,ry=r*(.77-.05*Math.abs(i))
    p.oval(dx,y,rx+1,ry+1,'721c12')
    p.oval(dx-.4,y-.9,rx,ry,'bb3610')
    p.oval(dx-1,y-.12*r,rx*.91,ry*.8,'ef5c0e')
    p.oval(dx-.11*r,y-.25*r,rx*.63,ry*.59,'ff861d')
    p.oval(dx-.11*r,y-.51*r,rx*.33,ry*.15,'ffc051')
  }
  const face=(shape,c,dy)=>p.poly(shape.map(([a,b])=>[x+r*a,y+r*b+dy]),c)
  for(const [col,dy] of [['641328',-2],['ffd830',-.5],['fff4a3',1]]){
    for(const s of [-1,1])face([[.13*s,.01],[.67*s,-.26],[.55*s,.04],[.35*s,.06]],col,dy)
    face([[-.7,.14],[-.4,.24],[-.34,.31],[-.29,.26],[.03,.31],[.08,.39],[.14,.28],[.4,.27],[.7,.12],[.5,.43],[.29,.52],[.21,.43],[.16,.54],[-.3,.5],[-.54,.37]],col,dy)
  }
  if(r>17)face([[0,-.06],[.12,.16],[-.09,.16]],'fff379',0)
  p.light(x,y+3,Math.round(.7*r),'ffcb25',.38)
}
function potion(p,x,base,s,c) {
  const r=Math.floor(s/3),y=base-r-1
  p.light(x,y,s,c,.58)
  p.oval(x,y,r+1,r+1,'4c2971');p.oval(x,y,r,r,'311742')
  p.rect(x-r*.4,y-r-9,.8*r+1,11,'9baaf3',.68)
  p.rect(x-r*.55,y-r-10,r*1.1,3,'daf5ff')
  p.rect(x-r*.33,y-r-13,r*.66,4,'a46252')
  for(let i=-1;i<r;i++){
    const w=Math.round(Math.sqrt(r*r-i*i)*.87)
    p.rect(x-w,y+i,2*w+1,1,c,.88-i/(r*2.5))
  }
  p.oval(x,y-1,.87*r,2,'ccffcf')
  p.rect(x-r+1,y-4,2,5,'eaeeff')
  p.put(x+3,y+3,'ffffff')
  for(let i=0;i<4;i++)p.oval(x+Math.sin(i*5)*5,y-r-17-6*i,1+i%2,1+i%2,c,.8-i*.1)
}
function ghost(x,y,scale=1) {
  const g=withPixels(46,50)
  g.light(23,25,23,'9fa9ff',.65)
  g.oval(22,21,12,13,'b1afff')
  g.poly([[10,17],[34,17],[36,31],[40,39],[32,37],[28,42],[23,38],[16,42],[12,37],[5,39],[10,30]],'b1afff')
  g.oval(21,20,11,12,'f8edff')
  g.poly([[10,20],[32,18],[33,30],[35,35],[31,33],[28,38],[23,34],[17,38],[13,33],[8,35],[11,29]],'f2eaff')
  for(const dx of [15,25])g.oval(dx,21,2,4,'230e43')
  g.oval(20,28,2,2,'523577')
  g.rect(10,25,4,2,'ffa0bc');g.rect(27,25,4,2,'ffa0bc')
  return layer(g.image(x,y,46*scale,50*scale),'sway',4,-x/18)
}
function candle(p,x,y,h) {
  p.rect(x-4,y-h,9,h,'92495d')
  p.rect(x-4,y-h,7,h,'ffa060');p.rect(x-1,y-h,3,h,'ffd496')
  p.rect(x-6,y-h,12,5,'fff3be');p.rect(x-4,y-h,2,10,'fbe5a6')
  p.light(x,y-h-5,22,'ff8b26',.86)
  p.oval(x,y-h-7,3,6,'ff9836');p.oval(x,y-h-6,2,4,'fffad6')
}
// Window coordinates are local to the 128×200 plate. The mullions occupy
// x=65..75 and y=89..96. Keep each disc in one unobstructed pane.
const skies={
  dawn:   ['49409a','ed859f','ffcd99','f89796',39,67,17,'ffac69'],
  day:    ['1059c1','359df0','a6eafa','77c0ec',46,43,13,'fff7be'],
  sunset: ['70259b','f95370','ffbd55','e4508c',96,65,17,'ff9231'],
  dusk:   ['101247','3e3fa2','ec79a2','ffbc6f',97,49,12,'97adff'],
  night:  ['030523','17104e','433589','293884',39,53,20,'78aaff']
}
function heavens(p,id,light) {
  const [top,mid,low,horizon,x,y,r,shine]=skies[light]
  const space=id==='space',moon=light==='night'||light==='dusk'
  const bands=[[0,top],[54,mid],[light==='dusk'?96:85,low],[106,horizon],[200,top]]
  for(let i=1;i<bands.length;i++){
    const [a,c]=bands[i-1],[b,d]=bands[i]
    p.rect(0,a,p.w,b-a,c)
    for(let j=a;j<b;j++)p.rect(0,j,p.w,1,d,(j-a)/(b-a))
  }
  if(space){
    for(let j=0;j<135;j++)p.rect(0,j,p.w,1,'030724',Math.max(0,(124-j)/124)*(light==='day'?.68:1))
  }else if(id==='halloween'){
    p.rect(0,0,p.w,p.h,'461563',.16)
    p.light(93,87,86,'f85563',.4)
  }
  if(space||moon)cosmos(p,0,0,p.w,98)
  p.light(x,y,55,shine,.89)
  p.light(x,y,32,'fff8c4',.73)
  const harvest=moon&&id==='halloween'
  const colors=moon?(harvest?['fff2a6','ffb155']:['f1ffff','88bafa']):
    light==='day'?['ffffff','ffefa7']:['ffffcd','ffba42']
  for(let j=-r;j<=r;j++){
    const span=Math.round(Math.sqrt(r*r-j*j))
    if(id==='code'&&j>0&&j%5>2)continue
    p.rect(x-span,y+j,span*2+1,1,colors[0])
    p.rect(x-span,y+j,span*2+1,1,colors[1],((j+r)/(2*r))**2)
  }
  if(moon&&id!=='code'){
    for(const [dx,dy,s] of [[-.44,-.38,.25],[-.22,-.1,.08],[.28,.46,.16],[.5,.1,.1],[-.54,.24,.12]]){
      p.oval(x+dx*r,y+dy*r,s*r,s*r*.8,harvest?'ed7a37':'74a3e3',.34)
    }
  }
  if(!space){
    const cloud=light==='day'?'ffffff':moon?'ada8ff':'ffdcbe'
    for(const [cx,cy] of [[3,57],[78,40],[114,73],[34,82],[61,69]]){
      for(let j=0;j<11;j++){
        const dx=p.rng()*36-18,h=1+Math.floor(p.rng()*5)
        p.rect(cx+dx-7,cy-h+Math.floor(Math.abs(dx)/6),9+p.rng()*15,h,cloud,moon?.085:.23)
      }
      p.rect(cx-20,cy+2,38,1,cloud,.34)
    }
  }
}
function battlements(p,light) {
  const ink='170d32',slate='301246',rim=light==='day'?'a273a5':'914069'
  // The lights of the distant village show through the ground fog.
  for(let x=-3;x<135;x+=11){
    const y=Math.round(106+13*Math.cos(x/11)+p.rng()*10)
    p.rect(x-6,y,13,90,'512565',.74)
    p.poly([[x-9,y],[x+1,y-16],[x+8,y]],'512565',.74)
    p.rect(x+3,y-13,2,12,'512565')
    p.rect(x,y+5,2,4,'ffb452')
  }
  function spire(x,y,w,h){
    p.rect(x-w,y,2*w+1,200-y,ink)
    p.rect(x+1,y,w,200-y,slate)
    p.rect(x+w,y,1,200-y,rim)
    p.rect(x-w-1,y+1,2*w+3,2,ink)
    p.poly([[x-w-4,y],[x-4,y-h*.6],[x+1,y-h],[x+4,y-h*.5],[x+w+4,y]],ink)
    p.poly([[x+1,y-h],[x+4,y-h*.5],[x+w+2,y],[x,y]],slate)
    p.line(x+1,y-h-7,x+1,y-h,ink)
    p.poly([[x+2,y-h-7],[x+12,y-h-5],[x+2,y-h-3]],'aa183f')
    for(let j=y+6;j<177;j+=13)for(const dx of [-3,2]){
      if(p.rng()<.23)continue
      p.light(x+dx,j+3,7,'ff680d',.64)
      p.rect(x+dx,j+1,2,5,'ff962e')
      p.rect(x+dx,j,1,4,'fff16c')
    }
  }
  spire(88,112,8,29);spire(19,125,6,24);spire(43,106,9,29)
  p.rect(18,136,79,65,ink)
  for(let x=18;x<98;x+=7)p.rect(x,132,4,6,ink)
  spire(29,142,6,21);spire(55,133,6,23)
  for(let i=0;i<13;i++){
    const x=Math.floor(p.rng()*p.w),y=140+p.rng()*36
    for(let j=0;j<4;j++)p.poly([[x,y-13+j*9],[x-6-j*2,y+11+j*9],[x+6+j*2,y+11+j*9]],'110a27')
  }
  const fog=withPixels(166,65)
  for(let i=0;i<67;i++){
    const x=fog.rng()*166,y=11+Math.sin(x/20)*4+fog.rng()*42
    fog.oval(x,y,13+fog.rng()*13,1+fog.rng()*3,'b19aff',.09)
  }
  return '<style>@keyframes mistArc{0%,100%{transform:translateX(-10px)}50%{transform:translateX(11px)}}</style>'+
    layer(fog.image(-19,116),'mist',11,-2,21)+bat(54,51,.84)+bat(32,72,.51)+bat(102,70,.68)
}
function earth(p,light) {
  const [,,,,x,y,,shine]=skies[light]
  const night=light==='night'||light==='dusk',rise=light==='dawn'||light==='sunset'
  const center=light==='dawn'?22:91
  saturn(p,x>64?39:96,51,x>64?19:15,true)
  const limb=i=>(rise?85:108)+.005*(i-center)**2
  for(let i=0;i<p.w;i+=4)p.light(i,Math.round(limb(i)),23,'44ceff',.38)
  if(rise)p.light(x,y+11,59,shine,.97)
  for(let i=0;i<p.w;i++){
    const start=Math.round(limb(i))
    for(let j=start;j<p.h;j++){
      const depth=j-start,u=i/8,v=Math.sqrt(depth)*1.9
      const shore=Math.sin(u+Math.sin(v))+.6*Math.sin(2*u-v)+Math.cos(v/2+u/3)+.27*Math.sin(4*u+v*2)
      const bank=Math.sin(v*2+Math.sin(u/2)*2)+.33*Math.cos(u+v)+.4*Math.cos(u*3-v)+.21*Math.sin(v*7)
      p.put(i,j,shore>.36?'4eb9ae':'1661b4')
      if(bank>.6)p.put(i,j,'e4ffff',bank>1?.86:.55)
      const dark=night?.83:light==='day'?.08:Math.min(.86,.13+Math.abs(i-x)/87+depth/115)
      p.put(i,j,'061343',dark)
      if(dark>.57&&Math.abs(shore-.48)<.28&&p.rng()<.24)p.put(i,j,'ffe27a')
      if(depth<10)p.put(i,j,'42caff',1-depth/10)
    }
    p.rect(i,start-1,1,2,'dcffff')
    if(rise)p.rect(i,start-2,1,5,'fff0a3',Math.max(0,1-Math.abs(x-i)/36))
  }
  const twinkles=withPixels(128,100)
  for(const [i,j] of [[23,28],[58,32],[84,78],[104,30]]){
    if(Math.hypot(x-i,y-j)>22)star(twinkles,i,j)
  }
  const probe=withPixels(21,11)
  probe.rect(1,5,19,1,'ffc975')
  for(const i of [0,14]){
    probe.rect(i,3,7,5,'182858')
    for(const offset of [1,4])probe.rect(i+offset,3,2,4,'65b4e8')
    probe.rect(i,3,7,1,'bbf6ff')
  }
  probe.rect(8,2,5,7,'844f42');probe.rect(8,2,4,6,'ffb349')
  probe.rect(8,2,4,3,'fff3db');probe.rect(10,0,1,3,'fff3db')
  return '<style>@keyframes passArc{0%{transform:translate(-65px,28px) rotate(-28deg)}50%,100%{transform:translate(122px,-38px) rotate(-13deg)}}</style>'+
    layer(twinkles.image(),'flare',3.6)+local(layer(probe.image(),'pass',26,-5.7,94),23,128)
}
function neonCity(p,light) {
  const dark=light==='night'||light==='dusk'
  const far=dark?'432888':light==='day'?'3472b7':'a64289'
  for(let x=0;x<p.w;x+=6){
    const h=80+Math.floor(p.rng()*42)
    p.rect(x,h,7,200-h,far,.79)
    p.rect(x+1,h-5,3,5,far,.79)
  }
  const glowDots=withPixels(128,200)
  for(const [x,y,w,ink] of [[2,83,18,pink],[50,86,17,cyan],[78,91,14,pink],[104,83,21,cyan],[21,114,17,cyan],[37,105,14,pink],[89,116,14,cyan],[6,138,20,pink],[54,132,25,cyan]]){
    const shade=dark?'140c36':'252555',side=dark?'33195b':'453579'
    p.rect(x,y,w,200-y,shade);p.rect(x+w-5,y,5,200-y,side)
    p.rect(x+3,y-4,w-7,5,shade);p.rect(x+5,y-13,1,12,shade)
    p.rect(x,y,w,1,ink);p.rect(x+w-1,y,1,200-y,ink,.72)
    p.rect(x+5,y-14,1,2,'ff91a2')
    star(glowDots,x+5,y-14,'ff4eac',6)
    for(let j=y+4;j<196;j+=5)for(let i=x+2;i<x+w-5;i+=4){
      if(p.rng()<.53)p.rect(i,j,2,2,p.pick([ink,'ffea9d','ae8bff']),.44+.56*p.rng())
    }
    p.rect(x+1,y+1,1,w,ink)
    p.light(x+1,y+3,15,ink,.44)
  }
  p.light(31,123,23,cyan,.62)
  p.rect(22,117,18,13,cyan);p.rect(23,118,16,11,'160c3d')
  p.line(25,120,28,123,cyan);p.line(25,126,28,123,cyan);p.rect(31,125,6,2,pink)
  let lights=layer(glowDots.image(),'flare',2.8,-.9)
  if(dark){
    let rain=''
    for(let i=0;i<92;i++)rain+='M'+Math.floor(3+p.rng()*136)+' '+Math.floor(p.rng()*240-40)+'l-1 6'
    lights+=layer('<path class="motion" stroke="#8adcff" opacity=".35" d="'+rain+'"/>','rain',.88,0,38)
  }
  return lights
}
function arcadeWindow(id,light) {
  const p=withPixels(128,200,27)
  heavens(p,id,light)
  const details=({halloween:battlements,space:earth,code:neonCity})[id](p,light)
  return '<g clip-path="url(#window)">'+local(p.image()+details,316,0)+'</g>'
}
function haunted(p,hero,ide,light) {
  const w=p.w,h=p.h
  const violet='b32fff'
  p.light(w-42,70,85,violet,.43)
  p.light(81,h-10,75,'fa5812',.32)
  web(p,w,0,-1)
  let layers=''
  if(hero){
    if(light)layers+=arcadeWindow('halloween',light)
    else {
      const sky=withPixels(128,198)
      for(let i=0;i<198;i++)sky.rect(0,i,128,1,i<96?'592172':'44145b',.45)
      sky.light(50,55,70,'ff7531',.95)
      sky.oval(50,55,26,26,'ff9a46')
      sky.oval(49,54,25,25,'ffdb83')
      for(let i=0;i<12;i++)sky.oval(34+sky.rng()*28,39+sky.rng()*30,4,2,'ffad4c',.43)
      for(let i=0;i<7;i++)sky.rect(5+sky.rng()*77,54+sky.rng()*21,30,2,'c38275',.35)
      layers+='<g clip-path="url(#window)">'+sky.image(311,0)+bat(378,49,1.13)+bat(352,69,.57)+bat(425,110,.84)+'</g>'
    }
    spider(p,202,53)
    for(let x=0;x<290;x++){
      const y=Math.floor(6+14*Math.abs(Math.sin(x/43)))
      p.put(x,y,'d492ff',.8)
      if(x%18===0&&y>0){p.light(x,y,11,'ff9223',.85);p.rect(x-1,y,3,4,'ffe184')}
    }
    for (const [x,y,s] of [[626,21,1],[677,71,.65],[255,47,.8]])layers+=bat(x,y,s)
    pumpkin(p,151,259,31);pumpkin(p,192,260,17)
    candle(p,52,226,10);candle(p,69,226,12);candle(p,88,226,7)
    potion(p,582,258,32,'afff36');potion(p,691,259,41,'a44fff');potion(p,714,260,23,'55ffbb')
    p.light(699,171,33,'88ff27',.74)
    layers+=ghost(601,72,1.86)+glow(151,237,32,'lamp',1.7)+glow(582,246,23,'mint')
    const fog=withPixels(w+32,36)
    for(let i=0;i<220;i++){
      const x=Math.floor(fog.rng()*fog.w)
      const y=21+Math.sin(x/57)*4+fog.rng()*9
      const r=10+Math.floor(fog.rng()*12)
      fog.light(x,y,r,i%2?'6928a5':'bd52ff',.23)
      if(i%3===0)fog.rect(x,4+fog.rng()*30,1+i%2,1+i%2,'ffaa47')
    }
    layers+=layer(fog.image(-16,264),'flare',6)
    layers+='<g class="motion" style="opacity:0;animation:boltArc 8s steps(3) infinite"><path d="M402 0L410 22L400 24L420 59L416 34L426 33L412 0Z" fill="#ecdeff" clip-path="url(#window)"/></g>'
    layers+='<style>@keyframes boltArc{0%,81%,84%,86%,100%{opacity:0}82%,85%{opacity:.8}}</style>'
  } else if(ide) {
    pumpkin(p,58,184,30);pumpkin(p,94,186,16)
    spider(p,271,58)
    layers+=ghost(274,71,1.4)+glow(58,160,27,'lamp')
  } else {
    web(p,0,0)
    potion(p,19,182,41,'87ff49');potion(p,45,182,27,'dd66ff')
    pumpkin(p,311,178,27)
    candle(p,70,101,22)
    layers+=ghost(105,8,1.18)+glow(311,155,27,'lamp')
  }
  return p.image()+layers
}

function saturn(p,x,y,r,opaque=false) {
  p.light(x,y,Math.floor(2*r),'fe8f64',.55)
  for(let j=-r;j<=r;j++){
    const len=Math.sqrt(r*r-j*j)
    const c=['ffebc4','ffa75d','ffbf71','f98a54','d56260','fc9164','ffa24c','ffca83','fd9961'][Math.floor((j+r)/4)%9]
    for(let i=-len;i<=len;i++){
      const nx=i/r,ny=j/r
      // At the limb, rounding can put a sample fractionally outside the
      // sphere. Old transparent sprites keep their original edge pixels.
      const z2=1-nx*nx-ny*ny
      const b=Math.max(0,Math.sqrt(opaque?Math.max(0,z2):z2)*.49-nx*.47-ny*.35)
      p.put(x+i,y+j,c)
      p.put(x+i,y+j,'170f4e',Math.pow(1-b,2)*.83)
    }
  }
  // Inverse-map the ellipse so tight rings have no holes at a diagonal.
  for(let dx=-2*r;dx<=2*r;dx++)for(let dy=-r;dy<=r;dy++){
    const i=.968*dx-.25*dy, j=.25*dx+.968*dy
    const d=Math.hypot(i,3.8*j)/r
    if(d<1.14||d>1.77||(d>1.52&&d<1.61)||(j<0&&dx*dx+dy*dy<r*r))continue
    p.put(x+dx,y+dy,d>1.68?'ffd8af':d>1.39?'d78183':d>1.29?'ffdc9a':'fff2cd',.95)
  }
}
function cosmos(p,x,y,w,h) {
  for(let i=0;i<(w*h)/80;i++){
    const a=Math.floor(p.rng()*w),b=Math.floor(p.rng()*h)
    if(i%47===0)star(p,x+a,y+b,'64bdff',8)
    else p.put(x+a,y+b,p.pick(['fff9da','b9aaff','99f9ff','ffdf88']),.3+.7*p.rng())
  }
}
function spacesuit(x,y,scale=1) {
  const a=withPixels(62,87)
  const bone='fff2d8',ice='a4e7ff',shade='7097ce',deep='2a3767',blue='4aa9ec'
  // Far hand, equipment pack, boots and cuffs sit behind the visor.
  a.rect(7,35,41,31,deep);a.rect(9,34,11,30,shade)
  for(const [dx,dy,side] of [[6,7,-1],[51,-6,1]]){
    a.line(25,37,dx-1,38+dy,deep,9)
    a.line(25,36,dx,37+dy,shade,7)
    a.line(25,35,dx,37+dy,bone,5)
    a.rect(dx-side*7,35+dy,4,9,'ff642b')
    a.oval(dx+3,39+dy,5,5,ice);a.rect(dx+1,35+dy,6,5,bone)
    const leg=side>0?37:20
    a.line(leg,53,leg+5*side,69+side*4,deep,10)
    a.line(leg,55,leg+5*side,68+side*4,shade,9)
    a.line(leg+1,55,leg+5*side,68+side*4,ice,6)
    a.rect(leg+5*side-1,68+side*4,12,8,shade)
    a.rect(leg+5*side-1,68+side*4,12,4,bone)
  }
  a.rect(17,31,28,31,shade);a.rect(20,32,24,26,ice)
  a.rect(23,37,23,16,bone);a.rect(25,39,18,11,deep)
  a.rect(26,40,7,8,blue);a.rect(27,41,4,2,'99ffdf')
  a.rect(35,40,6,2,'ff5936');a.rect(35,44,5,3,'ffcc53')
  a.rect(20,54,24,3,'ff7130')
  a.rect(11,9,39,18,deep);a.oval(30,17,18,18,shade)
  a.oval(30,16,17,16,ice);a.oval(30,14,16,14,bone)
  a.oval(33,16,14,12,'792b2a')
  a.oval(33,15,13,11,'fa7424');a.oval(34,17,12,9,'ffb535')
  a.oval(33,20,11,6,'bf5628');a.oval(32,22,9,4,'7c3541')
  a.line(22,15,28,9,'fff9bf',3);a.line(29,9,33,9,'fffafd')
  a.rect(12,13,3,12,'ff673a');a.rect(46,17,4,8,'ff784a')
  return layer(a.image(x,y,62*scale,87*scale),'sway',6,-3)
}
function rocket(x,y,s) {
  const p=withPixels(31,72)
  p.light(15,55,20,'ff6c16',.8)
  p.poly([[8,43],[15,69],[23,43]],'ff7433')
  p.poly([[11,43],[15,58],[20,43]],'fff493')
  p.poly([[0,49],[4,33],[15,20],[26,33],[30,49],[15,43]],'eb562a')
  p.poly([[9,45],[6,25],[9,12],[15,0],[21,10],[24,22],[21,45]],'a4c1df')
  p.poly([[10,41],[8,25],[11,12],[15,3],[18,13],[18,41]],'fff8de')
  p.poly([[8,14],[15,0],[22,14]],'ff5732')
  p.oval(15,23,6,6,'33445f');shine(p,15,22,4,4,'46bdfa')
  p.rect(8,38,14,4,'ef4c2a')
  return layer('<g transform="translate('+x+' '+y+') rotate(27)">'+p.image(0,0,31*s,72*s)+'</g>','sway',4)
}
function hull(p,side) {
  const y=side?p.h-1:0,s=side?-1:1
  for(let x=0;x<p.w;x+=74) {
    p.poly([[x,y],[x+73,y],[x+68,y+8*s],[x+49,y+8*s],[x+42,y+13*s],[x+4,y+13*s]],'405273')
    p.rect(x+3,y+7*s,64,2,'7687a4')
    p.rect(x+8,y+9*s,32,2,'172944')
    for (const i of [0,6,12,18,24]) p.rect(x+9+i,y+9*s,4,2,(x+i)%3?'599bbc':'cefbff')
    p.rect(x+56,y+4*s,5,2,'ff7c36')
  }
}
function flight(p,hero,ide,light) {
  let scene=''
  if(hero){
    if(light)scene+=arcadeWindow('space',light)
    else {
      const sky=withPixels(130,200)
      sky.rect(0,0,130,200,'04061d')
      sky.light(90,53,86,'3957bd',.46)
      sky.light(18,100,72,'d855ba',.42)
      cosmos(sky,0,0,130,182)
      saturn(sky,57,59,28)
      for(let x=0;x<130;x++){
        const y=145+.003*(x-92)**2
        sky.rect(x,y,1,60,'0c2c65')
        sky.rect(x,y,1,9,'1352ad')
        sky.rect(x,y,1,4,'66d3ff')
        sky.rect(x,y,1,1,'d3fffe')
        if(x%4===0) sky.light(x,Math.floor(y)-3,24,'6cafff',.28)
        if(x%6===0)sky.rect(x,y+4+sky.rng()*5,15,2,'bfffff',.37)
      }
      scene+='<g clip-path="url(#window)">'+sky.image(316,0)+glow(405,38,19,'moon',2.4)+'</g>'
    }
    hull(p,true);hull(p,false)
    cosmos(p,13,17,289,24)
    cosmos(p,450,11,265,99)
    cosmos(p,570,103,145,70)
    p.light(608,114,100,'126aff',.43)
    p.light(40,241,88,'2ce8fe',.26)
    p.light(110,23,75,'bf64ff',.22)
    scene+='<path d="M569 232 Q570 190 632 180 T645 154" stroke="#2d4875" fill="none" stroke-width="5"/><path d="M569 232 Q570 190 632 180 T645 154" stroke="#ccecf4" fill="none" stroke-dasharray="3 1" stroke-width="3"/>'
    scene+=spacesuit(586,78,1.16)+rocket(244,19,.94)
    const books=withPixels(79,40)
    for(let i=0;i<2;i++){
      books.rect(3+i*5,8+i*14,59,12,i?'4f75b4':'954835')
      books.rect(10+i*5,10+i*14,50,8,'ffdd9c')
      books.rect(10+i*5,15+i*14,50,1,'de9d70')
      books.rect(5+i*5,11+i*14,2,6,'fff8dd')
    }
    scene+=layer(local('<g transform="rotate(15 34 18)">'+books.image()+'</g>',112,210),'sway',6.8,-2.1)
    for (const [x,y] of [[41,24],[204,39],[690,59],[633,48],[141,253]]) {star(p,x,y);scene+=glow(x,y,14,'moon')}
    // Orbiting research platform, visible between the two book stacks.
    const platform=withPixels(46,24)
    platform.line(2,13,43,13,'c8def3',2)
    for(const x of [4,15,27,38]){
      platform.rect(x-2,0,7,23,'42628a')
      for(let j=0;j<5;j++)platform.rect(x-1,1+j*4,5,3,'81c0ed')
    }
    platform.rect(19,6,8,13,'fffddd')
    platform.rect(20,8,6,3,'e46b44')
    scene+=layer(local('<g transform="rotate(-19 20 12)">'+platform.image()+'</g>',620,27),'sway',8,-4)
  }else{
    p.light(ide?303:79,63,79,'3f6eff',.5)
    cosmos(p,0,0,p.w,28)
    cosmos(p,ide?260:0,35,94,120)
    if(ide){
      saturn(p,301,68,26)
      scene+=rocket(47,91,1.28)
    }else{
      scene+=spacesuit(11,94,1.12)
      saturn(p,321,75,19)
    }
    hull(p,true)
  }
  return p.image()+scene
}

const cyan='4bf8ff',pink='ff41c6',coal='100d2e'
function disk(p,x,y,s=1) {
  const block=(u,v,w,h,c)=>p.rect(x+u*s,y+v*s,w*s,h*s,c)
  block(0,0,33,35,'100821');block(1,0,31,34,'6334b0')
  block(1,1,29,31,'3a2876');block(7,0,20,12,'1b1235')
  block(9,0,16,11,'f2aec7');block(9,1,16,9,'a692c2')
  block(19,2,4,7,'30245e');block(5,16,23,17,'e6e1ec')
  block(5,16,23,4,pink);block(2,30,2,2,coal);block(29,30,2,2,coal)
  for(const v of [23,26,29])block(8,v,13,1,'635087')
}
function skyline(p,w,h) {
  for(let y=0;y<h;y++){
    p.rect(0,y,w,1,'230e57')
    p.rect(0,y,w,1,pink,Math.min(.75,1.5*y/h))
  }
  p.light(55,61,64,'ff495c',.95)
  for(let j=-29;j<=29;j++){
    const x=Math.round(Math.sqrt(29**2-j**2))
    if(j<-4||j%7<4)p.rect(53-x,j+58,x*2+1,1,['ffef83','ffb940','ff7b64','ff4e9f'][Math.floor((j+29)/15)])
  }
  for(let i=0;i<24;i++) {
    const x=Math.floor(p.rng()*w),y=Math.round(75+p.rng()*66)
    const hue=p.pick([cyan,'ba98ff',pink])
    p.rect(x,y,16,h-y,coal);p.rect(x,y,1,h-y,hue)
    p.rect(x+8,y-13,2,14,coal);p.rect(x+8,y-14,2,2,pink)
    for(let j=0;j<15;j++) for(let k=0;k<3;k++) if(p.rng()<.65)p.rect(x+2+4*k,y+4*j+2,2,2,hue,p.rng())
  }
}
function joystick(p,x,y) {
  p.light(x,y-26,50,pink,.62)
  p.poly([[x-30,y],[x-30,y-11],[x-22,y-21],[x+23,y-21],[x+30,y-11],[x+30,y]],'242255')
  p.rect(x-30,y-10,61,8,'140e34');p.rect(x-29,y-10,59,2,cyan)
  p.oval(x-9,y-16,10,3,'170e34');p.oval(x-9,y-17,6,2,'984b97')
  p.rect(x-12,y-36,6,19,'5b517e');p.rect(x-11,y-33,2,15,'ddcdf9')
  p.oval(x-9,y-36,10,10,'901965');p.oval(x-10,y-38,8,8,'fb2191')
  p.oval(x-13,y-41,4,2,'ffcec2')
  for (let i=0;i<2;i++){
    p.oval(x+8+i*10,y-16,4,3,'871d6a')
    p.oval(x+8+i*10,y-17,4,2,i?pink:cyan)
    p.rect(x+6+i*10,y-18,3,1,'fffff0')
  }
}
function sign(p,x,y) {
  p.light(x+41,y+19,62,pink,.52)
  const rows=[
    ['11111','00001','00001','11111','10000','10000','11111'],
    ['11111','10000','10000','11111','00001','00001','11111'],
    ['11111','10000','10000','11111','10001','10001','11111']
  ]
  p.poly([[x-12,y-11],[x+105,y-11],[x+91,y+45],[x-25,y+45]],'170924',.94)
  p.line(x-11,y-11,x+104,y-11,pink,2)
  p.line(x-25,y+45,x+90,y+45,cyan,2)
  for(let i=0;i<4;i++){
    p.line(x-9-i*3,y+i*10,x-3-i*3,y+i*10,pink,3)
    p.line(x+93-i*3,y+i*10,x+98-i*3,y+i*10,cyan,3)
  }
  for(let i=0;i<3;i++)for(let j=0;j<7;j++)for(let k=0;k<5;k++)if(rows[i][j][k]==='1'){
    const dx=x+i*31+k*5-j,dy=y+5*j
    p.rect(dx+1,dy+3,5,5,'700d66')
    p.rect(dx,dy,5,5,['fffbeb','ffcb96','ff738e',pink,'c853ff','768aff',cyan][j])
    p.rect(dx,dy,5,1,'fff6fc',.5)
  }
}
function mesh(width,y,height) {
  const path=Array.from({length:29},(_,i)=>'M'+(width*.5+(i-14)*14)+' '+y+'l'+((i-14)*20)+' '+height).join('')
  const cross=Array.from({length:9},(_,i)=>'M0 '+(y-7+i*7)+'h'+width).join('')
  return '<defs><clipPath id="retro-floor"><rect x="0" y="'+y+'" width="'+width+'" height="'+height+'"/></clipPath></defs>'+
    '<g clip-path="url(#retro-floor)"><path d="M0 '+y+'h'+width+'v'+height+'H0Z" fill="#100832" opacity=".83"/><path d="'+path+'" stroke="#ac4aff" opacity=".76"/>'+
    layer('<path d="'+cross+'" stroke="#ff149e" opacity=".73"/>','grid',2)+'<path d="M0 '+y+'h'+width+'" stroke="#5adeff" opacity=".9"/></g>'
}
function synth(p,hero,ide,light) {
  let scene=''
  p.rect(0,0,p.w,p.h,'1d0053',.14)
  p.light(p.w-12,84,92,pink,.51)
  p.light(9,p.h-59,85,'215fff',.5)
  for (const [x,c] of [[3,'ff45d4'],[p.w-4,cyan]]){
    p.rect(x,0,2,p.h,c,.85)
    p.rect(x===3?x:p.w-35,4,32,2,c)
  }
  if(hero){
    if(light)scene+=arcadeWindow('code',light)
    else {
      const city=withPixels(128,200)
      skyline(city,128,200)
      let rain=''
      for(let i=0;i<190;i++)rain+='M'+Math.floor(330+p.rng()*138)+' '+Math.floor(5+p.rng()*197)+'l-1 7'
      scene+='<g clip-path="url(#window)">'+city.image(313,0)+layer('<path stroke="#9aeaff" opacity=".56" d="'+rain+'"/>','rain',.62,0,30)+'</g>'
    }
    for(let i=0;i<4;i++){
      p.line(8,6+i*5,167-i*17,6+i*5,i%2?pink:cyan,2)
      const x=178-i*17
      p.line(x+8,6+i*5,x,6+i*5,i%2?pink:cyan,2)
    }
    p.light(162,249,71,'f132b9',.44)
    p.line(417,132,540,132,pink,2);p.line(417,133,417,216,pink)
    p.line(417,220,535,220,cyan,2);p.line(539,135,539,216,cyan)
    for(const x of [26,192])arc(p,x,39,3,4,pink)
    joystick(p,151,258)
    disk(p,553,217,1.22);disk(p,576,227,.94);disk(p,671,214,1.32)
    const panel=withPixels(158,121)
    sign(panel,36,43)
    scene+=layer(panel.image(565,54),'read',4,-2)
  }else{
    if(ide){
      joystick(p,61,183)
      disk(p,301,117,.96)
      p.line(121,16,244,16,cyan,2)
      p.line(119,17,119,128,pink,2)
      p.line(254,24,254,129,cyan,2)
      p.line(119,130,251,130,pink,2)
      const panel=withPixels(158,121)
      sign(panel,36,43)
      scene+=layer(panel.image(255,10,100,77),'read',3)
    } else {
      disk(p,18,112,1.3);disk(p,46,129,1.27)
      joystick(p,309,98)
      p.oval(211,105,35,28,'f222ab',.22)
      for(let i=0;i<9;i++)p.rect(184,88+i*4,52,1,cyan,.42)
    }
    for(let i=0;i<2;i++)p.line(5,5+i*5,98-i*16,5+i*5,i?cyan:pink,2)
  }
  for(let y=1;y<p.h;y+=4)p.rect(0,y,p.w,1,'130028',hero&&y>82&&y<204?.07:.18)
  return p.image()+scene+mesh(p.w,hero?267:186,hero?33:13)
}
function draw(theme,hero,ide,light) {
  const p=withPixels(hero?727:ide?352:357,hero?300:199,hero?300:ide?75:46)
  return motion+({space:flight,code:synth,halloween:haunted})[theme.id](p,hero,ide,light)
}
export function arcadeRoom(theme,light) { return draw(theme,true,false,light) }
export function arcadeProject(theme,ide) { return draw(theme,false,ide) }
