import {outfit,panelTrim,themeButton,pulseCSS} from './wardrobe.mjs'
import {costume} from './decor.mjs'
import {headerSprig} from './orbit.mjs'
import {action,mantel,bulbs} from './stockings.mjs'
import {goldGlow,winterCSS,flurry} from './holiday.mjs'
import {svg,pic,clip,use,box,dot,text,fit,motion,wave,flares,rhythms,titlebar,frame} from './common.mjs';
export function renderPulse(winter, out, theme=null) {
  const dressed = winter || theme
  const button = name=>winter ? action(name) : themeButton(theme,name)
  const headerCSS = winter ? winterCSS : theme ? pulseCSS : ''
  const css=rhythms+headerCSS+`
@keyframes heart{0%,100%{transform:translateY(1px)}17%{transform:translateY(-1px)}28%{transform:translateY(0)}47%{transform:translateY(-4px)}80%{transform:translateY(0)}}
@keyframes ear{0%,62%,69%,76%,100%{transform:translate(0)}64%,68%,72%{transform:translate(1px,2px)}}
@keyframes tail{0%,100%{transform:rotate(0)}19%,65%{transform:rotate(5deg)}49%{transform:rotate(-4deg)}80%{transform:rotate(-7deg)}}
.tail {transform-origin:34px 156px;animation:tail 6.3s steps(5) infinite}
`;
  const catdefs=`${flares}${winter ? goldGlow : ''}
${clip("ear",72,50,26,12)}
<clipPath id="hide-old-heart"><path d="M14 50H124V68H142V177H14Z"/></clipPath>
<clipPath id="tail-space"><path d="M12 99H52V143H50V158H12Z"/></clipPath>
${pic('cat',14,51,125,126,'id="cat"')}
${pic('heart',129,42,21,21,'id="heart"')}`;
  const cat=`<g clip-path="url(#hide-old-heart)">${use('cat')}</g>
<g clip-path="url(#tail-space)">${box(12,99,41,59,0,'#090d15')}${pic('tail',18,101,35,65,'class="tail"')}</g>
<g clip-path="url(#ear)">${box(72,50,26,14,0,'#090d15')}${use('cat',motion("ear 8.5s steps(2)"))}</g>
${use('heart',motion('heart 2.72s steps(4)'))}
${box(92,80,31,10,1,'#060812','class="blink"')}
${winter ? costume() : theme ? outfit(theme) : dot(107,117,10,'url(#mint)',motion('pulse 2.72s ease-in-out'))}`;
  const ecg=wave(theme?.id==='valentine' ? 'M334 121H384L395 94L403 135L410 121H430L450 138L470 114V103L462 96H457L450 103L443 96H437L430 103V114L450 138L470 121H492L502 93L511 135L520 121H571' : 'M334 121H367L371 116H374L377 121H383L391 87L401 138L407 120L413 121H478L482 116H485L489 121H494L503 87L512 138L519 120L525 121H571',theme?.accent || '#8af0c6',1)+(winter ? bulbs() : '');

  const btns=['feed','pet','play']
  const view=(x,y,w,h)=>`width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"`
  const status=winter ? 'Watching the snow' : theme?.status || 'Watching the build'
  // Three linked rows keep the actions accessible. Give the phone layout
  // enough height to clear GitHub's 21px line box at the narrowest widths.
  for(const small of [false,true]){
    const rows=small ? [0,96,174,252] : [0,72,128,183]
    const top=dressed ? (small ? [49,115,193] : [35,81,131]) : (small ? [50,116,196] : [39,84,132])
    const suffix=small ? '-small.svg' : '.svg'
    const height=rows.at(-1), bar=small?40:29
    const outline=frame(727,height)
    const bounds=clip('panel',0,0,727,height,12)
    const background=winter ? mantel(small) : theme ? panelTrim(theme,small) : ''
    const left=`<g clip-path="url(#panel)">
${box(0,0,727,height,0,'#090d15')}
${dressed ? '<g transform="translate(0 '+bar+')">'+background+'</g>' : ''}
${titlebar(727,'pulse.svg',0,bar,small?20:13.2)}
<g transform="${small&&!dressed?'translate(-4 -2) ':''}scale(${small?1.35:1})">${cat}</g>
${text(small?207:171,small?133:94,'Pulse',small?34:23.6,winter?'#fff7e5':theme?.ink || '#f7f7f9','font-weight="700"')}
${text(small?207:171,small?161:115,status,small?21:16,winter?'#d1dae5':theme?.accent || '#c1c8d3')}
<g transform="${small?'translate(190 57) scale(.67)':'translate(0 0)'}">${ecg}</g>
</g>${outline}`
    for(const [i,name] of btns.entries()) {
      const y=rows[i], h=rows[i+1]-y
      const btn=`<g clip-path="url(#panel)">
${box(579,0,151,height,0,'#090d15')}
${box(579,0,151,bar,0,'#1c2029')}
${winter&&i===0?'<g transform="translate(671 '+(bar-30)/2+')">'+headerSprig()+'</g>':''}
${dressed ? '<g transform="translate('+(small?585:594)+' '+top[i]+') scale('+(small?1.15:1)+')">'+button(name)+'</g>'
  : pic(name,small?585:594,top[i],small?135:117,small?38:33)}
</g>${outline}`
      const caption=name[0].toUpperCase()+name.slice(1)
      out(name+suffix,svg(caption+' Pulse',view(581.6,y,145.4,h),btn,headerCSS,bounds+(winter?goldGlow:'')))
      out('pulse-'+(i+1)+suffix,svg('Pulse · '+status,view(0,y,581.6,h),left,css,bounds+catdefs))
      if(!small)out(name+'-action.svg',dressed
        ? svg(caption,fit(117,37),button(name),headerCSS,winter?goldGlow:'')
        : svg(caption,fit(117,33),pic(name,0,0,117,33)))
    }
    if(dressed&&!small){
      out('mantel.svg',svg(theme?.title || 'Christmas lights',view(0,0,727,154),background,headerCSS,winter?goldGlow:''))
      out('garland.svg',svg(theme?.title || 'Christmas garland',view(170,0,411,38),background,headerCSS,winter?goldGlow:''))
    }
  }
  if(winter)out('snow.svg',svg('Snowfall',fit(300,400),flurry(0,0,300,400,13,14),winterCSS))
  out('cat.svg',svg(winter?'Pulse in a Santa hat and scarf':theme?.cat || 'Pulse, a black cat with a glowing green collar',view(7,29,153,149),cat,css,catdefs))
  out('trace.svg',svg('Heart rhythm',view(329,80,250,67),ecg,css,flares+(winter?goldGlow:'')))
}
