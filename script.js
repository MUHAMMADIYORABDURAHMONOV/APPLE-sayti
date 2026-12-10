const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('as_'+k))??d}catch(e){return d}};
const set=(k,v)=>localStorage.setItem('as_'+k,JSON.stringify(v));
let li=get('lang',0),theme=get('theme','light'),cart=get('cart',[]),fav=get('fav',[]),WEB=get('web',{});
const L=s=>s.split('|')[li];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const T={home:'Bosh sahifa|Home|Главная',acc:'Aksessuarlar|Accessories|Аксессуары',contact:'Aloqa|Contact|Контакты',hero:'Pro darajadagi kamera va unumdorlik.|Pro camera and performance.|Камера и мощность уровня Pro.',buy:'Xarid qilish|Shop now|Купить',new:'Yangi mahsulotlar|New products|Новинки',best:'Eng ko‘p sotilgan|Best sellers|Хиты продаж',sale:'Chegirmalar|Deals|Скидки',popular:'Mashhur mahsulotlar|Popular|Популярное',news:'Yangiliklar va takliflar|News and offers|Новости и предложения',search:'Qidirish|Search|Поиск',reset:'Tozalash|Reset|Сбросить',all:'Barcha kategoriyalar|All categories|Все категории',sort:'Saralash|Sort|Сортировка',up:'Yuqoriga|Back to top|Наверх',
disclaimer:'Demo loyiha. Apple Inc. bilan bog‘liq emas, rasmiy do‘kon emas.|Demo project. Not affiliated with Apple Inc.; not an official store.|Демо-проект. Не связан с Apple Inc. и не является официальным магазином.',
details:'Batafsil|Details|Подробнее',add:'Savatga|Add to bag|В корзину',color:'Rang|Color|Цвет',specs:'Xususiyatlar|Specs|Характеристики',cart:'Savat|Bag|Корзина',favs:'Sevimlilar|Favorites|Избранное',empty:'Hozircha bo‘sh|Nothing here yet|Пока пусто',total:'Jami|Total|Итого',remove:'O‘chirish|Remove|Удалить',order:'Buyurtma berish|Checkout|Оформить заказ',confirm:'Tasdiqlash|Confirm order|Подтвердить',
login:'Kirish|Login|Войти',register:'Ro‘yxatdan o‘tish|Register|Регистрация',logout:'Chiqish|Logout|Выйти',name:'Ism|First name|Имя',surname:'Familiya|Last name|Фамилия',email:'Email|Email|Эл. почта',phone:'Telefon|Phone|Телефон',pass:'Parol|Password|Пароль',pass2:'Parolni tasdiqlang|Confirm password|Повторите пароль',address:'Manzil|Delivery address|Адрес доставки',msg:'Xabar|Message|Сообщение',send:'Yuborish|Send|Отправить',
req:'Maydonni to‘ldiring|Fill in this field|Заполните поле',bad:'Noto‘g‘ri qiymat|Invalid value|Неверное значение',short:'Kamida 6 belgi|At least 6 characters|Минимум 6 символов',match:'Parollar mos emas|Passwords do not match|Пароли не совпадают',exists:'Bu email band|Email already registered|Email уже занят',wrong:'Email yoki parol xato|Wrong email or password|Неверный email или пароль',
okReg:'Ro‘yxatdan o‘tdingiz|Registered successfully|Регистрация успешна',okIn:'Xush kelibsiz|Welcome|Добро пожаловать',okAdd:'Savatga qo‘shildi|Added to bag|Добавлено в корзину',saved:'Demo: faqat shu brauzerda saqlandi, serverga yuborilmadi|Demo: saved in this browser only, not sent to a server|Демо: сохранено только в браузере, на сервер не отправлено'};
const t=k=>L(T[k]);
const CATS=['iPhone','Mac','iPad','Watch','AirPods','Accessories'];
/* name,price,spec */
const DATA=[
'iPhone 17 Pro Max,1199,6.9″ A19 Pro;iPhone 17 Pro,1099,6.3″ A19 Pro;iPhone 17,799,6.3″ A19;iPhone Air,999,6.5″ A19 Pro;iPhone 17e,599,6.1″ A19;iPhone 16 Pro Max,1099,6.9″ A18 Pro;iPhone 16 Pro,899,6.3″ A18 Pro;iPhone 16,699,6.1″ A18;iPhone 16 Plus,799,6.7″ A18;iPhone 16e,499,6.1″ A18;iPhone 15,599,6.1″ A16;iPhone 15 Plus,699,6.7″ A16',
'MacBook Pro 14 M5,1599,14″ M5;MacBook Pro 14 M4 Pro,1799,14″ M4 Pro;MacBook Pro 16 M4 Pro,2499,16″ M4 Pro;MacBook Pro 16 M4 Max,3499,16″ M4 Max;MacBook Air 13 M5,1099,13″ M5;MacBook Air 15 M5,1299,15″ M5;MacBook Air 13 M4,899,13″ M4;MacBook Air 15 M4,1099,15″ M4;MacBook Neo,599,13″ A18 Pro',
'iPad Pro 11 M5,999,11″ M5;iPad Pro 13 M5,1299,13″ M5;iPad Air 11 M4,599,11″ M4;iPad Air 13 M4,799,13″ M4;iPad mini,499,8.3″ A17 Pro;iPad A16,349,11″ A16;iPad Air M3,499,11″ M3',
'Apple Watch Series 11,399,42/46 mm;Apple Watch Ultra 3,799,49 mm;Apple Watch SE 3,249,40/44 mm;Apple Watch Series 10,329,42/46 mm;Apple Watch Ultra 2,699,49 mm;Apple Watch Series 9,299,41/45 mm',
'AirPods Pro 3,249,ANC USB-C;AirPods Pro 2,199,ANC USB-C;AirPods Max 2,549,ANC over-ear;AirPods Max,479,ANC over-ear;AirPods 4,129,USB-C;AirPods 4 ANC,179,ANC USB-C',
'Magic Mouse,79,Bluetooth USB-C;Magic Keyboard,99,Bluetooth USB-C;Magic Trackpad,129,Bluetooth USB-C;Apple Pencil Pro,129,iPad;Apple Pencil USB-C,79,iPad;AirTag,29,Find My;MagSafe Charger,39,25 W;Apple 20W USB-C Power Adapter,19,20 W;Apple USB-C cable,19,1 m;iPhone 17 Silicone Case,49,MagSafe;iPhone 17 Pro Clear Case,49,MagSafe;iPad Smart Folio,79,iPad'];
const NEWID=['iPhone 17','iPhone Air','M5','Neo','M4','Series 11','Ultra 3','SE 3','Pro 3','Max 2'];
const P=DATA.flatMap((s,c)=>s.split(';').map(x=>[c,...x.split(',')])).map(([c,n,pr,spec],i)=>{const off=i%4==1?10:0;return{i,c,n,spec,old:+pr,off,price:Math.round(pr*(100-off)/100),isNew:NEWID.some(k=>n.includes(k)),sold:i*37%101}});
const DESC=['kuchli kamera va yorqin displey|a capable camera and bright display|мощная камера и яркий дисплей','ish va o‘qish uchun tez noutbuk|a fast laptop for work and study|быстрый ноутбук для работы и учёбы','chizish va ishlash uchun planshet|a tablet for drawing and work|планшет для рисования и работы','salomatlik va mashqlarni kuzatadi|tracks health and workouts|следит за здоровьем и тренировками','simsiz va toza ovoz|wireless, clear sound|беспроводной чистый звук','Apple qurilmangiz uchun aksessuar|an accessory for your Apple device|аксессуар для устройства Apple'];
const COL=[['Qora|Black|Чёрный','#222'],['Kumush|Silver|Серебристый','#d7d7da'],['Ko‘k|Blue|Синий','#3f5c85']];
const money=n=>'$'+n.toLocaleString('en-US');
const price=p=>`<b>${money(p.price)}</b>${p.off?`<s>${money(p.old)}</s><span class="off">-${p.off}%</span>`:''}`;
/* images: images/photos/AS-1.jpg -> Wikimedia Commons -> drawing */
const img=(p,c='')=>`<img class="${c}" data-p="${p.i}" src="images/photos/AS-${p.i+1}.jpg" alt="${p.n}" loading="lazy">`;
document.addEventListener('error',e=>{const el=e.target;if(el.tagName!='IMG'||el.dataset.p==null)return;const i=el.dataset.p,d=`images/p${+i+1}.svg`;
 if(WEB[i]&&!el.dataset.w){el.dataset.w=1;el.src=WEB[i].u}else if(el.getAttribute('src')!=d)el.src=d},true);
