// The two portraits share one set of accessories in Pulse's own coordinates.
import { Sprite } from './pixel.mjs'
import { box, text, motion, seq, dot } from './common.mjs'

const black='130e23', ivory='fff6ca', milk='efffff', honey='ffc453', coral='f64761', mint='71ffcc'
const ink = c=>c.slice(1)

function star(p,x,y,c,r=4) {
  p.light(x,y,r*2,c,.6)
  p.line(x-r,y,x+r,y,c)
  p.line(x,y-r,x,y+r,c)
  p.rect(x-1,y-1,3,3,ivory)
}
function blossom(p,x,y,c,r) {
  for(let i=0;i<5;i++) {
    const t=i*2*Math.PI/5-.45
    const u=x+r*Math.cos(t),v=y+r*Math.sin(t)
    p.oval(u,v+1,r*.83,r*.76,'972549')
    p.oval(u,v,r*.83,r*.76,c)
    p.rect(u-r*.35,v-r*.55,r*.6,1,ivory)
  }
  p.oval(x,y,r*.78,r*.78,'dc6723')
  p.oval(x,y-1,r*.59,r*.59,'ffef75')
}
function heart(p,x,y,c,s=1){
  const rows=[2,3,4,4,3,2,1,0]
  rows.forEach((w,i)=>{
    p.rect(x-w*s,y+(i-3)*s,(w*2+1)*s,s,i<5?c:'c82749')
    if(i<2)p.rect(x+(i-1)*s,y+(i-3)*s,(3-i*2)*s,s,black)
  })
  p.rect(x-2*s,y-2*s,s,2*s,'ffded0')
}
function bow(p,x,y,c,shade){
  for(const dir of [-1,1]){
    const wing=[[0,0],[13,-8],[17,-6],[15,7],[12,9]].map(([i,j])=>[x+dir*i,y+j])
    p.poly(wing,shade)
    p.poly([[x+dir*2,y],[x+dir*14,y-7],[x+dir*13,y+5]],c)
    p.line(x+dir*7,y-3,x+dir*12,y-5,ivory)
  }
  p.rect(x-3,y-4,7,9,shade)
  p.rect(x-2,y-3,5,6,c)
  p.rect(x-1,y-2,3,2,ivory)
}
function scarf(p,c,d){
  p.poly([[85,106],[100,108],[92,131],[93,143],[78,143],[78,132]],d)
  p.line(86,112,79,133,c,9)
  for(let i=0;i<4;i++)p.line(85-i*2,118+i*6,94-i*2,120+i*6,ivory,2)
  for(let i=0;i<5;i++)p.rect(79+i*3,142,2,4,c)
  p.poly([[77,101],[98,105],[122,102],[122,111],[99,116],[77,111]],d)
  p.poly([[78,102],[98,105],[121,102],[120,108],[97,111],[78,108]],c)
  p.line(80,103,96,106,ivory)
  p.line(103,105,118,103,ivory)
}

