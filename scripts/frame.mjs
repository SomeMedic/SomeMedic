import {still,svg,clip,use,box,text,seq,fit,b64,titlebar,frame} from './common.mjs';
import {winterCSS,goldGlow} from './holiday.mjs';
import {deskTrim,snowGlobe,sleighCSS,headerSprig} from './orbit.mjs';
import {skyCSS,skyBadge,skyOrbit,themeTrim,editorNotes} from './sky.mjs';
import clock from '../clock/api/time.js';
const title="Maxim’s workspace · JDE";
const fileNames=['profile.json','projects.md','stack.toml','pulse.svg'];
export function renderDesk(winter, out, theme=null) {
  const tabs=[
  ['{','  "handle": "SomeMedic",','  "focus": "Developer tools & AI",','  "editor": "JDE",','  "os": "macOS",','  "pet": "Pulse"','}'],
  ['# Projects','## Yukon','Rust browser with Chromium','## JDE','Native IDE for macOS.','## Digital Expert','Search PDFs with citations.'],
  ['[desktop]','language = "Rust"','ui = "GPUI"','','[services]','api = "TypeScript"','ml = "Python"'],
  ['<svg viewBox="0 0 120 120">','  <title>Pulse</title>','  <desc>',winter ? '    Watching the snow.' : '    Watching the build.','  </desc>','  <use href="#cat" />','</svg>']
  ];
  if(theme) {
    tabs[1]=['# Projects','Yukon · web browser','JDE · native macOS','Digital Expert · PDF',...editorNotes(theme)]
    tabs[3][3]='    '+theme.status+'.'
  }
  const encode=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const [keyColor, stringColor, headerColor, bodyColor, tagColor, valueColor, markupColor] = theme
    ? [theme.accent,theme.ink,theme.accent,theme.ink,theme.accent,theme.ink,theme.accent]
    : winter
    ? ['#96e8bd','#ffd18a','#a0f3cd','#ffd58f','#9ee3cf','#ffd18a','#f6d891']
    : ['#89d4ff','#ffaa70','#90dbff','#ffb787','#88d8ff','#ffaa73','#8ed8ff']
  function painted(row,num){
   if(num===0) return encode(row).replace(/"(\w+)"(?=:)/,`<tspan fill="${keyColor}">"$1"</tspan>`).replace(/: (".+?")/,`: <tspan fill="${stringColor}">$1</tspan>`);
   if(num===1) return `<tspan fill="${row.startsWith('#')?headerColor:bodyColor}">${row}</tspan>`;
   if(num===2) return row.startsWith('[')?`<tspan fill="#a2edcb">${row}</tspan>`:row.replace(/(\w+) = (.+)/,`<tspan fill="${tagColor}">$1</tspan> = <tspan fill="${valueColor}">$2</tspan>`);
   return encode(row).replace(/(&lt;.*?&gt;)/g,`<tspan fill="${markupColor}">$1</tspan>`);
  }
  const styles = (winter ? winterCSS+sleighCSS : theme ? skyCSS : '')+`@keyframes caret {0%,49%{opacity:1}50%,100%{opacity:0}}
.caret{animation:caret 1s step-end infinite}
@keyframes tab {0%,24.85%{visibility:visible;opacity:1}25%,100%{visibility:hidden;opacity:0}}
@keyframes reveal {0%{transform:scaleX(1)}6%,100%{transform:scaleX(0)}}
@keyframes open {0%{transform:translate(0,3px)}2%,100%{transform:translate(0,0)}}
.show{animation:tab 32s step-end infinite}
.show:not(.primary){visibility:hidden;opacity:0}
.show .ink{animation:open 32s ease-out infinite;animation-delay:inherit}
.fill-line {transform-box:fill-box;transform-origin:100% 0;animation:reveal 32s steps(32) infinite}
@media(prefers-reduced-motion:reduce){.fill-line{display:none}.primary{visibility:visible!important;opacity:1!important}}
`;
  function editor(compact=false,view=-1){
   let w=464,h=277,off=compact?0:145,origin=off+50,s=compact?19:13.7,lh=compact?(winter?21.8:23):21.3,sy=compact?(winter?103:105):104;
   const list=`${box(0,0,w,h,0,'#0c0f17')}
${compact?'':box(0,30,145,247,0,'#151922')+text(22,68,'EXPLORER',12.3,'#b9bfca','class="mono"')+box(144.6,30,1,247,0,'#2c313b')}
${titlebar(w,'JDE',0,30,compact?16:13.4)}
${box(off,78,w-off,1,0,'#292f38')}`;
   let body=seq(4,f=>{
     if(view>=0&&view!==f)return '';
     let delay=f*8-32;
     let rowH=26,activeY=81+f*rowH;
     let tab=compact?209:141;
     const code=tabs[f];
     let lens=code.at(-1).length;
     let fontSize=compact?18.8:13.4;
     return `<g class="mono ${view===-1?'show ':''}${f===0?'primary':''}" style="animation-delay:${delay}s">
${compact?'':box(0,activeY,145,rowH,0,winter?'#203b36':'#2a2e38')+seq(4,j=>text(25,99+26*j,fileNames[j],12.9,j===f?'#fff':'#c1c6d0',j===f?'font-weight="600"':''))}
${box(off,45,tab,35,1,'#0c0f17','stroke="#2a303b"')}
${box(off+.8,46,tab-1.6,1.8,0,theme?.accent || (winter?'#ffc467':'#98ffda'))}
${box(off+1,76,tab-2,6,0,'#0c0f17')}
${text(off+18,67,fileNames[f],fontSize,'#f6f7fd','font-weight="500"')}
${text(off+tab-20,67,'×',fontSize+1,'#bdc4d1')}
<g class="ink" xml:space="preserve">
${seq(7,j=>`${text(off+23,sy+j*lh,j+1,fontSize,'#a9b0bf')}
${text(origin+(code[j].startsWith("  ")?(compact?22:16):0)+(code[j].startsWith("    ")?14:0),sy+j*lh,painted(code[j].trimStart(),f),fontSize,'#f3f6fc',f===0&&j===2?'textLength="'+(compact?'373':'245')+'" lengthAdjust="spacingAndGlyphs"':'')}`)}
${box(origin+lens*.605*fontSize+4,sy+lh*6-s+2,7.5,s+1,0,'#94fcd5','class="caret"')}
</g>
${view>=0||f===0?'':`<g transform="translate(${origin} ${sy+lh*(f===3?3:2)-fontSize})"><g class="fill-line" style="opacity:1;animation-delay:${delay}s">${box(0,0,w-origin-5,fontSize+4,0,'#0c0f17')}</g></g>`}
</g>`;
   });
   return `<g clip-path="url(#editor)">
${list}
${body}
${winter ? deskTrim(compact)+'\n'+(view>=0?'<g transform="translate(0 250)">'+clock.village+'</g>':'')+'\n' : theme ? themeTrim(theme,compact,view>=0) : ''}</g>${frame(w)}`;
  }
  const media=(mime,src,x=479.9)=>`<image x="${x}" y="38.25" width="247" height="215" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/${mime};base64,${b64(src)}"/>`;
  const defs=(winter ? goldGlow : '')+clip('editor',0,0,464,277,12)+clip('globe',479,0,248,277,12);
  const globeDecor=winter ? snowGlobe() : theme ? skyOrbit(theme) : '';
  const sprig=winter ? headerSprig() : theme ? skyBadge(theme) : '';
  if(theme) {
    out('orbit.svg',svg(theme.earth||theme.id,fit(247,215),globeDecor,skyCSS))
    out('holly.svg',svg(theme.title||theme.id,fit(54,30),sprig))
  }
  if(winter){
    out('orbit.svg',svg('A sleigh over the snow globe',fit(247,215),globeDecor,winterCSS+sleighCSS,goldGlow));
    out('holly.svg',svg('Holly',fit(54,30),sprig,winterCSS,goldGlow));
  }
  const desk = (mime,src,compact=false)=>svg(title+' · Earth',fit(727,250),`${editor(compact)}
<g clip-path="url(#globe)">
${box(479,0,248,277,0,'#02050a')}
${titlebar(248,'earth.avif',479,30,compact?16:13)}
${use('globe-img')}
${winter || theme ? '<g transform="translate(673 0)">'+sprig+'</g>\n<g transform="translate(480 38.25)">'+globeDecor+'</g>\n' : ''}</g>${frame(248,277,479)}`,styles,defs+media(mime,src).replace('<image ','<image id="globe-img" '));
  out("desk.svg",desk('avif','../docs/art/earth.avif'));
  out("desk-still.svg",still(desk('png','../docs/art/earth.png',false)));
  out("still/desk-small.svg",still(desk('png','../docs/art/earth.png',true)));
  out("desk-small.svg",desk('avif','../docs/art/earth.avif',true));
  for(let i=0;i<4;i++)out('tab-'+i+'.svg',svg(title+' · '+fileNames[i],fit(464,277),editor(false,i),styles,defs));
}
