"use strict";
const MENU_KEY="saffron-smoke-menu-v1", CART_KEY="saffron-smoke-cart-v1", ADMIN_PIN="1234";
const CATEGORIES=[{id:"all",label:"All"},{id:"starters",label:"Starters"},{id:"mains",label:"Mains"},{id:"grills",label:"Grills"},{id:"pizza-pasta",label:"Pizza & Pasta"},{id:"desserts",label:"Desserts"},{id:"drinks",label:"Drinks"}];
const catLabel=id=>(CATEGORIES.find(c=>c.id===id)||{}).label||id;
const DEFAULT_MENU=[
{id:"d1",name:"Smoked Aubergine Dip",desc:"Charred aubergine, tahini, pomegranate, warm flatbread",price:9.5,calories:320,category:"starters",spicy:false,veg:true,image:""},
{id:"d2",name:"Saffron Arancini",desc:"Crisp saffron risotto balls, mozzarella heart, herb aioli",price:11,calories:480,category:"starters",spicy:false,veg:true,image:""},
{id:"d3",name:"Chilli Garlic Prawns",desc:"King prawns, smoked chilli butter, sourdough, lemon",price:14.5,calories:390,category:"starters",spicy:true,veg:false,image:""},
{id:"d4",name:"Burrata & Heirloom Tomato",desc:"Creamy burrata, basil oil, aged balsamic, grilled bread",price:12.5,calories:410,category:"starters",spicy:false,veg:true,image:""},
{id:"d5",name:"Slow Beef Short Rib",desc:"12-hour smoked short rib, saffron mash, gremolata",price:28,calories:890,category:"mains",spicy:false,veg:false,image:""},
{id:"d6",name:"Saffron Chicken Tagine",desc:"Preserved lemon, olives, almonds, house saffron rice",price:22.5,calories:720,category:"mains",spicy:false,veg:false,image:""},
{id:"d7",name:"Wild Mushroom Risotto",desc:"Porcini, parmesan, truffle oil, crispy sage",price:19,calories:640,category:"mains",spicy:false,veg:true,image:""},
{id:"d8",name:"Harissa Salmon",desc:"Harissa-glazed salmon, charred greens, citrus couscous",price:26,calories:680,category:"mains",spicy:true,veg:false,image:""},
{id:"d9",name:"Charcoal Lamb Chops",desc:"Smoked aubergine, mint chimichurri, flatbread",price:29.5,calories:840,category:"grills",spicy:false,veg:false,image:""},
{id:"d10",name:"Ember Ribeye Steak",desc:"Dry-aged ribeye, smoked bone-marrow butter, triple-cooked chips",price:34,calories:980,category:"grills",spicy:false,veg:false,image:""},
{id:"d11",name:"Peri-Peri Half Chicken",desc:"Flame-grilled chicken, peri-peri glaze, charred corn",price:21,calories:760,category:"grills",spicy:true,veg:false,image:""},
{id:"d12",name:"Grilled Halloumi Skewers",desc:"Halloumi, peppers, courgette, hot honey, herb salad",price:17.5,calories:590,category:"grills",spicy:true,veg:true,image:""},
{id:"d13",name:"Wood-Fired Margherita",desc:"San Marzano tomato, fior di latte, basil, cold-pressed olive oil",price:15,calories:820,category:"pizza-pasta",spicy:false,veg:true,image:""},
{id:"d14",name:"Spicy Nduja Pizza",desc:"Nduja, mozzarella, honey, basil, smoked tomato base",price:18.5,calories:940,category:"pizza-pasta",spicy:true,veg:false,image:""},
{id:"d15",name:"Handmade Tagliatelle",desc:"Slow beef ragù, parmesan, fresh basil",price:20,calories:780,category:"pizza-pasta",spicy:false,veg:false,image:""},
{id:"d16",name:"Saffron Seafood Linguine",desc:"Prawns, mussels, saffron cream, chilli, parsley",price:24,calories:710,category:"pizza-pasta",spicy:true,veg:false,image:""},
{id:"d17",name:"Burnt Basque Cheesecake",desc:"Caramelised top, macerated berries, vanilla cream",price:9,calories:450,category:"desserts",spicy:false,veg:true,image:""},
{id:"d18",name:"Saffron Panna Cotta",desc:"Saffron cream, pistachio praline, rose petals",price:8.5,calories:380,category:"desserts",spicy:false,veg:true,image:""},
{id:"d19",name:"Dark Chocolate Fondant",desc:"Molten centre, salted caramel, smoked ice cream",price:10,calories:560,category:"desserts",spicy:false,veg:true,image:""},
{id:"d20",name:"Smoked Citrus Cooler",desc:"Blood orange, smoked rosemary syrup, soda, ice",price:7,calories:140,category:"drinks",spicy:false,veg:true,image:""},
{id:"d21",name:"Mint & Lime Sparkler",desc:"Fresh mint, lime, cucumber, sparkling water",price:6.5,calories:110,category:"drinks",spicy:false,veg:true,image:""},
{id:"d22",name:"House Saffron Lemonade",desc:"Saffron-infused lemonade, lemon thyme, crushed ice",price:6,calories:130,category:"drinks",spicy:false,veg:true,image:""}];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Number(n||0).toFixed(2);
let menu=loadMenu(), cart=loadCart(), activeCat="all", query="", isAdmin=false, pendingImage="";
function loadMenu(){try{const raw=localStorage.getItem(MENU_KEY);if(raw){const p=JSON.parse(raw);if(Array.isArray(p)&&p.length)return p;}}catch(e){}return structuredClone(DEFAULT_MENU);}
function saveMenu(){try{localStorage.setItem(MENU_KEY,JSON.stringify(menu));}catch(e){toast("Storage full — image may be too large. Try a smaller photo.");}}
function loadCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||{};}catch(e){return{};}}
function saveCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch(e){}}
let toastTimer;function toast(msg){const t=$("toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2800);}
const GLYPHS={
"starters":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="55" r="34" fill="rgba(255,255,255,.92)"/><circle cx="50" cy="55" r="24" fill="#f3d9a4"/><circle cx="42" cy="48" r="6" fill="#c0392b"/><circle cx="58" cy="50" r="6" fill="#2e7d4f"/><circle cx="50" cy="63" r="6" fill="#e8842c"/></svg>',
"mains":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><ellipse cx="50" cy="58" rx="38" ry="26" fill="rgba(255,255,255,.92)"/><path d="M28 56c8-14 36-14 44 0-8 10-36 10-44 0Z" fill="#8e2f1c"/><path d="M38 44c4-6 20-6 24 0" stroke="#f5c86b" stroke-width="5" stroke-linecap="round"/></svg>',
"grills":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 12c8 12-12 18-4 28 4.5 6 16 3.5 16-6 10 8 12 22 4 32-8.8 11.2-31.2 11.2-40 0-8.8-11.2-4-29.3 8-39.3-1.2 8 2.8 14 8 16-2-10 2-21 8-30.7Z" fill="#f5c86b"/><rect x="22" y="82" width="56" height="6" rx="3" fill="rgba(255,255,255,.9)"/></svg>',
"pizza-pasta":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M18 24h64L50 88Z" fill="#f3d9a4"/><path d="M18 24h64l-4 10H22Z" fill="#c97b2d"/><circle cx="42" cy="44" r="7" fill="#c0392b"/><circle cx="58" cy="52" r="7" fill="#c0392b"/><circle cx="50" cy="66" r="6" fill="#2e7d4f"/></svg>',
"desserts":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M28 52h44l-5 34H33Z" fill="rgba(255,255,255,.92)"/><path d="M24 52c0-12 10-14 14-20 3-8 20-8 24 0 4 6 14 8 14 20Z" fill="#f7c8d8"/><circle cx="50" cy="24" r="8" fill="#c0392b"/></svg>',
"drinks":'<svg class="glyph" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M32 28h36l-4 58H36Z" fill="rgba(255,255,255,.9)"/><path d="M34 44h32l-2.5 40h-27Z" fill="#f5a623"/><path d="M58 28 70 8" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="58" r="5" fill="rgba(255,255,255,.7)"/><circle cx="55" cy="70" r="4" fill="rgba(255,255,255,.7)"/></svg>'};
function visualHTML(item){return item.image?`<img src="${esc(item.image)}" alt="${esc(item.name)}">`:(GLYPHS[item.category]||GLYPHS.mains);}
function badgesHTML(item){let h="";if(item.calories)h+=`<span class="badge">${item.calories} kcal</span>`;if(item.spicy)h+=`<span class="badge spicy">🌶 Spicy</span>`;if(item.veg)h+=`<span class="badge veg">🌿 Vegetarian</span>`;return h;}
function renderCategories(){$("categoryBar").innerHTML=CATEGORIES.map(c=>`<button type="button" role="tab" aria-selected="${activeCat===c.id}" class="cat-btn ${activeCat===c.id?"active":""}" data-cat="${c.id}">${c.label}</button>`).join("");}
function filtered(){return menu.filter(i=>(activeCat==="all"||i.category===activeCat)&&(!query||(i.name+" "+i.desc+" "+catLabel(i.category)).toLowerCase().includes(query)));}
function renderMenu(){renderCategories();const items=filtered();
$("resultsCount").textContent=items.length+" dish"+(items.length===1?"":"es")+(activeCat!=="all"?" in "+catLabel(activeCat):"");
$("emptyState").hidden=items.length>0;
$("menuGrid").innerHTML=items.map(i=>`<article class="dish" data-id="${i.id}" tabindex="0" aria-label="${esc(i.name)}, ${money(i.price)}">
<div class="dish-visual v-${i.category}">${visualHTML(i)}<span class="dish-price">${money(i.price)}</span></div>
<div class="dish-body"><span class="dish-cat">${catLabel(i.category)}</span><h3>${esc(i.name)}</h3><p class="dish-desc">${esc(i.desc)}</p>
<div class="badges">${badgesHTML(i)}</div>
<div class="dish-foot"><strong>${money(i.price)}</strong><button type="button" class="btn btn-primary small" data-add="${i.id}">Add to order</button></div></div></article>`).join("");}
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0);}
function cartTotal(){return Object.entries(cart).reduce((sum,[id,q])=>{const i=menu.find(m=>m.id===id);return i?sum+i.price*q:sum;},0);}
function renderCart(){$("cartCount").textContent=cartCount();
const rows=Object.entries(cart).map(([id,q])=>({item:menu.find(m=>m.id===id),q})).filter(r=>r.item);
$("cartEmpty").hidden=rows.length>0;
$("cartItems").innerHTML=rows.map(({item,q})=>`<div class="cart-row"><div><h4>${esc(item.name)}</h4><span class="unit">${money(item.price)} each</span></div>
<strong>${money(item.price*q)}</strong>
<div class="qty"><button type="button" data-dec="${item.id}" aria-label="Decrease ${esc(item.name)}">−</button><span>${q}</span><button type="button" data-inc="${item.id}" aria-label="Increase ${esc(item.name)}">+</button></div>
<button type="button" class="btn btn-ghost dark small" data-remove="${item.id}">Remove</button></div>`).join("");
$("cartTotal").textContent=money(cartTotal());saveCart();}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();const i=menu.find(m=>m.id===id);toast((i?i.name:"Dish")+" added to your order");}
function openItem(id){const i=menu.find(m=>m.id===id);if(!i)return;
$("itemModalContent").innerHTML=`<div class="dish-visual v-${i.category}">${visualHTML(i)}<span class="dish-price">${money(i.price)}</span></div>
<div class="item-detail"><span class="dish-cat">${catLabel(i.category)}</span><h2>${esc(i.name)}</h2><p>${esc(i.desc)}</p>
<div class="badges">${badgesHTML(i)}</div>
<div class="dish-foot"><strong style="font-size:1.4rem">${money(i.price)}</strong><button type="button" class="btn btn-primary" data-add="${i.id}">Add to order</button></div></div>`;
$("itemModal").hidden=false;}
function openCart(){$("cartDrawer").hidden=false;$("cartOverlay").hidden=false;$("checkoutMsg").textContent="";}
function closeCart(){$("cartDrawer").hidden=true;$("cartOverlay").hidden=true;}
/* Admin */
function renderAdmin(){$("adminCount").textContent=menu.length+" products";
$("adminList").innerHTML=menu.map(i=>`<div class="admin-row">
<div class="admin-thumb v-${i.category}">${visualHTML(i)}</div>
<div><h4>${esc(i.name)} · ${money(i.price)}</h4><p>${catLabel(i.category)}${i.calories?" · "+i.calories+" kcal":""}${i.spicy?" · Spicy":""}${i.veg?" · Vegetarian":""}</p><p>${esc(i.desc)}</p></div>
<div class="admin-row-actions"><button type="button" class="btn btn-ghost dark small" data-edit="${i.id}">Edit</button><button type="button" class="btn btn-danger-ghost small" data-delete="${i.id}">Delete</button></div></div>`).join("")||'<p class="empty">No products yet. Add your first dish.</p>';}
function setPreview(src){pendingImage=src||"";const w=$("fImagePreview");if(pendingImage){$("fPreviewImg").src=pendingImage;w.hidden=false;}else{w.hidden=true;$("fPreviewImg").removeAttribute("src");}}
function resetForm(){$("productForm").reset();$("fId").value="";setPreview("");$("formTitle").textContent="Add a new product";$("saveProductBtn").textContent="Add product";$("cancelEditBtn").hidden=true;}
function editProduct(id){const i=menu.find(m=>m.id===id);if(!i)return;
$("fId").value=i.id;$("fName").value=i.name;$("fDesc").value=i.desc;$("fPrice").value=i.price;$("fCalories").value=i.calories||"";$("fCategory").value=i.category;$("fSpicy").checked=!!i.spicy;$("fVeg").checked=!!i.veg;
$("fImageUrl").value=i.image&&!i.image.startsWith("data:")?i.image:"";setPreview(i.image||"");
$("formTitle").textContent="Edit: "+i.name;$("saveProductBtn").textContent="Save changes";$("cancelEditBtn").hidden=false;
$("productForm").scrollIntoView({behavior:"smooth",block:"start"});$("fName").focus();}
function showAdmin(){$("customerView").hidden=true;$("adminPanel").hidden=false;renderAdmin();window.scrollTo({top:0});}
function showMenu(){$("adminPanel").hidden=true;$("customerView").hidden=false;renderMenu();}
/* Events */
$("categoryBar").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(b){activeCat=b.dataset.cat;renderMenu();}});
$("searchInput").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();renderMenu();});
$("menuGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){addToCart(add.dataset.add);return;}const card=e.target.closest(".dish");if(card)openItem(card.dataset.id);});
$("menuGrid").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("dish"))openItem(e.target.dataset.id);});
$("itemModalContent").addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){addToCart(add.dataset.add);$("itemModal").hidden=true;openCart();}});
$("closeItemModal").addEventListener("click",()=>$("itemModal").hidden=true);
$("itemModal").addEventListener("click",e=>{if(e.target===$("itemModal"))$("itemModal").hidden=true;});
$("cartBtn").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("cartOverlay").addEventListener("click",closeCart);
$("cartItems").addEventListener("click",e=>{
const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-remove]");
if(inc)cart[inc.dataset.inc]++;if(dec){const id=dec.dataset.dec;cart[id]--;if(cart[id]<=0)delete cart[id];}if(rem)delete cart[rem.dataset.remove];
if(inc||dec||rem)renderCart();});
$("clearCartBtn").addEventListener("click",()=>{cart={};renderCart();$("checkoutMsg").textContent="";toast("Order cleared");});
$("checkoutBtn").addEventListener("click",()=>{if(!cartCount()){$("checkoutMsg").textContent="Add at least one dish first.";return;}
const total=money(cartTotal()),n=cartCount();cart={};renderCart();
$("checkoutMsg").textContent=`✓ Demo order placed: ${n} item${n===1?"":"s"}, total ${total}. This is a fictional restaurant — no real order was sent.`;});
$("adminBtn").addEventListener("click",()=>{if(isAdmin){showAdmin();return;}$("loginModal").hidden=false;$("loginError").textContent="";$("pinInput").value="";setTimeout(()=>$("pinInput").focus(),50);});
$("closeLogin").addEventListener("click",()=>$("loginModal").hidden=true);
$("loginModal").addEventListener("click",e=>{if(e.target===$("loginModal"))$("loginModal").hidden=true;});
function tryLogin(){if($("pinInput").value.trim()===ADMIN_PIN){isAdmin=true;$("loginModal").hidden=true;showAdmin();toast("Welcome back, admin");}else{$("loginError").textContent="Wrong PIN. Hint: the demo PIN is 1234.";$("pinInput").select();}}
$("loginBtn").addEventListener("click",tryLogin);
$("pinInput").addEventListener("keydown",e=>{if(e.key==="Enter")tryLogin();});
$("logoutBtn").addEventListener("click",()=>{isAdmin=false;showMenu();toast("Logged out");});
$("backToMenuBtn").addEventListener("click",showMenu);
$("resetMenuBtn").addEventListener("click",()=>{if(!confirm("Reset to the default menu? Your product changes and uploaded photos will be removed."))return;
menu=structuredClone(DEFAULT_MENU);cart={};saveMenu();resetForm();renderAdmin();renderMenu();renderCart();toast("Menu reset to defaults");});
$("adminList").addEventListener("click",e=>{
const ed=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
if(ed)editProduct(ed.dataset.edit);
if(del){const i=menu.find(m=>m.id===del.dataset.delete);if(i&&confirm(`Delete "${i.name}" from the menu?`)){menu=menu.filter(m=>m.id!==i.id);delete cart[i.id];saveMenu();renderAdmin();renderMenu();renderCart();toast(i.name+" deleted");}}});
$("cancelEditBtn").addEventListener("click",resetForm);
$("fImageFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;
if(!f.type.startsWith("image/")){toast("Please choose an image file");return;}
const r=new FileReader();r.onload=()=>{setPreview(r.result);$("fImageUrl").value="";toast("Photo ready — save the product to publish it");};r.onerror=()=>toast("Could not read that image");r.readAsDataURL(f);});
$("fImageUrl").addEventListener("input",e=>{const v=e.target.value.trim();if(v)setPreview(v);});
$("clearImageBtn").addEventListener("click",()=>{setPreview("");$("fImageUrl").value="";$("fImageFile").value="";});
$("productForm").addEventListener("submit",e=>{e.preventDefault();
const id=$("fId").value||("p"+Date.now());
const product={id,name:$("fName").value.trim(),desc:$("fDesc").value.trim(),price:Math.max(0,parseFloat($("fPrice").value)||0),
calories:parseInt($("fCalories").value,10)||0,category:$("fCategory").value,spicy:$("fSpicy").checked,veg:$("fVeg").checked,
image:pendingImage||$("fImageUrl").value.trim()};
if(!product.name||!product.desc){toast("Name and ingredients are required");return;}
const idx=menu.findIndex(m=>m.id===id);
if(idx>=0){menu[idx]=product;toast(product.name+" updated — live on the menu");}else{menu.push(product);toast(product.name+" added — live on the menu");}
saveMenu();renderAdmin();renderMenu();renderCart();resetForm();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("itemModal").hidden=true;$("loginModal").hidden=true;closeCart();}});
renderMenu();renderCart();
