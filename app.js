// How the shop behaves: the menu, the cart, the delivery check and the WhatsApp message. What is sold is in menu.js.
{
const {SHOP,MAP,FUDGY,LATE,EGG,PHOTO,NEWYEAR,MENU,ITEMS,AT,BY,SITE,rs,esc,ico,mark,has,star,photo,altOf,to,pics,sizeAt,titleOf,listHTML,itemHTML,tabsHTML,slides,slideHTML}=KR;
// the real site has an address for every page; anywhere else, such as a preview or a page inside another page, #names are used
SITE.hash=self!==top||!/(^|\.)kremilio\.in$|^localhost$|^127\.|\.github\.io$/.test(location.hostname);SITE.root=SITE.hash?'':new URL('.',document.currentScript.src).pathname;
document.querySelectorAll('a[data-h]').forEach(a=>{if(!['cart','ask','scan'].includes(a.dataset.h))a.href=to(a.dataset.h)});
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(t)}`,ask=()=>all('[data-ask]').forEach(a=>{if(!phone){a.href='#ask';a.dataset.h='ask';return};a.href=wa(a.dataset.ask);a.target='_blank';a.rel='noopener'});

// ---------- the sliding row on Home, started the first time Home is shown ----------
let slid=false;function slider(){if(slid)return;slid=true;const el=$('slide');if(!el.firstChild)el.innerHTML=slideHTML();const row=el.firstChild,D=slides.length*5400,move=row.animate?.([{transform:'translateX(0)'},{transform:'translateX(-50%)'}],{duration:D,iterations:Infinity});
 if(move){const at=t=>move.currentTime=((t%D)+D)%D,on=()=>calm?move.pause():move.play(),px=()=>D/(row.offsetWidth/2);let g=null,moved=false,coast=0;on();
  el.addEventListener('pointerdown',e=>{cancelAnimationFrame(coast);move.pause();moved=false;g={x:e.clientX,t:move.currentTime,lx:e.clientX,lt:e.timeStamp,v:0}});
  el.addEventListener('pointermove',e=>{if(!g)return;const d=e.clientX-g.x;if(!moved&&Math.abs(d)<6)return;if(!moved){moved=true;try{el.setPointerCapture(e.pointerId)}catch{}}at(g.t-d*px());const dt=e.timeStamp-g.lt;if(dt>0){g.v=.6*g.v+.4*(e.clientX-g.lx)/dt;g.lx=e.clientX;g.lt=e.timeStamp}});
  const end=e=>{if(!g)return;let v=e.timeStamp-g.lt<80?g.v:0,last=performance.now();g=null;const go=n=>{at(move.currentTime-v*(n-last)*px());v*=.94**((n-last)/16);last=n;Math.abs(v)>.04?coast=requestAnimationFrame(go):on()};moved&&Math.abs(v)>.04?coast=requestAnimationFrame(go):on()};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  el.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  el.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&move.pause());el.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&!g&&on());
  el.addEventListener('focusin',e=>{const a=e.target.closest('a');if(!a?.matches(':focus-visible'))return;move.pause();el.scrollLeft=0;at((a.offsetLeft-(el.offsetWidth-a.offsetWidth)/2)*px())});el.addEventListener('focusout',()=>{el.scrollLeft=0;g||on()})}}

// ---------- countdown to the New Year ----------
if(document.documentElement.classList.contains('ny')){const el=$('count'),end=Date.parse(NEWYEAR);let t;const tick=()=>{const s=Math.ceil((end-Date.now())/1000);if(s<=0){el.hidden=true;clearInterval(t);return}
  const v=[s/86400,s/3600%24,s/60%60,s%60].map(Math.floor);if(!el.children.length){el.innerHTML=v.map((_,i)=>`<div><dt></dt><dd></dd></div>`).join('');el.hidden=false}
  v.forEach((n,i)=>{const [w,b]=el.children[i].children,x=i?String(n).padStart(2,'0'):n;if(b.textContent!==String(x))b.textContent=x;w.textContent=['day','hour','minute','second'][i]+(n===1?'':'s')})};t=setInterval(tick,1000);tick()}

// ---------- New Year fireworks: "x,y,size" for each burst, then "x,y" for each star, in % of the space ----------
if(document.documentElement.classList.contains('ny'))all('[data-sky]').forEach(el=>{const [b,s]=el.dataset.sky.split('|').map(t=>t.split(' ').map(q=>q.split(',').map(Number))),star='M0-6C.5-2 2-.5 6 0 2 .5 .5 2 0 6-.5 2-2 .5-6 0-2-.5-.5-2 0-6Z';
 el.innerHTML=b.map(([x,y,w],i)=>{const n=16,d=`style="animation-delay:${.25+i*.28}s"`,at=(k,r)=>{const a=k*2*Math.PI/n+i*.2;return `${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`};let rays='',dots='';for(let k=0;k<n;k++){const long=k%2===0;rays+=`<path pathLength="1" ${d} d="M${at(k,12)}L${at(k,long?37:26)}"/>`;dots+=long?`<path d="${star}" transform="translate(${at(k,44).replace(' ',',')}) scale(.62)" style="animation:none"/>`:`<circle cx="${at(k,31.5).split(' ')[0]}" cy="${at(k,31.5).split(' ')[1]}" r="1.3"/>`}return `<svg viewBox="-50 -50 100 100" style="left:${x}%;top:${y}%;width:${w}px;opacity:${[.62,.5,.42,.36][i]}">${rays}<g ${d}>${dots}</g></svg>`}).join('')+s.map(([x,y],i)=>`<svg viewBox="-6 -6 12 12" style="left:${x}%;top:${y}%;width:${[13,9,11,8,10][i%5]}px"><path class="s" d="${star}" style="animation-delay:${-i*1.1}s"/></svg>`).join('')});

// ---------- the order, remembered on this phone for three days ----------
const KEY='kremilio-order',fresh=()=>({cart:{},how:'delivery',near:null,loc:null,addr:'',note:'',day:null,at:Date.now()});
let st=fresh();try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.cart&&Date.now()-s.at<2592e5)st={...st,...s};if(!st.loc)st.near=null}catch{}
const save=()=>{st.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
// a cart key is item|pack|f (f for fudgy)
const read=k=>{const [id,p,f]=k.split('|'),x=ITEMS[id];return x&&x.p[p]!==undefined?{key:k,x,n:st.cart[k],price:x.p[p]+(f?FUDGY:0),opt:x.packs[p]+(x.fudgy?f?', fudgy':', cakey':'')+(x.egg?', '+EGG[x.egg].toLowerCase():'')}:null};
const lines=()=>Object.keys(st.cart).map(read).filter(Boolean),count=()=>lines().reduce((a,l)=>a+l.n,0),total=()=>lines().reduce((a,l)=>a+l.n*l.price,0);
const put=(k,d)=>{const n=Math.min(50,(st.cart[k]||0)+d);if(n>0)st.cart[k]=n;else delete st.cart[k];save();navigator.vibrate?.(8);bar()};
// days, counted in Indian time
const ist=()=>new Date(Date.now()+(330+new Date().getTimezoneOffset())*6e4),today=()=>{const d=ist();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-'),days=()=>[1,2,3,4,5,6,7].map(i=>{const t=today();return new Date(t.getFullYear(),t.getMonth(),t.getDate()+i)}),day=()=>days().find(d=>iso(d)===st.day)||days()[0];

// ---------- which device this is: phones go straight to WhatsApp, laptops and tablets show a code to scan ----------
// an iPad calls itself a Mac, so anything that doesn't say it's a phone counts as a big screen, unless it is a small touch screen
const phone=/iPhone|iPod|Android.+Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
if(!phone){$('how2').textContent='Click the cart at the top, then Place order, and scan the code with your phone. Your cart opens there.';$('how3').textContent='Tap Place on WhatsApp, press send, and Kajal confirms it with you.'}

// ---------- moving the cart from a big screen to a phone: the whole order travels inside the link, nothing is stored online ----------
let arrived=false;
const pack=words=>{const q=new URLSearchParams();if(st.how==='pickup')q.set('h','p');q.set('d',iso(day()));if(words&&st.how!=='pickup'&&st.addr.trim())q.set('a',st.addr.trim());if(words&&st.note.trim())q.set('n',st.note.trim());if(st.how!=='pickup'&&st.loc?.picked){q.set('m',st.loc.a+','+st.loc.b);if(words&&st.loc.name)q.set('p',st.loc.name)}
 return SHOP.site+'#order='+lines().map(l=>{const [id,p,f]=l.key.split('|');return `${id}.${p}${f}x${l.n}`}).join('_')+'&'+q};
function unpack(text){const q=new URLSearchParams(text),cart={};
 for(const t of (q.get('order')||'').split('_')){const m=/^([a-z-]+)\.(\d)(f?)x(\d{1,2})$/.exec(t),x=m&&ITEMS[m[1]];if(x&&x.p[m[2]]!==undefined&&(!m[3]||x.fudgy)&&+m[4])cart[`${m[1]}|${m[2]}|${m[3]}`]=Math.min(50,+m[4])}
 if(!Object.keys(cart).length)return false;
 const [a,b]=(q.get('m')||'').split(',').map(Number),L=Math.abs(a)<=90&&a&&Math.abs(b)<=180&&b?picked(a,b,(q.get('p')||'').slice(0,90)):st.loc?.picked?null:st.loc;turn++;looking=false;
 st={...fresh(),loc:L,near:L?isFree(L.km):null,cart,how:q.get('h')==='p'?'pickup':'delivery',day:q.get('d'),addr:(q.get('a')||'').slice(0,300),note:(q.get('n')||'').slice(0,300)};save();return arrived=true}
let maker;const qrMaker=()=>maker??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=SITE.root+'qr.js';s.onload=()=>ok(window.qrcode);s.onerror=()=>{maker=null;no()};document.head.append(s)});
function drawCode(el,text){return qrMaker().then(make=>{const q=make(0,text.length<420?'M':'L');q.addData(text);q.make();const n=q.getModuleCount(),b=4;let d='';el.style.setProperty('--w',(n+2*b)*(n<45?6:5)+12+'px');for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x)){let w=1;while(x+w<n&&q.isDark(y,x+w))w++;d+=`M${x+b} ${y+b}h${w}v1h-${w}z`;x+=w}
 el.innerHTML=`<svg viewBox="0 0 ${n+2*b} ${n+2*b}" role="img" aria-label="Code to scan with your phone"><path d="${d}"/></svg>`}).catch(()=>{el.innerHTML='<p>The code couldn’t load. Use one of the options below.</p>'})}

// ---------- menu ----------
$('tabs').innerHTML=tabsHTML();
$('has').innerHTML=has(Object.values(ITEMS));
function menu(tab,keep){
 if(!keep)$('list').innerHTML=listHTML(tab);
 all('#tabs a').forEach(a=>{const on=a.dataset.h===(tab||'menu');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on){const s=a.parentElement;s.scrollTo({left:a.offsetLeft-s.offsetWidth/2+a.offsetWidth/2,behavior:calm?'auto':'smooth'})}});ask()}
// the cart at the top: the number is left out when it is empty
let had=null;function bar(){const n=count(),g=$('go'),b=$('go-n'),more=had!==null&&n>had;had=n;b.hidden=!n;b.textContent=n?n>99?'99+':n:'';g.setAttribute('aria-label',n?`Cart, ${n} item${n>1?'s':''}, ${rs(total())}`:'Cart, empty');if(more){g.classList.remove('bump');void g.offsetWidth;g.classList.add('bump')}}
$('go').addEventListener('animationend',()=>$('go').classList.remove('bump'));
let tt;const toast=(t,ms=1700)=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),ms)};

// ---------- one item ----------
let sel;
const large=(x,i)=>{const n=new Image();n.src=pics()+photo(x,i)+'.webp';return n.decode?n.decode().then(()=>n.src,()=>n.src):Promise.resolve(n.src)},still=(x,i)=>sel.x===x&&sel.p===i&&document.querySelector('#item .pic');
function item(id,keep){const x=ITEMS[id],from=Math.max(0,x.p.findIndex((_,i)=>sizeAt(x,i)===new URLSearchParams(location.search).get('size')));sel={x,p:from,f:false,n:1};
 if(!keep||from){$('item').innerHTML=itemHTML(x,from,true);Promise.all([large(x,from),new Promise(ok=>setTimeout(ok,320))]).then(([src])=>{const e=still(x,from);if(e)e.src=src})}
 price();if(x.sets)setTimeout(()=>x.sets.forEach((_,i)=>large(x,i)),600)} // the other packs are fetched early, so a change is instant
const price=()=>{$('i-n').textContent=sel.n;$('i-add').innerHTML=`Add to cart <span>${rs((sel.x.p[sel.p]+(sel.f?FUDGY:0))*sel.n)}</span>`};
$('item').addEventListener('change',e=>{if(e.target.name==='p'){sel.p=+e.target.value;if(sel.x.sets){const {x,p}=sel;large(x,p).then(src=>{const i=still(x,p);if(i){i.src=src;i.alt=x.name+': '+altOf(x,p)}})}}if(e.target.name==='f')sel.f=!!e.target.value;price()});
$('item').addEventListener('click',e=>{const n=e.target.closest('[data-n]');if(n){sel.n=Math.min(50,Math.max(1,sel.n+ +n.dataset.n));price()}
 if(e.target.closest('#i-add')){put(`${sel.x.id}|${sel.p}|${sel.f?'f':''}`,sel.n);back();toast('Added to your cart')}});

// ---------- cart and checkout ----------
const about=km=>(km<.1?'':'about ')+kmText(km);
const isFree=km=>km<=SHOP.freeKm?true:km>40?null:false; // true: free, false: the customer pays, null: too far, ask first
const far=(a,b)=>{const r=Math.PI/180,h=Math.sin((a-SHOP.lat)*r/2)**2+Math.cos(a*r)*Math.cos(SHOP.lat*r)*Math.sin((b-SHOP.lng)*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const kmText=k=>k<.1?'less than 100 m':k<10?k.toFixed(1)+' km':Math.round(k)+' km';
// a page inside another page, as on claude.ai, is never given a location: the button then explains that and shows the fixed message
const picked=(a,b,name)=>({a:+a.toFixed(5),b:+b.toFixed(5),km:far(a,b),acc:0,picked:true,name}); // a place chosen on the map
const canLocate='geolocation'in navigator,framed=self!==top;let looking=false,refused=false,turn=0;
function place(){
 const L=st.loc,near=st.near,onMap=`<button type="button" class="big ghost" data-map>${ico('map')}Search or pick on a map</button>`;
 if(looking)return`<div class="loc" role="status"><b>Finding your location</b><p>Allow it if your phone asks.</p></div>`;
 if(L)return`<div class="loc ${near?'yes':'no'}"><b>${near?L.picked?'Delivery is free here':'Delivery is free for you':near===null?'Check with Kajal first':'You pay the Rapido fare'}</b>${L.name?`<p class="spot">${ico('pin')}${esc(L.name)}</p>`:''}<p>${L.picked?'This place is':'You’re'} ${about(L.km)} away. ${near?'':near===null?'That may be too far to deliver. ':'We send it by Rapido and you pay the rider. '}${L.acc>1000?'Your location is only approximate, so Kajal will confirm. ':''}${L.picked?'Its':'Your'} map location will be added to the WhatsApp message.</p><div class="also"><button type="button" class="link" data-map>${L.picked?'Change place':'Deliver somewhere else'}</button><button type="button" class="link" data-unloc>${L.picked?'Remove':'Remove my location'}</button></div></div>`;
 if(!canLocate||refused)return`<div class="loc"><b>Free within ${SHOP.freeKm} km of ${SHOP.place}</b><p>${refused&&framed?'Your location can’t be read on this link. ':''}Further away, we send it by Rapido and you pay the fare. Kajal will confirm it on WhatsApp.</p>${onMap}${canLocate&&!framed?`<button type="button" class="link" data-loc>Try my location again</button>`:''}</div>`;
 return`<div class="loc"><b>Is delivery free for you?</b><p>It’s free within ${SHOP.freeKm} km of ${SHOP.place}. Share your location or choose any place, and we’ll check the distance.</p><button type="button" class="big" data-loc>${ico('pin')}Use my current location</button>${onMap}</div>`}
// the line in the header: one tap to check, then the answer
function where(){const L=st.loc,n=st.near,[a,b]=looking?['Finding your location','']:L?[n?`Free delivery, ${L.picked?'':'you’re '}${kmText(L.km)} away`:n===null?`${L.picked?'':'You’re '}${kmText(L.km)} away, ask Kajal first`:`You pay delivery, ${kmText(L.km)} away`,L.picked?'Change':'Update']:refused||!canLocate?[`Free delivery within ${SHOP.freeKm} km of ${SHOP.place}`,'']:['Is delivery free for you?','Check my location'];$('where').innerHTML=`${ico('pin')}<span>${a}</span>${b&&`<em>${b}</em>`}`}
// redraws only the delivery parts, so an address being typed is left alone
const spot=()=>{where();const e=now==='cart'&&$('cart').querySelector('.loc');if(!e||st.how!=='delivery')return;e.outerHTML=place();$('fee').textContent=fee();link()};
const link=()=>{const a=$('placeit');if(a)a.href=wa(message())};
function locate(){if(looking||!canLocate)return;const mine=++turn;looking=true;spot();const done=()=>{looking=false;save();spot()};
 navigator.geolocation.getCurrentPosition(p=>{if(mine!==turn)return;const {latitude:a,longitude:b,accuracy:c}=p.coords,km=far(a,b);refused=false;st.loc={a:+a.toFixed(5),b:+b.toFixed(5),km,acc:c};st.near=isFree(km);done()},e=>{if(mine!==turn)return;refused=true;done();toast(framed?'Your location can’t be read on this link':e.code===1?'Location is turned off for this site':'Couldn’t find your location',3200)},{enableHighAccuracy:true,timeout:12000,maximumAge:6e4})}
$('where').addEventListener('click',()=>st.loc?.picked?go('map'):locate());
// someone who already allowed location is checked straight away
if(!framed&&!st.loc)navigator.permissions?.query({name:'geolocation'}).then(s=>{if(s.state==='granted'&&!st.loc)locate();else if(s.state==='denied'&&!st.loc){refused=true;spot()}}).catch(()=>{});
const fee=()=>st.how==='pickup'?'Pickup, no charge':st.near===true?'Free':st.near===false?'Rapido fare, paid to the rider':st.loc?'Kajal will confirm':`Free within ${SHOP.freeKm} km`;
// the WhatsApp message: one block for each part, with a blank line between them; *stars* show as bold in WhatsApp
function message(){
 const block=(title,...rows)=>[`*${title}*`,...rows].join('\n'),far=st.loc?`${st.loc.picked?'It’s':'I’m'} ${about(st.loc.km)} away`:'',o=['Hi Kajal! I’d like to place an order.'];
 lines().forEach((l,i)=>o.push(block(`${i+1}. ${l.x.name}`,l.opt,`${l.n} × ${rs(l.price)} = ${rs(l.price*l.n)}`)));
 o.push(`*Total: ${rs(total())}*`,block('Day',day().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})));
 if(st.how==='pickup')o.push(block('Pickup',`From ${SHOP.place}`));
 else{
  o.push(block('Delivery',st.near===true?'Free':st.near===false?'By Rapido, I’ll pay the fare':'Please confirm the charge',...(far?[far]:[])));
  if(st.addr.trim())o.push(block('Address',st.addr.trim()));
  if(st.loc)o.push(block('Location',...(st.loc.name?[st.loc.name]:[]),`https://maps.google.com/?q=${st.loc.a},${st.loc.b}`))}
 if(st.note.trim())o.push(block('Note',st.note.trim()));
 return o.join('\n\n')}
