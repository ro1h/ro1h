// Renders the SVGs in assets/. No dependencies: text is drawn as outlines from glyphs.json.
// node scripts/build.mjs             everything
// node scripts/build.mjs --activity  only the activity chart
import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname,OUT=D+'../assets/';
const G=JSON.parse(fs.readFileSync(D+'glyphs.json')),I=JSON.parse(fs.readFileSync(D+'icons.json')),LI=JSON.parse(fs.readFileSync(D+'line-icons.json'));
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(D+f).toString('base64')}`;
const T={
 dark:{ink:'#F5F7FB',dim:'#9AA3B5',ln:'#20252F',pn:'#0B0D12',pt:'#161A22',bl:'#3F7DFF',bg:'#05070C',lite:.62},
 light:{ink:'#0B0F18',dim:'#5A6375',ln:'#DDE2EB',pn:'#F6F7FA',pt:'#FFFFFF',bl:'#2563EB',bg:'#EDF2FF',lite:.42}};
const f=v=>+v.toFixed(2);
const width=(s,z,w=400,t=0)=>[...s].reduce((a,c)=>a+G[w][c][0]*z/1000+t,0)-t;
function text(s,x,y,z,fill,{w=400,t=0,a='start'}={}){
 if(a!='start')x-=width(s,z,w,t)*(a=='middle'?.5:1);
 let o='',cx=0;for(const c of s){const[adv,d]=G[w][c];if(d)o+=`<path transform="translate(${f(cx*1000/z)})" d="${d}"/>`;cx+=adv*z/1000+t}
 return `<g fill="${fill}" transform="translate(${f(x)} ${f(y)})scale(${z/1000} ${-z/1000})">${o}</g>`}
function wrap(s,z,max){const L=[''];for(const w of s.split(' ')){const n=(L.at(-1)+' '+w).trim();width(n,z)>max?L.push(w):L[L.length-1]=n}return L}
const icon=(n,x,y,z,fill)=>`<path fill="${fill}" transform="translate(${f(x)} ${f(y)})scale(${f(z/24)})" d="${I[n]}"/>`;
const svg=(w,h,title,body,css='')=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${css&&`<style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}.mv{display:none}}</style>`}${body}</svg>`;
const panel=(x,y,w,h,c,r=16)=>`<rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="${r-.5}" fill="${c.pn}" stroke="${c.ln}"/>`;
const alogo=(m,x,y,h)=>`<image href="${b64(`sources/asyqa-${m}.png`,'image/png')}" x="${x}" y="${y}" width="${f(h*1.25)}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const hlogo=(x,y,z)=>`<g transform="translate(${x} ${y})scale(${f(z/24)})"><rect width="24" height="24" rx="6" fill="#2F8CFF"/><path d="M12 5.5l6 3-6 3-6-3zM6 12l6 3 6-3M6 15.3l6 3 6-3" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></g>`;

function hero(m,mob){const c=T[m],W=mob?326:846,H=mob?430:400,rh=mob?250:350,rw=rh*551/589,rx=mob?(W-rw)/2+8:W-rw-44,ry=mob?22:24,gx=rx+rw*.45,gy=ry+rh*.5,z=mob?84:128;
 const img=n=>`<image href="${b64(`sources/r-${n}.webp`,'image/webp')}" x="${f(rx)}" y="${ry}" width="${f(rw)}" height="${rh}"`;
 return svg(W,H,'Rowan. Full-Stack Developer and Product Builder, the Netherlands',`<defs><radialGradient id="g"><stop stop-color="#1F5BFF" stop-opacity="${c.lite}"/><stop offset=".55" stop-color="#1F5BFF" stop-opacity="${c.lite*.28}"/><stop offset="1" stop-color="#1F5BFF" stop-opacity="0"/></radialGradient>
