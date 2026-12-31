import { box, clip, dot, motion, seq, text, use } from './common.mjs'

// A live valley wallpaper and a second tab with the night sky. Both tabs
// share the toolbar. Without animation only the new-tab view is visible.
export const browserCSS = `
@keyframes floatYukon{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes explore{0%,46%,85%,100%{opacity:0}50%,80%{opacity:1}}
@keyframes openTab{0%,40%,90%,100%{opacity:0;transform:scaleX(.03)}45%,85%{opacity:1;transform:scaleX(1)}}
@keyframes movePlus{0%,40%,90%,100%{transform:translateX(0)}45%,85%{transform:translateX(82px)}}
@keyframes traceStars{0%,50%{stroke-dashoffset:340}72%,100%{stroke-dashoffset:0}}
.newTab{animation:openTab 16s ease-in-out infinite;transform-origin:129px 0}
.explore{opacity:0;animation:explore 16s ease infinite}`

const icon=(x,y,w)=>use('yukon-icon','transform="translate('+x+' '+y+') scale('+w/1024+')"')
const label=(x,y,s,size=7,attr='')=>text(x,y,s,size,'#edf5ff',attr)
const chrome='#283349'
function toolbar(t) {
  return box(0,0,260,36,0,'#121a2e')+
    ['#ff7668','#ffd565','#69df80'].map((color,i)=>dot(11+i*10,10,3.2,color)).join('')+
    box(42,3,83,21,5,chrome)+icon(49,6.5,9)+label(63,13.4,'New tab')+
    label(113,13.9,'×',9)+
    '<g class="motion newTab">'+box(127,3,81,20,5,chrome)+dot(136,10.5,3,t.accent)+
    label(144,13.4,'Night sky')+label(196,13.9,'×',9)+'</g>'+
    '<g '+motion('movePlus 16s ease-in-out')+'><path d="M132 10.5h8m-4 -4v8" stroke="#e5edf7"/></g>'+
    box(0,19,260,18,0,chrome)+
    '<path d="M14 24l-4 4 4 4m-4 -4h9m8 -4 4 4-4 4m4 -4h-8M241 25h9m-9 3h9m-9 3h9" fill="none" stroke="#c6d3e6" stroke-width="1.25"/>'+
    box(41,21.5,192,13,6.5,'#121a2e')+dot(50,27.8,2.1,t.accent)+
    label(59,30.5,'yukon://newtab',7,'class="mono"')+
    '<g class="explore">'+box(42,3,83,16,5,'#080e20','opacity=".42"')+
    box(56,22,123,12,0,'#121a2e')+label(59,30.5,'Night sky')+'</g>'
}

function stars(t) {
  const nodes=[[37,65],[68,61],[91,73],[125,92],[195,72],[206,105],[147,120],[125,92]]
  return '<g class="explore">'+box(0,37,260,115,0,'url(#starmap)')+
    seq(65,i=>dot((i*73+19)%257,39+(i*i*11)%113,.4+i%3*.25,i%2?t.accent:'#d5deff'))+
    '<path d="M'+nodes.map(v=>v.join(' ')).join('L')+'" fill="none" stroke="'+t.accent+'" stroke-dasharray="340" '+motion('traceStars 16s ease-in-out')+'/>'+
    nodes.map(([x,y])=>dot(x,y,9,'url(#halo)')+dot(x,y,1.8,'#fff')).join('')+
    '<g transform="translate(130 138)">'+label(0,0,'Big Dipper',10,'text-anchor="middle" class="mono"')+'</g></g>'
}

export function browser(t) {
  const defs=clip('shell',0,0,260,152,10)+clip('wallpaper',0,37,260,115)+
    '<linearGradient id="starmap" x2=".8" y2="1"><stop stop-color="#08122f"/><stop offset=".65" stop-color="#192962"/><stop offset="1" stop-color="#694896"/></linearGradient>'+
    '<filter id="shadow" x="-25%" y="-30%" width="150%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>'
  const start='<g clip-path="url(#wallpaper)">'+use('yukon-landscape','transform="translate(-59 37) scale(.52)"')+
    box(0,37,260,115,0,'#081833','opacity=".17"')+icon(116,62,28)+
    box(56,99,148,19,9.5,'#09162d','stroke="#d6edff" stroke-opacity=".48" fill-opacity=".92"')+
    dot(68,107.5,3,'none','stroke="#d2e8ff"')+
    '<path d="M70 110l3 3m110 -4h10m-3 -3 3 3-3 3" fill="none" stroke="#d2e8ff"/>'+
    label(79,111,'Search the web',8)+'<path stroke="'+t.accent+'" d="M142 104v9" '+motion('glint 1.4s steps(2)')+'/></g>'
  const body='<g transform="translate(433 35)"><g '+motion('floatYukon 8s ease-in-out')+'>'+
    box(0,6,260,152,10,'#03081b','opacity=".8" filter="url(#shadow)"')+
    '<g clip-path="url(#shell)">'+box(0,0,260,152,0,'#131f36')+toolbar(t)+start+stars(t)+'</g>'+
    box(.5,.5,259,151,9.5,'none','stroke="#ddefff" stroke-opacity=".54"')+'</g></g>'
  return {body,defs}
}