const head=`<div class="head"><button type="button" class="back" data-back aria-label="Back">${ico('back')}</button><h2 id="c-name">Your order</h2></div>`;
// ordering for tomorrow from 10 pm: a card above the button. It also appears if the clock passes 10 while the cart is open
let shown;const late=()=>{const el=$('late');if(el)el.hidden=!(ist().getHours()>=LATE&&iso(day())===iso(days()[0]))};
const clock=()=>{if(!$('late'))return;if(shown!==iso(today())&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))cart();else late()};setInterval(clock,2e4);document.addEventListener('visibilitychange',()=>document.hidden||clock());
function cart(){shown=iso(today());
 const c=$('cart'),L=lines(),y=c.querySelector('.body')?.scrollTop||0;
 if(!L.length){c.innerHTML=head+`<div class="body"><div class="none"><img src="${pics()}brownie-biscoff-4-s.webp" alt=""><h3>Your cart is empty</h3><p>Add something sweet and it will show up here.</p><a class="big" href="${to('menu')}" data-h="menu">See the menu</a></div></div>`;return}
 c.innerHTML=head+`<div class="body"><div>${arrived?`<p class="moved">${ico('tick')}Your order is here. Check it, then place it on WhatsApp.</p>`:''}${L.map(l=>`<div class="line" data-k="${l.key}"><img src="${pics()}${photo(l.x,l.key.split('|')[1])}-s.webp" alt="" decoding="sync"><b>${l.x.name}${mark(l.x)}</b><b>${rs(l.price*l.n)}</b><small>${l.opt}</small><div><span class="step"><button type="button" data-d="-1" aria-label="${l.n>1?'One less':'Remove'} ${l.x.name}">${ico(l.n>1?'minus':'bin')}</button><output>${l.n}</output><button type="button" data-d="1" aria-label="One more ${l.x.name}">${ico('plus')}</button></span><button type="button" class="rm" data-rm>Remove</button></div></div>`).join('')}
 <a class="link" href="${to('menu')}" data-h="menu">Add more items</a>
 <div class="blk"><h3>How do you want it?</h3><div class="seg"><button type="button" data-how="delivery" aria-pressed="${st.how==='delivery'}">Delivery</button><button type="button" data-how="pickup" aria-pressed="${st.how==='pickup'}">Pickup</button></div>
 ${st.how==='pickup'?`<div class="loc"><b>Pick up from ${SHOP.place}</b><p>Kajal can share the exact address on WhatsApp.</p></div>`:place()+`<textarea id="addr" rows="1" maxlength="300" aria-label="Delivery address" placeholder="Address: flat, building, area" autocomplete="street-address">${esc(st.addr)}</textarea>`}</div>
 <div class="blk"><h3>Which day?</h3><div class="days">${days().map(d=>`<button type="button" data-day="${iso(d)}" aria-pressed="${iso(d)===iso(day())}">${d.toLocaleDateString('en-IN',{weekday:'short'})}<b>${d.getDate()}</b>${d.toLocaleDateString('en-IN',{month:'short'})}</button>`).join('')}</div><p class="when" id="when" role="status">${ico('clock')}Once your order is paid for, Kajal will confirm the time on WhatsApp.</p></div>
 <div class="blk"><h3>Anything Kajal should know?</h3><textarea id="note" rows="1" maxlength="300" aria-label="Note for Kajal" placeholder="Add a note (optional)">${esc(st.note)}</textarea></div>
 <div class="blk"><h3>Bill</h3><dl class="bill"><div><dt>${count()} item${count()>1?'s':''}*</dt><dd>${rs(total())}</dd></div><div><dt>Delivery</dt><dd id="fee">${fee()}</dd></div><div class="sum"><dt>Total</dt><dd>${rs(total())}</dd></div></dl><p class="safe">*${PHOTO}</p></div><div class="blk">${has(L.map(l=>l.x))}</div></div></div>
 <div class="foot"><div class="moved" id="late" role="status" hidden>${ico('clock')}<span><b>Kajal will confirm the time on WhatsApp</b>It’s past 10 pm, so tomorrow’s order won’t ${st.how==='pickup'?'be ready':'arrive'} early in the morning.</span></div>${phone?`<a class="big wa" id="placeit" target="_blank" rel="noopener">${ico('chat')}Place on WhatsApp, ${rs(total())}</a><p>Opens WhatsApp with your order typed in</p>`:`<a class="big" href="#scan" data-h="scan">Place order, ${rs(total())}</a><p>Next, scan a code to finish on your phone</p>`}</div>`;
 c.querySelector('.body').scrollTop=y;late();link();const on=c.querySelector('.days [aria-pressed=true]');if(on.offsetLeft>240)on.parentElement.scrollLeft=on.offsetLeft-120}