<radialGradient id="s"><stop stop-color="#000" stop-opacity="${m=='dark'?.75:.32}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><clipPath id="c"><rect width="${W}" height="${H}" rx="20"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="${c.bg}"/><circle class="glow" cx="${f(gx)}" cy="${f(gy)}" r="${mob?270:440}" fill="url(#g)"/>
<ellipse cx="${f(rx+rw*.48)}" cy="${ry+rh-4}" rx="${f(rw*.62)}" ry="${mob?16:22}" fill="url(#s)"/>
${img(1)}/>${img(2)} class="lit"/>
${text('Rowan',mob?18:36,mob?342:206,z,c.ink,{w:600,t:-.055*z})}${text('Full-Stack Developer',mob?22:44,mob?374:258,mob?17:24,c.ink,{w:500,t:-.2})}${text('& Product Builder',mob?22:44,mob?396:288,mob?17:24,c.ink,{w:500,t:-.2})}${mob?text('The Netherlands',W-20,396,14.5,c.dim,{a:'end'}):text('The Netherlands',44,322,17,c.dim)}
</g><rect x=".5" y=".5" width="${W-1}" height="${H-1}" rx="19.5" fill="none" stroke="${c.ln}"/>`,
 `.lit{opacity:0;animation:l 8s ease-in-out infinite}@keyframes l{50%{opacity:1}}.glow{animation:g 8s ease-in-out infinite}@keyframes g{0%,to{opacity:.7}50%{opacity:1}}`)}

const P={asyqa:['Asyqa','A customizable link-in-bio platform that feels like your own website.'],holoatlas:['HoloAtlas','Pokémon card tracking, scanning, market prices and portfolio management.']};
// Both cards are one image, so they can never wrap or misalign, whatever the column width.
const C={asyqa:['#0A1B52','#2F6BFF'],holoatlas:['#260F5C','#8B45F2']};
function card(k,mob,x,oy){const [n,d]=P[k],w=mob?326:415,p=mob?16:22,iw=w-2*p,ih=f(iw*433/854),L=wrap(d,16,w-2*p-6),top=82+L.length*23+10,h=f(top+ih+p);
 return [h,`<g transform="translate(${x} ${oy})"><defs><radialGradient id="${k}g" cx=".85" cy="1.02" r="1.05"><stop stop-color="${C[k][1]}"/><stop offset="1" stop-color="${C[k][0]}"/></radialGradient><clipPath id="${k}"><rect x="${p}" y="${top}" width="${iw}" height="${ih}" rx="10"/></clipPath></defs>
<rect width="${w}" height="${h}" rx="20" fill="url(#${k}g)"/>${k=='asyqa'?alogo('dark',p,25,26):hlogo(p+1,25,27)}${text(n,p+44,47,26,'#FFFFFF',{w:600,t:-.8})}
${L.map((l,i)=>text(l,p,82+i*23,16,'#DDE4FA')).join('')}
<image clip-path="url(#${k})" href="${b64(`sources/shot-${k}.jpg`,'image/jpeg')}" x="${p}" y="${top}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMin slice"/><rect x="${p+.5}" y="${top+.5}" width="${iw-1}" height="${f(ih-1)}" rx="9.5" fill="none" stroke="#fff" stroke-opacity=".22"/></g>`]}
function projects(m,mob){const[h1,a]=card('asyqa',mob,0,0),[h2,b]=card('holoatlas',mob,mob?0:431,mob?h1+14:0);
 return svg(mob?326:846,mob?f(h1+14+h2):Math.max(h1,h2),Object.values(P).map(p=>p.join('. ')).join(' '),a+b)}


function crm(m,mob){const c=T[m],W=mob?326:846,H=mob?98:74,s='One CRM for eighteen industries, with a customer portal and team chat.';
 const st='In development';const sw=width(st,14.5,500),sx=mob?22:W-22-sw,sy=mob?102:42;
 return svg(W,H,`Asyqa CRM. ${s} In development.`,panel(0,0,W,H,c,20)+alogo(m,20,mob?18:26,22)+text('Asyqa CRM',58,mob?35:33,16.5,c.ink,{w:600})
 +(mob?wrap(s,14.5,282).map((l,i)=>text(l,22,60+i*20,14.5,c.dim)).join(''):text(s,58,54,15,c.dim))
 +`<circle cx="${f(mob?W-22-sw-13:sx-14)}" cy="${mob?30:37}" r="4" fill="${c.bl}"/><circle cx="${f(mob?W-22-sw-13:sx-14)}" cy="${mob?30:37}" r="7.5" fill="${c.bl}" opacity=".2"/>`+text(st,W-22,mob?35:42,14.5,c.ink,{w:500,a:'end'}))}

const S={Languages:['TypeScript','JavaScript','Python','Lua','PHP'],Frontend:['React','Next.js','Tailwind CSS','Vite'],Backend:['Node.js','Fastify','Socket.io','Discord.js'],Databases:['MongoDB','MySQL','Supabase','PostgreSQL','Prisma','Redis'],'Infrastructure & tools':['Docker','Caddy','Netlify','Vercel','Git']};
function stack(m,mob){const c=T[m],L=Object.values(S).flat(),n=mob?4:8,g=mob?8:10,W=mob?326:846,w=(W-g*(n-1))/n,h=mob?80:96,H=Math.ceil(L.length/n)*(h+g)-g,z=mob?26:32;
 return svg(W,H,Object.entries(S).map(([k,v])=>`${k}: ${v.join(', ')}`).join('. ').replace('&','and'),`<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="${c.pt}"/><stop offset="1" stop-color="${c.pn}"/></linearGradient></defs>`+L.map((t,i)=>{const x=(i%n)*(w+g),y=(i/n|0)*(h+g);return `<rect x="${f(x+.5)}" y="${y+.5}" width="${f(w-1)}" height="${h-1}" rx="${mob?13:15}" fill="url(#k)" stroke="${c.ln}"/>`+icon(t,x+w/2-z/2,y+(mob?15:19),z,c.ink)+text(t.replace(' CSS','').replace(mob?'PostgreSQL':'\0','Postgres'),x+w/2,y+h-(mob?14:17),mob?12.5:14,c.dim,{w:500,a:'middle'})}).join(''))}

const nf=v=>v.toLocaleString('en-US');
// days: {date: count} for the last year; total: GitHub's own yearly total, the number shown on the profile.
function activity(m,mob,days,end,total){const c=T[m],W=mob?326:846,H=mob?330:300,N=26,p=mob?20:28;
 const day=i=>new Date(+end-i*864e5),get=d=>days[d.toISOString().slice(0,10)]||0;
 const off=6-end.getUTCDay(),wk=[...Array(N)].map((_,w)=>{const s=(N-1-w)*7-off;return{d:day(s+6),v:[0,1,2,3,4,5,6].reduce((a,k)=>a+(s+k<0?0:get(day(s+k))),0)}});
 const last=[...Array(60)].reduce((a,_,i)=>a+get(day(i)),0),act=Object.values(days).filter(Boolean).length,mx=Math.max(1,...wk.map(w=>w.v));
 const st=[[nf(total),'contributions','in the last year'],[nf(last),'contributions','in the last 60 days'],[nf(act),'active days','in the last year']];
 const x0=p,x1=W-p,y0=H-42,bh=mob?120:118,sw=(x1-x0)/N,bw=sw*(mob?.7:.74);let pm=-1,o='';
 if(!mob)st.forEach(([a,b,d],i)=>{const x=p+i*284;if(i)o+=`<path d="M${x-24.5} 28V102" stroke="${c.ln}"/>`;o+=text(a,x-2,72,52,c.ink,{w:600,t:-2.2})+text(b,x,97,15.5,c.ink,{w:500})+text(d,x+width(b,15.5,500)+5,97,15.5,c.dim)});
 else o+=text(st[0][0],p-2,60,50,c.ink,{w:600,t:-2.2})+text('contributions',p,84,15.5,c.ink,{w:500})+text('in the last year',p+width('contributions ',15.5,500),84,15.5,c.dim)+text(`${st[1][0]} in 60 days, ${st[2][0]} active days`,p,107,15,c.dim);
 wk.forEach((w,i)=>{const h=w.v?Math.max(8,bh*w.v/mx):6,x=x0+i*sw,mo=w.d.getUTCMonth();o+=`<rect x="${f(x)}" y="${f(y0-h)}" width="${f(bw)}" height="${f(h)}" rx="${Math.min(mob?3:6,h/2)}" fill="${w.v?'url(#b)':c.ln}"/>`;
  if(mo!=pm){if((pm>=0||w.d.getUTCDate()<=14)&&i<N-1)o+=text(w.d.toLocaleString('en',{month:'short',timeZone:'UTC'}),x,y0+24,13.5,c.dim);pm=mo}});
 return svg(W,H,st.map(q=>q.join(' ')).join(', '),`<defs><linearGradient id="b" gradientUnits="userSpaceOnUse" x2="0" y1="${y0-bh}" y2="${y0}"><stop stop-color="${m=='dark'?'#7FAEFF':'#1D4ED8'}"/><stop offset="1" stop-color="${m=='dark'?'#1F5BFF':'#4C86FF'}"/></linearGradient></defs>`+panel(0,0,W,H,c,20)+o)}

const line=(n,x,y,z,col)=>`<g transform="translate(${x} ${y})scale(${f(z/24)})" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${LI[n]}</g>`;
const SV=[['saas','SaaS and web apps','Accounts, 2FA, roles, billing and realtime chat, from database to interface.'],['web','Websites','Business and community sites with an admin panel you can run yourself.'],['bot','Discord bots','Moderation, tickets, staff applications, radio and live dashboards.'],['game','FiveM scripts','Lua and TypeScript systems and interfaces for GTA roleplay servers.'],['auto','AI and automation','Assistants, skills and scripts that take over repetitive work.'],['app','Tools and desktop apps','Stream overlays, command-line tools and Windows software.']];
function services(m,mob){const c=T[m],n=mob?1:3,g=mob?10:14,W=mob?326:846,w=(W-g*(n-1))/n,h=mob?116:178,H=6/n*(h+g)-g;
 return svg(W,H,SV.map(s=>`${s[1]}: ${s[2]}`).join(' '),SV.map(([ic,t,d],i)=>{const x=f((i%n)*(w+g)),y=(i/n|0)*(h+g),L=wrap(d,15,mob?W-86:w-44);
  return `<g transform="translate(${x} ${y})">${panel(0,0,w,h,c,18)}`+(mob?line(ic,20,22,26,c.bl)+text(t,64,41,18,c.ink,{w:600,t:-.3})+L.map((l,j)=>text(l,64,64+j*20,15,c.dim)).join(''):line(ic,22,22,28,c.bl)+text(t,22,82,18,c.ink,{w:600,t:-.3})+L.map((l,j)=>text(l,22,108+j*21,15,c.dim)).join(''))+'</g>'}).join(''))}

const RP={lumivo:['play','Lumivo','Real-time video upscaling, AI frame generation and HDR on your GPU. A Windows app in alpha, built on an earlier GPL project.','C++, QML, HLSL'],repodoctor:['shield','RepoDoctor','Finds API keys, tokens and passwords before they reach GitHub. Seventeen detectors, and nothing leaves your machine.','TypeScript, Node.js'],vault:['vault','ROWN VAULT','Free AI tools, prompts and templates you can download and use right away, with steps for each one.','Python, React, Claude']};
function repo(k,m,mob){const c=T[m],[ic,t,d,tech]=RP[k],W=mob?326:846,L=wrap(d,15,mob?W-40:560),h=mob?72+L.length*21+34:104;
 return svg(W,h,`${t}. ${d} ${tech}.`,panel(0,0,W,h,c,18)+(mob?line(ic,20,20,26,c.bl)+text(t,58,40,19,c.ink,{w:600,t:-.4})+L.map((l,i)=>text(l,20,72+i*21,15,c.dim)).join('')+text(tech,20,h-20,14,c.ink,{w:500})
  :line(ic,24,36,32,c.bl)+text(t,80,37,19,c.ink,{w:600,t:-.4})+L.map((l,i)=>text(l,80,62+i*21,15,c.dim)).join('')+text(tech,W-54,58,14.5,c.ink,{w:500,a:'end'}))
  +`<path transform="translate(${W-42} ${mob?24:44})" d="M4 13L13 4M6 4h7v7" fill="none" stroke="${c.dim}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`)}

function btn(n,ic,k,m,mob){const c=T[m],w=mob?158:415,x=k*(mob?5:7),W=mob?163:422,h=54,H=h,tw=width(n,16,500),s=x+(w-tw-32)/2;
 return svg(W,H,n,(k?panel(x,0,w,h,c,16):`<rect width="${w}" height="${h}" rx="16" fill="#2563EB"/>`)+icon(ic,s,h/2-11,22,k?c.ink:'#fff')+text(n,s+32,h/2+5.6,16,k?c.ink:'#fff',{w:500}))}

fs.mkdirSync(OUT,{recursive:true});
const A=JSON.parse(fs.readFileSync(D+'activity.json')),end=new Date(A.end+'T00:00:00Z'),only=process.argv.includes('--activity');
for(const m of['dark','light'])for(const mob of[0,1]){const w=(n,s)=>fs.writeFileSync(`${OUT}${n}-${m}${mob?'-mobile':''}.svg`,s.replace(/\n/g,''));
 w('activity',activity(m,mob,A.days,end,A.total));if(only)continue;
 w('services',services(m,mob));for(const k in RP)w(k,repo(k,m,mob));
 w('hero',hero(m,mob));w('projects',projects(m,mob));w('crm',crm(m,mob));w('stack',stack(m,mob));
 w('discord',btn(mob?'Discord':'Message me on Discord','Discord',0,m,mob));w('repos',btn(mob?'Repositories':'Browse my repositories','GitHub',1,m,mob))}
