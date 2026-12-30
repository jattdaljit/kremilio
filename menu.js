// What Krémilio sells, and how it is drawn. The pages for Google are written from this same list: after a change here, run "node build/build.mjs".
const KR=(()=>{
/* ============ Change these to run the shop ============ */
// the map: Google Maps when map/google-key.txt holds a key; without one, pictures from OpenStreetMap and search from Photon, which need no key
const MAP={tiles:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',find:'https://photon.komoot.io/',start:[17.464,78.364],box:[78,17.1,78.9,17.8]};
const SHOP={phone:'917093990902',site:'https://kremilio.in/',place:'Kondapur',lat:17.472,lng:78.346,freeKm:3}; // lat and lng: the kitchen to within about 100 m, for the free delivery check
const FUDGY=50; // extra per pack of brownies
const CONTAINS={milk:'Dairy',nut:'Nuts',wheat:'Gluten'}; // allergens in every item, each with its icon
const LATE=22; // from this hour, Indian time, an order for tomorrow shows the 'time is confirmed on WhatsApp' card
const EGG={green:'Eggless',yellow:'Contains egg',red:'Non-veg'}; // the mark on each photo
const PHOTO='Photos are for reference. Every order is made fresh, so yours may look slightly different.';
const NEWYEAR='2027-01-01T00:00:00+05:30'; // the countdown runs to this moment, in Indian time
/* Each item: id, name, its web address (at), description, what the photo shows (alt), photo, prices (one for each pack). like:1 means the photo is of a similar flavour, like:2 that it is a sample picture until there is a real photo.
   sets:[4,6,9] on a group means there is a photo of each pack: name-4.webp, name-6.webp and name-9.webp.
   An item gets the green mark (eggless) unless you add egg:'yellow' (contains egg) or egg:'red' (non-veg). season:'…' on a group makes it the highlighted one. */
const MENU=[
{id:'brownies',tab:'Brownies',name:'Brownies',note:'Packs of 4, 6 or 9, cakey or fudgy',packs:['Pack of 4','Pack of 6','Pack of 9'],sets:[4,6,9],fudgy:1,items:[
 {id:'brownie-chocolate',name:'Chocolate Brownie',at:'chocolate-brownie',about:'The classic, with a crackled top.',alt:'Thick chocolate brownie squares with crackled tops',img:'brownie-chocolate',p:[459,599,849]},
 {id:'brownie-milk',name:'Milk Chocolate Brownie',at:'milk-chocolate-brownie',about:'The classic, made with milk chocolate.',alt:'Milk chocolate brownie squares with crackled tops',img:'brownie-milk',like:1,p:[479,619,869]},
 {id:'brownie-nutella',name:'Nutella Brownie',at:'nutella-brownie',about:'Topped with creamy Nutella.',alt:'Brownie squares topped with a swirl of chocolate hazelnut spread',img:'brownie-swirl',like:1,p:[549,799,1199]},
 {id:'brownie-biscoff',name:'Biscoff Brownie',at:'biscoff-brownie',about:'Topped with Biscoff spread, crumble and a Lotus biscuit.',alt:'Brownie squares, each topped with Biscoff spread, crumble and a Lotus biscuit',img:'brownie-biscoff',p:[699,1029,1499]},
 {id:'brownie-hazelnut',name:'Hazelnut Brownie',at:'hazelnut-brownie',about:'Topped with hazelnuts and a chocolate drizzle.',alt:'Brownie squares topped with hazelnuts and a chocolate drizzle',img:'brownie-hazelnut',p:[699,1029,1499]},
 {id:'brownie-dark',name:'Melted Dark Chocolate Brownie',at:'melted-dark-chocolate-brownie',about:'Finished with melted dark chocolate.',alt:'Brownie squares covered in melted dark chocolate',img:'brownie-melt',like:1,p:[489,629,879]},
 {id:'brownie-melted-milk',name:'Melted Milk Chocolate Brownie',at:'melted-milk-chocolate-brownie',about:'Finished with melted milk chocolate.',alt:'Brownie squares covered in melted milk chocolate',img:'brownie-melted',like:1,p:[519,659,919]},
 {id:'brownie-walnut',name:'Walnut Brownie',at:'walnut-brownie',about:'Topped with walnuts.',alt:'Brownie squares topped with walnuts',img:'brownie-walnut',p:[669,999,1449]},
 {id:'brownie-bites',name:'Brownie Bites with Chocolate Dip',at:'brownie-bites',about:'Bite-sized brownie cubes with a warm, glossy chocolate dip. Made for sharing.',alt:'Bowl of small brownie cubes beside a glass bowl of chocolate dip',img:'bites',p:[499],packs:['One bowl with dip']}]},
{id:'brownie-tubs',tab:'Brownie tubs',name:'Brownie tubs',note:'Fudgy brownies only, about 350–400 g',packs:['350–400 g tub'],items:[
 {id:'tub-nutella',name:'Nutella Brownie Tub',at:'nutella-brownie-tub',about:'Fudgy brownies only, drizzled with creamy Nutella.',alt:'Tub of brownie cubes with a chocolate drizzle and chopped nuts',img:'tub-nutty',like:1,p:[549]},
 {id:'tub-biscoff',name:'Biscoff Brownie Tub',at:'biscoff-brownie-tub',about:'Fudgy brownies only, with caramelised Biscoff spread and biscuit crumble.',alt:'Tub of brownie cubes with Biscoff spread and biscuit crumble',img:'tub-biscoff',p:[599]},
 {id:'tub-double',name:'Double Chocolate Brownie Tub',at:'double-chocolate-brownie-tub',about:'Fudgy brownies only, with chocolate chunks inside and dark chocolate ganache.',alt:'Tub of dark brownie cubes with chocolate chunks and ganache',img:'tub-double',p:[549]},
 {id:'tub-kitkat',name:'KitKat Brownie Tub',at:'kitkat-brownie-tub',about:'Fudgy brownies only, topped with crunchy KitKat and a chocolate drizzle.',alt:'Tub of brownie cubes with a chocolate drizzle',img:'tub-drizzle',like:1,p:[599]},
 {id:'tub-kinder',name:'Kinder Bueno Brownie Tub',at:'kinder-bueno-brownie-tub',about:'Fudgy brownies only, with Nutella spread and Kinder Bueno chunks.',alt:'Tub of brownie cubes with a chocolate drizzle and chopped nuts',img:'tub-kinder',like:1,p:[649]}]},
{id:'cheesecakes',tab:'Cheesecakes',name:'Cheesecake jars',note:'200 ml or 350 ml glass jars. Keep refrigerated and serve cold.',packs:['200 ml jar','350 ml jar'],items:[
 {id:'jar-classic',name:'Classic Cheesecake',at:'classic-cheesecake',about:'Smooth vanilla cream cheese on a golden biscuit base.',alt:'Glass jar of cheesecake on a biscuit base with a swirl of cream cheese on top',img:'jar-classic',p:[299,399]},
 {id:'jar-biscoff',name:'Biscoff Cheesecake',at:'biscoff-cheesecake',about:'Lotus Biscoff spread and a crumb crown.',alt:'Glass jar of cheesecake topped with Biscoff spread and crumbs',img:'jar-biscoff',p:[399,499]},
 {id:'jar-blueberry',name:'Blueberry Cheesecake',at:'blueberry-cheesecake',about:'Topped with glossy blueberry compote.',alt:'Glass jar of cheesecake topped with whole blueberries in compote',img:'jar-blueberry',p:[389,489]},
 {id:'jar-strawberry',name:'Strawberry Cheesecake',at:'strawberry-cheesecake',about:'Topped with glossy strawberry compote.',alt:'Glass jar of cheesecake topped with red strawberry compote',img:'jar-strawberry',like:2,p:[349,449]},
 {id:'jar-nutella',name:'Nutella Cheesecake',at:'nutella-cheesecake',about:'Rich Nutella swirled over chilled cream cheese.',alt:'Glass jar of chocolate cheesecake topped with chocolate',img:'jar-nutella',like:1,p:[389,489]},
 {id:'jar-triple',name:'Triple Chocolate Cheesecake',at:'triple-chocolate-cheesecake',about:'Three layers of dark and milk chocolate silk.',alt:'Glass jar of chocolate cheesecake in layers, topped with chocolate',img:'jar-choc',p:[359,459]}]},
{id:'tiramisu',tab:'Tiramisu',name:'Tiramisu',note:'Eggless, or classic with egg. 200 g or 300 g. Keep refrigerated and serve cold.',packs:['200 g','300 g'],items:[
 {id:'tiramisu-classic',name:'Eggless Tiramisu',at:'eggless-tiramisu',about:'Coffee-soaked layers and silky cream, dusted with cocoa.',alt:'Clear box of tiramisu with two sponge layers, cream and a cocoa top',img:'tiramisu-box',p:[359,429]},
 {id:'tiramisu-egg',name:'Classic Tiramisu (Eggless Cream)',brief:'Classic Tiramisu',at:'tiramisu-with-egg',egg:'yellow',about:'Coffee-soaked layers and silky cream, dusted with cocoa. Contains egg, but not in the cream.',alt:'Clear box of tiramisu with two sponge layers, cream and a cocoa top',img:'tiramisu-box',p:[329,399]}]},
{id:'muffins',tab:'Muffins',name:'Muffins',note:'Packs of 3 or 6',packs:['Pack of 3','Pack of 6'],items:[
 {id:'muffin-vanilla',name:'Vanilla Muffin',at:'vanilla-muffin',about:'Soft, light and buttery.',alt:'Golden vanilla muffin in a paper wrap',img:'muffin-vanilla',p:[269,499]},
 {id:'muffin-choco-chip',name:'Vanilla Choco Chip Muffin',at:'vanilla-choco-chip-muffin',about:'Vanilla crumb with dark choco chips.',alt:'Vanilla muffin with dark choco chips in a paper wrap',img:'muffin-chip',p:[299,549]},
 {id:'muffin-double',name:'Double Chocolate Choco Chip Muffin',at:'double-chocolate-muffin',about:'Rich cocoa, loaded with choco chips.',alt:'Dark chocolate muffin loaded with choco chips',img:'muffin-double',p:[349,649]},
 {id:'muffin-walnut',name:'Banana Walnut Muffin',at:'banana-walnut-muffin',about:'Moist banana with toasted walnuts.',alt:'Banana muffin topped with toasted walnuts',img:'muffin-walnut',p:[399,699]},
 {id:'muffin-crumble',name:'Apple Crumble Muffin',at:'apple-crumble-muffin',about:'Spiced apple with a golden streusel top.',alt:'Apple muffin with a golden crumble top',img:'muffin-crumble',p:[399,699]}]},
{id:'plum-cake',tab:'Plum cake',name:'Plum cake',season:'Festive special',note:'600–700 g or 1.0–1.1 kg',packs:['600–700 g','1.0–1.1 kg'],serves:['Serves about 6 to 8','Serves about 12 to 16'],items:[
 {id:'plum-alcohol-free',name:'Alcohol-free Plum Cake',at:'alcohol-free-plum-cake',about:'Aromatic spiced cake, loaded with soaked dried fruit and roasted nuts.',alt:'Round plum cake topped with cashews and dried fruit on a gold-rimmed plate',img:'plum-whole',p:[849,1249]},
 {id:'plum-traditional',name:'Traditional Plum Cake',at:'traditional-plum-cake',about:'Aromatic spiced cake, loaded with soaked dried fruit and roasted nuts. If you don’t want alcohol, choose the alcohol-free cake.',alt:'Dark round plum cake topped with nuts and dried fruit on a plate',img:'plum-top',p:[999,1399]}]}];
/* ====================================================== */
const rs=n=>'₹'+n.toLocaleString('en-IN'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),ico=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const mark=(x,k=x.egg||'green')=>`<svg class="egg ${k}" viewBox="0 0 20 20" role="img" aria-label="${EGG[k]}"><rect x="1.500" y="1.500" width="17" height="17" rx="2.500"/>${k==='red'?'<path class="t" d="M10 5l5 9H5Z"/>':'<circle cx="10" cy="10" r="4.600"/>'}</svg>`;
// the egg mark in words and the allergen icons, for one item or for several
const has=list=>{const all=[...new Set(list)],eggs=all.filter(x=>x.egg),few=eggs.length&&eggs.length<3&&all.length>eggs.length*2; // one or two items with egg among many are named
 return `<div class="has"><div>${few?`<span class="kind">${mark({})}Eggless, except</span>`+eggs.map(x=>`<span class="kind">${mark(x)}${x.brief||x.name}</span>`).join(''):[...new Set(all.map(x=>x.egg||'green'))].map(k=>`<span class="kind">${mark({},k)}${EGG[k]}</span>`).join('')}</div><div><em>Contains</em>${Object.entries(CONTAINS).map(([i,t])=>`<span>${ico(i)}${t}</span>`).join('')}</div></div>`};
const ITEMS=Object.create(null);MENU.forEach(c=>c.items.forEach(x=>{ITEMS[x.id]={...x,cat:c,packs:x.packs||c.packs,sets:x.packs?null:c.sets,fudgy:c.fudgy}}));
// the photo of a pack, and what it shows
const photo=(x,i=0)=>x.sets?`${x.img}-${x.sets[i]}`:x.img,altOf=(x,i=0)=>x.sets?`${x.packs[i]}. ${x.alt}`:x.alt;
const star='<svg class="star" aria-hidden="true"><use href="#i-star"/></svg>';

// ---------- web addresses: every page has its own, like /eggless-tiramisu/ ----------
const AT=Object.assign(Object.create(null),{home:'',menu:'menu/'});MENU.forEach(c=>{AT[c.id]=c.id+'/';c.items.forEach(x=>AT['item-'+x.id]=x.at+'/')});
const BY=Object.create(null);Object.entries(AT).forEach(([h,a])=>BY[a]=h);
const SITE={root:'',hash:false}; // root: where the site starts. hash: on a preview without real addresses, #names are used instead
const to=h=>SITE.hash?'#'+h:SITE.root+AT[h]||'./',pics=()=>SITE.root+'img/';
const sizeAt=(x,i)=>x.packs[i].toLowerCase().replace(/[^a-z0-9]+/g,'-'); // ?size=… in an address opens the item with that size chosen
const NAME='Krémilio by Kajal',TITLE={home:'Krémilio by Kajal | Eggless Bakes in Kondapur, Hyderabad',menu:'Menu and Prices | Krémilio by Kajal, Bakery in Kondapur',
 brownies:'Eggless Brownies in Hyderabad','brownie-tubs':'Eggless Brownie Tubs in Hyderabad',cheesecakes:'Eggless Cheesecake Jars in Hyderabad',tiramisu:'Tiramisu in Hyderabad, Egg or Eggless',muffins:'Eggless Muffins in Hyderabad','plum-cake':'Eggless Plum Cake in Hyderabad',
 'item-brownie-chocolate':'Eggless Chocolate Brownies in Hyderabad','item-brownie-milk':'Milk Chocolate Brownies, Eggless','item-brownie-nutella':'Eggless Nutella Brownies in Hyderabad','item-brownie-biscoff':'Eggless Biscoff Brownies in Hyderabad','item-brownie-hazelnut':'Hazelnut Brownies, Eggless','item-brownie-dark':'Melted Dark Chocolate Brownies, Eggless','item-brownie-melted-milk':'Melted Milk Chocolate Brownies, Eggless','item-brownie-walnut':'Eggless Walnut Brownies in Hyderabad','item-brownie-bites':'Eggless Brownie Bites with Chocolate Dip',
 'item-tub-nutella':'Nutella Brownie Tub, Eggless and Fudgy','item-tub-biscoff':'Biscoff Brownie Tub, Eggless and Fudgy','item-tub-double':'Double Chocolate Brownie Tub, Eggless','item-tub-kitkat':'KitKat Brownie Tub, Eggless and Fudgy','item-tub-kinder':'Kinder Bueno Brownie Tub, Eggless',
 'item-jar-classic':'Classic Cheesecake Jar, Eggless','item-jar-biscoff':'Eggless Biscoff Cheesecake in Hyderabad','item-jar-blueberry':'Eggless Blueberry Cheesecake, Hyderabad','item-jar-strawberry':'Strawberry Cheesecake Jar, Eggless','item-jar-nutella':'Eggless Nutella Cheesecake in Hyderabad','item-jar-triple':'Triple Chocolate Cheesecake, Eggless','item-tiramisu-classic':'Eggless Tiramisu in Hyderabad','item-tiramisu-egg':'Classic Tiramisu (Eggless Cream)',
 'item-muffin-vanilla':'Eggless Vanilla Muffins in Hyderabad','item-muffin-choco-chip':'Vanilla Choco Chip Muffins, Eggless','item-muffin-double':'Eggless Double Chocolate Muffins','item-muffin-walnut':'Banana Walnut Muffins, Eggless','item-muffin-crumble':'Apple Crumble Muffins, Eggless','item-plum-alcohol-free':'Alcohol-free Eggless Plum Cake','item-plum-traditional':'Traditional Eggless Plum Cake'};
const titleOf=h=>{const t=TITLE[h]||(ITEMS[h.slice(5)]?.name??NAME);return t.includes(NAME)?t:t+' | '+NAME};

// ---------- how each part is drawn ----------
// packs of 4 and 6 take turns in the photo, with a small label, so one piece is never taken for the pack
const two=(x,more='')=>x.sets?`<img class="two" src="${pics()}${photo(x,1)}-s.webp" alt="" width="420" height="420" ${more}><em class="n" aria-hidden="true"><u>${x.packs[0]}</u><u>${x.packs[1]}</u></em>`:'';
const card=(x,solo)=>`<div class="card"><a href="${to('item-'+x.id)}" data-h="item-${x.id}"><img src="${pics()}${photo(x)}-s.webp" alt="${altOf(x)}" width="420" height="420" loading="lazy" data-pic="${x.id}" style="--art:url(${pics()}bg-${x.id}.svg)">${two(x,`loading="lazy" style="--art:url(${pics()}bg-${x.id}.svg)"`)}${mark(x)}<b>${x.name}</b>${solo===true?`<small>${x.about}</small>`:''}<span>${x.p.length>1?'From ':''}${rs(x.p[0])}</span>${x.egg?`<small>${EGG[x.egg]}</small>`:''}</a></div>`;
const listHTML=tab=>has(Object.values(ITEMS).filter(x=>!tab||x.cat.id===tab))+MENU.filter(c=>!tab||c.id===tab).map(c=>`<section${c.season?' class="season"':''}>${c.season?`<span class="tag">${star}${c.season}</span>`:''}${tab?`<h1>${c.name}</h1>`:`<h2>${c.name}</h2>`}<p>${c.note}</p><div class="grid${c.items[1]?'':' solo'}">${c.items.map(x=>card(ITEMS[x.id],!c.items[1])).join('')}</div></section>`).join('')
 +`<a class="help" data-ask="Hi Kajal! I’d like something that’s not on the menu: a custom size, a party tub or a hamper. Can you help?">${ico('chat')}<span><b>Need a custom size or a hamper?</b>Ask Kajal on WhatsApp</span></a><p class="safe">*${PHOTO}</p>`;
const itemHTML=(x,from=0,quick)=>`<button type="button" class="back" data-back aria-label="Back to the menu">${ico('back')}</button><div class="body"><div class="shot"><img class="pic" decoding="sync" src="${pics()}${photo(x,from)}${quick?'-s':''}.webp" width="900" height="900" fetchpriority="high" alt="${x.name}: ${altOf(x,from)}" style="--art:url(${pics()}bg-${x.id}.svg)">${mark(x)}<span class="ref">*${['Photo for reference','Photo of a similar flavour','Sample picture'][x.like||0]}</span></div>
 <div class="info"><h1 id="i-name">${x.name}</h1><p>${x.about}</p>${has([x])}
 ${x.p.length>1?`<fieldset><legend>${x.cat.id==='brownies'||x.cat.id==='muffins'?'Pack':'Size'}</legend>${x.p.map((p,i)=>`<label class="pick"><input type="radio" name="p" id="p${i}" value="${i}"${i===from?' checked':''}><span>${x.packs[i]}${x.cat.serves?`<small>${x.cat.serves[i]}</small>`:''}</span><b>${rs(p)}</b></label>`).join('')}</fieldset>`:`<p>${x.packs[0]}</p>`}
 ${x.fudgy?`<fieldset><legend>Texture</legend><label class="pick"><input type="radio" name="f" id="f0" value="" checked><span>Cakey</span></label><label class="pick"><input type="radio" name="f" id="f1" value="1"><span>Fudgy</span><b>+ ${rs(FUDGY)}</b></label></fieldset>`:''}
 <p class="note" style="margin-top:22px">*${x.like===2?PHOTO.replace(/^[^.]+\./,'This is a sample picture.'):(x.like?'The photo shows a similar flavour. ':'')+PHOTO}</p></div></div>
 <div class="foot"><div class="step"><button type="button" data-n="-1" aria-label="One less">${ico('minus')}</button><output id="i-n">1</output><button type="button" data-n="1" aria-label="One more">${ico('plus')}</button></div><button type="button" class="big" id="i-add"></button></div>`;
const tabsHTML=()=>`<a href="${to('menu')}" data-h="menu">All</a>`+MENU.map(c=>`<a href="${to(c.id)}" data-h="${c.id}">${c.season?star:''}${c.tab}</a>`).join('');
// the sliding row on Home: one from each group in turn, only items with a photo of their own
const slides=(()=>{const own=MENU.map(c=>c.items.filter((x,i,a)=>!x.like&&a.findIndex(y=>y.img===x.img)===i)),mix=[];for(let i=0;own.some(g=>g[i]);i++)own.forEach(g=>g[i]&&mix.push(ITEMS[g[i].id]));return mix})();
const slideHTML=()=>{const set=again=>slides.map(x=>`<a href="${to('item-'+x.id)}" data-h="item-${x.id}" draggable="false"${again?' tabindex="-1" aria-hidden="true"':''}><i><img${x.sets?' class="one"':''} src="${pics()}${photo(x)}-s.webp" alt="${again?'':altOf(x)}" width="420" height="420" draggable="false" decoding="async">${two(x,'draggable="false" decoding="async"')}${mark(x)}</i><b>${x.name}</b></a>`).join('');return `<div>${set()}${set(1)}</div>`};
return {SHOP,MAP,FUDGY,LATE,EGG,CONTAINS,PHOTO,NEWYEAR,MENU,ITEMS,NAME,AT,BY,SITE,rs,esc,ico,mark,has,star,photo,altOf,to,pics,sizeAt,titleOf,listHTML,itemHTML,tabsHTML,slides,slideHTML};
})();
