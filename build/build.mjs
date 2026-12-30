// Writes one page for every address (Home, the menu, each group and each item), plus sitemap.xml and robots.txt.
// Run "node build/build.mjs" after any change to menu.js, app.js, app.css or build/page.html. The design lives in those files; this only adds what search engines and shared links need.
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const DIR=join(dirname(fileURLToPath(import.meta.url)),'..'),f=p=>join(DIR,p);
const KR=new Function(read(f('menu.js'),'utf8')+';return KR')(),{SHOP,MENU,ITEMS,CONTAINS,NAME,AT,SITE,rs,to,has,sizeAt,titleOf,listHTML,itemHTML,tabsHTML,slideHTML}=KR;
const page=read(f('build/page.html'),'utf8'),U=SHOP.site,abs=h=>U+AT[h],esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),ver=p=>p+'?v='+createHash('sha1').update(read(f(p))).digest('hex').slice(0,8);
const kind=l=>l.every(x=>!x.egg)?'Eggless':l.every(x=>x.egg)?'Contains egg':'',HOW=l=>(kind(l)?kind(l)+', made':'Made')+' fresh in Kondapur, Hyderabad. Order on WhatsApp.'; // never "eggless" for something with egg

// ---------- the line under the title in Google: always the real sizes and prices ----------
const sizes=x=>x.cat.id==='brownies'&&x.p[1]?`Pack of 4, 6 or 9 from ${rs(x.p[0])}, cakey or fudgy.`:x.p[1]?x.packs.map((k,i)=>`${k.replace(/ jar$/,'')} ${rs(x.p[i])}`).join(', ')+'.':`${x.packs[0]}, ${x.fudgy?'from ':''}${rs(x.p[0])}.`;
const short=(l,...t)=>{const k=kind(l)&&kind(l)+'. ';let s=[...t,HOW(l)].join(' ');if(s.length>158)s=[...t,k+'Order on WhatsApp in Hyderabad.'].join(' ');if(s.length>158)s=[t[0].split('. ')[0].replace(/\.$/,'')+'.',...t.slice(1),k+'Order on WhatsApp.'].join(' ');return s};
const low=Math.min(...Object.values(ITEMS).flatMap(x=>x.p)),high=Math.max(...Object.values(ITEMS).flatMap(x=>x.p));
const ABOUT={home:`Eggless brownies, cheesecakes, muffins and plum cake, and tiramisu with or without egg. Fresh from Kondapur, Hyderabad. Free delivery within ${SHOP.freeKm} km.`,
 menu:`The full menu with prices: eggless brownies, cheesecake jars, muffins and plum cake, and tiramisu with or without egg. From ${rs(low)}. Order on WhatsApp.`};
const list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];
const FLAVOURS={brownies:'Chocolate, Nutella, Biscoff, hazelnut, walnut and more, cakey or fudgy, in packs of 4, 6 or 9','brownie-tubs':'Fudgy brownie tubs of about 350–400 g in Nutella, Biscoff, double chocolate, KitKat and Kinder Bueno',cheesecakes:'Cheesecake jars in classic, Biscoff, blueberry, strawberry, Nutella and triple chocolate, 200 ml or 350 ml',tiramisu:'Coffee-soaked tiramisu dusted with cocoa, eggless or with egg, 200 g or 300 g',muffins:'Vanilla, choco chip, double chocolate, banana walnut and apple crumble muffins in packs of 3 or 6','plum-cake':'Plum cake loaded with soaked dried fruit and roasted nuts, alcohol-free or traditional'};
const SAY={'item-plum-traditional':x=>`Spiced plum cake with soaked dried fruit and roasted nuts. Not alcohol-free. ${sizes(x)} Eggless. Order on WhatsApp in Hyderabad.`,'item-tiramisu-egg':x=>`Coffee-soaked tiramisu with eggless cream, dusted with cocoa. Contains egg, but not in the cream. ${sizes(x)} Order on WhatsApp in Hyderabad.`};
const about=h=>{const x=ITEMS[h.slice(5)];if(SAY[h])return SAY[h](x);if(h.startsWith('item-'))return short([x],x.about,sizes(x));if(ABOUT[h])return ABOUT[h];const c=MENU.find(c=>c.id===h);if(!c.items[1])return about('item-'+c.items[0].id);return short(c.items,(FLAVOURS[h]||list(c.items.map(x=>x.name)))+'.',`From ${rs(Math.min(...c.items.flatMap(x=>x.p)))}.`)};

