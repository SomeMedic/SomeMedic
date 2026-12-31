import {readFileSync,writeFileSync} from "node:fs";
import {crc32} from 'node:zlib'
import profileTime from '../clock/season.js'
import { artFile } from './package-clock.mjs'
const host="https://somemedic.github.io/SomeMedic/";
const service='https://somemedic-pulse-clock.vercel.app'
const clock=service+'/time.svg?theme=auto'
// Invalidate GitHub's proxy after a change to any edition of a drawing.
function art(src) {
  if (src.startsWith('https://')) return src
  const key = src.replace('/','-')
  const lights = profileTime.lit(key) ? profileTime.lights : [undefined]
  let checksum = 0
  for (const {id} of profileTime.editions) {
    for (const light of lights) checksum = crc32(readFileSync(artFile(id, key, light)),checksum)
  }
  const revision = checksum.toString(16)
  return service+'/art/'+src.replace('/','-')+'.svg?v='+revision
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
const lab=link(host,img('lab','Maxim Gurevich · SomeMedic · CTO at MedVoice &amp; Assist Group · Rust, TypeScript, Python'),'Open the lab');
const compact=img('desk','JDE · profile.json, projects.md, stack.toml and pulse.svg · A rotating Earth at night',100,'middle',true);
const desk=link(host+'#desk',compact,"Explore the files in JDE")+'<br>'+link(host+'#earth',img(clock,'Local time · UTC+3',100,'top'),'View local time');
const actionImg=(key,alt,width)=>img(key,alt,width,'top',true);
const cat=['Feed','Pet','Play'].map((s,i)=>
  link(host+'#pulse',actionImg('pulse-'+(i+1),['Pulse, the lab cat','Pulse’s heartbeat','Open Pulse'][i],80),"Open Pulse")+
  link(host+'?act='+s.toLowerCase()+'#pulse',actionImg(s.toLowerCase(),s+' Pulse',20),s+' Pulse')
).join('<br>');
const projects=link('https://github.com/SomeMedic/JDE',img('ide','JDE — Native IDE for macOS.',50),"JDE")+link('https://github.com/SomeMedic/nic-msi-expert-test',img('expert','Digital Expert — Search PDFs with citations.',50),"Digital Expert");
const yukon=link('https://github.com/SomeMedic/Yukon',img('yukon','Yukon — Web browser built with Rust, GPUI and Chromium.'),'Yukon')
const blocks = [lab,desk,cat,yukon,projects].map(row).join("\n\n")
const gallery = row(link(host+'themes/', 'Explore all 12 themes →'))
writeFileSync('../README.md', blocks+'\n\n'+gallery+'\n')
// The gallery uses the same markup, image versions, links and responsive sources.
writeFileSync('../docs/themes/profile.js','const profileMarkup = '+JSON.stringify(blocks)+'\n')