async function photos(){const used=new Set(Object.values(WEB).map(w=>w.u));
 for(const p of P){if(!WEB[p.i]){try{const r=await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url&iiurlwidth=600&gsrsearch='+encodeURIComponent('filetype:bitmap '+p.n));
  const a=Object.values((await r.json()).query.pages).sort((a,b)=>a.index-b.index).map(x=>({u:x.imageinfo[0].thumburl,page:x.imageinfo[0].descriptionurl}));
  const w=a.find(x=>!used.has(x.u));if(!w)continue;used.add(w.u);WEB[p.i]=w;set('web',WEB)}catch(e){continue}}
  $$(`img[data-p="${p.i}"]`).forEach(el=>{if(el.getAttribute('src')==`images/p${p.i+1}.svg`){el.dataset.w=1;el.src=WEB[p.i].u}})}}
const colors=()=>`<select class="color" aria-label="${t('color')}">${COL.map((c,i)=>`<option value="${i}">${L(c[0])}</option>`).join('')}</select>`;
const btn=(a,id,txt,cls='')=>`<button type="button" class="${cls}" data-a="${a}" data-id="${id}">${txt}</button>`;
const card=p=>`<article class="card item">${img(p)}<h3>${p.n}</h3><div>${price(p)}</div><p>${p.n}: ${L(DESC[p.c])}.</p>${colors()}<div>${btn('add',p.i,t('add'),'btn')} ${btn('fav',p.i,fav.includes(p.i)?'♥':'♡')} ${btn('view',p.i,t('details'))}</div></article>`;
const grid=(id,a)=>$(id).innerHTML=a.map(card).join('')||`<p>${t('empty')}</p>`;
function list(){const q=$('#search').value.toLowerCase(),c=$('#cat').value,s=$('#sort').value;
 const a=P.filter(p=>p.n.toLowerCase().includes(q)&&(c===''||p.c==c)&&(!$('#onlyNew').checked||p.isNew));
 if(s)a.sort((x,y)=>s=='up'?x.price-y.price:y.price-x.price);grid('#list',a)}
