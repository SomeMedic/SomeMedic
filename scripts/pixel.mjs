// Draw original, transparent pixel sprites at build time. Flatten fine detail
// (needles, ribbons, lamp halos) so the browser only animates a few layers.
import { deflateSync, crc32 } from 'node:zlib'

const int = n => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b }
function chunk(name, data) {
  const bytes = Buffer.concat([Buffer.from(name), data])
  return Buffer.concat([int(data.length), bytes, int(crc32(bytes))])
}
const rgb = new Map()
function color(hex) {
  if (!rgb.has(hex)) rgb.set(hex, [0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)))
  return rgb.get(hex)
}

export function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}

export class Sprite {
  constructor(w,h,seed=42) {
    this.w=w; this.h=h
    this.rng=random(seed)
    this.stride=4*w+1
    this.pixels=Buffer.alloc(this.stride*h)
  }

  pick(colors) {return colors[Math.floor(this.rng()*colors.length)]}
  put(x,y,ink,a=1) {
    x=Math.round(x); y=Math.round(y)
    if (x<0||y<0||x>=this.w||y>=this.h||a<=0) return
    const data=this.pixels, i=this.stride*y+x*4+1, c=color(ink)
    const below=(1-a)*data[i+3]/255, alpha=a+below
    for(let j=0;j<3;j++) data[i+j]=Math.round((c[j]*a+data[i+j]*below)/alpha)
    data[i+3]=Math.round(255*alpha)
  }
  rect(x,y,w,h,c,a) {
    for(let j=0;j<Math.round(h);j++) for(let i=0;i<Math.round(w);i++) this.put(x+i,y+j,c,a)
  }
  line(x,y,x1,y1,c,width=1,a) {
    const n=Math.ceil(Math.max(Math.abs(x-x1),Math.abs(y-y1)))||1
    for(let i=0;i<=n;i++) this.rect(x+(x1-x)*i/n,y+(y1-y)*i/n,width,width,c,a)
  }
  poly(points,c,a) {
    const rows=points.map(p=>p[1])
    for(let y=Math.ceil(Math.min(...rows));y<=Math.max(...rows);y++) {
      const xs=[]
      for(let k=0;k<points.length;k++) {
        const [x1,y1]=points[k], [x2,y2]=points[(k+1)%points.length]
        if((y1<=y&&y2>y)||(y2<=y&&y1>y)) xs.push(x1+(x2-x1)*(y-y1)/(y2-y1))
      }
      xs.sort((a,b)=>a-b)
      for(let i=0;i<xs.length-1;i+=2) this.rect(Math.round(xs[i]),y,Math.round(xs[i+1])-Math.round(xs[i]),1,c,a)
    }
  }
  oval(x,y,rx,ry,c,a) {
    for(let j=-Math.floor(ry);j<=ry;j++) {
      const d=Math.round(rx*Math.sqrt(1-(j/ry)**2))
      this.rect(x-d,y+j,2*d+1,1,c,a)
    }
  }
  light(x,y,r,c='ff9233',a=.5) {
    for(let j=-r;j<=r;j++) for(let i=-r;i<=r;i++) {
      const d=Math.sqrt(i*i+j*j)/r
      if(d<1) this.put(x+i,y+j,c,a*(1-d)**2)
    }
  }
  // Decoding a standalone PNG is inexpensive even in GitHub's mobile README.
  image(x=0,y=0,w=this.w,h=this.h,attr='') {
    const header = Buffer.concat([int(this.w), int(this.h), Buffer.from([8,6,0,0,0])])
    const png = Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR',header),
      chunk('IDAT',deflateSync(this.pixels,{level:9})),chunk('IEND',Buffer.alloc(0))])
    return '<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+attr+
      ' preserveAspectRatio="none" xlink:href="data:image/png;base64,'+png.toString('base64')+'"/>'
  }
}