export function outfit(theme) {
  const p = new Sprite(159,150)
  switch(theme.id) {
    case 'winter':
      scarf(p,'37bcf0','1966a9')
      p.oval(100,58,25,15,'2461a6')
      p.oval(98,56,22,14,'4295e0')
      p.oval(94,55,18,12,'6bcafa')
      for(let i=0;i<5;i++)p.line(81+i*9,59,86+i*8,49,'2e7bbf',2)
      p.rect(73,61,54,11,'2c487c')
      p.rect(73,60,53,10,'c5ebfa')
      for(let i=0;i<10;i++)p.rect(75+i*5,61,3,7,milk)
      p.oval(96,39,9,8,'96c9ed');p.oval(94,37,7,7,milk)
      star(p,112,55,milk,5)
      break
    case 'spring':
      p.line(77,64,124,68,'347e4e',4)
      for(let i=0;i<11;i++)p.line(74+5*i,66,69+6*i,60+i%2*9,'8cdb73',3)
      for(let i=0;i<7;i++)blossom(p,76+i*8,64+i%2*3,i%2?'ff679e':'ffd0ce',i%3===0?4:3)
      blossom(p,103,111,'ff789c',4)
      break
    case 'summer':
      p.oval(95,56,24,12,'b46b22')
      p.oval(95,55,23,12,'ffd869')
      for(let i=0;i<48;i++)p.rect(80+p.rng()*30,47+p.rng()*14,3,1,p.pick(['da8c33','fff296']))
      p.rect(72,55,47,7,'c4362e')
      p.line(72,56,116,56,'ff7045',2)
      p.oval(96,65,38,8,'995020')
      p.oval(96,63,38,7,'f5ae48')
      p.oval(96,62,36,5,'fff295')
      p.oval(96,61,30,3,'eeb447')
      blossom(p,75,59,'ff9b34',5)
      bow(p,102,111,'04ceb3','075777')
      break
    case 'autumn':
      scarf(p,'e7541a','9d2c26')
      p.rect(86,39,5,10,'97212a')
      p.oval(93,57,30,13,'701b27')
      p.oval(93,55,29,11,'c3292e')
      p.oval(90,53,24,9,'f05426')
      p.line(76,49,89,45,'ffad4d',2)
      p.rect(74,62,49,7,'831928')
      p.line(75,62,121,62,'f36621',2)
      p.poly([[104,65],[97,55],[105,55],[109,46],[113,54],[121,54],[115,63]],honey)
      p.line(104,65,113,54,'af4f15')
      break
    case 'valentine':
      bow(p,83,58,'ff698d','ab174c')
      p.rect(81,106,40,6,'c91851')
      p.line(81,106,119,106,'ffa3b3',2)
      heart(p,105,114,'ff5c83',2)
      break
    case 'space':
      p.oval(96,131,25,18,'8b9ab6')
      p.rect(79,114,39,32,'e8f6ff')
      p.rect(77,140,42,6,'89adca');p.rect(98,139,10,6,milk)
      p.rect(100,140,6,3,'406599')
      p.oval(77,130,11,14,'708aa3')
      p.oval(78,127,10,12,milk)
      p.rect(71,122,12,7,'4a79cb');p.rect(73,123,7,3,coral)
      p.rect(69,136,18,3,'77a6c7')
      p.rect(71,140,15,3,'b8d7f0')
      p.rect(98,122,18,16,'416597');p.rect(99,123,16,4,'1d2e50')
      for(let i=0;i<3;i++)p.rect(100+i*5,129,3,5,[coral,mint,honey][i])
      p.line(93,120,93,147,'96b6d1',2)
      p.line(69,65,62,43,'addafa',2);p.oval(62,43,3,3,coral)
      p.light(62,43,11,coral,.78)
      for(let i=0;i<4;i++){
        const r=39-i*2
        for(let angle=0;angle<6.29;angle+=.017)p.rect(100+r*Math.cos(angle),79+(r-1)*Math.sin(angle),3,3,['37537e','6a99be','e8faff','97cee9'][i])
      }
      p.oval(101,79,34,32,'549aff',.17)
      p.line(74,67,82,57,milk,3);p.line(84,55,90,52,milk,2)
      p.line(126,96,130,89,mint,2)
      for(const x of [58,134]){
        p.rect(x,72,10,20,'5b779d');p.rect(x+2,73,7,15,milk)
        p.rect(x+3,76,5,8,'16aacf')
      }
      p.rect(79,110,44,7,'6989ae');p.rect(80,109,41,5,milk)
      break
    case 'birthday':
      p.poly([[74,67],[90,30],[121,62]],'961c63')
      p.poly([[76,65],[90,31],[117,62]],'ff5485')
      p.poly([[82,50],[101,43],[106,48],[79,58]],'ffd96d')
      p.poly([[76,64],[111,55],[115,60],[103,63]],'5ceadc')
      p.oval(90,35,5,5,'ffb820');star(p,90,34,ivory,5)
      p.line(75,66,119,62,'ffeba4',3)
      bow(p,101,111,'fe4c98','95194c')
      break
    case 'cats':
      p.poly([[75,43],[87,54],[91,40],[101,54],[112,37],[118,53],[129,46],[123,68],[78,68]],'a55412')
      p.poly([[77,45],[88,57],[92,43],[102,57],[112,40],[118,56],[127,48],[122,64],[80,65]],'ffd444')
      p.rect(78,62,47,7,'f19228')
      p.line(79,62,123,62,ivory,2)
      p.line(79,68,123,68,honey)
      for(let i=0;i<5;i++)p.oval(83+i*9,65,2,2,i%2?'e93855':'398aef')
      star(p,112,40,'ffe870')
      bow(p,102,111,'bd2029','6b1524')
      break
    case 'code':
      p.line(71,75,77,54,'583280',4);p.rect(76,50,42,5,'ad4bcf')
      p.rect(81,50,20,2,'f2bafa')
      p.rect(66,71,14,24,'572481');p.rect(65,74,10,18,'bb55f2')
      p.rect(64,77,5,10,'57fcef')
      p.line(72,78,135,78,'28e1ef',3)
      for(const x of [84,110]){
        p.poly([[x,80],[x+23,80],[x+20,92],[x+6,92],[x,86]],'0d0b23')
        p.line(x+4,87,x+10,81,'ff4fdc',2);p.line(x+10,89,x+17,82,'8df6fc',2)
        p.line(x+6,92,x+20,92,'7942d7')
      }
      p.line(68,92,73,100,'b75ffa',2);p.line(74,101,93,101,'b75ffa',2)
      p.rect(91,98,7,5,'3be7ed')
      break
    case 'heart':
      p.poly([[63,142],[74,108],[84,105],[102,132],[117,105],[122,113],[122,149],[64,149]],'a2c3de')
      p.poly([[64,143],[75,108],[83,107],[102,136],[102,148],[65,148]],'f0fbff')
      p.poly([[104,135],[117,106],[121,127],[120,149],[104,149]],'e7faff')
      p.rect(104,138,2,2,'6287aa');p.rect(104,144,2,2,'6287aa')
      p.rect(109,131,9,8,'b2d9ef')
      p.rect(111,126,2,7,'e75571');p.rect(114,128,2,5,'3b81c2')
      p.rect(110,133,7,5,milk)
      p.poly([[84,106],[75,118],[85,120],[81,125],[103,140]],'6a95bb')
      p.line(87,106,87,129,'315479',2);p.oval(87,132,5,5,'2f445d');p.oval(87,132,3,3,'b7e6fd')
      p.rect(81,43,39,24,'b5d1e7');p.rect(81,42,39,21,milk)
      p.rect(81,59,39,4,'7ad7e6');heart(p,100,50,coral,2)
      break
    case 'halloween':
      p.poly([[68,66],[83,44],[108,31],[126,39],[106,40],[118,63]],'522482')
      p.poly([[75,62],[87,45],[106,34],[121,38],[102,37],[105,53]],'9841ce')
      p.line(85,46,102,37,'d586ff',2)
      p.poly([[75,55],[111,51],[117,62],[71,66]],'d95b13')
      p.rect(92,52,11,10,honey);p.rect(94,54,7,6,'863227')
      p.oval(96,66,42,7,'3a1554');p.oval(95,64,41,5,'7430a5')
      p.line(63,62,127,60,'d378fb',2)
      p.poly([[80,103],[96,111],[83,137],[76,132],[59,142]],'7632b3')
      p.poly([[80,102],[103,110],[74,129]],'b8358c')
      p.line(81,103,119,108,'a04ce8',3)
      p.oval(104,113,6,6,honey);p.oval(106,111,5,5,'452084')
      break
  }
  return p.image(0,0,159,150,'style="image-rendering:pixelated"')
}

