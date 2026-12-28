import {Festive, gold, green, red, flurry} from './holiday.mjs'
import {dot, motion, seq} from './common.mjs'

export function deskTrim(compact) {
  const vines=new Festive(178,76,23)
  vines.garland(11,-12,101,4,16,8)
  vines.garland(101,4,184,-4,17,10)
  vines.pendant(53,13,10,5,gold)
  vines.pendant(76,16,22,7)
  vines.pendant(129,16,11,7,gold)
  vines.pendant(156,14,28,8)
  vines.bow(101,12,1.14)
  vines.star(20,26,5)
  const header=vines.render(286,0)
  if(compact)return header
  const corner=new Festive(143,67,35)
  for(let i=0;i<121;i++){
    const d=Math.round((6+Math.sin(i/6)+Math.sin(i/12))*Math.min(1,(121-i)/31))
    corner.rect(i,67-d,1,d,'506c8b')
    if(d)corner.rect(i,67-d,1,1,'a6c7d8')
  }
  corner.light(49,43,41,'dc7232',.2)
  corner.tree(42,12,55,26)
  corner.gift(8,52,19,14,green)
  corner.gift(54,48,23,18,red)
  corner.gift(73,54,17,12,gold,red)
  // File markers use the same baubles as the tree.
  const marks=new Festive(18,100)
  ;[gold,red,green,red].forEach((p,i)=>marks.ball(11,10+i*26,3.7,p))
  return header+marks.render(2,84)+flurry(1,187,142,63,22,33)+corner.render(1,184)
}

export function headerSprig() {
  const h=new Festive(54,30)
  h.twig(29,14,51,3,6)
  h.twig(36,17,18,7,6)
  h.twig(25,15,6,20,4)
  h.ball(23,15,4);h.ball(32,19,4);h.ball(32,10,4)
  h.bulb(11,17);h.bulb(43,10)
  return h.render()
}

export const sleighCSS=`
@keyframes fly{
  0%{transform:translate(-130px,80px) rotate(-12deg)}
  26%{transform:translate(-14px,46px) rotate(-6deg)}
  48%{transform:translate(71px,34px) rotate(-2deg)}
  69%{transform:translate(151px,34px) rotate(5deg)}
  94%,100%{transform:translate(262px,55px) rotate(10deg)}
}
@keyframes gallop{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.convoy{transform:translate(68px,35px);animation:fly 19s linear -8.3s infinite}
`
function sleigh() {
  const sled=new Festive(45,39)
  // A velvet sack, ermine trim and two gold runners.
  sled.oval(11,20,8,9,'7d2528')
  sled.oval(9,18,6,6,'c84626')
  sled.poly([[4,12],[13,15],[15,7],[9,9],[3,7]],'e05c34')
  sled.rect(6,12,7,2,'f8c350')
  sled.oval(22,19,7,8,'b82229')
  sled.rect(20,17,6,7,'fc4736')
  sled.oval(24,11,5,6,'fff7dc')
  sled.rect(24,9,6,4,'ffb47e')
  sled.put(27,10,'291728')
  sled.rect(24,13,6,3,'fff8e4')
  sled.poly([[13,5],[21,1],[26,2],[30,7],[19,7],[19,4]],'e53332')
  sled.oval(13,6,1,1,'fbf8ed')
  sled.rect(18,6,12,2,'ffffff')
  sled.line(25,17,30,19,'fe4238',3);sled.rect(31,18,2,4,'fdfce7')
  sled.poly([[1,18],[10,21],[29,24],[39,20],[35,28],[27,32],[10,31]],'89172d')
  sled.poly([[1,18],[10,21],[29,24],[39,20],[32,28],[12,28]],'dc3330')
  sled.line(2,18,27,22,'ffd46e',2);sled.line(28,22,38,19,'ffd46e',2)
  sled.rect(12,30,2,5,'dd8933');sled.rect(29,30,2,5,'dd8933')
  sled.line(6,34,36,34,'ffd168',2);sled.line(36,34,41,30,'ffd168',2)
  sled.rect(39,29,3,1,'fffea1')
  sled.star(21,26,3)
  const deer=new Festive(33,30)
  const brown='b8642d', ochre='eead5d',hoof='60352a'
  deer.line(5,16,1,14,'fff0bf',2)
  for(const [x,dx] of [[7,-6],[10,-3],[16,3],[18,8]]){
    deer.line(x,17,x+dx*.54,22,brown,2)
    deer.line(x+dx*.54,22,x+dx,24,ochre,2)
    deer.rect(x+dx,25,3,2,hoof)
  }
  deer.oval(12,16,9,4,brown);deer.oval(14,18,5,2,'ffdda0')
  deer.line(16,15,21,8,brown,4);deer.line(20,16,23,10,ochre,2)
  deer.line(21,8,16,5,'f7bc66');deer.line(16,5,15,2,'f7bc66')
  deer.line(21,8,19,1,'fcc975');deer.line(20,5,23,2,'fcc975')
  deer.rect(20,7,7,5,ochre);deer.rect(24,9,6,3,brown)
  deer.rect(24,8,2,2,'271623')
  deer.line(18,10,22,13,'d22928',2)
  deer.rect(22,14,2,2,'fdf185')
  deer.bulb(29,10,'red',false,false)
  return '<g><g class="convoy">'+
    '<path d="M33 20 Q49 28 67 18 Q84 23 101 14" stroke="#ffca6c" stroke-width="1.2" fill="none"/>'+
    seq(15,i=>dot(3-i*2,30+(i*17%7),i%3===0?1.2:.75,'#ffcf71',motion('twinkle 1.6s ease-in-out -'+i/10+'s')))+
    sled.render() + seq(2,i=>'<g transform="translate('+(45+34*i)+' '+(6-i*4)+')"><g '+
      motion('gallop 1.3s steps(3) -'+i*.6+'s')+'>'+deer.render()+'</g></g>')+'</g></g>'
}

// Same transparent overlay on the animated AVIF and the still globe.
export function snowGlobe(){
  const glass=new Festive(247,215,71)
  for(const [x,y] of [[16,53],[229,30],[198,10],[215,163],[33,181],[13,113],[239,104],[65,9]]){
    glass.light(x,y,12,'ffb134',.36)
    glass.line(x-2,y,x+2,y,'ffcf78');glass.line(x,y-3,x,y+3,'ffea9a')
    glass.put(x,y,'ffffff')
    glass.glimmer(x,y,9)
  }
  for(const s of [-1,1]){
    for(let i=0;i<26;i++) {
      const x=123+s*(50+i*1.5)
      glass.twig(x,199,x+s*10,194+9*glass.rng(),3)
    }
    for(let i=0;i<6;i++){
      const x=123+s*(53+i*8)
      if(i%3===0)glass.ball(x,197,4,i?red:gold)
      else glass.bulb(x,199,'gold',true)
    }
  }
  glass.poly([[77,186],[169,186],[181,207],[65,207]],'572632')
  glass.poly([[80,187],[166,187],[178,202],[68,202]],'ac4228')
  glass.rect(78,186,91,4,'f4a944')
  glass.rect(80,186,85,1,'ffeda5')
  glass.rect(66,202,115,4,'cd7833')
  glass.rect(68,202,111,2,'ffdc80')
  glass.rect(65,206,117,2,'75312b')
  glass.snow(78,186,90,4)
  for(let x=84;x<171;x+=13)glass.bulb(x,195,'gold',false)
  glass.bow(123,191,.87)
  return flurry(0,0,247,189,36,51)+sleigh()+glass.render()
}
