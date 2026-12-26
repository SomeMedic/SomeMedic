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
const defs=clip("panel",0,0,727,183,12)+catdefs;
const btns=['feed','pet','play'];
const view=(x,y,w,h)=>`width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"`;
for(const [i,name] of btns.entries()){
 let pos=[0,72,128,183],y=pos[i],h=pos[i+1]-pos[i];
 const btn=`<g clip-path="url(#panel)">${box(579,0,151,183,0,'#090d15')}
${box(579,0,151,29,0,'#1c2029')}
${pic(name,594,[39,84,132][i],117,33)}
</g>${frame(727,183)}`;
 out(name+'.svg',svg(name[0].toUpperCase()+name.slice(1)+' Pulse',view(581.6,y,145.4,h),btn,'',clip("panel",0,0,727,183,12)));
 out('pulse-'+(i+1)+'.svg',svg("Pulse · Watching the build",view(0,y,581.6,h),body,css,defs));
 copyFileSync('tiles/'+name+'.png','../docs/art/'+name+'.png');
}
out('cat.svg',svg('Pulse, a black cat with a glowing green collar',view(7,29,153,149),cat,css,catdefs));
out('trace.svg',svg('Heart rhythm',view(329,80,250,67),ecg,css,flares));
for(let k of ['heart','dots'])copyFileSync('tiles/'+k+'.png','../docs/art/'+k+'.png');