// some browsers refuse the modern way to copy, so there is an older one behind it
async function copy(text){let ok=true;try{await navigator.clipboard.writeText(text)}catch{const t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;opacity:0';$('cart').append(t);t.select();ok=document.execCommand('copy');t.remove()}toast(ok?'Order copied':'Couldn’t copy the order')}
function scan(){const n=count(),long=pack(true).length>1000,text=pack(!long);
 $('cart').innerHTML=head.replace('Your order','Scan with your phone')+`<div class="body"><div class="scan"><div class="code" id="code"></div><p class="sum">${n} item${n>1?'s':''}, ${rs(total())}</p>
 <ol><li><i>1</i>Open the camera on your phone.</li><li><i>2</i>Point it at the code and tap the link.</li><li><i>3</i>Your cart opens there. Tap Place on WhatsApp.</li></ol>${long?`<p class="safe">Please type your ${[st.how==='delivery'&&st.addr.trim()&&'address',st.note.trim()&&'note'].filter(Boolean).join(' and ')} again on your phone.</p>`:''}
 <button type="button" class="link" data-new>Order placed? Start a new one</button></div></div>
 <div class="foot"><a class="big ghost" id="placeit" target="_blank" rel="noopener">${ico('chat')}Use WhatsApp on this device</a><div class="also"><button type="button" class="link" data-copy>Copy order</button><a class="link" href="tel:+${SHOP.phone}">Call +91 70939 90902</a></div></div>`;link();drawCode($('code'),text)}
// a question for Kajal from a laptop or tablet: the code opens WhatsApp on the phone, with the message typed in
let asking='Hi Kajal! I have a question.';addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a)asking=a.dataset.ask},true);
function askPage(){$('cart').innerHTML=head.replace('Your order','Ask Kajal on WhatsApp')+`<div class="body"><div class="scan"><div class="code" id="code"></div><p class="say">${esc(asking)}</p>
 <ol><li><i>1</i>Open the camera on your phone.</li><li><i>2</i>Point it at the code and tap the link.</li><li><i>3</i>WhatsApp opens with this message. Press send.</li></ol></div></div>
 <div class="foot"><a class="big ghost" href="${esc(wa(asking))}" target="_blank" rel="noopener">${ico('chat')}Use WhatsApp on this device</a><div class="also"><a class="link" href="tel:+${SHOP.phone}">Call +91 70939 90902</a></div></div>`;drawCode($('code'),wa(asking))}
