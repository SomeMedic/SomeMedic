import {svg,clip,use,box,dot,text,seq,fit,motion,monitor,wave,steam,flares,rhythms} from './common.mjs';
import {nightBeforeChristmas,projectTrim,corner} from './decor.mjs';
import {winterCSS,goldGlow} from './holiday.mjs';
import { lighting } from './lighting.mjs'
import { villageWindow } from './village.mjs'

export function renderRoom(winter, out, theme = null, art = null, light = null) {
  const labLight = lighting(light,'lab')
  const ideLight = lighting(light,'ide')
  const expertLight = lighting(light,'expert')
  const css = rhythms+(winter ? winterCSS : '')+`
@keyframes meteor{0%,9%,100%{opacity:0}2%{opacity:1}0%{transform:translate(15px,-11px)}9%,100%{transform:translate(-42px,34px)}}
@keyframes scan{0%,15%,92%,100%{opacity:0}27%,75%{opacity:.72}0%,15%{transform:translateY(-28px)}95%,100%{transform:translateY(25px)}}
@keyframes wink{0%,100%{opacity:0}46%,49%,71%{opacity:.95}47%,67%,76%{opacity:.08}}
@keyframes cast{0%,100%{opacity:0}8%,36%{opacity:.5}59%{opacity:.08}}
@keyframes flare{0%,62%,100%{transform:translate(-43px,0);opacity:0}74%{opacity:.55}84%,100%{transform:translate(63px,0);opacity:0}}
@keyframes chirp{0%,68%,100%{opacity:0}80%{opacity:1}}
`;
  const falling=seq(37,i=>box(320+i*29%118,1+i*17%66,i%4===0?2:1,i%4===0?2:1,0,['#f3fbff','#9ed7ff','#d8efff'][i%3],`class="motion" opacity="0" ${motion('snowfall '+(5+(i*43%65)/10)+'s steps(68) -'+(i*37%87)/10+'s')}`));
  // The landscape and arcade themes draw their own skies before their ornaments.
  const village = winter || ['valentine','heart','birthday','cats'].includes(theme?.id)
  const outside = light && village ? villageWindow(winter ? 'noel' : theme.id,light) : ''
  const sprig = `<g clip-path="url(#sprig)">${box(245,32,24,52,2,'#101529')}${use('scene',motion('drift 6.7s steps(4)'))}</g>`
  const tail = `<g clip-path="url(#tail-tip)">
${box(296,211,29,34,0,'#111328')}
${use('scene',motion('twitch 5.2s steps(2)'))}
</g>`
  const night = `
<g clip-path="url(#room)">
${use('scene')}${light ? sprig + tail + labLight.layer : ''}
<g clip-path="url(#window)">
${light ? outside : `${dot(360,54,46,'url(#moon)',motion('glow 9s ease-in-out'))}
${theme ? '' : falling}
<path d="M411 40l17-13" stroke="#a5d4ff" stroke-width="1.3" opacity="0" ${motion('meteor 12s ease-out -6s')}/>
${seq(12,i=>box([335,373,344,379,403,419,423,414,338,357,341,398][i],[76,30,100,72,50,29,81,107,45,87,115,93][i],i%2+1,i%2+1,0,'#cef4ff',motion('shine '+(3+i%5)+'s ease-in-out -'+i*.84+'s')))}
${seq(5,i=>box([331,339,374,364,402][i],[172,186,161,146,179][i],2.3,5,0,'#ffc478',motion('cast '+(9+i*2)+'s steps(4) -'+i*3+'s')))}`}
</g>
${light ? '' : sprig}
${labLight.lamp(`${dot(508,106,86,'url(#lamp)',motion('glow 5.4s ease-in-out'))}
${dot(514,98,16,'url(#lamp)',motion('flutter 5s ease-in-out'))}`)}
${dot(695,180,31,'url(#mint)',motion('glow 2.9s ease-in-out'))}
${seq(8,i=>box(691+(i*13)%11,165+i%8,i%2+1.4,i%2+1.3,0,'#93ffed',`class="motion" ${motion('bubble 3.45s steps(28) -'+(i*.4)+'s')}`))}
${seq(3,i=>box(694+i*2,125-i*3,2,2,0,'#98ffe1',motion('bubble 3.8s steps(25) -'+i*1.2+'s')))}
${box(350,193,26,9,1,'#050912','class="blink"')}
${light ? '' : tail}
${dot(363,219,12,'url(#mint)',motion('pulse 2.72s linear'))}
${steam(401,228)}
${monitor(431.5,145,1)}
${dot(143+298,217,9,'url(#mint)',motion('shine 3s steps(3)'))}
${seq(7,i=>box(447+i*29%63,238+4*(i%3),5,2,0,'#ffca97',motion('pop 3.65s steps(2) -'+i*.5+'s')))}
${winter ? nightBeforeChristmas(light) : (art?.hero || '')}
${box(615,193,40,32,1,'#0e1e29','opacity=".98"')}
${wave('M617 211h5l3 -4 2 3 3 -10 5 16 3 -5h3l3 -6 3 4 2 -1 2 2h3','#91ffcd',.88)}
${dot(639,210,27,'url(#mint)','opacity=".14"')}
${dot(42,57,18,'url(#mint)',motion('pulse 2.72s ease-in-out'))}
<path d="M26 60H36l3 -13 4 21 3 -8h10" stroke="#c1fff1" fill="none" stroke-width="1.5" ${motion('shine 2.72s ease-in-out')}/>
</g>`;
  const nightDefs=`${clip('room',0,0,727,300,12)}
<clipPath id="window"><path d="M322 89V73Q322 22 381 14V89ZM392 14Q436 18 436 68V89H392ZM322 97H381V198H376L372 173L349 172L339 198H322ZM392 97H436V130H414V198H392Z"/></clipPath>
${winter ? '<clipPath id="scope"><path d="M606 185H672V244H667V246H674V258H604V247H612V244H606Z"/></clipPath>\n'+goldGlow+'\n' : ''}${clip("sprig",245,42,22,41)}
${clip("tail-tip",295,211,26,28)}
${flares}${art?.defs || ''}
${labLight.source}`;
  const label="Maxim Gurevich · CTO at MedVoice &amp; Assist Group · Rust, TypeScript, Python";
  out('lab.svg',svg(label,fit(727,300),night,css,nightDefs));
  const ide=`<g clip-path="url(#photo)">
${use('base')}
${ideLight.layer}${ideLight.lamp(`${dot(81,86,73,'url(#lamp)',motion('glow 5s ease-in-out'))}
${dot(82,80,18,'url(#lamp)',motion('flutter 4.5s ease-in-out'))}`)}
${dot(145,122,14,'url(#mint)',motion('shine 3.4s ease-in-out'))}
${monitor(145,32,1)}
${steam(305,120)}
${seq(8,i=>box(130+(i*31)%108,140+6*(i%3),7,3,1,'#ffc690',motion('pop 4.5s steps(2) -'+(i*.54)+'s')))}
${winter ? projectTrim(true)+'\n' : (art?.ide || '')}</g>`;
  const papers=`<g clip-path="url(#photo)">
${use('base')}
${expertLight.layer}${expertLight.lamp(`${dot(265,40,78,'url(#lamp)',motion('glow 4.2s ease-in-out'))}
${dot(267,29,21,'url(#lamp)',motion('flutter 4.4s ease-in-out'))}`)}
<g clip-path="url(#lens)" transform="rotate(-6 213 109)">
${box(166,109,88,14,0,'#58ffca',motion('glow 4s ease-in-out'))}
${box(166,107,96,2,0,'#98ffda',motion('scan 5s ease-in-out'))}
${box(166,102,96,10,0,'#52ffb8','opacity=".2" style="animation:scan 5s ease-in-out infinite;filter:url(#bloom)"')}
<path d="M166 153l53 -96" stroke="#fffacd" stroke-width="9" opacity="0" ${motion('flare 6s ease-in-out')}/>
</g>
${winter ? projectTrim(false)+'\n' : (art?.expert || '')}</g>`;
  for(const [key,name,content,w,x] of [['ide','JDE',ide,352,0],['expert','Digital Expert',papers,357,6]]){
   const title=key==='ide'?'Native IDE for macOS.':'Search PDFs with citations.';
   const {source} = key==='ide' ? ideLight : expertLight;
   const defs=clip('photo',0,0,w,199,12)+'<clipPath id="lens"><ellipse cx="213" cy="108" rx="35" ry="29"/></clipPath>'+flares+(winter ? goldGlow : (art?.defs || ''))+source;
   out(key+'.svg',svg(name+' · '+title,fit(363.5,266),`<g transform="translate(${x} 0)">
${box(0,182,w,84,11,'#0d1117')}${content}${winter || art ? '<g transform="translate('+(w-52)+' 201)">'+(winter ? corner() : art.corner)+'</g>' : ''}<g>
${text(6,225,name,17,winter ? '#ffcf83' : theme?.accent || '#58b5ff','font-weight="600" text-decoration="underline" class="link"')}
${text(6,252,title,14,'#d1d7e0','class="desc"')}</g>
</g>`,css+'@media(max-width:245px){.link{font-size:23px}.desc{font-size:20px}}',defs));
   out(key+'-scene.svg',svg(name,fit(w,199),content,css,defs));
  }
}