export function miniCostume(theme) {
  return '<g transform="translate(291.7 139.1) scale(.68)">'+outfit(theme)+'</g>'
}

export const pulseCSS = `
@keyframes breathe{0%,100%{opacity:.3}48%{opacity:1}}
@keyframes spark{0%,100%{transform:translateY(1px);opacity:.35}46%{transform:translateY(-4px);opacity:1}}
@keyframes driftUp{0%,100%{transform:translateY(1px)}50%{transform:translateY(-2px)}}
`

function orb(p,x,y,c) {
  p.oval(x,y,8,8,c)
  for (let i=-1;i<=1;i++) {
    p.line(x-5+i*2,y-4-i*2,x+2+i*2,y+5-i*2,'fff4e0')
    p.line(x+7-i*2,y+i*3,x+i*2,y+6+i,'7f1d56',1,.64)
  }
}

function glyph(p,id,x,y,a,b) {
  switch(id){
    case 'winter':
      for(let i=0;i<6;i++){
        const t=Math.PI*i/3
        p.line(x,y,x+Math.sin(t)*9,y+Math.cos(t)*9,milk)
        p.rect(x+Math.sin(t)*6-1,y+Math.cos(t)*6-1,3,3,a)
      }
      break
    case 'spring': blossom(p,x,y,'ff86b2',4);break
    case 'summer': p.oval(x,y,6,6,'ffc935');p.oval(x-1,y-1,4,4,'fff890')
      for(let i=0;i<8;i++)p.rect(x+Math.sin(i*.785)*9-1,y+Math.cos(i*.785)*9-1,2,2,'ffa642')
      break
    case 'autumn':
      p.poly([[x-2,y+7],[x-9,y-2],[x-4,y],[x-3,y-9],[x+1,y-6],[x+8,y-9],[x+7,y+2]],'ff7828')
      p.line(x-5,y+9,x+6,y-7,honey,2);break
    case 'space':
      p.oval(x,y,7,7,b)
      p.oval(x-1,y-1,6,6,a)
      p.line(x-10,y+3,x+9,y-4,ivory,2)
      p.line(x-1,y+4,x+4,y+2,b); break
    case 'birthday':
      p.rect(x-8,y-3,17,12,coral)
      p.rect(x-9,y-4,19,4,b)
      p.rect(x-1,y-5,3,14,ivory)
      p.oval(x-4,y-6,3,2,honey);p.oval(x+4,y-6,3,2,honey)
      break
    case 'cats': orb(p,x,y,'ff6992');break
    case 'code':
      p.line(x-5,y-4,x-9,y,a,2);p.line(x-9,y,x-5,y+4,a,2)
      p.line(x+5,y-4,x+9,y,b,2);p.line(x+9,y,x+5,y+4,b,2)
      p.line(x+2,y-7,x-2,y+7,milk,2);break
    case 'heart':
      p.rect(x-8,y-8,17,17,'f1fbff');heart(p,x,y,coral);break
    case 'valentine':bow(p,x,y,'fa3785','ac2351');break
    case 'halloween':
      p.line(x,y-5,x+1,y-10,'8bb454',3)
      for(const d of [-4,4,0])p.oval(x+d,y,5,7,d?'db6613':'ff932c')
      p.rect(x-5,y-2,3,3,black);p.rect(x+3,y-2,3,3,black)
      p.line(x-3,y+3,x+3,y+3,black,2);p.rect(x-4,y+2,2,2,black)
  }
}