// ---------- choosing a place: search for it, or move the map under the pin. The map is fetched only when it is opened ----------
// Each map answers the same way: open() draws it, find() searches, near() names a spot.
let M=null;const fetchJS=(src,css)=>new Promise((ok,no)=>{const s=document.createElement('script');let n=css?2:1;const one=()=>--n||ok();s.src=src;s.onload=one;s.onerror=no;document.head.append(s);if(css){const c=document.createElement('link');c.rel='stylesheet';c.href=css;c.onload=one;c.onerror=no;document.head.append(c)}});
const within=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(no,ms))]),unique=a=>[...new Set(a.filter(Boolean))];
const free=(()=>{let lib;const seen={},ask=async(path,q)=>{const u=MAP.find+path+'?'+new URLSearchParams({...q,lang:'en'});if(seen[u])return seen[u];const r=await fetch(u);if(!r.ok)throw r.status;return seen[u]=(await r.json()).features||[]};
 const words=f=>{const p=f.properties;return unique([p.name,[p.housenumber,p.street].filter(Boolean).join(' '),p.locality,p.district,p.city])},short=f=>{const p=f.properties;return unique([words(f)[0],p.district||p.locality||p.city]).join(', ')};
 return{async open(el,at,zoom,on){await(lib??=fetchJS(SITE.root+'map/leaflet-1.9.4.js',SITE.root+'map/leaflet-1.9.4.css').catch(e=>{lib=null;throw e}));if(!el.isConnected)return;const L=window.L,m=L.map(el,{zoomControl:false,minZoom:10,attributionControl:false}).setView(at,zoom);let seen=false,bad=0,over=false;
   L.control.attribution({position:'bottomleft',prefix:false}).addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors').addTo(m);if(!phone)L.control.zoom({position:'bottomright'}).addTo(m);
   L.tileLayer(MAP.tiles,{maxZoom:19}).on('tileload',()=>seen=true).on('tileerror',()=>{if(!seen&&!over&&++bad>5){over=true;on.broken()}}).addTo(m);
   m.on('movestart',on.move).on('dragstart',on.drag).on('moveend',()=>{const c=m.getCenter();on.rest(c.lat,c.lng)});
   return{to:(a,b)=>m.setView([a,b],17,{animate:!calm}),end:()=>m.remove()}},
  find:async q=>(await ask('api/',{q,limit:6,lat:MAP.start[0],lon:MAP.start[1],bbox:MAP.box.join(',')})).filter(f=>words(f).length).map(f=>{const [title,...more]=words(f),[b,a]=f.geometry.coordinates;return{title,more:more.join(', '),name:short(f),spot:async()=>[a,b]}}),
  near:async(a,b)=>{const [f]=await ask('reverse',{lat:a,lon:b,limit:1});return f?short(f):''}}})();