// ---------- labels for search engines: only facts that are also on the page ----------
const shopNode={'@type':'Bakery','@id':U+'#bakery',name:NAME,alternateName:['Krémilio','Kremilio','Kremilio by Kajal'],url:U,logo:U+'img/icon.png',image:[U+'share/home.jpg'],description:ABOUT.home,telephone:'+'+SHOP.phone,priceRange:`${rs(low)} to ${rs(high)}`,currenciesAccepted:'INR',servesCuisine:'Bakes and desserts',hasMenu:abs('menu'),
 address:{'@type':'PostalAddress',addressLocality:`${SHOP.place}, Hyderabad`,addressRegion:'Telangana',addressCountry:'IN'},areaServed:{'@type':'City',name:'Hyderabad'},sameAs:['https://www.instagram.com/kremiliobykajal/']};
const trail=(...p)=>({'@type':'BreadcrumbList',itemListElement:p.map(([name,h],i)=>({'@type':'ListItem',position:i+1,name,item:abs(h)}))});
const imageOf=(x,i=0)=>x.sets&&i?[`${U}share/${x.at}-${x.sets[i]}-square.jpg`]:[`${U}share/${x.at}-square.jpg`,`${U}share/${x.at}.jpg`];
const product=x=>{const h='item-'+x.id,url=abs(h),image=imageOf(x),brand={'@type':'Brand',name:NAME},seller={'@type':'Bakery','@id':U+'#bakery',name:NAME,url:U,telephone:'+'+SHOP.phone};
 const extra=[...(x.egg?[]:[{'@type':'PropertyValue',name:'Eggless',value:'Yes'}]),{'@type':'PropertyValue',name:'Contains',value:list([...(x.egg?['Egg']:[]),...Object.values(CONTAINS)])}];
 const one=(i,more)=>({'@type':'Product',...more,sku:`${x.id}-${i+1}`,size:x.packs[i],offers:{'@type':'Offer',url:x.p[1]?`${url}?size=${sizeAt(x,i)}`:url,priceCurrency:'INR',price:String(x.p[i]),availability:'https://schema.org/InStock',itemCondition:'https://schema.org/NewCondition',seller}});
 const main={'@id':url+'#product',name:x.name,description:x.about,url,image,brand,category:x.cat.name,additionalProperty:extra};
 return x.p[1]?{'@type':'ProductGroup',...main,productGroupID:x.id,variesBy:['https://schema.org/size'],hasVariant:x.p.map((_,i)=>one(i,{name:`${x.name}, ${x.packs[i]}`,description:x.about,image:imageOf(x,i)}))}:one(0,main)};