export function themeButton(theme,name){
  const p=new Sprite(117,37)
  const color=name==='pet'?'#ff8394':name==='feed'?theme.accent:theme.secondary
  const c=ink(color)
  p.light(23,18,21,c,.5)
  if(name==='pet')heart(p,23,17,'ff587a',2)
  if(name==='feed'){
    for(let i=-6;i<=6;i+=2)p.oval(23+i,16-Math.round((40-i*i)*.06),2,2,p.pick(['f99b46','b45222','ffe892']))
    p.poly([[14,16],[32,16],[35,25],[11,25]],c)
    p.rect(12,16,23,2,milk);p.rect(13,24,21,2,c)
    p.rect(20,20,6,3,black)
  }
  if(name==='play')glyph(p,theme.id,23,18,ink(theme.accent),ink(theme.secondary))
  const label=name[0].toUpperCase()+name.slice(1)
  return box(1,3,115,31,9,color,'fill-opacity=".13" stroke="'+color+'" stroke-width="1.4"')+
    '<g '+motion('driftUp 3.2s steps(4)')+'>'+p.image()+'</g>'+
    text(70,24,label,15.7,'#fff6e9','text-anchor="middle" font-weight="600" class="mono"')+
    dot(103,19,2.2,color,motion('breathe 2.4s ease-in-out'))
}