const google=(()=>{let lib,token;const G=()=>window.google.maps,[west,south,east,north]=MAP.box;
 return{async open(el,at,zoom,on){await(lib??=new Promise((ok,no)=>{window.kremilioMap=ok;window.gm_authFailure=()=>{usual=free;on.refused()};fetchJS(`https://maps.googleapis.com/maps/api/js?key=${googleKey}&v=weekly&loading=async&libraries=places&language=en&region=IN&callback=kremilioMap`).catch(no)}));if(!el.isConnected)return;const{Map:Draw}=await G().importLibrary('maps');if(!el.isConnected)return;
   const m=new Draw(el,{center:{lat:at[0],lng:at[1]},zoom,minZoom:10,disableDefaultUI:true,zoomControl:!phone,gestureHandling:'greedy',clickableIcons:false}),T=[];let first=true,moving=false;
   T.push(m.addListener('center_changed',()=>{if(!first&&!moving){moving=true;on.move()}}),m.addListener('dragstart',on.drag),m.addListener('idle',()=>{if(first){first=false;return}if(!moving)return;moving=false;const c=m.getCenter();on.rest(c.lat(),c.lng())}));
   return{to:(a,b)=>{m.setZoom(17);m.panTo({lat:a,lng:b})},end:()=>T.forEach(t=>t.remove())}},
  async find(q){const{AutocompleteSuggestion:A,AutocompleteSessionToken:S}=await G().importLibrary('places');token??=new S();const{suggestions}=await A.fetchAutocompleteSuggestions({input:q,sessionToken:token,locationRestriction:{west,south,east,north},language:'en',region:'in'});
   return suggestions.map(s=>s.placePrediction).filter(Boolean).slice(0,6).map(p=>{const title=p.mainText?.text||p.text.text,more=p.secondaryText?.text||'';return{title,more,name:unique([title,more.split(', ')[0]]).join(', '),spot:async()=>{const l=p.toPlace();token=null;await l.fetchFields({fields:['location']});return[l.location.lat(),l.location.lng()]}}})},
  async near(a,b){const{Geocoder:N}=await G().importLibrary('geocoding'),{results}=await new N().geocode({location:{lat:a,lng:b}}),r=results.find(x=>!x.types.includes('plus_code'));return r?r.formatted_address.split(', ').filter(t=>!/^[\dA-Z]{4,}\+[\dA-Z]{2,}/.test(t)).slice(0,2).join(', '):''}}})();
