import { readFileSync } from 'node:fs'
import { box, clip, dot, fit, frame, motion, seq, svg, text, use } from './common.mjs'
import { Festive, flurry, goldGlow, winterCSS } from './holiday.mjs'
import { random, Sprite } from './pixel.mjs'
import { skyBadge } from './sky.mjs'
import { browser, browserCSS } from './yukon-browser.mjs'
import { valley } from './yukon-valley.mjs'

// The original Yukon icon, shared by the caption, tab and New Tab page.
const icon=readFileSync(new URL('./tiles/yukon.svg',import.meta.url),'utf8')
  .replace(/^<svg[^>]*>/,'<g id="yukon-icon">').replace('</svg>','</g>')
const css=winterCSS+browserCSS+`
@keyframes winds{0%,100%{transform:translateX(-22px)}50%{transform:translateX(32px)}}
@keyframes curtain{0%,100%{transform:translate(-20px,0);opacity:.63}50%{transform:translate(20px,-8px);opacity:1}}
@keyframes glint{0%,100%{opacity:.42}50%{opacity:1}}
@keyframes flow{0%{opacity:0;transform:translate(-2px,0)}50%{opacity:.95}100%{opacity:0;transform:translate(2px,2px)}}
@keyframes smoke{0%{opacity:0;transform:scale(.3)}24%{opacity:.7}100%{opacity:0;transform:translate(9px,-24px) scale(1.7)}}
@keyframes falling{0%{opacity:0;transform:translate(-5px,0)}22%,74%{opacity:.95}100%{opacity:0;transform:translate(28px,111px) rotate(110deg)}}
@keyframes burst{0%,100%{opacity:0;transform:scale(.12)}15%{opacity:1}59%,95%{opacity:0;transform:translateY(12px) scale(1)}}
@keyframes beam{from{stroke-dashoffset:172}to{stroke-dashoffset:0}}
@keyframes flight{from{transform:translate(-40px,92px)}to{transform:translate(764px,-18px)}}
@keyframes blink{0%,87%,95%,100%{transform:scaleY(1)}91%{transform:scaleY(.04)}}
@keyframes drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.smoke *{transform-origin:271px 130px}
@media(max-width:480px){.brand{transform:translate(21px,49px) scale(1.08)}}
`
const gradients=`
<linearGradient id="veil"><stop stop-color="#081328" stop-opacity=".93"/><stop offset=".23" stop-color="#08152f" stop-opacity=".82"/><stop offset=".39" stop-color="#09183a" stop-opacity="0"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#fffcdc" stop-opacity=".91"/><stop offset="1" stop-color="#fffdef" stop-opacity="0"/></radialGradient>
<linearGradient id="edge" x2="0" y2="1"><stop stop-color="#081129" stop-opacity="0"/><stop offset="1" stop-color="#030718" stop-opacity=".7"/></linearGradient>`

function garlands() {
  const tree=new Festive(90,100,781)
  tree.tree(43,15,80,28)
  tree.gift(48,81,18,14)
  const trim=new Festive(234,38,77)
  trim.garland(-5,2,104,-4,14,9)
  trim.garland(100,-3,205,-14,13,9)
  trim.bow(100,9,.79)
  trim.pendant(53,16,10,6)
  return trim.render()+tree.render(365,133,.89)
}

function leafFall(id){
  const r=random(215)
  const autumn=id==='autumn'
  const palette=autumn?['#ff842f','#ffca62','#ec4233']:['#ffc1e2','#fff0e8','#ef87c8']
  const d=autumn?'M0 0l-4 -1v-3l3 1 1-3 2 4 3-1-2 4-3 1Z':'M0 0h3v2h2v2H1Z'
  return seq(42,i=>{
    const x=Math.floor(727*r()), y=Math.floor(r()*200)-57
    const scale=.54+r()*.61
    return '<g transform="translate('+x+' '+y+') scale('+scale.toFixed(2)+') rotate('+(i%3-1)*13+')">'+
      '<path d="'+d+'" fill="'+palette[i%3]+'" '+motion('falling '+(7+i%5)+'s ease-in-out -'+(r()*11).toFixed(2)+'s')+'/></g>'
  })
}

