/* =========================================================
   THE INFINITY EMPIRE — storefront interactions
   Demo store: cart is saved in localStorage; checkout is a demo.
   ========================================================= */
"use strict";

const products = [
  {id:1,name:"Power Surge Hoodie",category:"hoodie",collection:"Power Stone",price:64,tag:"BESTSELLER",symbol:"✦",color:"#d49aff",glow:"rgba(176,73,255,.55)",description:"A heavyweight cosmic-purple hoodie with a bold Power Stone-inspired graphic and relaxed streetwear fit."},
  {id:2,name:"Space Walker Tee",category:"shirt",collection:"Space Stone",price:32,tag:"NEW",symbol:"✧",color:"#74c8ff",glow:"rgba(65,165,255,.5)",description:"A clean blue statement tee inspired by the limitless Space Stone."},
  {id:3,name:"Reality Shift Hoodie",category:"hoodie",collection:"Reality Stone",price:68,tag:"LIMITED",symbol:"◈",color:"#ff7777",glow:"rgba(255,70,70,.5)",description:"A deep crimson hoodie with a reality-bending graphic treatment."},
  {id:4,name:"Soul Flame Tee",category:"shirt",collection:"Soul Stone",price:34,tag:"",symbol:"◇",color:"#ffb46b",glow:"rgba(255,135,50,.5)",description:"Warm orange tones and a minimal symbol make this tee a quiet collector favorite."},
  {id:5,name:"Timekeeper Hoodie",category:"hoodie",collection:"Time Stone",price:66,tag:"FAN FAVORITE",symbol:"◉",color:"#7ae6a8",glow:"rgba(65,220,130,.45)",description:"A forest-green hoodie inspired by the ancient power of time."},
  {id:6,name:"Mind Over Matter Tee",category:"shirt",collection:"Mind Stone",price:33,tag:"NEW",symbol:"✺",color:"#ffe078",glow:"rgba(255,208,65,.5)",description:"A golden-yellow tee for strategic thinkers and cosmic dreamers."},
  {id:7,name:"Titan Face Mask",category:"mask",collection:"Core Collection",price:18,tag:"",symbol:"◒",color:"#c69be9",glow:"rgba(168,85,247,.45)",description:"A fan-inspired mask design with a dark, minimal Titan aesthetic. Fashion accessory only."},
  {id:8,name:"Infinity Emblem Cap",category:"accessory",collection:"Core Collection",price:26,tag:"",symbol:"✦",color:"#d3b5ef",glow:"rgba(168,85,247,.45)",description:"A versatile cap finished with a subtle cosmic emblem."},
  {id:9,name:"Cosmic Core Tee",category:"shirt",collection:"Power Stone",price:30,tag:"",symbol:"●",color:"#d49aff",glow:"rgba(176,73,255,.5)",description:"A relaxed-fit tee with a glowing purple core graphic."},
  {id:10,name:"Six Realms Hoodie",category:"hoodie",collection:"Core Collection",price:72,tag:"COLLECTOR",symbol:"✥",color:"#c9a5e8",glow:"rgba(168,85,247,.5)",description:"A premium all-stones design for fans of the complete Infinity collection."}
];

const armoryProducts = [
  {id:101,name:"The Infinity Gauntlet",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:249,symbol:"♜",color:"#e4c27b",glow:"rgba(215,181,109,.55)",tag:"SIGNATURE",description:"A centerpiece collector replica concept inspired by the Titan's legendary gauntlet."},
  {id:102,name:"Titan Battle Armor",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:329,symbol:"♛",color:"#e4c27b",glow:"rgba(215,181,109,.5)",tag:"PREMIUM",description:"A display-ready armor collectible concept with a royal metallic finish."},
  {id:103,name:"Double-Edged Blade",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:179,symbol:"⚔",color:"#e4c27b",glow:"rgba(215,181,109,.5)",tag:"COLLECTOR",description:"A dramatic display piece inspired by the Titan's distinctive double-edged weapon."},
  {id:104,name:"The Titan Crown",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:139,symbol:"♕",color:"#e4c27b",glow:"rgba(215,181,109,.5)",tag:"LIMITED",description:"A regal crown-inspired collectible for the ruler of your display shelf."},
  {id:105,name:"Sanctuary II Miniature",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:199,symbol:"✧",color:"#e4c27b",glow:"rgba(215,181,109,.5)",tag:"DISPLAY PIECE",description:"A miniature starship display concept inspired by the Titan's imposing vessel."},
  {id:106,name:"Throne of the Titan",category:"ARMORY ARTIFACT",collection:"Titan Armory",price:289,symbol:"♜",color:"#e4c27b",glow:"rgba(215,181,109,.5)",tag:"EXCLUSIVE",description:"A throne-room centerpiece collectible concept worthy of a cosmic ruler."}
];
const allProducts = [...products, ...armoryProducts];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const money = amount => `$${amount.toFixed(2)}`;
let activeCategory = "all";
let activeSort = "featured";
let activeProduct = null;
let cart = loadCart();

