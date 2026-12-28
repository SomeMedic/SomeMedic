import {Sprite,random} from './pixel.mjs'
import {box,dot,seq,motion} from './common.mjs'

export const winterCSS = `
@keyframes twinkle{0%,100%{opacity:.08}34%{opacity:.85}48%{opacity:.68}63%{opacity:.97}85%{opacity:.16}}
@keyframes flurry{0%{transform:translate(0,0)}24%{transform:translate(-7px,25px)}62%{transform:translate(6px,62px)}100%{transform:translate(0,100px)}}
@keyframes candle{0%,100%{opacity:.24}23%,71%{opacity:.64}37%,64%{opacity:.46}82%{opacity:.8}}
`
export const goldGlow='<radialGradient id="amber"><stop stop-color="#fff6ac"/><stop offset=".23" stop-color="#ffcd66" stop-opacity=".59"/><stop offset="1" stop-color="#ff8024" stop-opacity="0"/></radialGradient>'

// Groups a full depth plane into one animated tile, with a second copy
// one period above it. The stationary first frame also works without CSS.
export function flurry(x,y,w,h,density,seed) {
  const randomize=random(seed)
  return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" overflow="hidden">'+
    seq(3,i=>{
      const size=[1,1.5,2.4][i], time=[9,6,4][i]
      const count=Math.ceil(density*[.55,.33,.12][i])
      const tile=seq(count,()=>{
        const px=Math.floor(randomize()*(w+14))-7
        const py=Math.floor(randomize()*100)
        const crystal=i===2 && randomize()<.4
        return seq(Math.ceil(h/100)+1,j=>{
          const pos=py+100*(j-1)
          if(crystal)return '<path d="M'+(px-2.5)+' '+pos+'h5m-2.5 -2.5v5" stroke="#eaffff" opacity=".93"/>'
          return box(px,pos,size,size,0,['#bddaff','#dcefff','#fff'][i],'opacity="'+[.61,.84,.94][i]+'"')
        })
      })
      return '<g '+motion('flurry '+time+'s steps(100) -'+(seed%5+i*.57).toFixed(2)+'s')+'>'+tile+'</g>'
    })+'</svg>'
}