const badge=()=>{$('#count').textContent=cart.reduce((s,x)=>s+x.q,0);$('#favCount').textContent=fav.length};
let tm;function toast(k){const el=$('#toast');($('#modal').open?$('#modal'):document.body).append(el);el.textContent=t(k);el.style.display='block';clearTimeout(tm);tm=setTimeout(()=>el.style.display='none',2800)}
const open=h=>{$('#body').innerHTML=h;if(!$('#modal').open)$('#modal').showModal()};
const total=()=>cart.reduce((s,x)=>s+P[x.id].price*x.q,0);
const field=(n,type='text')=>`<label>${t(n)}${type=='area'?`<textarea name="${n}"></textarea>`:`<input name="${n}" type="${type}">`}<small></small></label>`;
const form=(id,fields,k,extra='')=>`<form id="${id}" novalidate>${fields.map(f=>field(...f.split(':'))).join('')}${extra}<button class="btn">${t(k)}</button></form>`;
const me=()=>get('users',[]).find(u=>u.email===get('session',null));
const auth=()=>$('#auth').innerHTML=me()?`<span>${esc(me().name)}</span> ${btn('logout',0,t('logout'))}`:btn('login',0,t('login'))+' '+btn('register',0,t('register'));
function bag(){open(`<h2>${t('cart')}</h2>`+(cart.length?cart.map((x,n)=>`<div class="row">${img(P[x.id])}<div><b>${P[x.id].n}</b><div>${L(COL[x.c][0])}, ${money(P[x.id].price*x.q)}</div>${btn('minus',n,'−')} ${x.q} ${btn('plus',n,'+')} ${btn('del',n,t('remove'))}</div></div>`).join('')+`<h3>${t('total')}: ${money(total())}</h3>${btn('order',0,t('order'),'btn')}`:`<p>${t('empty')}</p>`))}
const save=()=>{set('cart',cart);badge()};
const A={
 add:(id,el)=>{const c=+el.closest('.item').querySelector('.color').value,x=cart.find(x=>x.id==id&&x.c==c);x?x.q++:cart.push({id,c,q:1});save();toast('okAdd')},
 fav:id=>{fav=fav.includes(id)?fav.filter(x=>x!=id):[...fav,id];set('fav',fav);badge();$$(`[data-a=fav][data-id="${id}"]`).forEach(b=>b.textContent=fav.includes(id)?'♥':'♡')},
 favs:()=>open(`<h2>${t('favs')}</h2>${fav.map(i=>card(P[i])).join('')||t('empty')}`),
 view:id=>{const p=P[id];open(`<div class="item">${img(p,'big')}<h2>${p.n}</h2><p>${price(p)}</p><p>${L(DESC[p.c])}</p><p><b>${t('specs')}:</b> ${p.spec}, ${CATS[p.c]}</p>${WEB[id]?`<p><a href="${WEB[id].page}" target="_blank" rel="noopener">Foto: Wikimedia Commons</a></p>`:''}${colors()} ${btn('add',id,t('add'),'btn')}</div>`)},
 cart:bag,plus:n=>{cart[n].q++;save();bag()},minus:n=>{if(--cart[n].q<1)cart.splice(n,1);save();bag()},del:n=>{cart.splice(n,1);save();bag()},
 order:()=>{open(`<h2>${t('order')}</h2><ul>${cart.map(x=>`<li>${P[x.id].n} (${L(COL[x.c][0])}) × ${x.q}</li>`).join('')}</ul><h3>${t('total')}: ${money(total())}</h3>`+form('orderForm',['name','surname','phone:tel','address'],'confirm'));const u=me();if(u)['name','surname','phone'].forEach(k=>$(`#body [name=${k}]`).value=u[k])},
 login:()=>open(`<h2>${t('login')}</h2>`+form('loginForm',['email:email','pass:password'],'login')),
 register:()=>open(`<h2>${t('register')}</h2>`+form('regForm',['name','surname','email:email','phone:tel','pass:password','pass2:password'],'register')),
 logout:()=>{set('session',null);auth()}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)A[a.dataset.a](+a.dataset.id||0,a);
 const c=e.target.closest('[data-cat]');if(c){$('#cat').value=c.dataset.cat;list()}
 if(e.target.closest('nav a'))$('#nav').classList.remove('open');
 if(e.target.closest('.close'))$('#modal').close()});
