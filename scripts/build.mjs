// Renders the SVGs in assets/. No dependencies: text is drawn as outlines from glyphs.json.
// node scripts/build.mjs             everything
// node scripts/build.mjs --activity  only the activity chart
import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname,OUT=D+'../assets/';
const G=JSON.parse(fs.readFileSync(D+'glyphs.json')),I=JSON.parse(fs.readFileSync(D+'icons.json'));
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(D+f).toString('base64')}`;
const T={
 dark:{ink:'#F2F6FF',dim:'#93A3C4',ln:'#1C2947',pn:'#0A1122',bl:'#4D8BFF',h0:'#04070F',h1:'#081229',grid:.3,hot:'#A9C8FF',glow:.34},
 light:{ink:'#0B1530',dim:'#52607D',ln:'#D0DBEE',pn:'#F5F8FE',bl:'#1F66F0',h0:'#FFFFFF',h1:'#E6EEFF',grid:.26,hot:'#1F66F0',glow:.2}};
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

function hero(m,mob){const c=T[m],W=mob?326:846,H=mob?316:330,cx=W/2,hy=mob?222:232,R=mob?178:226,cy=mob?212:252,z=mob?70:92;
 let g='';const n=mob?9:16,sp=mob?62:88;
 for(let i=-n;i<=n;i++)g+=`M${f(cx+i*sp*.12)} ${hy}L${f(cx+i*sp)} ${H}`;
 for(let i=0;i<8;i++)g+=`M0 ${f(hy+(H-hy)*Math.pow(i/8,1.9)+.5)}H${W}`;
 const by=mob?128:142,nw=width('Rowan',z,600,-.05*z),dot=z*.085;const x0=cx-(nw+dot*2+z*.05)/2;
 const arc=(a,b)=>{const p=t=>[f(cx+R*Math.cos(t)),f(cy+R*Math.sin(t))];return`M${p(a)}A${R} ${R} 0 0 1 ${p(b)}`};
 const rad=d=>d*Math.PI/180;
 return svg(W,H,'Rowan. Full-Stack Developer and Product Builder, the Netherlands',`<defs>
<linearGradient id="b" x2="0" y2="1"><stop stop-color="${c.h0}"/><stop offset="1" stop-color="${c.h1}"/></linearGradient>
<radialGradient id="g"><stop stop-color="${c.bl}" stop-opacity="${c.glow}"/><stop offset="1" stop-color="${c.bl}" stop-opacity="0"/></radialGradient>
<radialGradient id="s"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="f" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff"/></linearGradient>
<linearGradient id="h"><stop stop-color="${c.bl}" stop-opacity="0"/><stop offset=".5" stop-color="${c.bl}"/><stop offset="1" stop-color="${c.bl}" stop-opacity="0"/></linearGradient>
<linearGradient id="k" gradientUnits="userSpaceOnUse" x2="0" y1="${cy-R}" y2="${hy}"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>
<mask id="m"><rect y="${hy}" width="${W}" height="${H-hy}" fill="url(#f)"/></mask>
<mask id="l"><ellipse cy="${hy+(H-hy)*.55}" rx="${mob?110:190}" ry="${mob?80:90}" fill="url(#s)"><animate attributeName="cx" values="${-200};${W+200}" dur="11s" repeatCount="indefinite"/></ellipse></mask>
<mask id="r"><rect width="${W}" height="${hy}" fill="url(#k)"/></mask><clipPath id="c"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="url(#b)"/>
<ellipse class="glow" cx="${cx}" cy="${by-z*.3}" rx="${mob?190:330}" ry="${mob?120:150}" fill="url(#g)"/>
<g mask="url(#r)" fill="none"><circle cx="${cx}" cy="${cy}" r="${R}" stroke="${c.bl}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="1 9" stroke-linecap="round"/></g>
<path d="${arc(rad(-90),rad(-54))}" fill="none" stroke="${c.bl}" stroke-width="2" stroke-linecap="round"/><circle cx="${f(cx+R*Math.cos(rad(-54)))}" cy="${f(cy+R*Math.sin(rad(-54)))}" r="4.5" fill="${c.bl}"/>
<g mask="url(#m)" fill="none"><path d="${g}" stroke="${c.bl}" stroke-opacity="${c.grid}"/><g class="mv" mask="url(#l)"><path d="${g}" stroke="${c.hot}" stroke-width="1.6"/></g></g>
<rect y="${hy}" width="${W}" height="1.2" fill="url(#h)"/>
${text('Rowan',x0,by,z,c.ink,{w:600,t:-.05*z})}<circle cx="${f(x0+nw+z*.05+dot)}" cy="${f(by-dot)}" r="${f(dot)}" fill="${c.bl}"/>
${text('Full-Stack Developer & Product Builder',cx,by+(mob?36:42),mob?15.5:21,c.ink,{w:500,a:'middle'})}${text('The Netherlands',cx,by+(mob?60:69),mob?14.5:16,c.dim,{a:'middle'})}
</g><rect x=".5" y=".5" width="${W-1}" height="${H-1}" rx="15.5" fill="none" stroke="${c.ln}"/>`,
 `.glow{animation:g 9s ease-in-out infinite}@keyframes g{50%{opacity:.6}}`)}

const P={asyqa:['Asyqa','A customizable link-in-bio platform that feels like your own website.'],holoatlas:['HoloAtlas','Pokémon card tracking, scanning, market prices and portfolio management.']};
// One image for both cards, so they can never wrap or misalign, whatever the column width.
function card(k,m,mob,x,oy){const c=T[m],[n,d]=P[k],w=mob?326:415,z=15.5;
 const L=wrap(d,z,w-44),ih=f(w*433/854),top=70+L.length*22+12,h=f(top+ih);
 return [h,`<g transform="translate(0 ${oy})"><defs><clipPath id="${k}"><rect x="${x}" width="${w}" height="${h}" rx="16"/></clipPath></defs>${panel(x,0,w,h,c)}
