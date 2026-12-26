import {out,svg,pic,clip,use,box,dot,text,seq,fit,kw,motion,wave,flares,rhythms,titlebar,frame} from './common.mjs';
import {copyFileSync} from "node:fs";
const css=rhythms+`
@keyframes heart{0%,100%{transform:translateY(1px)}17%{transform:translateY(-1px)}28%{transform:translateY(0)}47%{transform:translateY(-4px)}80%{transform:translateY(0)}}
@keyframes ear{0%,62%,69%,76%,100%{transform:translate(0)}64%,68%,72%{transform:translate(1px,2px)}}
@keyframes tail{0%,100%{transform:rotate(0)}19%,65%{transform:rotate(5deg)}49%{transform:rotate(-4deg)}80%{transform:rotate(-7deg)}}
.tail {transform-origin:34px 156px;animation:tail 6.3s steps(5) infinite}
@keyframes purr{0%,100%{opacity:.07}50%{opacity:.3}}
@keyframes echo{0%,20%,100%{opacity:0;transform:translate(0)}24%{opacity:.9}55%{opacity:0;transform:translate(7px,-14px)}}
`;
const catdefs=`${flares}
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
${dot(107,117,10,'url(#mint)',motion("pulse 2.72s ease-in-out"))}`;
const ecg=wave('M334 121H367L371 116H374L377 121H383L391 87L401 138L407 120L413 121H478L482 116H485L489 121H494L503 87L512 138L519 120L525 121H571','#8af0c6',1);
const body=`<g clip-path="url(#panel)">
${box(0,0,727,183,0,'#090d15')}
${titlebar(727,'pulse.svg',0,29,13.2)}
${cat}
${text(171,94,'Pulse',23.6,'#f7f7f9','font-weight="700"')}
${text(171,115,'Watching the build',16,'#c1c8d3')}
${ecg}
</g>
${frame(727,183)}`;

const btns=['feed','pet','play'];
const view=(x,y,w,h)=>`width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"`;
// Three linked rows keep all actions accessible in a GitHub profile.
// Give the phone layout more height than GitHub's 21px text line box.
for (const small of [false,true]) {
  const rows = small ? [0,96,174,252] : [0,72,128,183]
  const top = small ? [50,116,196] : [39,84,132]
  const suffix = small ? '-small.svg' : '.svg'
  const height = rows.at(-1)
  const bar = small ? 40 : 29
  const outline = frame(727,height)
  const bounds = clip('panel',0,0,727,height,12)
  const left = small ? `<g clip-path="url(#panel)">
${box(0,0,727,height,0,'#090d15')}
${titlebar(727,'pulse.svg',0,bar,20)}
<g transform="translate(-4 -2) scale(1.35)">${cat}</g>
${text(207,133,'Pulse',34,'#f7f7f9','font-weight="700"')}
${text(207,161,'Watching the build',21,'#c1c8d3')}
<g transform="translate(190 57) scale(.67)">${ecg}</g>
</g>${outline}` : body
  for(const [i,name] of btns.entries()) {
    const y=rows[i], h=rows[i+1]-y
    const btn = `<g clip-path="url(#panel)">
${box(579,0,151,height,0,'#090d15')}
${box(579,0,151,bar,0,'#1c2029')}
${pic(name,small?585:594,top[i],small?135:117,small?38:33)}
</g>${outline}`
    out(name+suffix,svg(name[0].toUpperCase()+name.slice(1)+' Pulse',view(581.6,y,145.4,h),btn,'',bounds))
    out('pulse-'+(i+1)+suffix,svg("Pulse · Watching the build",view(0,y,581.6,h),left,css,bounds+catdefs))
  }
}
for(const name of btns)copyFileSync('tiles/'+name+'.png','../docs/art/'+name+'.png')
out('cat.svg',svg('Pulse, a black cat with a glowing green collar',view(7,29,153,149),cat,css,catdefs));
out('trace.svg',svg('Heart rhythm',view(329,80,250,67),ecg,css,flares));
for(let k of ['heart','dots'])copyFileSync('tiles/'+k+'.png','../docs/art/'+k+'.png');