// Low, overhanging boughs keep the title clear even on a narrow phone.
function branches(id) {
  const shades={
    spring:['602d60','bb4f82','e982ad','ffb0ca','ffe9de'],
    summer:['103742','145245','247553','61ad5a','b8e889'],
    autumn:['5c2634','a63722','e65c20','ffa12e','ffde69']
  }[id]
  const s=new Sprite(136,31,976)
  s.line(0,15,66,2,'27192c',5)
  s.line(66,4,125,-5,'44243a',3)
  for(let i=0;i<34;i++){
    const x=4+s.rng()*118, y=12-x*.17+s.rng()*9
    s.line(x-12,y-4,x,y,'361c35',2)
    for(let k=0;k<34;k++){
      const a=s.rng()*6.28, d=s.rng()*8
      const u=x+Math.sin(a)*d*1.35, v=y+Math.cos(a)*d*.72
      const shade=k<8?0:k<18?1:k<29?2:3
      s.oval(u,v,1.9,1.2,shades[shade])
      if(k>24)s.rect(u-1,v-1,2,1,shades[4])
    }
  }
  return s.image(0,0,204,46,'style="image-rendering:pixelated"')
}

function fireflies(){
  const r=random(885)
  return seq(34,i=>{
    const x=Math.floor(726*r()),y=142+Math.floor(r()*78)
    return '<g '+motion('drift '+(4+i%5)+'s ease-in-out -'+(i%7)+'s')+'><g '+
      motion('twinkle '+(2+i%4)+'s ease-in-out -'+(i*.58).toFixed(1)+'s')+'>'+
      dot(x,y,7,'url(#amber)')+dot(x,y,1.4,'#ffff94')+'</g></g>'
  })
}

function fireworks(t) {
  return seq(4,i=>{
    const x=[121,221,412,580][i], y=[27,50,37,44][i]
    const lines=seq(18,j=>'<path transform="rotate('+20*j+')" d="M0 -12V-27M0 -32v-2" stroke="'+
      (j%2?t.accent:t.secondary)+'" stroke-width="1.7"/>')
    return '<g transform="translate('+x+' '+y+')"><g '+motion('burst 5s ease-out -'+i*1.25+'s')+'>'+lines+'</g></g>'
  })
}

function cats() {
  return [0,1].map(i=>{
    const s=new Sprite(28,27,84)
    const coat=i?'ffd8ab':'0a1230',shadow=i?'ca8359':'2e3960'
    s.oval(14,19,6,9,shadow)
    s.oval(14,20,5,8,coat)
    s.poly([[6,12],[6,1],[11,6],[17,6],[22,1],[22,13]],coat)
    s.oval(14,11,8,5,coat)
    s.rect(9,16,11,2,i?'ec6962':'42e9be')
    s.line(11,25,4,25,coat,2)
    s.line(4,25,2,19,coat,2)
    return '<g transform="translate('+(i?394:363)+' 180) scale(1.45)">'+s.image()+
      '<g style="transform-origin:14px 11px;animation:blink 5s ease-in-out -'+i*2+'s infinite">'+
      [10,16].map(x=>box(x,10,2.5,3,0,i?'#383044':'#90ffdb')).join('')+'</g></g>'
  }).join('')
}

