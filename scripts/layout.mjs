import {readFileSync,writeFileSync} from "node:fs";
import {crc32} from 'node:zlib'
const host="https://somemedic.github.io/SomeMedic/";
const clock='https://somemedic-pulse-clock.vercel.app/time.svg?theme=noel';
// GitHub's /raw/ redirect drops the query, so use the final image URL.
function art(src){
  if(src.startsWith('https://'))return src
  const path='docs/art/'+src+'.svg'
  const version=crc32(readFileSync('../'+path)).toString(16)
  return 'https://raw.githubusercontent.com/SomeMedic/SomeMedic/main/'+path+'?v='+version
}
const reduce='(prefers-reduced-motion: reduce)'
const mobile='(max-width: 660px)'
const source=(media,src)=>`<source media="${media}" srcset="${art(src)}">`
function img(src,alt,width=100,align="middle",responsive=false) {
  const still=src===clock?clock+'-still':src==='desk'?'desk-still':'still/'+src
  const phone=responsive ? source(mobile+' and '+reduce,'still/'+src+'-small') : ''
  return '<picture>'+phone+source(reduce,still)+(responsive?source(mobile,src+'-small'):'')+
    `<img src="${art(src)}" width="${width}%" align="${align}" alt="${alt}"></picture>`
}
const link=(a,b,t)=>`<a href="${a}"${t?' title="'+t+'"':''}>${b}</a>`;
const row=(v)=>`<p align="center">${v}</p>`;
const lab=link(host,img('lab','Maxim Gurevich · SomeMedic · CTO at MedVoice &amp; Assist Group · Rust, TypeScript, Python'),'Open the Christmas lab');
const compact=img('desk','JDE · profile.json, projects.md, stack.toml and pulse.svg · A sleigh over a rotating snow globe',100,'middle',true);
const desk=link(host+'#desk',compact,"Explore the files in JDE")+'<br>'+link(host+'#earth',img(clock,'Local time · UTC+3',100,'top'),'View local time');
const actionImg=(key,alt,width)=>img(key,alt,width,'top',true);
const cat=['Feed','Pet','Play'].map((s,i)=>
  link(host+'#pulse',actionImg('pulse-'+(i+1),['Pulse in a Santa hat and scarf','Watching the snow','Open Pulse'][i],80),"Open Pulse")+
  link(host+'?act='+s.toLowerCase()+'#pulse',actionImg(s.toLowerCase(),s+' Pulse',20),s+' Pulse')
).join('<br>');
const projects=link('https://github.com/SomeMedic/JDE',img('ide','JDE — Native IDE for macOS.',50),"JDE")+link('https://github.com/SomeMedic/nic-msi-expert-test',img('expert','Digital Expert — Search PDFs with citations.',50),"Digital Expert");
const md=[lab,desk,cat,projects].map(row).join("\n\n")+'\n';
writeFileSync('../README.md',md);