const hash=s=>{let h=5381;for(const c of s)h=h*33^c.charCodeAt(0);return String(h>>>0)};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d={};let ok=true;
 const err=(n,k)=>{f.elements[n].parentNode.querySelector('small').textContent=t(k);ok=false};
 f.querySelectorAll('small').forEach(s=>s.textContent='');
 f.querySelectorAll('[name]').forEach(el=>{const n=el.name,v=d[n]=el.value.trim();
  if(!v)err(n,'req');else if(n=='email'&&!/^\S+@\S+\.\S+$/.test(v)||n=='phone'&&!/^\+?[\d\s()-]{9,17}$/.test(v))err(n,'bad');else if(n=='pass'&&f.id=='regForm'&&v.length<6)err(n,'short')});
 if(f.id=='regForm'&&d.pass!==d.pass2)err('pass2','match');
 if(!ok)return;const users=get('users',[]);if(d.email)d.email=d.email.toLowerCase();
 if(f.id=='regForm'){if(users.some(u=>u.email==d.email))return err('email','exists');d.pass=hash(d.pass);delete d.pass2;set('users',[...users,d]);set('session',d.email);$('#modal').close();auth();toast('okReg')}
 else if(f.id=='loginForm'){if(!users.some(u=>u.email==d.email&&u.pass==hash(d.pass)))return err('pass','wrong');set('session',d.email);$('#modal').close();auth();toast('okIn')}
 else if(f.id=='orderForm'){const no='AS-'+Date.now().toString().slice(-7);set('orders',[...get('orders',[]),{...d,no,items:cart,total:total()}]);cart=[];save();open(`<h2>${no}</h2><p>${t('saved')}</p>`)}
 else{set('messages',[...get('messages',[]),d]);f.reset();toast('saved')}});
function render(){document.documentElement.lang=['uz','en','ru'][li];
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('#search').placeholder=t('search');
 const fill=(id,a)=>{const v=$(id).value;$(id).innerHTML=a.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');$(id).value=v};
 fill('#cat',[['',t('all')],...CATS.map((c,i)=>[i,i==5?t('acc'):c])]);
 fill('#sort',[['',t('sort')],['up',L('Arzonidan qimmatiga|Price: low to high|Сначала дешёвые')],['down',L('Qimmatidan arzoniga|Price: high to low|Сначала дорогие')]]);
 grid('#newList',P.filter(p=>p.isNew).slice(0,4));grid('#bestList',[...P].sort((a,b)=>b.sold-a.sold).slice(0,4));grid('#saleList',P.filter(p=>p.off).slice(0,4));grid('#popList',[P[0],P[16],P[21],P[34]]);
 $('#newsList').innerHTML=['Tanlangan mahsulotlarga 10% chegirma|10% off selected products|Скидка 10% на избранные товары','Yangi M5 modellar do‘konda|New M5 models in store|Новые модели M5 в магазине','Toshkent bo‘ylab yetkazib berish|Delivery across Tashkent|Доставка по Ташкенту'].map(x=>`<article><h3>${L(x)}</h3></article>`).join('');
 $('#contactForm').innerHTML=['name','email:email','msg:area'].map(f=>field(...f.split(':'))).join('')+`<button class="btn">${t('send')}</button>`;
 list();auth();badge()}
const skin=()=>{document.documentElement.dataset.theme=theme;$('#theme').textContent=theme=='dark'?'☀️':'🌙'};
$('#theme').onclick=()=>{theme=theme=='dark'?'light':'dark';set('theme',theme);skin()};
$('#lang').value=li;$('#lang').onchange=e=>{li=+e.target.value;set('lang',li);render()};
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
['#search','#cat','#sort','#onlyNew'].forEach(s=>$(s).addEventListener('input',list));
$('#reset').onclick=()=>{$('#search').value=$('#cat').value=$('#sort').value='';$('#onlyNew').checked=false;list()};
skin();render();photos();