const rows=items=>({'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,url:abs('item-'+x.id)}))});
const facts=h=>{if(h==='home')return[{'@type':'WebSite','@id':U+'#website',url:U,name:NAME,alternateName:['Krémilio','Kremilio'],inLanguage:'en-IN',publisher:{'@id':U+'#bakery'}},shopNode];if(h==='menu')return[shopNode,trail(['Home','home'],['Menu','menu']),rows(Object.values(ITEMS))];
 const x=ITEMS[h.slice(5)];if(h.startsWith('item-'))return[product(x),x.cat.items[1]?trail(['Home','home'],[x.cat.name,x.cat.id],[x.name,h]):trail(['Home','home'],['Menu','menu'],[x.name,h])];const c=MENU.find(c=>c.id===h);return[trail(['Home','home'],[c.name,h]),rows(c.items)]};

// ---------- one page ----------
const real=h=>{const c=MENU.find(c=>c.id===h);return c&&!c.items[1]?'item-'+c.items[0].id:h}; // a group with a single item points to that item, so Google keeps one of the two
const shareOf=h=>{const r=real(h);return r.startsWith('item-')?ITEMS[r.slice(5)].at:r};
function write1(h){const file=join(AT[h],'index.html'),deep=h!=='home';SITE.root=deep?'/':'';const item=h.startsWith('item-')&&ITEMS[h.slice(5)],menu=deep,R=SITE.root,img=`${U}share/${shareOf(h)}.jpg`,title=titleOf(h),desc=about(h);
 const put={brand:h==='menu'?'h1':'span',crest:h==='home'?'h1':'div',img:R+'img/',inert:item?' inert':'',tabs:tabsHTML(),list:menu?listHTML(item||h==='menu'?'':h):'',slide:h==='home'?slideHTML():'',has:has(Object.values(ITEMS)),item:item?itemHTML(item):'','to:menu':to('menu'),'to:home':to('home'),'on:home':h==='home'?' aria-current="page"':'','on:menu':menu?' aria-current="page"':'','hide:menu':menu?'':' hidden','hide:home':menu?' hidden':'','hide:item':item?'':' hidden'};
 const body=page.replace(/\{\{([a-z:]+)\}\}/g,(m,k)=>{if(!(k in put))throw Error('unknown '+m);return put[k]});
 const html=`<!DOCTYPE html>
<html lang="en-IN" data-page="${h}"${item?' class="lock"':''}>
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<script>/* New Year look: switches itself off after this date */ if(Date.now()<Date.parse('2027-01-11T00:00:00+05:30'))document.documentElement.classList.add('ny');if(location.hash.length>1)document.documentElement.classList.add('hold')</script>
${h==='home'?read(f('build/preview-card.html'),'utf8').trim()+'\n':''}<meta name="description" content="${esc(desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#35080f">
<link rel="canonical" href="${abs(real(h))}">
<meta property="og:type" content="${item?'product':'website'}"><meta property="og:site_name" content="${NAME}"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(real(h))}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(item?KR.altOf(item):'Krémilio by Kajal, bakery in Kondapur, Hyderabad')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${R}img/icon.png"><link rel="apple-touch-icon" href="${R}img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Gloock&display=swap">
<link rel="stylesheet" href="${R}${ver('app.css')}">
<link rel="preload" as="script" href="${R}${ver('menu.js')}"><link rel="preload" as="script" href="${R}${ver('app.js')}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':facts(h)}).replace(/</g,'\\u003c')}</script>
</head>
<body>
${body.trim()}
<script src="${R}${ver('menu.js')}"></script>
<script src="${R}${ver('app.js')}"></script>
</body>
</html>
`;
 const same=t=>t.replace(/\?v=[0-9a-f]{8}/g,''),old=existsSync(f(file))?read(f(file),'utf8'):'';mkdirSync(f(AT[h]||'.'),{recursive:true});write(f(file),html);return{h,title,desc,changed:same(old)!==same(html)}}
const done=Object.keys(AT).map(write1);

// ---------- sitemap: the date moves only when that page really changed ----------
const today=new Date(Date.now()+198e5).toISOString().slice(0,10),was=Object.fromEntries([...(existsSync(f('sitemap.xml'))?read(f('sitemap.xml'),'utf8'):'').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)].map(m=>[m[1],m[2]]));
const inMap=done.filter(d=>real(d.h)===d.h);
write(f('sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${inMap.map(d=>{const x=d.h.startsWith('item-')&&ITEMS[d.h.slice(5)];return`<url><loc>${abs(d.h)}</loc><lastmod>${d.changed||!was[abs(d.h)]?today:was[abs(d.h)]}</lastmod>${x?`<image:image><image:loc>${U}share/${x.at}-square.jpg</image:loc></image:image>`:''}</url>`}).join('\n')}
</urlset>
`);
write(f('robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${U}sitemap.xml\n`);
if(process.argv.includes('--list'))for(const d of done)console.log(`${('/'+AT[d.h]).padEnd(34)} ${String(d.title.length).padStart(2)} ${d.title}\n${' '.repeat(35)}${String(d.desc.length).padStart(3)} ${d.desc}`);
console.log(`${done.length} pages, ${inMap.length} in the sitemap, ${done.filter(d=>d.changed).length} changed`);
