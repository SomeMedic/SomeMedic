import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
// Embedded SVG media queries don't always follow the parent document.
// Also expose an explicit still for <picture> and CSS background sources.
export const still = data=>data.replaceAll('@media(prefers-reduced-motion:reduce)', '@media all')
export function writer(folder) {
  mkdirSync(folder+'still',{recursive:true})
  return function out(name,data) {
    writeFileSync(folder+name,data)
    if(!name.startsWith('desk') && !name.includes('/') && name.endsWith('.svg'))writeFileSync(folder+'still/'+name,still(data))
  }
}
export const b64 = (file)=>readFileSync(file).toString('base64');
export const tile = (name)=>'data:image/png;base64,'+b64('tiles/'+name+'.png');
export const pic = (name,x,y,w,h,attr='')=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${attr} xlink:href="${tile(name)}"/>`;
export const use = (id,attr='')=>`<use xlink:href="#${id}" ${attr}/>`;
export const box = (x,y,w,h,r,fill,style='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${style}/>`;
export const clip = (id,x,y,w,h,r=0)=>`<clipPath id="${id}">${box(x,y,w,h,r,'white')}</clipPath>`;
export const text = (x,y,s,size,color='#f6f7fa',style='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${style}>${s}</text>`;
export const dot = (x,y,r,color,style='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${style}/>`;
export const seq = (n,f)=>Array.from({length:n},(_,i)=>f(i)).join('\n');
export const kw = (a)=>`class="${a}"`;
export const motion = a=>`style="animation:${a} infinite"`;
export const fit = (w,h)=>`width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"`;
export function svg(title,view,content,css="",defs=""){
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" ${view}>
<title>${title}</title>
<style>
svg {font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
.mono {font-family:"SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace}
${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.motion{display:none}}
</style>
${content}
<defs>
${defs}
</defs>
</svg>\n`;
}
export const titlebar = (w,title,offset=0,h=30,size=13)=>`<g transform="translate(${offset} 0)">
${box(0,0,w,h,0,'#1c2029')}
${pic('dots',8,(h-20)/2,55,20)}
${text(w/2,h/2+size*.35,title,size,'#f0f2fb','class="mono" text-anchor="middle" font-weight="500"')}
</g>`;
export const frame = (w,h=277,x=0)=>box(x+.55,.55,w-1.1,h-1.1,11.6,'none','stroke="#484f5b" stroke-width="1.1"');
export const flares=`
<radialGradient id="lamp"><stop stop-color="#ffebae" stop-opacity=".85"/><stop offset=".24" stop-color="#ffb34a" stop-opacity=".48"/><stop offset="1" stop-color="#f17b29" stop-opacity="0"/></radialGradient>
<radialGradient id="mint"><stop stop-color="#83ffdb" stop-opacity=".85"/><stop offset=".3" stop-color="#38f8be" stop-opacity=".46"/><stop offset="1" stop-color="#29ffd8" stop-opacity="0"/></radialGradient>
<radialGradient id="moon"><stop stop-color="#b2eeff" stop-opacity=".66"/><stop offset="1" stop-color="#468dff" stop-opacity="0"/></radialGradient>
<filter id="bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.7"/></filter>`;
export const rhythms=`
@keyframes glow {0%,100%{opacity:.12}37%,65%{opacity:.37}55%{opacity:.29}}
@keyframes flutter {0%,42%,46%,100%{opacity:.72}43%{opacity:.23}45%{opacity:.51}76%{opacity:.96}}
@keyframes shine {0%,100%{opacity:.16}50%{opacity:.94}}
@keyframes blink {0%,32%,36%,72%,76%,80%,100%{opacity:0}33%,35%,73%,75%,78%,79%{opacity:1}}
@keyframes pop {0%,47%,100%{opacity:0}48%,55%{opacity:.74}64%{opacity:.08}}
@keyframes write {0%,8%,100%{transform:scaleX(0)}55%,95%{transform:scaleX(1)}}
@keyframes cursor{0%,49.9%{opacity:1}50%,100%{opacity:0}}
@keyframes steam {0%{opacity:0;transform:translate(0,4px)}25%{opacity:.68;transform:translate(-3px,-4px)}58%{opacity:.45;transform:translate(2px,-13px)}84%{opacity:.18;transform:translate(-2px,-22px)}100%{transform:translate(-1px,-27px);opacity:0}}
@keyframes pulse{0%,10%,30%,55%,100%{opacity:.12}15%,39%{opacity:.72}}
@keyframes swipe{0%,9%{stroke-dashoffset:72;opacity:0}14%,78%{opacity:1}93%,100%{stroke-dashoffset:-410;opacity:0}}
@keyframes snowfall{0%{opacity:0;transform:translate(-6px,0)}10%,79%{opacity:1}37%{transform:translate(5px,44px)}70%{transform:translate(-2px,84px)}100%{transform:translate(9px,120px);opacity:0}}
@keyframes bubble{0%,100%{opacity:0;transform:translate(0,7px)}20%{opacity:1}50%{transform:translate(2px,-13px)}90%,99%{opacity:.2;transform:translate(-1px,-36px)}}
@keyframes drift{0%,45%,100%{transform:translate(0)}18%{transform:translate(2px,1px)}72%{transform:translate(-1px,0)}}
@keyframes twitch{0%,18%,52%,85%,100%{transform:translate(0)}24%,77%{transform:translate(-3px,1px)}35%,61%{transform:translate(2px,-1px)}}
.caret{animation:cursor 1.1s step-end infinite}
.blink{opacity:0;animation:blink 7s steps(2) infinite}
`;
export const steam = (x,y)=>`<g transform="translate(${x} ${y})">${seq(9,i=>box((i*13%7)-3,-i%3,1+(i%2),2,0,'#ffeac6',`class="motion" opacity="0" ${motion('steam 3.8s steps(23) -'+(i*.42)+'s')}`))}</g>`;
export const monitor=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
${box(0,0,99,59,2,'#13192b','opacity=".82"')}
${seq(8,i=>`<g transform="translate(5 ${3+i*6.83})">
${box(0,0,1.7,2,0,'#84b8e2')}
<g style="animation:write 11s steps(12) ${-3-i*.57}s infinite;transform-origin:7px 0">
${[["#79d6dd","#8bf5c2"],["#60d9ca","#77aeed"],["#ef9675","#7dd5a9"],["#81b5e7","#c697e9"],["#f07484","#5de1af"],["#7dbddb"],["#eda965","#80d1f0"],["#62dfcf","#f79278"]][i].map((c,k)=>box(8+[0,7,7,14,14,7,7,0][i]+k*(14+i*11%16),0,k?9+(i*9%20):11+i*11%16,2,0,c)).join('')}
</g></g>`)}
${box(19,50,2.2,4,0,'#a4ffdf','class="caret"')}</g>`;
export const wave=(path,color='#88ffcb',scale=1)=>`<g fill="none" stroke-linecap="square" stroke-linejoin="round" stroke="${color}" stroke-width="${1.9*scale}">
<path d="${path}" opacity=".4" filter="url(#bloom)"/>
<path d="${path}" opacity=".8"/>
<path d="${path}" class="motion" stroke="#e0ffee" stroke-width="${2.3*scale}" stroke-dasharray="50 440" style="animation:swipe 2.72s linear infinite"/>
</g>`;