export const red=['500f23','8e1726','c72a2d','f34539','ff9567']
export const gold=['673323','ab5926','e0963a','ffca61','fff3ab']
export const green=['082029','104036','17604d','328565','8ec795']
const fir=['081b21','0b312c','14513c','217052','449162']
const ice=['384e65','6d8aa1','a6c1d3','d8e5ea','fffbef']
const white='fff6cd'
const TAU=Math.PI*2
export class Festive extends Sprite {
  glints=[]
  glimmer(x,y,r=8) {this.glints.push({x:Math.round(x),y:Math.round(y),r})}
  render(x=0,y=0,scale=1) {
    const lights=seq(Math.min(5,this.glints.length),k=>{
      const stars=this.glints.filter((_,i)=>i%5===k).map(({x,y,r})=>
        dot(x+.5,y+.5,r,'url(#amber)')+(r>=9?
        '<path d="M'+(x-3)+' '+y+'h7m-3.5 -3.5v7" stroke="#fffbc0" stroke-width=".9"/>':'')).join('')
      return '<g class="motion" '+motion('twinkle '+(2.4+k*.6)+'s ease-in-out -'+(k*.49).toFixed(2)+'s')+'>'+stars+'</g>'
    })
    return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+this.image()+lights+'</g>'
  }
  bulb(x,y,tone='gold',large=false,animate=true) {
    const [glow,core,tip] = {gold:['ffa223','ffb839','fffbd2'],red:['ff3928','ee3128','ffbc87'],
      mint:['27dfb7','30bc8f','c5ffcf'],ice:['559af9','80cafa','edfcff']}[tone]
    this.light(x,y,large?13:7,glow,large?.79:.64)
    this.oval(x,y,large?2:1,large?2:1,core,.94)
    this.rect(x,y,large?2:1,large?3:2,tip)
    if(animate) this.glimmer(x,y,large?10:6)
  }
  ball(x,y,r,p=red) {
    this.rect(x-1,y-r-2,3,3,'8e562d')
    this.rect(x-1,y-r-2,2,2,'ffdc81')
    this.oval(x,y,r,r,p[0])
    this.oval(x,y-.65,r-.55,r-.65,p[1])
    this.oval(x-r*.19,y-r*.3,r*.71,r*.62,p[2])
    this.oval(x-r*.29,y-r*.45,r*.41,r*.37,p[3])
    this.rect(x-r*.5,y-r*.56,Math.max(1,r*.37),Math.max(1,r*.3),p[4])
    this.put(x+r*.5,y+r*.6,p[3])
    if(r>=6) {
      for(let i=-r+1;i<r;i+=2) this.put(x+i,y+Math.round(r*.3-i*i/r*.25),'ffd275')
      this.put(x+1,y-3,white)
    }
  }
  pendant(x,y,drop,r,p=red) {
    this.rect(x,y,1,drop,'b78955')
    this.rect(x+1,y,1,drop,'5c3f31')
    this.ball(x,y+drop+r,r,p)
  }
  star(x,y,size) {
    this.light(x,y,size*3,'ffaf33',.75)
    const points=Array.from({length:10},(_,i)=>{
      const a=TAU*i/10, r=(i%2?.46:1)*size
      return [x+Math.sin(a)*r,y-Math.cos(a)*r]
    })
    this.poly(points.map(([x,y])=>[x,y+1]),'a34d1b')
    this.poly(points,'ffbd38')
    for(let k=0;k<10;k+=2) this.poly([[x,y],points[k],points[k+1]],k===2?'f0911d':'ffec84')
    this.light(x,y,size+1,white,.98)
    this.glimmer(x,y,size*1.5)
  }
  bow(x,y,s=1,p=red) {
    for(const sign of [-1,1]) {
      const draw=(coords,c)=>this.poly(coords.map(([a,b])=>[x+sign*a*s,y+b*s]),c)
      draw([[1,1],[6,1],[9,10],[14,16],[8,15],[6,20],[2,10]],p[0])
      draw([[2,2],[6,2],[8,10],[13,15],[7,13],[6,17]],p[2])
      draw([[1,2],[4,2],[7,12],[6,16]],p[3])
      draw([[0,-1],[9,-7],[14,-7],[16,-3],[15,5],[11,8],[0,3]],p[0])
      draw([[0,-1],[9,-7],[13,-7],[15,-3],[14,5],[8,5],[0,2]],p[2])
      draw([[0,-1],[9,-7],[13,-7],[15,-3],[11,-5]],p[3])
      draw([[2,1],[9,-1],[13,1],[14,5],[8,5]],p[1])
      draw([[3,2],[10,1],[13,3],[10,5]],p[0])
      draw([[3,1],[10,-2],[13,-1],[9,-1]],p[4])
    }
    this.rect(x-3*s,y-3*s,6*s,7*s,p[1])
    this.rect(x-2*s,y-3*s,4*s,5*s,p[3])
    this.rect(x-2*s,y-3*s,3*s,s,p[4])
  }
  // A frond grows from (x,y) to (u,v). The back needles are cooler.
  twig(x,y,u,v,width=4,p=fir) {
    const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1
    this.line(x,y,u,v,p[1],2)
    for(let j=0;j<len;j+=1.2) {
      const t=j/len, a=x+dx*t, b=y+dy*t
      for(const sign of [-1,1]){
        const s=width*(.48+.76*this.rng())*(1-.45*t)
        const l=(.54+this.rng())*s
        const endX=a+(l*dx-sign*s*dy)/len, endY=b+(l*dy+sign*s*dx)/len
        const shade=this.rng()+.3*(endY<b)
        this.line(a,b,endX,endY,p[shade<.31?1:shade<.83?2:3],s>4?2:1)
        if(shade>1.02) this.rect(endX,endY,2,1,p[4])
      }
    }
  }
  garland(x,y,u,v,sag,thickness=9) {
    const span=Math.hypot(u-x,v-y),at=t=>[x+(u-x)*t,y+(v-y)*t+4*sag*t*(1-t)]
    const steps=Math.ceil(span/3)
    for(let i=0;i<=steps;i++){
      const [a,b]=at(i/steps)
      this.oval(a,b,thickness,thickness*.75,'081b1e')
    }
    for(let i=0;i<=steps;i++){
      const t=i/steps,[a,b]=at(t)
      for(const side of [-1,1]){
        const f=t+(i%4===0?-1:1)*(thickness+3)/span
        const [c,d]=at(f)
        this.twig(a,b,c,d+side*thickness*(.37+.45*this.rng()),thickness*.38)
      }
    }
    const n=Math.round(span/10)
    for(let i=0;i<n;i++){
      const [a,b]=at((i+.6)/n)
      if(i%4===0)this.ball(a,b+thickness*.35,Math.max(2,thickness*.42),i%8?gold:red)
      else this.bulb(a,b+(this.rng()-.5)*thickness,i%7?'gold':'red',i%3===1)
    }
  }
  wreath(x,y,r) {
    for(let i=0;i<36;i++){
      const a=i*TAU/36,c=Math.cos(a)*r,s=Math.sin(a)*r
      this.oval(x+c,y+s,r*.29,r*.29,'082321')
    }
    for(let i=0;i<48;i++){
      const a=i*TAU/48,c=Math.cos(a)*r,s=Math.sin(a)*r
      const k=i%2?1.17:.85
      this.twig(x+c,y+s,x+c*k+s*.35,y+s*k-c*.35,r*.18)
    }
    for(let j=0;j<18;j++){
      const x1=x+Math.cos(j*TAU/18)*r,y1=y+Math.sin(j*TAU/18)*r
      if(j%3===0) this.ball(x1,y1,r*.14)
      else this.bulb(x1,y1,'gold',false,j%2===0)
    }
    this.bow(x,y+r*.9,r/20)
  }
  gift(x,y,w,h,p=red,ribbon=gold) {
    const side=Math.round(w*.23), front=w-side, band=Math.max(3,Math.round(w*.17))
    const mid=x+Math.round(front*.5),r=mid-Math.floor(band/2)
    this.rect(x-1,y,w+2,h+1,'130e1b')
    this.rect(x,y,w,h,p[1])
    this.rect(x,y,front,h,p[2])
    this.rect(x,y,2,h,p[3])
    for(let i=4;i<front;i+=6)for(let j=5;j<h;j+=5) this.rect(x+i+(j%2?0:2),y+j,1.5,1,p[4],.52)
    this.rect(x,y,w,5,p[0])
    this.rect(x-1,y-1,w+2,4,p[2])
    this.rect(x-1,y-1,front+1,4,p[3])
    this.rect(x,y-2,front,1,p[4])
    this.rect(r,y-1,band,h+1,ribbon[2])
    this.rect(r,y-1,band*.6,h+1,ribbon[3])
    this.rect(r,y-1,band,3,ribbon[4])
    this.line(x,y+h-1,x+w-1,y+h-1,'240e22',1,.35)
    this.bow(mid,y-3,Math.min(.73,w/45),ribbon)
  }
  candy(x,y,size=1) {
    const points=[[0,0],[4,-15],[6,-18],[10,-18],[12,-16],[11,-12]]
    const pts=points.map(([a,b])=>[x+a*size,y+b*size])
    for(const [width,shade] of [[4,'87252c'],[3,'fff2d2']]){
      pts.slice(1).forEach(([u,v],i)=>this.line(...pts[i],u,v,shade,Math.max(1,Math.round(size*width))))
    }
    for(let i=0;i<4;i++)this.line(x+i*size,y-1-4*i*size,x+(i+2)*size,y-4*i*size,'e43b32',2)
    this.line(x+6*size,y-18*size,x+7*size,y-16*size,'d02c2e',2)
    this.rect(x+10*size,y-15*size,3*size,2*size,'d02c2e')
  }
  candle(x,y,w,h,p=ice) {
    this.light(x,y-h,32,'ffa64a',.5)
    this.oval(x,y,w*.9,3,'452328')
    this.oval(x,y-1,w*.8,2,'e4973b')
    this.rect(x-w/2,y-h,w,h,p[1])
    this.rect(x-w/2+1,y-h,w*.68,h-1,p[3])
    this.rect(x-w/2+2,y-h,2,h*.9,p[4])
    this.oval(x,y-h,w/2,2,'ffe5a3')
    this.rect(x+w*.22,y-h,2,h*.3,'ffdb90')
    this.rect(x,y-h-4,1,4,'3e2128')
    this.light(x,y-h-6,18,'ff9526',.8)
    this.oval(x,y-h-7,3,5,'ff9c24')
    this.oval(x,y-h-6,2,4,'fff6b4')
    this.line(x,y-h-7,x+2,y-h-14,'ffde72',1)
    this.glimmer(x,y-h-7,14)
  }
  tree(x,top,h,halfWidth) {
    const n=h>96?8:5, big=h>96
    this.rect(x-h*.045,top+h*.72,h*.09,h*.28,'482326')
    this.rect(x-h*.028,top+h*.72,h*.03,h*.28,'965437')
    this.poly([[x,top],[x+halfWidth*.92,top+h*.89],[x,top+h*.93],[x-halfWidth*.92,top+h*.89]],'091f20')
    for(let row=n;row>0;row--) {
      const t=row/n, y=top+t*h*.89, span=halfWidth*(.11+.89*t)
      const base=y-h*.21
      for(const sign of [-1,1]) {
        this.poly([[x,base],[x+sign*span,y],[x,y+h*.042]],'082720')
        for(let i=0;i<12;i++) {
          const k=1-i/12, dx=sign*span*k
          const v=y+Math.sin(k*3.14)*h*.043-this.rng()*h*.065
          this.twig(x+dx*.44,base+(v-base)*.35,x+dx,v,big?6:2.8)
        }
        for(let i=0;i<8;i++) {
          const dx=sign*span*(i+.3)/9, v=y-h*(.045+.029*this.rng())
          this.twig(x+dx*.5,base+h*.05,x+dx,v,big?5:2.3,['061922','0e352a','124631','236343','4e9563'])
        }
      }
    }
    for(let j=1;j<=(big?6:3);j++) {
      const t=j/(big?6:3), r=(.095+t*.77)*halfWidth,y=top+h*(.046+t*.8)
      const pos=z=>[x+r*z,y+h*(.024-.054*z*z+(j%2?1:-1)*z*.039)]
      let last=pos(-1)
      const nBeads=Math.round(r*2.5)
      for(let i=1;i<=nBeads;i++){
        const p=pos(2*i/nBeads-1)
        this.line(...last,...p,i%2?'a85820':'fdb847',1,.88)
        last=p
      }
      const count=Math.round(r/(big?4.7:3))
      for(let i=0;i<=count;i++){
        const [u,v]=pos(2*i/count-1)
        this.bulb(u,v,(i+j)%5===2?'red':'gold',big&&(i+j)%3===0,i%2===0)
      }
      for(let i=0;i<Math.ceil(r/10);i++){
        const [u,v]=pos(2*(i+.45)/Math.ceil(r/10)-1)
        this.ball(u,v-h*.062,big?3+this.rng()*2.5:2,(i+j)%3?red:gold)
      }
      if(big&&j%2===0)this.bow(x+(j===4?-.57:.48)*r,y-10,.57)
    }
    this.star(x,top,big?13:7)
  }
  snow(x,y,w,depth=3) {
    for(let i=0;i<w;i++){
      const d=Math.round(depth*(.65+.18*Math.sin(i*.4)+.2*this.rng()))
      this.rect(x+i,y-d,w>80?2:1,d+2,'7797b6')
      this.rect(x+i,y-d,1,d,'c3dfeb')
      this.put(x+i,y-d,'edf9fc')
      if(this.rng()<.08)this.rect(x+i,y,1,depth+1,'cbe9fc')
    }
  }
}