let usual,googleKey;const whichMap=async()=>usual??=await within(fetch(SITE.root+'map/google-key.txt',{cache:'no-cache'}).then(r=>r.ok?r.text():''),4000).catch(()=>'').then(t=>(googleKey=/^AIza[\w-]{30,}$/.exec(t.trim())?.[0])?google:free);
function mapPage(){
 const c=$('cart');c.innerHTML=head.replace('Your order','Choose the place')+`<div class="map"><div id="map"></div><svg class="drop" viewBox="0 0 36 46" aria-hidden="true"><path d="M18 45C14 36 3 29 3 17.500a15 15 0 0 1 30 0C33 29 22 36 18 45Z"/><circle cx="18" cy="17.500" r="5"/></svg>
 <div class="find" role="search"><label>${ico('find')}<input id="find" type="search" maxlength="80" autocomplete="off" enterkeyhint="search" aria-label="Search for a place" placeholder="Search area, building or street"></label><div id="found" role="status" hidden></div></div></div>
 <div class="foot"><p id="spot" role="status"></p><button type="button" class="big" id="use" disabled>Deliver here</button></div>`;
 const S=$('spot'),use=$('use'),box=$('find'),out=$('found'),pin=c.querySelector('.drop'),el=$('map'),say=(a,b)=>S.innerHTML=`<b>${a}</b>${b}`,list=html=>{out.innerHTML=html;out.hidden=!html};let at=null,fixed=null,wait,typing,turnOf=0;
 const show=()=>{const f=isFree(at.km),t=about(at.km);use.disabled=false;say(esc(at.name||'Pinned place'),`${t[0].toUpperCase()+t.slice(1)} away. ${f?'Delivery is free.':f===null?'That may be too far, so check with Kajal.':'You pay the Rapido fare.'}`)};
 say('Move the map to the place','Or search for it at the top.');
 use.onclick=()=>{turn++;looking=false;st.loc=at;st.near=isFree(at.km);save();where();back()};
 const sorry='<p>The search isn’t working right now. You can still move the map to the place.</p>';
 async function find(){const q=box.value.trim(),me=++turnOf;if(q.length<3)return list('');
  try{const F=await within(usual.find(q),8000);if(me!==turnOf||!out.isConnected)return;
   if(!F.length)return list('<p>Nothing found near Hyderabad. Try the area or a street, then move the map.</p>');
   list(F.map((f,i)=>`<button type="button" data-i="${i}">${ico('pin')}<span><b>${esc(f.title)}</b>${esc(f.more)}</span></button>`).join(''));
   out.onclick=async e=>{const b=e.target.closest('[data-i]');if(!b||!M)return;const f=F[b.dataset.i],mine=++turnOf;box.value=f.title;list('');box.blur();try{const [a,l]=await within(f.spot(),8000);if(mine!==turnOf||!M)return;fixed={a,b:l,name:f.name};at=picked(a,l,f.name);show();M.to(a,l)}catch{if(mine===turnOf)list(sorry)}}
  }catch{if(me===turnOf&&out.isConnected)list(sorry)}}
 box.oninput=()=>{clearTimeout(typing);typing=setTimeout(find,350)};
 box.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=out.querySelector('button');if(b)b.click();else{clearTimeout(typing);find()}}else if(e.key==='Escape'&&!out.hidden){e.stopPropagation();list('')}else if(e.key==='ArrowDown'){e.preventDefault();out.querySelector('button')?.focus()}};
 out.onkeydown=e=>{const n={ArrowDown:'nextElementSibling',ArrowUp:'previousElementSibling'}[e.key];if(n){e.preventDefault();(document.activeElement[n]||box).focus()}else if(e.key==='Escape'){e.stopPropagation();list('');box.focus()}};
 // without the map the order still works: the address is typed instead
 const broken=t=>{if(!el.isConnected)return;M?.end();M=null;c.querySelector('.map').classList.add('off');el.innerHTML=`<p>${t}</p>`;say('Type the address instead','Go back and fill in the address box.');use.hidden=true};
 if(framed)return broken('The map opens only on kremilio.in.');
 const s=st.loc;if(s){at=picked(s.a,s.b,s.name||'');show()}
 const on={move(){pin.classList.add('up');clearTimeout(wait)},drag:()=>list(''),broken:()=>broken('The map couldn’t load.'),refused:()=>el.isConnected&&mapPage(), // Google turned the key down: the page starts again with the other map
  rest(a,b){pin.classList.remove('up');const k=[fixed,s].find(o=>o&&Math.abs(o.a-a)+Math.abs(o.b-b)<2e-4);at=picked(a,b,k?.name||'');show();clearTimeout(wait);if(k?.name)return;const mine=at;
   wait=setTimeout(async()=>{try{const n=await within(usual.near(mine.a,mine.b),8000);if(n&&at===mine&&S.isConnected){mine.name='Near '+n;show()}}catch{}},600)}};
 const start=()=>whichMap().then(w=>within(w.open(el,s?[s.a,s.b]:MAP.start,s?16:13,on),15000)).then(m=>{if(!m)return;if(el.isConnected)M=m;else m.end()});
 M?.end();M=null;start().catch(()=>{if(usual===google&&el.isConnected){usual=free;return start()}throw 0}).catch(()=>broken('The map couldn’t load.'))}