${k=='asyqa'?alogo(m,x+20,23,22):hlogo(x+22,22,24)}${text(n,x+58,41,21,c.ink,{w:600,t:-.4})}
${L.map((l,i)=>text(l,x+22,72+i*22,z,c.dim)).join('')}
<g clip-path="url(#${k})"><image href="${b64(`sources/shot-${k}.jpg`,'image/jpeg')}" x="${x}" y="${top}" width="${w}" height="${ih}" preserveAspectRatio="xMidYMin slice"/></g><path d="M${x} ${top}h${w}" stroke="${m=='dark'?'#26365E':c.ln}"/><rect x="${x+.5}" y=".5" width="${w-1}" height="${h-1}" rx="15.5" fill="none" stroke="${m=='dark'?'#26365E':c.ln}"/></g>`]}
function projects(m,mob){const[h1,a]=card('asyqa',m,mob,0,0),[h2,b]=card('holoatlas',m,mob,mob?0:431,mob?h1+14:0);
 return svg(mob?326:846,mob?f(h1+14+h2):Math.max(h1,h2),Object.values(P).map(p=>p.join('. ')).join(' '),a+b)}


function crm(m,mob){const c=T[m],W=mob?326:846,H=mob?98:74,s='One CRM for eighteen industries, with a customer portal and team chat.';
 const st='In development';const sw=width(st,14.5,500),sx=mob?22:W-22-sw,sy=mob?102:42;
 return svg(W,H,`Asyqa CRM. ${s} In development.`,panel(0,0,W,H,c)+alogo(m,20,mob?18:26,22)+text('Asyqa CRM',58,mob?35:33,16.5,c.ink,{w:600})
 +(mob?wrap(s,14.5,282).map((l,i)=>text(l,22,60+i*20,14.5,c.dim)).join(''):text(s,58,54,15,c.dim))
 +`<circle cx="${f(mob?W-22-sw-13:sx-14)}" cy="${mob?30:37}" r="4" fill="${c.bl}"/><circle cx="${f(mob?W-22-sw-13:sx-14)}" cy="${mob?30:37}" r="7.5" fill="${c.bl}" opacity=".2"/>`+text(st,W-22,mob?35:42,14.5,c.ink,{w:500,a:'end'}))}

const S={Languages:['TypeScript','JavaScript','Python','Lua','PHP'],Frontend:['React','Next.js','Tailwind CSS','Vite'],Backend:['Node.js','Fastify','Socket.io','Discord.js'],Databases:['MongoDB','MySQL','Supabase','PostgreSQL','Prisma','Redis'],'Infrastructure & tools':['Docker','Caddy','Netlify','Vercel','Git']};
function stack(m,mob){const c=T[m];let o='',W,H;
 if(!mob){W=846;const rh=48,V=Object.values(S),cw=[0,1,2,3,4,5].map(i=>Math.max(...V.map(v=>v[i]?26+width(v[i],15,500):0))),gap=(824-178-cw.reduce((a,b)=>a+b))/5,cx=cw.map((_,i)=>178+cw.slice(0,i).reduce((a,b)=>a+b,0)+gap*i);H=rh*5+8;Object.entries(S).forEach(([k,v],r)=>{const y=4+r*rh;if(r)o+=`<path d="M22 ${y+.5}H824" stroke="${c.ln}"/>`;o+=text(k,22,y+29.5,14.5,c.dim);v.forEach((n,i)=>{const x=cx[i];o+=icon(n,x,y+15,18,c.ink)+text(n,x+26,y+29.5,15,c.ink,{w:500})})})}
 else{W=326;let y=0;Object.entries(S).forEach(([k,v],r)=>{if(r)o+=`<path d="M22 ${y+.5}H304" stroke="${c.ln}"/>`;y+=30;o+=text(k,22,y,14.5,c.dim);y+=12;v.forEach((n,i)=>{const x=22+(i%2)*146,yy=y+(i>>1)*34;o+=icon(n,x,yy+6,20,c.ink)+text(n,x+30,yy+21.5,16,c.ink,{w:500})});y+=Math.ceil(v.length/2)*34+12});H=y}
 return svg(W,H,Object.entries(S).map(([k,v])=>`${k}: ${v.join(', ')}`).join('. ').replace('&','and'),panel(0,0,W,H,c)+o)}

function activity(m,mob,days,end,noun){const c=T[m],N=120,W=mob?326:846,H=mob?208:158;
 const ds=[...Array(N)].map((_,i)=>new Date(+end-(N-1-i)*864e5)),v=ds.map(d=>days[d.toISOString().slice(0,10)]||0);let s=0;const cu=v.map(a=>s+=a),tot=s||1;
 const x0=mob?22:264,x1=W-26,y0=mob?168:116,y1=mob?92:26,X=i=>f(x0+(x1-x0)*i/(N-1)),Y=a=>f(y0-(y0-y1)*a/tot);
 let d=`M${X(0)} ${Y(cu[0])}`;for(let i=1;i<N;i++)d+=v[i]?`H${X(i-1)}L${X(i)} ${Y(cu[i])}`:'';d+=`H${X(N-1)}`;
 const mon=ds.map((q,i)=>q.getUTCDate()==1?[i,q.toLocaleString('en',{month:'short',timeZone:'UTC'})]:0).filter(Boolean);
 const q=v.filter(Boolean).length;
 return svg(W,H,`${s} ${noun} in the last ${N} days, on ${q} active days`,`<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="${c.bl}" stop-opacity=".28"/><stop offset="1" stop-color="${c.bl}" stop-opacity="0"/></linearGradient></defs>${panel(0,0,W,H,c)}