function kitten(p,x,y,c) {
  p.oval(x,y+13,13,14,c)
  p.oval(x,y,16,12,c)
  for(let i of [-1,1]){
    p.poly([[x+i*15,y-3],[x+i*13,y-18],[x+i*4,y-8]],c)
    p.line(x+i*12,y-12,x+i*12,y-8,'ff96ac',2)
    p.rect(x+i*8-2,y-3,4,5,'221335')
    p.rect(x+i*8-1,y-3,2,2,milk)
    p.oval(x+i*8,y+23,5,3,'ffc4b7')
  }
  p.rect(x-1,y+2,3,2,coral)
  p.rect(x-10,y+10,21,3,'a42156')
}

export function panelTrim(theme,small){
  const h=small?212:154
  const p=new Sprite(581,h)
  const a=ink(theme.accent),b=ink(theme.secondary)
  const id=theme.id
  for(const x of [140,390,545])p.light(x,0,62,a,.155)
  if(id==='code'){
    for(let i=0;i<6;i++){
      p.line(135+i*7,h-1,268+i*7,h-1-i*4,b,1,.68)
      p.line(268+i*7,h-1-i*4,579,h-1-i*4,a,1,.49)
      p.line(317+i*47,h,358+i*32,h-26,a,1,.48)
      p.line(151+i*64,0,178+i*64,17,b,1,.57)
      p.line(178+i*64,17,205+i*64,17,b,1,.57)
      p.rect(205+i*64,16,3,3,a)
    }
  }else if(id==='halloween'){
    for(let i=0;i<5;i++){
      p.line(167,0,167+12*i,35-8*i,'c3a7f3',1,.8)
      p.line(576,0,576-13*i,42-9*i,'c3a7f3',1,.8)
    }
    for(let i=1;i<4;i++){
      p.line(167,7*i,177+10*i,0,'c3a7f3')
      p.line(576,9*i,565-i*11,0,'c3a7f3')
    }
    const x=541
    p.line(x,0,x,32,'cebdee');p.oval(x,33,6,6,'7432b4')
    for(const d of [-1,1]){
      for(let i=0;i<3;i++)p.line(x+5*d,30+i*3,x+10*d,29+i*5,'bf76ff')
      p.rect(x+d*3-1,31,2,2,honey)
    }
    for(let i=0;i<4;i++)glyph(p,id,173+i*17,h-12-i%2*3,a,b)
  }else if(id==='winter'){
    for(let i=0;i<440;i++){
      const top=h-7-Math.round(2*Math.sin(i/22)+3*Math.sin(i/38)+p.rng()*3)
      p.rect(i+142,top,1,h-top,'3e608b');p.rect(i+142,top,1,3,'c6efff')
    }
    for(const x of [168,187,207,513,535,555]){
      for(let j=0;j<3;j++){
        const y=h-28+j*6-x%7
        p.poly([[x-10,y+9],[x,y-5],[x+10,y+9]],'205066')
        p.line(x-7,y+4,x,y-5,'d9faff',2)
      }
    }
  }else if(id==='cats'){
    for(let i=0;i<8;i++){
      const x=190+i*49,y=Math.round(16+8*Math.sin(i))
      p.oval(x,y,5,4,i%2?a:b)
      for(let j=0;j<3;j++)p.oval(x-5+j*5,y-6-j%2*2,2,2,b)
    }
    kitten(p,188,h-28,'ffad55');kitten(p,221,h-28,'fff3d8')
    orb(p,254,h-14,coral);p.line(256,h-9,295,h-3,'e9748a',2)
  }else if(id==='space'){
    for(let i=0;i<76;i++)p.put(158+p.rng()*407,p.rng()*h,a,p.rng()*.6+.18)
    const y=h+72
    p.oval(448,y,259,102,'143755')
    p.oval(448,y,259,101,'41c8ff')
    p.oval(448,y,259,99,'113561')
    p.oval(448,y,259,95,'0c1f31')
    p.oval(519,20,12,12,'b877f4')
    p.oval(516,17,9,9,'f79577')
    p.line(500,26,538,13,'ffeca6',2)
  }else if(id==='heart'){
    for(let i=0;i<11;i++)p.line(166+i*40,0,166+i*40,h,a,1,.1)
    for(let i=0;i<11;i++)p.line(161,i*20,580,i*20,b,1,.11)
    for(const x of [189,308,431,526]){
      p.rect(x-6,14,13,5,b,.8);p.rect(x-2,10,5,13,b,.8)
    }
    p.line(166,h-12,292,h-12,b,2,.55)
    for(let i=0;i<8;i++)p.rect(166+i*17,h-16-i%2*3,1,6+i%2*3,milk,.7)
  }else{
    for(let j=0;j<3;j++){
      for(let i=0;i<141;i++){
        const x=160+j*140+i,y=Math.round(19*Math.sin(i/140*Math.PI))-3
        p.rect(x,y,2,2,id==='birthday'||id==='valentine'?b:'698244')
        if(i%21!==10)continue
        if(id==='birthday'){
          p.poly([[x-8,y],[x+8,y],[x,y+17]],p.pick([coral,honey,mint,'d488fd']))
          p.line(x-5,y+2,x+4,y+2,ivory)
        }else if(id==='valentine')heart(p,x,y+8,i%2?coral:a)
        else if(id==='spring')blossom(p,x,y,'ffa9c1',3)
        else p.oval(x,y+3,5,3,id==='summer'?p.pick(['2e9a64','74bf47']):p.pick(['fc692b','ce3420','ffab31']))
      }
    }
    if(id==='valentine')kitten(p,171,h-28,'fff2e4')
    if(id==='birthday')for(let i=0;i<3;i++)glyph(p,id,170+i*19,h-14-i%2*6,a,b)
    if(id==='autumn')for(let i=0;i<155;i++){
      const x=155+p.rng()*420,y=h-p.rng()*(7+5*Math.sin(x/16))
      p.line(x,y,x+5,y+3-p.rng()*6,p.pick(['973524','ad3c28','f48425','ffb931']),2)
    }
    if(['summer','spring'].includes(id))for(let i=0;i<90;i++){
      const x=148+p.rng()*420
      p.line(x,h,x+4*p.rng()-2,h-p.rng()*13,'348760',2)
      if(i%5===0)blossom(p,x,h-5-p.rng()*11,id==='summer'?honey:a,2)
    }
  }
  const sparks=seq(13,i=>{
    const x=155+p.rng()*412,y=i%2?8+p.rng()*17:h-7-p.rng()*18
    return '<g '+motion('spark '+(3+i%4)+'s steps(6) -'+i*.42+'s')+'>'+
      dot(x,y,3.5,i%2?theme.accent:theme.secondary,'opacity=".24"')+dot(x,y,1.25,'#'+ivory)+'</g>'
  })
  // Align the first ornament with the label beyond the enlarged mobile cat.
  const trim=p.image()+sparks
  return small ? '<g transform="translate(63 0) scale(.89 1)">'+trim+'</g>' : trim
}
