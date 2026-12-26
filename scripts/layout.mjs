import {writeFileSync} from "node:fs";
const host="https://somemedic.github.io/SomeMedic/";
const clock='https://somemedic-pulse-clock.vercel.app/time.svg';
const art=(src)=>src.startsWith('https://')?src:`docs/art/${src}.svg`;
const img=(src,alt,width=100,align="middle")=>`<img src="${art(src)}" width="${width}%" align="${align}" alt="${alt}">`;
const link=(a,b,t)=>`<a href="${a}"${t?' title="'+t+'"':''}>${b}</a>`;
const row=(v)=>`<p align="center">${v}</p>`;
const lab=link(host,img('lab','Maxim Gurevich · SomeMedic · CTO at MedVoice &amp; Assist Group · Rust, TypeScript, Python'),'Open the lab');
const compact=`<picture><source media="(prefers-reduced-motion: reduce)" srcset="${art('desk-still')}"><source media="(max-width: 660px)" srcset="${art('desk-small')}">${img('desk','JDE · profile.json, projects.md, stack.toml and pulse.svg · A rotating Earth at night')}</picture>`;
const desk=link(host+'#desk',compact,"Explore the files in JDE")+'<br>'+link(host+'#earth',img(clock,'Local time · UTC+3',100,'top'),'View local time');
const actionImg=(key,alt,width)=>
  `<picture><source media="(max-width: 660px)" srcset="${art(key+'-small')}">${img(key,alt,width,'top')}</picture>`;
const cat=['Feed','Pet','Play'].map((s,i)=>
  link(host+'#pulse',actionImg('pulse-'+(i+1),['Pulse, the lab cat','Watching the build','Open Pulse'][i],80),"Open Pulse")+
  link(host+'?act='+s.toLowerCase()+'#pulse',actionImg(s.toLowerCase(),s+' Pulse',20),s+' Pulse')
).join('<br>');
const projects=link('https://github.com/SomeMedic/JDE',img('ide','JDE — Native IDE for macOS.',50),"JDE")+link('https://github.com/SomeMedic/nic-msi-expert-test',img('expert','Digital Expert — Search PDFs with citations.',50),"Digital Expert");
const md=[lab,desk,cat,projects].map(row).join("\n\n")+'\n';
writeFileSync('../README.md',md);