function loadCart() {
  try { return JSON.parse(localStorage.getItem("infinityEmpireCart")) || []; }
  catch { return []; }
}
function saveCart() {
  try { localStorage.setItem("infinityEmpireCart", JSON.stringify(cart)); } catch {}
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function productCard(product, isArmory=false) {
  const color = product.color || "#d49aff";
  const glow = product.glow || "rgba(168,85,247,.4)";
  return `<article class="product-card" data-id="${product.id}">
    <div class="product-visual" style="--product-color:${color};--product-glow:${glow}">
      ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
      <button class="product-heart" aria-label="Save ${product.name}" title="Save item">♡</button>
      <span class="product-symbol">${product.symbol}</span>
    </div>
    <div class="product-info">
      <p class="product-type">${product.collection.toUpperCase()}</p>
      <h3>${product.name}</h3>
      <div class="product-bottom"><span class="product-price">${money(product.price)}</span>
      <button class="quick-add" data-add="${product.id}">QUICK ADD +</button></div>
    </div>
  </article>`;
}
function renderProducts() {
  let list = activeCategory === "all" ? [...products] : products.filter(p => p.category === activeCategory);
  if (activeSort === "low") list.sort((a,b) => a.price-b.price);
  if (activeSort === "high") list.sort((a,b) => b.price-a.price);
  $("#productGrid").innerHTML = list.map(p => productCard(p)).join("");
  $("#showAllProducts").style.display = activeCategory === "all" ? "none" : "inline-flex";
}
function renderArmory() { $("#armoryGrid").innerHTML = armoryProducts.map(p => productCard(p,true)).join(""); }
function addToCart(id) {
  const product = allProducts.find(p => p.id === Number(id));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({id:product.id, quantity:1});
  saveCart(); renderCart(); showToast(`${product.name} added to your bag`);
}
function changeQuantity(id, delta) {
  const item = cart.find(entry => entry.id === Number(id));
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== Number(id));
  saveCart(); renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  saveCart(); renderCart();
}
function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum,item) => {
    const product = allProducts.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  },0);
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = `(${count})`;
  $("#cartSubtotal").textContent = money(subtotal);
  if (!cart.length) {
    $("#cartItems").innerHTML = `<div class="empty-cart">Your bag is currently empty.<br>Find something worthy of the Empire.</div>`;
    return;
  }
  $("#cartItems").innerHTML = cart.map(item => {
    const p = allProducts.find(product => product.id === item.id);
    if (!p) return "";
    return `<div class="cart-row"><div class="cart-thumb">${p.symbol}</div><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity-controls"><button data-quantity="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-quantity="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`;
  }).join("");
}
function openCart() {
  $("#cartDrawer").classList.add("open"); $("#cartOverlay").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden","false"); document.body.classList.add("no-scroll");
}
function closeCart() {
  $("#cartDrawer").classList.remove("open"); $("#cartOverlay").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden","true"); document.body.classList.remove("no-scroll");
}
function openProduct(id) {
  const p = allProducts.find(item => item.id === Number(id));
  if (!p) return;
  activeProduct = p;
  $("#modalCategory").textContent = p.collection.toUpperCase();
  $("#modalTitle").textContent = p.name;
  $("#modalPrice").textContent = money(p.price);
  $("#modalDescription").textContent = p.description;
  $("#modalArt").textContent = p.symbol;
  $("#modalArt").style.color = p.color || "#e5c6ff";
  $("#modalArt").style.textShadow = `0 0 40px ${p.glow || "#a855f7"}`;
  $("#productModal").classList.add("open");
  $("#productModal").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
}
function closeProduct() {
  $("#productModal").classList.remove("open");
  $("#productModal").setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
}
function setCategory(category) {
  activeCategory = category;
  $$(".filter-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.category === category));
  renderProducts();
  $("#shop").scrollIntoView({behavior:"smooth"});
}
function searchProducts(query) {
  const term = query.trim().toLowerCase();
  if (!term) { $("#searchResults").innerHTML = ""; return; }
  const matches = allProducts.filter(p => `${p.name} ${p.collection} ${p.category}`.toLowerCase().includes(term));
  $("#searchResults").innerHTML = matches.length
    ? matches.map(p => `<div><a href="#shop" data-search-product="${p.id}">${p.name}</a> <span>— ${money(p.price)}</span></div>`).join("")
    : "No matching artifacts found. Try another search.";
}
function openSearch() { $("#searchPanel").classList.add("open"); $("#searchPanel").setAttribute("aria-hidden","false"); $("#searchInput").focus(); }
function closeSearch() { $("#searchPanel").classList.remove("open"); $("#searchPanel").setAttribute("aria-hidden","true"); }
function chatReply(message) {
  const text = message.toLowerCase();
  if (text.includes("ship") || text.includes("delivery")) return "This demo store does not have live shipping services yet. A real store would show delivery estimates at checkout.";
  if (text.includes("return") || text.includes("refund")) return "For a real store, return terms would be listed here. This concept demo does not process real orders or refunds.";
  if (text.includes("hoodie") || text.includes("shirt") || text.includes("tee")) return "Check out The Six section for stone-inspired apparel, or use the shop filters to browse hoodies and tees.";
  if (text.includes("gauntlet") || text.includes("armor") || text.includes("armory")) return "The Titan Armory is below the six stone collections. Look for the gold section to explore the artifacts.";
  if (text.includes("price") || text.includes("cost")) return "Every item shows its demo price on the product card. Add items to your bag to see your subtotal.";
  return "The Empire is listening. Try asking about hoodies, the six stone collections, the Armory, shipping, or returns.";
}
function addChatMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${type}`;
  bubble.textContent = message;
  $("#chatMessages").appendChild(bubble);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}

// Product grid actions use event delegation so re-rendered cards keep working.
document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const quantity = event.target.closest("[data-quantity]");
  const remove = event.target.closest("[data-remove]");
  const card = event.target.closest(".product-card");
  const searchResult = event.target.closest("[data-search-product]");
  if (add) { event.stopPropagation(); addToCart(add.dataset.add); return; }
  if (quantity) { changeQuantity(quantity.dataset.quantity, Number(quantity.dataset.delta)); return; }
  if (remove) { removeFromCart(remove.dataset.remove); return; }
  if (searchResult) { event.preventDefault(); closeSearch(); openProduct(searchResult.dataset.searchProduct); return; }
  if (card && !event.target.closest("button")) openProduct(card.dataset.id);
});

$("#categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
$("#sortSelect").addEventListener("change", event => { activeSort = event.target.value; renderProducts(); });
$("#showAllProducts").addEventListener("click", () => setCategory("all"));
$$(".stone-card").forEach(card => card.addEventListener("click", () => {
  const stone = card.dataset.stone;
  const category = stone === "Power" || stone === "Reality" || stone === "Time" ? "hoodie" : "shirt";
  setCategory(category);
  showToast(`${stone.toUpperCase()} energy selected — browse the matching apparel`);
}));
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);
$("#continueShopping").addEventListener("click", closeCart);
$("#checkoutButton").addEventListener("click", () => showToast("Demo checkout only — no payment has been taken."));
$("#modalClose").addEventListener("click", closeProduct);
$("#modalCloseAlt").addEventListener("click", closeProduct);
$("#productModal").addEventListener("click", event => { if (event.target === $("#productModal")) closeProduct(); });
$("#modalAdd").addEventListener("click", () => { if (activeProduct) addToCart(activeProduct.id); closeProduct(); });
$("#searchToggle").addEventListener("click", openSearch);
$("#searchClose").addEventListener("click", closeSearch);
$("#searchInput").addEventListener("input", event => searchProducts(event.target.value));
$("#searchPanel").addEventListener("click", event => { if (event.target === $("#searchPanel")) closeSearch(); });
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(nav.classList.contains("open")));
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));
$("#chatLauncher").addEventListener("click", () => $("#chatWidget").classList.toggle("open"));
$("#chatClose").addEventListener("click", () => $("#chatWidget").classList.remove("open"));
$("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#chatInput");
  const message = input.value.trim();
  if (!message) return;
  addChatMessage(message,"user"); input.value = "";
  setTimeout(() => addChatMessage(chatReply(message),"bot"),350);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeCart(); closeProduct(); closeSearch(); $("#chatWidget").classList.remove("open"); }
});
$("#year").textContent = new Date().getFullYear();

renderProducts();
renderArmory();
renderCart();