function sent(){$('cart').innerHTML=`<div class="body"><div class="none"><span class="tick">${ico('chat')}</span><h3 id="c-name">Now press send in WhatsApp</h3><p>Your order is typed in and ready. It reaches Kajal once you send it, and she’ll confirm it there.</p><a class="big wa" href="${esc(wa(message()))}" target="_blank" rel="noopener">${ico('chat')}Open WhatsApp again</a><a class="link" href="#cart" data-h="cart">Change my order</a><button type="button" class="link" data-new>I’ve sent it. Start a new order</button><a class="link" href="https://www.instagram.com/kremiliobykajal/" target="_blank" rel="noopener">${ico('camera')}Follow @kremiliobykajal</a></div></div>`}
$('cart').addEventListener('input',e=>{if(e.target.id==='addr')st.addr=e.target.value;if(e.target.id==='note')st.note=e.target.value;save();link()});
$('cart').addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset,k=b.closest('.line')?.dataset.k;let hit=true;
 if(d.d)put(k,+d.d);else if('rm'in d)put(k,-99);else if(d.how)st.how=d.how;else if('unloc'in d)st.loc=null,st.near=null,where();else if(d.day)st.day=d.day;
 else if('copy'in d)return void copy(message().replace(/\*/g,''));
 else if('loc'in d)return locate();else if('map'in d)return go('map');else if('new'in d){arrived=false;st=fresh();save();bar();where();return go('menu')}else hit=false;
 if(hit){save();cart();if(d.day)$('when')?.classList.add('ping')}if(b.id==='placeit')setTimeout(()=>go('sent'),350)});

