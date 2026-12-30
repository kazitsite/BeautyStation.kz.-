const K='catalog about contacts cart title quote quote2 intro go write more up total order add search found empty removed added all makeup face body perf hair acc new hit sd sa sb hello music'.split(' ');
const L={
ru:'Каталог|О магазине|Контакты|Корзина|Искусство вашей красоты|«Красота начинается с любви к себе»|«Заботиться о себе — это тоже красиво»|Бутик косметики: макияж, уход и парфюмерия в одном каталоге.|Перейти в каталог|Связаться с нами|Показать ещё|Наверх|Итого|Оформить заказ|В корзину|Поиск по бренду или названию|Товаров|Ничего не найдено|Удалено из корзины|Добавлено в корзину|Все|Макияж|Уход за лицом|Уход за телом|Парфюмерия|Уход за волосами|Аксессуары|Новинки|Популярное|По умолчанию|Сначала дешевле|Сначала дороже|Здравствуйте! Мой заказ|Положите music.mp3 рядом с сайтом',
kk:'Каталог|Дүкен туралы|Байланыс|Себет|Сұлулығыңыздың өнері|«Сұлулық өзіңді сүюден басталады»|«Өзіңе қамқор болу да әдемі»|Косметика бутигі: макияж, күтім және парфюмерия бір каталогта.|Каталогқа өту|Бізбен байланысу|Тағы көрсету|Жоғары|Барлығы|Тапсырыс беру|Себетке|Бренд немесе атауы бойынша іздеу|Тауар саны|Ештеңе табылмады|Себеттен жойылды|Себетке қосылды|Барлығы|Макияж|Бет күтімі|Дене күтімі|Парфюмерия|Шаш күтімі|Аксессуарлар|Жаңа тауарлар|Танымал|Әдепкі бойынша|Алдымен арзаны|Алдымен қымбаты|Сәлеметсіз бе! Менің тапсырысым|music.mp3 файлын сайт қасына қойыңыз',
en:'Catalog|About|Contacts|Cart|The art of your beauty|“Beauty begins with loving yourself”|“Caring for yourself is beautiful too”|A cosmetics boutique: makeup, care and fragrance in one catalog.|Open catalog|Contact us|Show more|Back to top|Total|Place order|Add to cart|Search brand or product|Products|Nothing found|Removed from cart|Added to cart|All|Makeup|Face care|Body care|Fragrance|Hair care|Accessories|New|Popular|Default order|Price: low to high|Price: high to low|Hello! My order|Put music.mp3 next to the site files'};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),P=window.PRODUCTS;
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('lang'),cat='all',limit=24,cart={};try{cart=JSON.parse(get('cart'))||{}}catch{}
const t=k=>L[lang||'ru'].split('|')[K.indexOf(k)],money=n=>n.toLocaleString('ru-RU')+' ₸',esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),find=id=>P.find(p=>p.id===id);
const img=p=>`<img src="${esc(p.photo||'-')}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 font-size=%2216%22 fill=%22%23b8934a%22>BS.KZ</text></svg>'">`;
const svg=d=>`<svg viewBox="0 0 24 24">${d}</svg>`,phone='<path d="M8 4l2 5-2 1.5c1.3 2.700 2.800 4.200 5.500 5.500L15 14l5 2v3c0 1-1 2-2 1.800C10 20 4 14 3.200 6 3 5 4 4 5 4z"/>';
const S=[['Instagram','https://www.instagram.com/beautystationkz?evlk=cHB5aXA0Z29zNmQ0&utm_source=qr',svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>')],['WhatsApp','https://wa.me/77006005003',svg('<path d="M3 21l1.500-5A9 9 0 1 1 8 19.500z"/><path transform="translate(6 6) scale(.5)" d="M8 4l2 5-2 1.500c1.300 2.700 2.800 4.200 5.500 5.500L15 14l5 2v3c0 1-1 2-2 1.800C10 20 4 14 3.200 6 3 5 4 4 5 4z"/>')],['2GIS','https://2gis.kz/almaty/geo/70000001119342332/76.948468,43.219166','2ГИС'],['Phone','tel:+77006005003',svg(phone)]];
$$('.social').forEach(e=>e.innerHTML=S.map(([n,u,i])=>`<a href="${u}" aria-label="${n}" title="${n}" ${u[0]=='t'?'':'target="_blank" rel="noopener"'}>${i}</a>`).join(''));
$$('.lang').forEach(e=>e.innerHTML=[['ru','🇷🇺 RU'],['kk','🇰🇿 ҚАЗ'],['en','🇬🇧 EN']].map(([k,n])=>`<button data-lang="${k}">${n}</button>`).join(''));
function list(){const q=$('#q').value.toLowerCase(),s=$('#sort').value;
let a=P.filter(p=>(cat=='all'||(cat=='new'||cat=='hit'?p[cat]:p.cat==cat))&&(p.brand+' '+p.name).toLowerCase().includes(q));
if(s!='sd')a.sort((x,y)=>s=='sa'?x.price-y.price:y.price-x.price);
$('#found').textContent=a.length?t('found')+': '+a.length:t('empty');
$('#grid').innerHTML=a.slice(0,limit).map(p=>`<article class="card"><button class="ph" data-open="${p.id}">${img(p)}</button><small>${esc(p.brand)}</small><h3>${esc(p.name)}</h3><b>${money(p.price)}</b><button class="btn" data-add="${p.id}">${t('add')}</button></article>`).join('');
$('#more').hidden=a.length<=limit}
function draw(){let n=0,sum=0,lines=[];
$('#items').innerHTML=Object.entries(cart).map(([id,q])=>{const p=find(id);if(!p)return'';n+=q;sum+=q*p.price;lines.push(`• ${p.brand} — ${p.name}\n  ${q} × ${money(p.price)} = ${money(q*p.price)}`);
return`<div class="row"><div class="ph">${img(p)}</div><div><b>${esc(p.name)}</b><br>${money(p.price)}<br><button data-q="${id}" data-d="-1">−</button>${q}<button data-q="${id}" data-d="1">+</button></div><div>${money(q*p.price)}<br><button data-del="${id}">✕</button></div></div>`}).join('');
$('#count').textContent=n;$('#sum').textContent=money(sum);const o=$('#order');o.hidden=!n;o.href='https://wa.me/77006005003?text='+encodeURIComponent(`BEAUTY STATION.KZ\n${t('hello')}:\n\n${lines.join('\n')}\n\n${t('total')}: ${money(sum)}`);set('cart',JSON.stringify(cart))}
function render(){document.documentElement.lang=lang||'ru';$$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#q').placeholder=t('search');
const s=$('#sort').value||'sd';$('#sort').innerHTML=['sd','sa','sb'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');$('#sort').value=s;
$('#cats').innerHTML=['all','makeup','face','body','perf','hair','acc','new','hit'].map(k=>`<button data-cat="${k}" class="${k==cat?'on':''}">${t(k)}</button>`).join('');
$$('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang==(lang||'ru')));list();draw()}
let timer;function toast(k){const e=$('#toast');e.textContent=t(k);e.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('on'),2000)}
function panel(on){$('#cart').classList.toggle('on',on);$('#shade').classList.toggle('on',on);document.body.style.overflow=on?'hidden':''}
let ctx,gain,playing=false;
async function music(){const a=$('#audio');playing=!playing;$('#music').classList.toggle('on',playing);
if(!playing){a.pause();ctx&&ctx.suspend();return}
if(ctx){ctx.resume();return}
try{a.volume=.35;await a.play()}catch{ /* нет music.mp3: мягкий синтезированный аккорд */
ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();gain=ctx.createGain();gain.connect(ctx.destination);gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.05,ctx.currentTime+3);
[174.6,220,261.6,329.6].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),d=ctx.createGain();o.frequency.value=f;g.gain.value=.25;l.frequency.value=.05+i*.03;d.gain.value=.2;l.connect(d).connect(g.gain);o.connect(g).connect(gain);o.start();l.start()})}}
document.addEventListener('click',e=>{const b=e.target.closest('button,a,dialog,#shade,#zoom img');if(!b)return;const d=b.dataset;
if(d.lang){lang=d.lang;set('lang',lang);$('#pick').close();render()}
if(d.cat){cat=d.cat;limit=24;render()}
if(d.add){cart[d.add]=(cart[d.add]||0)+1;draw();toast('added');$('#cartBtn').animate([{scale:1.2},{scale:1}],400)}
if(d.q){cart[d.q]+=+d.d;if(cart[d.q]<1)delete cart[d.q];draw()}
if(d.del){delete cart[d.del];draw();toast('removed')}
if(d.open){const p=find(d.open);$('#detail').innerHTML=`<button class="ph" data-zoom="${p.id}">${img(p)}</button><div><p>${esc(p.brand)}</p><h3>${esc(p.name)}</h3><p>${money(p.price)}</p><p>${esc(p.desc)}</p><button class="btn" data-add="${p.id}">${t('add')}</button></div>`;$('#modal').showModal()}
if(d.zoom){const i=$('#zoom img');i.className='';i.src=find(d.zoom).photo;$('#zoom').showModal()}
if(b.matches('#zoom img'))b.classList.toggle('on');
if(b.matches('dialog:not(#pick)')&&e.target===b)b.close();
if(b.matches('.x')){b.closest('dialog')?.close();panel(false)}
if(b.id=='shade')panel(false);if(b.id=='cartBtn')panel(true);if(b.id=='music')music();
if(b.id=='more'){limit+=24;list()}
if(b.id=='burger')$('#nav').classList.toggle('on');else if(b.closest('#nav'))$('#nav').classList.remove('on')});
$('#q').oninput=()=>{limit=24;list()};$('#sort').onchange=list;
$('#heroImg').referrerPolicy='no-referrer';$('#heroImg').src=(P.find(p=>p.photo.includes('goldapple')||p.photo.includes('yandex'))||P[0]).photo;
render();setTimeout(()=>{$('#intro').remove();if(!lang)$('#pick').showModal()},3000);