${text(String(s),mob?20:20,mob?54:66,mob?42:50,c.ink,{w:600,t:-2})}${mob?text(noun,32+width(String(s),42,600,-2),36,14.5,c.ink,{w:500})+text(`in the last ${N} days`,32+width(String(s),42,600,-2),55,14.5,c.dim):text(noun,22,96,15,c.ink,{w:500})+text(`in the last ${N} days`,22,117,15,c.dim)}
${v.map((a,i)=>a?`<path d="M${X(i)} ${y0}V${Y(cu[i])}" stroke="${c.bl}" stroke-opacity=".3"/>`:'').join('')}
<path d="${d}V${y0}H${X(0)}Z" fill="url(#a)"/><path d="M${x0} ${y0+.5}H${x1}" stroke="${c.ln}"/><path d="${d}" fill="none" stroke="${c.bl}" stroke-width="2" stroke-linejoin="round"/><circle cx="${X(N-1)}" cy="${Y(tot)}" r="4" fill="${c.bl}"/>
${mon.map(([i,l])=>`<path d="M${X(i)} ${y0}v5" stroke="${c.dim}"/>`+text(l,X(i),y0+21,13,c.dim,{a:'middle'})).join('')}`)}

function btn(n,ic,k,m,mob){const c=T[m],w=mob?158:415,x=k*(mob?5:7),W=mob?163:422,h=54,H=h,tw=width(n,16,500),s=x+(w-tw-32)/2;
 return svg(W,H,n,panel(x,0,w,h,c,14)+icon(ic,s,h/2-11,22,c.ink)+text(n,s+32,h/2+5.6,16,c.ink,{w:500}))}

fs.mkdirSync(OUT,{recursive:true});
const A=JSON.parse(fs.readFileSync(D+'activity.json')),end=new Date(A.end+'T00:00:00Z'),only=process.argv.includes('--activity');
for(const m of['dark','light'])for(const mob of[0,1]){const w=(n,s)=>fs.writeFileSync(`${OUT}${n}-${m}${mob?'-mobile':''}.svg`,s.replace(/\n/g,''));
 w('activity',activity(m,mob,A.days,end,A.noun));if(only)continue;
 w('hero',hero(m,mob));w('projects',projects(m,mob));w('crm',crm(m,mob));w('stack',stack(m,mob));
 w('discord',btn(mob?'Discord':'Message me on Discord','Discord',0,m,mob));w('repos',btn(mob?'Repositories':'Browse my repositories','GitHub',1,m,mob))}