// ---------- moving between pages; the site opens on Home, and the phone's back button works too ----------
const trail=[];let now=null,base='menu',quiet=false,cartAt=0;
// a page leaves with a short movement, unless the phone already showed one for its own back gesture
const small=()=>innerWidth<760,iphone=/iPhone|iPod/.test(navigator.userAgent),gone=(el,off)=>{clearTimeout(el.t);el.classList.remove('bye');if(!off||el.hidden)return void(el.hidden=off);if(calm||quiet||document.hidden)return void(el.hidden=true);el.classList.add('bye');el.t=setTimeout(()=>{el.hidden=true;el.classList.remove('bye')},small()?230:150)};
const OVER=['cart','scan','sent','ask','map'],known=h=>h in AT||OVER.includes(h);
// which page the address stands for: /eggless-tiramisu/, or an older link such as #item-tiramisu-classic
const atPath=()=>{const p=location.pathname.slice(SITE.root.length).replace(/index\.html$/,'').replace(/([^/])$/,'$1/');return BY[p]||'home'};
const here=()=>{const x=location.hash.slice(1);if(known(x))return x;return SITE.hash?'home':atPath()};
const url=h=>SITE.hash||OVER.includes(h)?location.pathname+'#'+h:to(h);
const go=h=>{if(here()===h)return route();if(SITE.hash){location.hash=h;return}history.pushState(null,'',url(h));route()},back=()=>{if(trail.length)history.back();else go(OVER.includes(now)&&!arrived&&!SITE.hash?atPath():base)};
// links work as usual with a new tab; a plain tap changes the page without loading it again
addEventListener('click',e=>{const a=e.target.closest('a[data-h]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(['menu','home'].includes(a.dataset.h))scrollTo(0,0);go(a.dataset.h)});
addEventListener('click',e=>{if(e.target.closest('[data-back]')||e.target===$('shade'))back()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('shade').hidden)back()});
function route(){
 if(location.hash.startsWith('#order=')){const ok=unpack(location.hash.slice(1));history.replaceState(null,'',url(ok?'cart':'menu'));bar();where()}
 let h=here();if((h==='sent'||h==='scan')&&!count())h='cart';if(h==='map'&&now===null){h='cart';history.replaceState(null,'',url(h))}const id=h.startsWith('item-')&&h.slice(5);if(!SITE.hash&&location.hash&&!OVER.includes(h))history.replaceState(null,'',url(h)); // an older # link gets its new address
 if(now!==null&&h!==now){if(trail[trail.length-1]===h)trail.pop();else trail.push(now)}
 const was=now;now=h;const order=OVER.includes(h),over=id||order;
 // the first page arrives already drawn, so it is left as it is
 const drawn=was===null&&document.documentElement.dataset.page===h;
 if(was==='cart')cartAt=$('cart').querySelector('.body')?.scrollTop||0;
 const draw=()=>{if(M&&h!=='map'){M.end();M=null}
  if(!over&&(h!==base||was===null)){const top=base==='home';base=h;$('home').hidden=h!=='home';$('menu').hidden=h==='home';if(h!=='home'){const y=$('menu').querySelector('.top').offsetHeight;menu(h==='menu'?'':h,drawn);if(top&&was!==null)scrollTo(0,0);else if(was!==null&&scrollY>y)scrollTo(0,y)}else{slider();if(was!==null)scrollTo(0,0)}}
  if(was===null&&over){menu('',drawn);$('home').hidden=true;$('menu').hidden=false} // opened from a link to one item or the cart
  if(id&&!(OVER.includes(was)&&sel?.x.id===id))item(id,drawn||!sel&&document.documentElement.dataset.page===h);if(h==='cart'){cart();if(OVER.includes(was)&&was!=='cart'){const b=$('cart').querySelector('.body');if(b)b.scrollTop=cartAt}}if(h==='map')mapPage();if(h==='scan')scan();if(h==='sent')sent();if(h==='ask')askPage();const I=$('item');if(!order){if(OVER.includes(was)&&!id)I.hidden=true;else gone(I,!id)}I.inert=order;if(order)$('cart').classList.toggle('deep',!I.hidden);gone($('cart'),!order);gone($('shade'),!over);$('go').inert=order;$('app').inert=!!over;document.documentElement.classList.toggle('lock',!!over);
  if(!order)document.title=titleOf(h);
 };
 draw();mouse?play([]):middle();
 if(over){$('toast').classList.remove('on');setTimeout(()=>$(id?'item':'cart').querySelector('.back,.big')?.focus({preventScroll:true}),60)}}
for(const e of ['popstate','hashchange'])addEventListener(e,v=>{if(here()===now&&!location.hash.startsWith('#order='))return;quiet=v.hasUAVisualTransition??iphone;route();quiet=false});
// on a laptop the page keeps its scrollbar, so nothing shifts; the wheel just doesn't move it while something is open
for(const i of ['shade','item','cart'])$(i).addEventListener('wheel',e=>{const b=e.target.closest('.body,.info,.map,textarea');if(!b||!b.matches('.map')&&b.scrollHeight<=b.clientHeight)e.preventDefault()},{passive:false});
const hot=window.claude?.hot;hot?.snapshot?.(()=>st);
if(st.loc){st.loc.km=far(st.loc.a,st.loc.b);st.near=isFree(st.loc.km)} // a saved location is measured again, in case the kitchen's point has changed
// ---------- brownie photos change from 4 to 6 on one card at a time: the card under the cursor or, on a touch screen, the cards of the row in the middle, in turn ----------
const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;let live=[],beat,settle;
function play(cards){if(cards.length===live.length&&cards.every((c,i)=>c===live[i]))return;clearTimeout(beat);live.forEach(c=>c.classList.remove('six'));live=cards;if(!cards.length||calm)return;let i=0,on=false;
 const step=()=>{on=!on;cards[i].classList.toggle('six',on);if(!on)i=(i+1)%cards.length;beat=setTimeout(step,on?2000:cards[1]?700:1800)};beat=setTimeout(step,mouse?250:600)}
const middle=()=>{clearTimeout(settle);settle=setTimeout(()=>{if($('menu').hidden||$('app').inert||document.hidden)return play([]);const at=all('#list .card').filter(c=>c.querySelector('.two')).map(c=>[c,c.getBoundingClientRect()]).filter(([,r])=>r.top<innerHeight*.8&&r.bottom>innerHeight*.2),off=([,r])=>Math.abs(r.top+r.height/2-innerHeight/2),best=at.reduce((m,x)=>!m||off(x)<off(m)-2?x:m,null);play(best?at.filter(([,r])=>Math.abs(r.top-best[1].top)<4).map(([c])=>c):[])},180)};
if(mouse){const over=e=>{const c=e.target.closest?.('.card');play(c?.querySelector('.two')?[c]:[])};for(const e of ['pointerover','focusin'])$('list').addEventListener(e,over);for(const e of ['pointerleave','focusout'])$('list').addEventListener(e,()=>play([]))}
else for(const e of ['scroll','resize','visibilitychange'])(e==='visibilitychange'?document:window).addEventListener(e,middle,{passive:true});
bar();where();ask();route();
// once the tabs reach the top of the screen, they leave room for the cart
const tabs=document.querySelector('.tabs');new IntersectionObserver(([e])=>tabs.classList.toggle('stuck',!e.isIntersecting&&e.boundingClientRect.bottom<=0)).observe(document.querySelector('.top'));
hot?.ready?.(d=>{if(d&&d.cart&&!Object.keys(st.cart).length){st={...st,...d};bar();where();if(now==='cart')cart()}});
document.documentElement.classList.remove('hold');
}