function halloween(){
  const pumpkin=new Festive(55,46,194)
  pumpkin.rect(24,7,5,11,'627148')
  for(let i=0;i<5;i++){
    const x=[14,38,19,33,26][i]
    pumpkin.oval(x,27,9,13,'8f2e21')
    pumpkin.oval(x,26,8,12,i<2?'df5627':'ff7a23')
  }
  for(const x of [18,30])pumpkin.poly([[x,20],[x-3,26],[x+5,26]],'fff478')
  pumpkin.poly([[15,29],[26,33],[37,29],[32,36],[21,36]],'ffef68')
  pumpkin.light(26,28,21,'ffc734',.48)
  pumpkin.glimmer(24,28,15)
  return pumpkin.render(365,161,1.28)+seq(5,i=>'<g transform="translate('+(182+55*i)+' '+(21+15*(i%3))+')">'+
    '<path d="M-12 -4Q-4 -5 0 0Q5 -5 12 -4L8 1Q4 -1 0 5Q-4 -1 -8 1Z" fill="#17112f" '+
    motion('drift '+(3+i%3)+'s ease-in-out -'+i+'s')+'/></g>')
}

function decorations(t) {
  const id=t.id
  if(id==='noel'||id==='winter')return (id==='noel'?garlands():'')+flurry(0,0,727,222,39,174)
  if(id==='spring'||id==='autumn')return branches(id)+leafFall(id)
  if(id==='summer')return branches(id)+fireflies()
  if(id==='cats')return cats()
  if(id==='halloween')return halloween()
  if(id==='birthday')return fireworks(t)
  if(id==='space')return '<g transform="translate(183 29) rotate(-23)">'+dot(0,0,13,'#996dea')+
    '<ellipse rx="23" ry="5" stroke="#ffe0ab" stroke-width="2.5" fill="none"/></g>'+
    '<g class="motion" '+motion('flight 23s linear -9s')+'><g transform="rotate(32) scale(1.6)">'+skyBadge(t)+'</g></g>'
  if(id==='valentine')return seq(8,i=>'<g transform="translate('+(38+i*92)+' '+(16+(i%2)*166)+') scale('+(i%2?1:.75)+')">'+
    '<g '+motion('drift '+(4+i%3)+'s ease-in-out -'+i+'s')+'>'+skyBadge(t)+'</g></g>')
  if(id==='heart')return '<g transform="translate(267 23)"><path d="M0 0h29l5 -7 7 20 8 -31 5 18h50" fill="none" stroke="'+
    t.accent+'" stroke-width="2" stroke-dasharray="138 34" '+motion('beam 4s linear')+'/></g>'
  if(id==='code')return '<g transform="translate(363 162)" class="mono">'+
    box(0,0,56,36,5,'#0e1930','stroke="#5fe4ba"')+text(10,25,'&gt;',21,t.accent)+
    box(26,23,14,2,0,t.accent,motion('glint 1s steps(2)'))+'</g>'
  return ''
}

export function renderYukon(out,t,light) {
  const window=browser(t)
  const defs=clip('panorama',0,0,727,222,12)+icon+gradients+goldGlow+window.defs+
    '<g id="yukon-landscape">'+valley(t,light)+'</g>'
  const caption='<g class="brand" transform="translate(33 60)">'+
    use('yukon-icon','transform="scale(.0537)"')+
    text(68,43,'Yukon',46,'#fff','font-weight="700" letter-spacing="-1.7"')+
    '<path d="M212 26l12 -12m-11 0h11v11" fill="none" stroke="'+t.accent+'" stroke-width="2.6" stroke-linecap="round"/>'+
    text(1,85,'Native web browser',21,'#f3f8ff','font-weight="500"')+
    text(1,112,'Rust · GPUI · Chromium',15,t.accent,'class="mono"')+'</g>'
  const scene='<g clip-path="url(#panorama)">'+use('yukon-landscape')+
    box(0,158,727,64,0,'url(#edge)')+box(0,0,727,222,0,'url(#veil)')+
    decorations(t)+window.body+caption+'</g>'+frame(727,222)
  const title='Yukon · Rust, GPUI and Chromium · '+t.title.replaceAll('&','&amp;')+' · '+light
  out('yukon.svg',svg(title,fit(727,222),scene,css,defs))
}
