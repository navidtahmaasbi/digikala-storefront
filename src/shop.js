import {products,categories} from './catalog';
const main=document.querySelector('main');
const fa=n=>Number(n).toLocaleString('fa-IR');
const money=n=>fa(n)+' تومان';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{return JSON.parse(localStorage.getItem('bazaar:'+key))??fallback}catch{return fallback}}
const save=(key,value)=>localStorage.setItem('bazaar:'+key,JSON.stringify(value));
let cart=read('cart',{}), favorites=read('favorites',[]), orders=read('orders',[]), sort='default', timer;
const product=id=>products.find(p=>p.id===Number(id));
const total=()=>products.reduce((v,p)=>v+p.sale*(cart[p.id]||0),0);
const btn=(label,path)=>'<a class="btn" href="#/'+path+'">'+label+'</a>';
const action=(label,op,id)=>'<button data-op="'+op+'" data-id="'+id+'">'+label+'</button>';
const icons=['📱','🏡','👜','🏅','📚','🛒'];
function message(s){clearTimeout(timer);document.querySelector('#notice').textContent=s;timer=setTimeout(()=>document.querySelector('#notice').textContent='',1800)}
function cards(items){return items.length?'<div class="grid">'+items.map(p=>`<article class="card"><a href="#/p/${p.id}"><div class="art" aria-hidden="true">${p.icon}</div><h3>${p.name}</h3></a><small>${categories[p.cat]}</small><div class="price">${money(p.sale)}</div>${p.discount?`<del>${fa(p.price)}</del> <span class="badge">${fa(p.discount)}٪</span>`:''}</article>`).join('')+'</div>':'<div class="panel">کالایی پیدا نشد. '+btn('مشاهده همه کالاها','catalog')+'</div>'}
function home(){return `<section class="hero"><small style="color:white">منتخب دنیای دیجیتال</small><h1>صدای تازه‌ای<br>کشف کن.</h1><p>هدفون استودیو با ۲۰٪ تخفیف</p>${btn('مشاهده هدفون ←','p/1')}</section><h2>دسته‌بندی کالاها</h2><div class="cats">${categories.map((c,i)=>`<a href="#/category/${i}"><strong aria-hidden="true">${icons[i]}</strong>${c}</a>`).join('')}</div><div class="line"><h2>پیشنهادهای شگفت‌انگیز</h2><a href="#/deals">مشاهده همه ←</a></div>${cards(products.slice(0,4))}<div class="line"><h2>برای خانه و زندگی</h2></div>${cards(products.slice(7,11))}`}
function listing(title,items){if(sort==='cheap')items.sort((a,b)=>a.sale-b.sale);if(sort==='high')items.sort((a,b)=>b.sale-a.sale);return `<div class="line"><div><h1>${title}</h1><small>${fa(items.length)} کالا</small></div><label>مرتب‌سازی <select id="sort">${[['default','پیشنهادی'],['cheap','ارزان‌ترین'],['high','گران‌ترین']].map(([v,l])=>`<option value="${v}" ${sort===v?'selected':''}>${l}</option>`).join('')}</select></label></div>${cards(items)}`}
function detail(p){return `<p><a href="#/catalog">فروشگاه</a> / <a href="#/category/${p.cat}">${categories[p.cat]}</a></p><section class="detail panel"><div class="art">${p.icon}</div><div><small>${categories[p.cat]}</small><h1>${p.name}</h1><p>${p.spec}</p>${p.discount?`<del>${money(p.price)}</del> <span class="badge">${fa(p.discount)}٪</span>`:''}<h2>${money(p.sale)}</h2><div class="actions">${action('افزودن به سبد','add',p.id)}${action(favorites.includes(p.id)?'حذف از علاقه‌مندی':'ذخیره در علاقه‌مندی','fav',p.id)}</div></div></section><h2>کالاهای مشابه</h2>${cards(products.filter(x=>x.cat===p.cat&&x!==p))}`}
function basket(){const items=products.filter(p=>cart[p.id]);return '<h1>سبد خرید</h1>'+(!items.length?'<div class="panel">سبد خرید شما خالی است. '+btn('رفتن به فروشگاه','catalog')+'</div>':items.map(p=>`<div class="panel line"><a href="#/p/${p.id}">${p.icon} ${p.name}</a><div class="actions">${action('افزایش','add',p.id)} ${fa(cart[p.id])} ${action('کاهش','minus',p.id)} ${action('حذف','remove',p.id)}</div><b>${money(p.sale*cart[p.id])}</b></div>`).join('')+`<div class="panel line"><b>جمع سبد: ${money(total())}</b>${btn('ادامه سفارش','checkout')}</div>`)}
function checkout(){return total()?`<h1>تکمیل سفارش</h1><form class="fields panel" id="checkout"><p>خرید آزمایشی است. اطلاعات واقعی وارد نکنید.</p><label>نام نمونه گیرنده<input required maxlength="60" autocomplete="off"/></label><label>نشانی نمونه تحویل<input required maxlength="180" autocomplete="off"/></label><label>روش دریافت<select><option>ارسال استاندارد رایگان</option><option>تحویل حضوری رایگان</option></select></label><b>مبلغ آزمایشی: ${money(total())}</b><button>ثبت سفارش آزمایشی</button></form>`:basket()}
function render(){
 let raw=location.hash.slice(2), [page,id]=raw.split('/');let html;
 if(!page)html=home();
 else if(page==='catalog')html=listing('همه کالاها',[...products]);
 else if(page==='category'&&categories[id])html=listing(categories[id],products.filter(p=>p.cat===Number(id)));
 else if(page==='deals')html=listing('شگفت‌انگیزها',products.filter(p=>p.discount));
 else if(page==='search'){let q='';try{q=decodeURIComponent(id||'')}catch{} html=listing('نتایج جستجو: '+esc(q),products.filter(p=>(p.name+' '+categories[p.cat]+' '+p.spec).includes(q)))}
 else if(page==='p'&&product(id))html=detail(product(id));
 else if(page==='favorites')html=listing('علاقه‌مندی‌ها',products.filter(p=>favorites.includes(p.id)));
 else if(page==='cart')html=basket();
 else if(page==='checkout')html=checkout();
 else if(page==='account')html='<h1>حساب من</h1><section class="panel"><h2>حساب مهمان</h2><p>خریدها و علاقه‌مندی‌ها در همین مرورگر ذخیره می‌شوند.</p><div class="actions">'+btn('سفارش‌های من','orders')+btn('علاقه‌مندی‌ها','favorites')+'</div></section>';
 else if(page==='orders')html='<h1>سفارش‌های من</h1>'+(orders.length?orders.map(o=>`<section class="panel"><h2>سفارش ${fa(o.id)}</h2><p>ثبت آزمایشی · ${money(o.total)}</p>${o.items.map(([id,n])=>esc(product(id)?.name||'کالا')+' × '+fa(n)).join('، ')}</section>`).join(''):'<p class="panel">هنوز سفارشی ثبت نکرده‌اید.</p>');
 else if(page==='help')html='<h1>راهنمای خرید</h1><section class="panel"><h2>چطور خرید کنم؟</h2><p>کالا را انتخاب کنید، به سبد اضافه کنید و سفارش آزمایشی را ثبت کنید.</p><h2>آیا پرداخت واقعی است؟</h2><p>خیر. هیچ مبلغی دریافت و هیچ کالایی ارسال نمی‌شود. اطلاعات تحویل نیز ذخیره نمی‌شود.</p></section>';
 else html='<h1>صفحه پیدا نشد</h1>'+btn('بازگشت به خانه','');
 main.innerHTML=html;document.querySelector('#count').textContent=fa(Object.values(cart).reduce((a,b)=>a+b,0));document.title=(main.querySelector('h1')?.textContent||'فروشگاه')+' | بازارنو';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(!b)return;const id=Number(b.dataset.id);if(!product(id))return;const op=b.dataset.op;if(op==='fav'){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save('favorites',favorites);message('علاقه‌مندی‌ها به‌روز شد')}else{cart[id]=op==='add'?(cart[id]||0)+1:op==='minus'?cart[id]-1:0;if(!cart[id])delete cart[id];save('cart',cart);message('سبد خرید به‌روز شد')}render()});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;render()}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='search'){location.hash='/search/'+encodeURIComponent(new FormData(e.target).get('q').trim())}else if(e.target.id==='checkout'&&total()){orders.unshift({id:orders.length+1,total:total(),items:Object.entries(cart)});save('orders',orders);cart={};save('cart',cart);location.hash='/orders';message('سفارش آزمایشی ثبت شد')}});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true})});render();
