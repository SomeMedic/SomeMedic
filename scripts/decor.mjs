import {Festive, red, green, gold, flurry} from './holiday.mjs'
import {use} from './common.mjs'

// Pulse's costume in the coordinate space of the original 125px sprite.
export function costume() {
  const hat=new Festive(85,45)
  const fur=(x,y,w,h)=>{
    hat.oval(x,y,w,h,'472238')
    hat.oval(x,y-1,w-1,h-1,'bfadac')
    hat.oval(x-1,y-2,w-1,h-2,'fff0cd')
    hat.rect(x-w*.48,y-h*.83,w*.68,2,'ffffff')
  }
  hat.poly([[7,29],[13,12],[24,4],[35,1],[49,3],[65,14],[78,35],[76,40],[22,42],[27,16]],'3e1427')
  hat.poly([[8,28],[14,13],[25,5],[37,2],[51,6],[64,16],[73,32],[24,38],[28,14]],'a7172c')
  hat.poly([[9,26],[14,13],[29,4],[42,4],[56,10],[62,16],[69,29],[32,33],[35,11],[23,9]],'dd262b')
  hat.poly([[15,14],[24,6],[39,2],[50,5],[58,11],[46,8],[33,7],[23,11]],'ff6340')
  hat.poly([[34,11],[42,9],[59,14],[66,23],[45,28],[36,25]],'f5422e')
  hat.poly([[23,35],[32,13],[34,11],[32,26],[49,23],[38,32]],'7e132c')
  hat.line(43,11,54,13,'ff7646',2)
  hat.oval(48,35,29,7,'341831')
  for(let i=0;i<8;i++)fur(25+i*6.8,36+(i-4)**2*.23,6,6)
  fur(9,30,8,8)
  const scarf=new Festive(52,39)
  scarf.poly([[10,9],[22,11],[16,24],[17,34],[5,36],[3,26]],'58152c')
  scarf.poly([[11,9],[19,11],[13,23],[13,32],[5,33],[5,24]],'d32c2b')
  for(const [x,y] of [[8,19],[6,26],[5,31]])scarf.line(x,y,x+7,y+2,'ffc754',2)
  scarf.poly([[3,1],[21,5],[46,2],[47,10],[28,13],[10,11],[3,9]],'670f27')
  scarf.poly([[3,0],[21,3],[46,0],[46,7],[27,10],[10,8],[3,6]],'db2832')
  scarf.line(6,1,19,3,'ff7047',2)
  scarf.line(24,3,42,1,'f65839',2)
  for(const i of [10,13,32,35])scarf.rect(i,2,2,7,'ffc958')
  scarf.ball(30,14,4,gold)
  return hat.image(48,29)+scarf.image(75,101)
}

export function nightBeforeChristmas(light) {
  const trim=new Festive(727,300,81)
  // Warm exterior windows, powdered sill and snow on the stonework.
  if (!light) for (const x of [329,333,363,368,401,409]) {
    const y=x<340?173:x<390?159:178
    trim.light(x,y,7,'ff9e41',.52)
    trim.rect(x,y,2,5,'ffd28a')
  }
  // Fine rests of frost on the three language tags.
  for (const [x,w] of [[32,19],[60,10],[104,24],[158,14],[205,15],[232,20]]) trim.snow(x,176,w,2)
  trim.snow(316,198,26,4); trim.snow(378,198,36,4)
  trim.snow(326,88,55,2);trim.snow(393,88,43,2)
  trim.garland(-8,-3,128,5,12,10)
  trim.garland(128,5,254,8,10,10)
  trim.garland(254,7,322,-8,10,13)
  trim.pendant(30,12,14,6);trim.pendant(81,14,10,5,gold)
  trim.pendant(162,10,14,6);trim.pendant(201,15,18,8,gold)
  trim.pendant(226,15,12,5);trim.pendant(282,11,24,8)
  trim.bow(125,9,.77);trim.bow(254,18,1.16)
  trim.garland(429,-6,532,4,14,9)
  trim.garland(532,3,665,1,13,11)
  trim.garland(665,0,740,4,13,11)
  trim.pendant(463,12,23,6);trim.pendant(481,14,11,4,gold)
  trim.pendant(565,12,16,6,gold)
  trim.bow(532,10,.89)
  trim.wreath(687,51,25)
  // Light leaking from the tree onto the back wall.
  trim.light(611,136,124,'ff9a23',.24)
  trim.tree(616,45,207,66)
  trim.gift(123,231,36,25,red)
  trim.gift(151,239,29,18,green)
  trim.gift(133,212,20,16,gold,red)
  trim.candle(61,225,12,9)
  trim.candle(80,225,11,7,red)
  trim.candy(403,230,.8)
  trim.garland(423,128,537,128,5,4)
  trim.bow(534,132,.52)
  const sill=new Festive(727,300,41)
  sill.gift(548,231,43,27,green,red)
  sill.gift(572,239,30,21,red)
  sill.gift(557,213,24,15,gold,red)
  sill.gift(674,226,32,30,red)
  sill.gift(694,239,25,19,gold,red)
  for(const x of [56,72,128,150,171,399,486,558,575,588,660,692,709]){
    for(let i=0;i<5;i++)sill.rect(x+Math.round(sill.rng()*15)-10,260+i*2,3+sill.rng()*14,1,
      i%2?'f26435':'ffd576',.45-.076*i)
  }
  for(let i=0;i<6;i++) {
    const x=i*123
    sill.garland(x-3,272,x+120,272,14,6)
    if(i!==0)sill.bow(x-3,275,.69)
  }
  return `
  <g clip-path="url(#window)">${flurry(317,9,125,191,33,13)}</g>
  ${trim.render()}
  <g clip-path="url(#scope)">${use('scene')}</g>
  ${sill.render()}
  <g transform="translate(291.7 139.1) scale(.68)">${costume()}</g>`
}
export function projectTrim(ide) {
  const a=new Festive(ide?352:357,199,ide?46:72)
  if(ide) {
    a.garland(-5,-4,124,2,15,10)
    a.garland(123,1,260,2,8,7)
    a.garland(260,1,356,-7,18,10)
    a.bow(120,10,.9)
    a.pendant(23,12,28,8);a.pendant(43,15,12,5,gold)
    a.wreath(302,46,23)
    a.gift(10,138,36,35,red)
    a.gift(37,150,26,24,green)
    a.gift(17,116,23,19,gold,red)
    a.candy(308,123,1.35)
    a.twig(296,162,264,179,5)
    a.twig(294,164,328,178,5)
    a.twig(296,162,315,170,6)
    a.ball(294,168,5);a.ball(303,173,5,gold)
    a.bulb(276,172,'gold',true);a.bulb(319,174,'gold',true)
  } else {
    a.garland(-3,1,130,-4,12,9)
    a.garland(130,-4,239,-7,21,8)
    a.bow(127,8,.85)
    a.pendant(81,11,13,7,gold);a.pendant(160,12,11,6)
    a.pendant(196,13,15,4,gold)
    a.candle(28,91,17,33,red);a.candle(53,91,14,19)
    a.twig(11,92,68,98,7);a.twig(33,96,1,85,5)
    a.bow(32,97,.76)
    a.garland(312,-6,362,55,0,13)
    a.pendant(332,26,29,9);a.pendant(347,42,27,6,gold)
    for(let j=0;j<6;j++)a.twig(106,159,64+25*a.rng(),125+j*10,6)
    a.bulb(81,151,'gold',true);a.bulb(98,159,'gold',true)
    a.ball(84,159,7);a.ball(94,169,6,gold)
    // Wax seal and split tails at the foot of the scanned document.
    a.poly([[142,140],[150,148],[138,179],[133,172],[123,176]],'a3212c')
    a.poly([[146,146],[160,144],[169,175],[159,171],[155,180]],'c62b2a')
    a.oval(150,145,16,15,'6a1a27')
    a.oval(149,143,15,14,'de3c31')
    a.oval(149,143,12,11,'87202b')
    a.oval(149,144,10,10,'b0222c')
    a.star(149,144,8)
  }
  return a.render()
}
export function corner() {
  const c=new Festive(42,34)
  c.twig(22,23,37,8,4);c.twig(24,25,4,12,4)
  c.ball(17,22,4);c.ball(26,23,4);c.ball(22,16,4)
  return c.render()
}
