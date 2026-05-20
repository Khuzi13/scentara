// ===== DATA VARIABLES =====
let PRODUCTS = [];
let GIFT_SETS = [];

const BLOG_POSTS = [
  { icon:'🌹', cat:'Guide', title:'Understanding Fragrance Notes: Top, Heart & Base', excerpt:'The three layers of a perfume tell a story — from the first spritz to the final dry-down hours later.', date:'May 12, 2025' },
  { icon:'🪵', cat:'Education', title:'Oud 101: Everything You Need to Know', excerpt:'The most precious ingredient in perfumery. Discover where it comes from and why it commands such reverence.', date:'Apr 28, 2025' },
  { icon:'🌸', cat:'Style', title:'Matching Fragrances to Seasons', excerpt:'Your wardrobe changes — why shouldn\'t your scent? A guide to choosing fragrance for every season.', date:'Apr 10, 2025' },
  { icon:'🎁', cat:'Gifting', title:'How to Choose the Perfect Perfume as a Gift', excerpt:'Navigate the art of gifting fragrance with our practical guide. From personality types to occasion.', date:'Mar 25, 2025' },
  { icon:'🔬', cat:'Behind the Scenes', title:'A Day in Our Perfumery Lab', excerpt:'Step inside the creation process and see how a new SCENTARA fragrance comes to life from concept to bottle.', date:'Mar 5, 2025' },
  { icon:'💧', cat:'Tips', title:'How to Make Your Perfume Last Longer', excerpt:'Application technique, skin prep, and layering secrets from our master perfumer.', date:'Feb 18, 2025' },
];

const BASE_REVIEWS = [
  { name:'Zara M.', loc:'Karachi', rating:5, product:'Velvet Oud', text:'Absolutely mesmerizing. I get compliments every single day. The longevity is insane — 12+ hours easily!', avatar:'👩' },
  { name:'Ahmed K.', loc:'Lahore', rating:5, product:'Black Saffron', text:'Best perfume I\'ve ever owned. The saffron and leather combination is just perfect for evenings.', avatar:'👨' },
  { name:'Sana R.', loc:'Islamabad', rating:4, product:'Rose Absolue', text:'Gorgeous rose fragrance, very classy. Not too sweet, not too powdery. Perfect for office.', avatar:'👩‍💼' },
  { name:'Omar T.', loc:'Karachi', rating:5, product:'Oriental Nights', text:'The longevity on this is unreal. Still projecting after 14 hours. Worth every rupee.', avatar:'🧔' },
  { name:'Aisha B.', loc:'Karachi', rating:5, product:'Sakura Dream', text:'Light and feminine without being boring. Perfect spring/summer scent. Already on my second bottle!', avatar:'👧' },
  { name:'Hassan N.', loc:'Lahore', rating:4, product:'Cedarwood Rain', text:'Very mature and sophisticated. The sandalwood base is gorgeous. Great for formal occasions.', avatar:'👨‍💼' },
];

const QUIZ_QUESTIONS = [
  { q:'What time of day do you usually wear fragrance?', opts:[{icon:'🌅',t:'Morning — fresh start'},{icon:'☀️',t:'Daytime — all day wear'},{icon:'🌆',t:'Evening — going out'},{icon:'🌙',t:'Night — special occasions'}] },
  { q:'How would you describe your personality?', opts:[{icon:'🌸',t:'Romantic & feminine'},{icon:'💼',t:'Professional & refined'},{icon:'🎸',t:'Bold & confident'},{icon:'🌿',t:'Natural & grounded'}] },
  { q:'Which setting feels most like you?', opts:[{icon:'🏙️',t:'City life, modern & chic'},{icon:'🌲',t:'Nature & outdoors'},{icon:'✈️',t:'Travelling the world'},{icon:'🏠',t:'Cozy & intimate'}] },
  { q:'What scent family do you usually love?', opts:[{icon:'🌺',t:'Floral & feminine'},{icon:'🪵',t:'Woody & earthy'},{icon:'🫚',t:'Oud & oriental'},{icon:'🍋',t:'Fresh & citrusy'}] },
  { q:'How long do you want your fragrance to last?', opts:[{icon:'🌬️',t:'Light & subtle (3–5h)'},{icon:'💫',t:'Moderate (6–9h)'},{icon:'✨',t:'Long-lasting (10–14h)'},{icon:'♾️',t:'Beast mode (14h+)'}] },
];

const QUIZ_RESULTS = [
  { name:'Rose Absolue', icon:'🌹', id:2, desc:'Your answers reveal a romantic, refined soul who loves timeless elegance. Rose Absolue was made for you.' },
  { name:'Velvet Oud', icon:'🫚', id:1, desc:'Bold and confident with excellent taste. Velvet Oud matches your powerful, unforgettable presence.' },
  { name:'Morning Dew', icon:'🌿', id:6, desc:'You value freshness, nature, and simplicity. Morning Dew is your perfect everyday companion.' },
  { name:'Oriental Nights', icon:'🌙', id:5, desc:'Mysterious and magnetic — you were born to wear Oriental Nights for those special evenings.' },
  { name:'Cedarwood Rain', icon:'🪵', id:3, desc:'Grounded, sophisticated, and effortlessly cool. Cedarwood Rain reflects your natural depth.' },
];

// ===== LOCALSTORAGE =====
function ls(k,v){ if(v!==undefined){ localStorage.setItem(k,JSON.stringify(v)); return v; } const d=localStorage.getItem(k); return d?JSON.parse(d):null; }
function getCart(){ return ls('scentara_cart')||[]; }
function saveCart(c){ ls('scentara_cart',c); updateCartBadge(); }
function getWishlist(){ return ls('scentara_wishlist')||[]; }
function saveWishlist(w){ ls('scentara_wishlist',w); }
// Paste your Google Web App URL here to link with Google Sheets!
// Example: "https://script.google.com/macros/s/AKfycbz.../exec"
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw25eukBVh7WwUOgIeLUiTnVtLjq3F0wQRXMSkOVDVpYr8YnnFflmUuyc7W5VP4t-YcHg/exec"; 

let GLOBAL_REVIEWS = [];
let GLOBAL_ORDERS = [];
const API_BASE = window.location.protocol.startsWith('http') ? window.location.origin : null;

async function loadGlobalData() {
  const localReviews = ls('scentara_reviews') || [];
  const localOrders = ls('scentara_orders') || [];

  if (GOOGLE_SCRIPT_URL) {
    try {
      const resRev = await fetch(`${GOOGLE_SCRIPT_URL}?action=getReviews`);
      let remoteReviews = [];
      if (resRev.ok) {
        remoteReviews = await resRev.json();
      }
      const resOrd = await fetch(`${GOOGLE_SCRIPT_URL}?action=getOrders`);
      let remoteOrders = [];
      if (resOrd.ok) {
        remoteOrders = await resOrd.json();
      }
      
      GLOBAL_REVIEWS = mergeReviews(remoteReviews, localReviews);
      GLOBAL_ORDERS = mergeOrders(remoteOrders, localOrders);
      
      ls('scentara_reviews', GLOBAL_REVIEWS);
      ls('scentara_orders', GLOBAL_ORDERS);
    } catch (err) {
      console.warn("Failed to load data from Google Sheets, falling back to local storage:", err);
      GLOBAL_REVIEWS = localReviews;
      GLOBAL_ORDERS = localOrders;
    }
  } else if (API_BASE) {
    try {
      const resRev = await fetch(`${API_BASE}/api/reviews`);
      let remoteReviews = [];
      if (resRev.ok) {
        remoteReviews = await resRev.json();
      }
      const resOrd = await fetch(`${API_BASE}/api/orders`);
      let remoteOrders = [];
      if (resOrd.ok) {
        remoteOrders = await resOrd.json();
      }
      
      GLOBAL_REVIEWS = mergeReviews(remoteReviews, localReviews);
      GLOBAL_ORDERS = mergeOrders(remoteOrders, localOrders);
      
      ls('scentara_reviews', GLOBAL_REVIEWS);
      ls('scentara_orders', GLOBAL_ORDERS);
    } catch (err) {
      console.warn("Failed to load data from server API, falling back to local storage:", err);
      GLOBAL_REVIEWS = localReviews;
      GLOBAL_ORDERS = localOrders;
    }
  } else {
    GLOBAL_REVIEWS = localReviews;
    GLOBAL_ORDERS = localOrders;
  }
}

function mergeOrders(remote, local) {
  const map = {};
  remote.forEach(item => { if(item && item.id) map[item.id] = item; });
  local.forEach(item => { if(item && item.id) map[item.id] = item; });
  return Object.values(map).sort((a,b) => b.id.localeCompare(a.id));
}

function mergeReviews(remote, local) {
  const map = {};
  remote.forEach(r => {
    if (r && r.name && r.text) {
      const sig = `${r.name}_${r.product}_${r.text}`;
      map[sig] = r;
    }
  });
  local.forEach(r => {
    if (r && r.name && r.text) {
      const sig = `${r.name}_${r.product}_${r.text}`;
      map[sig] = r;
    }
  });
  return Object.values(map);
}

function getOrders(){ return GLOBAL_ORDERS.length > 0 ? GLOBAL_ORDERS : (ls('scentara_orders') || []); }
async function saveOrders(o){ 
  GLOBAL_ORDERS = o;
  ls('scentara_orders', o); 
  if (GOOGLE_SCRIPT_URL && o.length > 0) {
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        redirect: 'follow',
        body: JSON.stringify({ action: 'addOrder', data: o[0] })
      });
    } catch (err) {
      console.error("Failed to post order to Google Sheets:", err);
    }
  } else if (API_BASE && o.length > 0) {
    try {
      await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(o[0])
      });
    } catch (err) {
      console.error("Failed to POST order to server API:", err);
    }
  }
}
function getReviews(){ return GLOBAL_REVIEWS.length > 0 ? GLOBAL_REVIEWS : (ls('scentara_reviews') || []); }
async function saveReviews(r){ 
  GLOBAL_REVIEWS = r;
  ls('scentara_reviews', r); 
  if (GOOGLE_SCRIPT_URL && r.length > 0) {
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        redirect: 'follow',
        body: JSON.stringify({ action: 'addReview', data: r[0] })
      });
    } catch (err) {
      console.error("Failed to post review to Google Sheets:", err);
    }
  } else if (API_BASE && r.length > 0) {
    try {
      await fetch(`${API_BASE}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(r[0])
      });
    } catch (err) {
      console.error("Failed to POST review to server API:", err);
    }
  }
}
function getProfile(){ return ls('scentara_profile')||{}; }
function saveProfileData(p){ ls('scentara_profile',p); }
function getLoyalty(){ return ls('scentara_loyalty')||0; }
function saveLoyalty(p){ ls('scentara_loyalty',p); }

// ===== THEME =====
let currentTheme = 'light';
function initTheme(){
  const saved = localStorage.getItem('scentara_theme');
  if(saved){ currentTheme=saved; } 
  else { currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  applyTheme();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{
    if(!localStorage.getItem('scentara_theme')){ currentTheme=e.matches?'dark':'light'; applyTheme(); }
  });
}
function applyTheme(){
  document.documentElement.setAttribute('data-theme',currentTheme);
  const btn=document.getElementById('themeBtn');
  if(btn) btn.textContent = currentTheme==='dark' ? '☀️ Light' : '🌙 Dark';
}
function toggleTheme(){
  currentTheme = currentTheme==='dark'?'light':'dark';
  localStorage.setItem('scentara_theme',currentTheme);
  applyTheme();
}

// ===== NAVIGATION & PATH HELPERS =====
function isSubPage() {
  return window.location.pathname.includes('/templates/');
}
function getPagePath(pageName) {
  const isSub = isSubPage();
  if (pageName === 'index.html') {
    return isSub ? '../index.html' : 'index.html';
  }
  return isSub ? pageName : 'templates/' + pageName;
}
function toggleMobileMenu(){
  const nl=document.querySelector('.nav-links');
  nl.style.display=nl.style.display==='flex'?'none':'flex';
  nl.style.flexDirection='column';
  nl.style.position='absolute'; nl.style.top='64px'; nl.style.left='0'; nl.style.right='0';
  nl.style.background='var(--bg)'; nl.style.padding='1rem 2rem';
  nl.style.borderBottom='1px solid var(--border)';
}

// ===== CART =====
function updateCartBadge(){
  const cart=getCart(); const total=cart.reduce((a,i)=>a+i.qty,0);
  document.getElementById('cartCount').textContent=total;
}
function addToCart(id, fromDetail=false){
  const prod = [...PRODUCTS,...GIFT_SETS].find(p=>p.id===id);
  if(!prod) return;
  let cart=getCart();
  const existing=cart.find(i=>i.id===id);
  if(existing){ existing.qty++; } else { cart.push({id,qty:1}); }
  saveCart(cart);
  showToast('🛍️','Added to cart!');
}
function removeFromCart(id){
  let cart=getCart().filter(i=>i.id!==id); saveCart(cart);
  renderCart();
}
function changeQty(id,delta){
  let cart=getCart();
  const item=cart.find(i=>i.id===id);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) cart=cart.filter(i=>i.id!==id);
  saveCart(cart); renderCart();
}

// ===== WISHLIST =====
function toggleWishlist(id, btnElement){
  let w=getWishlist();
  const added = !w.includes(id);
  if(added){ 
    w.push(id); 
    showToast('♥','Added to wishlist!'); 
  } else { 
    w=w.filter(x=>x!==id); 
    showToast('♡','Removed from wishlist'); 
  }
  saveWishlist(w);
  
  if (btnElement) {
    const svg = btnElement.querySelector('svg.heart-icon');
    if (svg) {
      if (added) {
        svg.classList.add('active');
        svg.classList.add('bounce');
        svg.addEventListener('animationend', () => svg.classList.remove('bounce'), { once: true });
        triggerWishlistConfetti(btnElement);
      } else {
        svg.classList.remove('active');
        svg.classList.remove('bounce');
      }
    }
  }
  
  if (document.getElementById('wishlistGrid')) renderWishlist();
}

function triggerWishlistConfetti(btn) {
  for (let i = 0; i < 6; i++) {
    const p = document.createElement('span');
    p.className = 'heart-particle';
    p.textContent = i % 2 === 0 ? '♥' : '🌸';
    
    const tx = (Math.random() * 80 - 40) + 'px';
    const ty = -(Math.random() * 60 + 40) + 'px';
    const rot = (Math.random() * 90 - 45) + 'deg';
    
    p.style.setProperty('--tx', tx);
    p.style.setProperty('--ty', ty);
    p.style.setProperty('--rot', rot);
    
    p.style.left = '50%';
    p.style.top = '50%';
    p.style.transform = 'translate(-50%, -50%)';
    
    btn.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }
}

function isWishlisted(id){ return getWishlist().includes(id); }

// ===== RENDER HELPERS =====
function productCard(prod, showWish=true){
  const w=isWishlisted(prod.id);
  const detailUrl = getPagePath('product-detail.html') + `?id=${prod.id}`;
  
  const heartSvg = `
    <svg class="heart-icon${w ? ' active' : ''}" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  `;

  return `<div class="product-card" onclick="window.location.href='${detailUrl}'">
    <div class="product-image">
      <span style="font-size:4rem">${prod.icon}</span>
      ${prod.badge?`<span class="product-badge">${prod.badge}</span>`:''}
      ${showWish?`<button class="wishlist-btn" onclick="event.stopPropagation();toggleWishlist(${prod.id}, this)" title="Wishlist">${heartSvg}</button>`:''}
    </div>
    <div class="product-info">
      <div class="product-name">${prod.name}</div>
      <div class="product-notes">${prod.notes.top}</div>
      <div class="product-footer">
        <span class="product-price">Rs. ${prod.price.toLocaleString()}</span>
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${prod.id})">+ Cart</button>
      </div>
    </div>
  </div>`;
}

// ===== HOME =====
function renderHome(){
  const best=[1,5,7,2];
  document.getElementById('homeProducts').innerHTML=PRODUCTS.filter(p=>best.includes(p.id)).map(p=>productCard(p)).join('');
  const revs=BASE_REVIEWS.slice(0,3);
  document.getElementById('homeReviews').innerHTML=revs.map(r=>reviewCard(r)).join('');
  const floatUrl1 = getPagePath('product-detail.html') + `?id=${PRODUCTS[0].id}`;
  const floatUrl2 = getPagePath('product-detail.html') + `?id=${PRODUCTS[1].id}`;
  document.getElementById('heroFloat').innerHTML=
    `<div class="hero-float-card" onclick="window.location.href='${floatUrl1}'"><div class="float-icon">${PRODUCTS[0].icon}</div><div class="float-name">${PRODUCTS[0].name}</div><div class="float-price">Rs. ${PRODUCTS[0].price.toLocaleString()}</div></div>` +
    `<div class="hero-float-card" onclick="window.location.href='${floatUrl2}'"><div class="float-icon">${PRODUCTS[1].icon}</div><div class="float-name">${PRODUCTS[1].name}</div><div class="float-price">Rs. ${PRODUCTS[1].price.toLocaleString()}</div></div>`;
}

// ===== SHOP =====
let currentFilter='all';
function renderShop(){
  const filtered = currentFilter==='all' ? PRODUCTS : PRODUCTS.filter(p=>p.category===currentFilter);
  document.getElementById('shopProducts').innerHTML=filtered.length ? filtered.map(p=>productCard(p)).join('') : '<p style="color:var(--text3);grid-column:1/-1">No fragrances found.</p>';
}
function filterProducts(cat,btn){
  currentFilter=cat;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); renderShop();
}

// ===== PRODUCT DETAIL =====
function showProduct(id){
  const prod=[...PRODUCTS,...GIFT_SETS].find(p=>p.id===id);
  if(!prod) return; currentProduct=prod;
  let selSize=prod.sizes?prod.sizes[1]:null;
  const render=()=>{
    const isW = isWishlisted(prod.id);
    const detailHeartSvg = `
      <svg class="heart-icon${isW ? ' active' : ''}" viewBox="0 0 24 24" style="width:16px;height:16px;stroke-width:2.5;margin-right:8px;display:inline-block;vertical-align:middle;transition:all 0.3s;">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `;
    
    // Find all reviews matching this product
    const allReviews = [...BASE_REVIEWS, ...getReviews()].filter(r => r.product === prod.name);

    document.getElementById('productDetail').innerHTML=`
      <div class="product-detail-grid">
        <div>
          <div class="detail-image">${prod.icon}</div>
        </div>
        <div class="detail-info">
          <button onclick="window.location.href='shop.html'" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:0.8rem;margin-bottom:1rem;padding:0;">← Back to shop</button>
          ${prod.badge?`<span class="product-badge" style="position:static;display:inline-block;margin-bottom:1rem;">${prod.badge}</span>`:''}
          <div class="detail-name">${prod.name}</div>
          <div class="detail-price">Rs. ${(selSize?selSize.price:prod.price).toLocaleString()}</div>
          <p style="color:var(--text2);line-height:1.7;margin-bottom:1.5rem;">${prod.desc}</p>
          ${prod.sizes?`<div class="size-options">${prod.sizes.map(s=>`<button class="size-btn${selSize&&selSize.ml===s.ml?' active':''}" onclick="selSize={ml:${s.ml},price:${s.price}};renderDetailPrice(${s.price})">${s.ml}ml</button>`).join('')}</div>`:''}
          <div class="notes-pyramid">
            <div class="notes-level"><span class="notes-label">Top Notes</span><div class="notes-tags">${prod.notes.top.split(',').map(n=>`<span class="note-tag">${n.trim()}</span>`).join('')}</div></div>
            <div class="notes-level"><span class="notes-label">Heart Notes</span><div class="notes-tags">${prod.notes.heart.split(',').map(n=>`<span class="note-tag">${n.trim()}</span>`).join('')}</div></div>
            <div class="notes-level"><span class="notes-label">Base Notes</span><div class="notes-tags">${prod.notes.base.split(',').map(n=>`<span class="note-tag">${n.trim()}</span>`).join('')}</div></div>
            ${prod.longevity?`<div class="notes-level"><span class="notes-label">Longevity</span><div class="notes-tags"><span class="note-tag">⏱ ${prod.longevity}</span></div></div>`:''}
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.5rem;">
            <button class="btn-primary" onclick="addToCart(${prod.id})">Add to Cart</button>
            <button class="btn-outline" onclick="toggleWishlist(${prod.id}, this)" style="display:inline-flex;align-items:center;position:relative;overflow:visible;">
              ${detailHeartSvg}
              <span class="wish-label">${isW ? 'Wishlisted' : 'Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>
      
      <!-- Customer Reviews section at the bottom -->
      <div style="margin-top: 4rem; border-top: 1px solid var(--border); padding-top: 3rem;">
        <div class="section-tag">Reviews</div>
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:300;color:var(--text);margin-bottom:1.5rem;">Customer Reviews</h2>
        
        <div style="display:grid;grid-template-columns:1fr 340px;gap:3rem;align-items:start;">
          <div>
            <div class="reviews-grid">
              ${allReviews.length 
                ? allReviews.map(r => reviewCard(r)).join('') 
                : `<p style="color:var(--text3);font-style:italic;">No reviews yet. Be the first to share your thoughts on this scent!</p>`
              }
            </div>
          </div>
          
          <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:1.5rem;box-shadow:var(--shadow);position:sticky;top:100px;">
            <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:var(--text);margin-bottom:1rem;">Write a Review</h3>
            
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" style="font-size:0.75rem;">Your Name</label>
              <input class="form-input" id="detailRevName" placeholder="e.g. Fatima A." style="padding:8px 12px;font-size:0.85rem;">
            </div>

            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" style="font-size:0.75rem;">Order Number (e.g. SCNT-XXXXX)</label>
              <input class="form-input" id="detailOrderNum" placeholder="e.g. SCNT-12345" style="padding:8px 12px;font-size:0.85rem;">
            </div>
            
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" style="font-size:0.75rem;">Rating</label>
              <div id="detailStarPicker" style="display:flex;gap:0.4rem;font-size:1.3rem;cursor:pointer;margin-top:0.25rem;">
                <span onclick="setDetailRating(1)" style="color:var(--accent)">★</span>
                <span onclick="setDetailRating(2)" style="color:var(--accent)">★</span>
                <span onclick="setDetailRating(3)" style="color:var(--accent)">★</span>
                <span onclick="setDetailRating(4)" style="color:var(--accent)">★</span>
                <span onclick="setDetailRating(5)" style="color:var(--accent)">★</span>
              </div>
            </div>
            
            <div class="form-group" style="margin-bottom:1rem;">
              <label class="form-label" style="font-size:0.75rem;">Your Review</label>
              <textarea class="form-input" id="detailRevText" rows="3" placeholder="Share your experience with this fragrance..." style="padding:8px 12px;font-size:0.85rem;"></textarea>
            </div>
            
            <button class="btn-primary" onclick="submitDetailReview('${prod.name}', ${prod.id})" style="width:100%;padding:10px;font-size:0.8rem;border-radius:20px;">Submit Review</button>
          </div>
        </div>
      </div>
    `;
  };
  render();
}
function renderDetailPrice(p){
  document.querySelector('.detail-price').textContent=`Rs. ${p.toLocaleString()}`;
  document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
}

// ===== CART RENDER =====
function renderCart(){
  const cart=getCart();
  if(!cart.length){
    document.getElementById('cartContainer').innerHTML=`<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🛍️</div><div class="empty-title">Your cart is empty</div><p style="color:var(--text3);margin-bottom:1.5rem">Discover our fragrances and add something beautiful.</p><button class="btn-primary" onclick="showPage('shop')">Shop Now</button></div>`;
    return;
  }
  document.getElementById('cartContainer').innerHTML=`<div><div class="cart-items" id="cartItems"></div></div><div><div class="cart-summary" id="cartSummary"></div></div>`;
  let subtotal=0;
  document.getElementById('cartItems').innerHTML=cart.map(item=>{
    const prod=[...PRODUCTS,...GIFT_SETS].find(p=>p.id===item.id);
    if(!prod) return '';
    subtotal+=prod.price*item.qty;
    return `<div class="cart-item">
      <div class="cart-item-icon">${prod.icon}</div>
      <div class="cart-item-info"><div class="cart-item-name">${prod.name}</div><div class="cart-item-notes">${prod.notes.top}</div></div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${prod.id},-1)">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${prod.id},1)">+</button>
        <span style="font-weight:500;min-width:80px;text-align:right;color:var(--accent)">Rs. ${(prod.price*item.qty).toLocaleString()}</span>
        <button class="remove-btn" onclick="removeFromCart(${prod.id})">✕</button>
      </div>
    </div>`;
  }).join('');
  const ship = subtotal>5000?0:250;
  document.getElementById('cartSummary').innerHTML=`
    <div class="section-tag" style="margin-bottom:0.75rem">Order Summary</div>
    <div class="summary-row"><span>Subtotal</span><span>Rs. ${subtotal.toLocaleString()}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${ship===0?'<span style="color:var(--accent)">Free</span>':'Rs. '+ship}</span></div>
    ${ship>0?`<div style="font-size:0.75rem;color:var(--text3);padding:0.25rem 0">Spend Rs. ${(5000-subtotal).toLocaleString()} more for free shipping</div>`:''}
    <div class="summary-row summary-total"><span>Total</span><span>Rs. ${(subtotal+ship).toLocaleString()}</span></div>
    <button class="btn-primary" style="width:100%;justify-content:center;margin-top:1.25rem;" onclick="window.location.href=getPagePath('checkout.html')">Proceed to Checkout →</button>
    <button class="btn-outline" style="width:100%;justify-content:center;margin-top:0.75rem;" onclick="window.location.href=getPagePath('shop.html')">Continue Shopping</button>
  `;
}

// ===== CHECKOUT =====
// ===== COUPON SYSTEM STATE =====
let activeDiscount = 0;
let activeCouponCode = '';

function toggleCouponForm() {
  const el = document.getElementById('couponFormContainer');
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function applyCoupon() {
  const code = document.getElementById('couponCodeInput').value.trim().toUpperCase();
  if (!code) {
    showToast('⚠️', 'Please enter a coupon code');
    return;
  }
  if (code === 'SCENTARA10') {
    activeDiscount = 0.10; // 10%
    activeCouponCode = code;
    showToast('🏷️', 'Coupon applied! 10% discount.');
  } else if (code === 'WELCOME200') {
    activeDiscount = 200; // Flat Rs. 200
    activeCouponCode = code;
    showToast('🏷️', 'Coupon applied! Rs. 200 discount.');
  } else {
    showToast('⚠️', 'Invalid coupon code');
    return;
  }
  renderCheckout();
}

function togglePaymentDesc(method) {
  document.getElementById('desc-cod').style.display = method === 'cod' ? 'block' : 'none';
  document.getElementById('desc-bank').style.display = method === 'bank' ? 'block' : 'none';
  document.getElementById('desc-jazzcash').style.display = method === 'jazzcash' ? 'block' : 'none';
}

// ===== CHECKOUT =====
function renderCheckout() {
  const cart = getCart();
  if (!cart.length) { window.location.href = getPagePath('cart.html'); return; }
  
  let subtotal = 0;
  const itemsHtml = cart.map(item => {
    const prod = [...PRODUCTS, ...GIFT_SETS].find(p => p.id === item.id);
    if (!prod) return '';
    subtotal += prod.price * item.qty;
    return `<tr>
      <td>${prod.name} × ${item.qty}</td>
      <td style="text-align: right;">Rs. ${(prod.price * item.qty).toLocaleString()}</td>
    </tr>`;
  }).join('');
  
  let discountVal = 0;
  if (activeCouponCode) {
    if (activeDiscount < 1) {
      discountVal = Math.round(subtotal * activeDiscount);
    } else {
      discountVal = activeDiscount;
    }
  }
  
  const totalAfterDiscount = Math.max(0, subtotal - discountVal);
  const ship = totalAfterDiscount > 5000 ? 0 : 200; // Flat rate 200 as per template image
  const finalTotal = totalAfterDiscount + ship;
  
  document.getElementById('checkoutOrderTableContainer').innerHTML = `
    <table class="checkout-table">
      <thead>
        <tr>
          <th>Product</th>
          <th style="text-align: right;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
        <tr>
          <td><strong>Subtotal</strong></td>
          <td class="subtotal-val">Rs. ${subtotal.toLocaleString()}</td>
        </tr>
        ${activeCouponCode ? `<tr>
          <td><strong>Coupon: ${activeCouponCode}</strong></td>
          <td class="subtotal-val" style="color: #e05;">-Rs. ${discountVal.toLocaleString()}</td>
        </tr>` : ''}
        <tr>
          <td><strong>Shipment</strong></td>
          <td class="subtotal-val">${ship === 0 ? '<span style="color:var(--accent)">Free Shipping</span>' : 'Flat rate: Rs. ' + ship}</td>
        </tr>
        <tr class="total-row">
          <th>Total</th>
          <td class="total-val">Rs. ${finalTotal.toLocaleString()}</td>
        </tr>
      </tbody>
    </table>
  `;
  
  const prof = getProfile();
  if (prof.name) {
    const parts = prof.name.split(' ');
    document.getElementById('fn').value = parts[0] || '';
    document.getElementById('ln').value = parts.slice(1).join(' ') || '';
  }
  if (prof.phone) document.getElementById('phone').value = prof.phone;
  if (prof.email) document.getElementById('email').value = prof.email || '';
  if (prof.address) {
    document.getElementById('addr1').value = prof.address;
  }
}

function toggleGiftMessage() {
  const isGift = document.getElementById('isGift').checked;
  document.getElementById('giftMessageField').style.display = isGift ? 'block' : 'none';
}

async function placeOrder() {
  const fn = document.getElementById('fn').value.trim();
  const ln = document.getElementById('ln').value.trim();
  const country = document.getElementById('country').value;
  const addr1 = document.getElementById('addr1').value.trim();
  const addr2 = document.getElementById('addr2').value.trim();
  const city = document.getElementById('city').value.trim();
  const state = document.getElementById('state').value;
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const terms = document.getElementById('termsAgree').checked;
  
  // New survey / info gathering fields
  const marketingSource = document.getElementById('marketingSource').value;
  const isGift = document.getElementById('isGift').checked;
  const giftMessage = isGift ? document.getElementById('giftMessageText').value.trim() : '';
  const newsletterSub = document.getElementById('newsletterSub').checked;
  
  if (!fn || !ln || !addr1 || !city || !phone || !email) {
    showToast('⚠️', 'Please fill all required billing details');
    return;
  }
  if (!terms) {
    showToast('⚠️', 'Please agree to the website terms and conditions');
    return;
  }
  
  const cart = getCart();
  let subtotal = cart.reduce((a, i) => {
    const p = [...PRODUCTS, ...GIFT_SETS].find(x => x.id === i.id);
    return a + (p ? p.price * i.qty : 0);
  }, 0);
  
  let discountVal = 0;
  if (activeCouponCode) {
    if (activeDiscount < 1) {
      discountVal = Math.round(subtotal * activeDiscount);
    } else {
      discountVal = activeDiscount;
    }
  }
  
  const totalAfterDiscount = Math.max(0, subtotal - discountVal);
  const ship = totalAfterDiscount > 5000 ? 0 : 200;
  const finalTotal = totalAfterDiscount + ship;
  
  const orderNum = 'SCNT-' + String(Date.now()).slice(-5);
  const selectedPaymentEl = document.querySelector('input[name="payment_method"]:checked');
  const paymentLabel = selectedPaymentEl ? selectedPaymentEl.nextElementSibling.textContent.trim() : 'Cash on delivery';
  const fullAddress = `${addr1}${addr2 ? ', ' + addr2 : ''}, ${city}, ${state}, ${country}`;
  
  const orderItems = cart.map(item => {
    const prod = [...PRODUCTS, ...GIFT_SETS].find(p => p.id === item.id);
    return {
      id: item.id,
      name: prod ? prod.name : 'Unknown Product',
      price: prod ? prod.price : 0,
      qty: item.qty
    };
  });

  const order = {
    id: orderNum,
    date: new Date().toLocaleDateString('en-PK'),
    name: `${fn} ${ln}`,
    phone,
    email,
    addr: fullAddress,
    payment: paymentLabel,
    items: orderItems,
    total: finalTotal,
    status: 'Processing',
    marketing: marketingSource,
    isGift: isGift,
    giftMessage: giftMessage,
    newsletter: newsletterSub
  };

  const btn = document.querySelector('.place-order-submit-btn');
  const originalText = btn ? btn.textContent : 'Place order';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Processing Order...';
  }
  
  try {
    const orders = getOrders();
    orders.unshift(order);
    await saveOrders(orders);
    
    const pts = Math.floor(totalAfterDiscount / 100);
    saveLoyalty(getLoyalty() + pts);
    
    // Clear coupon code, cart, and reset gift checkboxes
    activeCouponCode = '';
    activeDiscount = 0;
    saveCart([]);
    
    window.location.href = getPagePath('order-success.html') + '?id=' + orderNum;
  } catch (err) {
    console.error("Order placement failed:", err);
    showToast('❌', 'Order failed. Please try again.');
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }
}

// ===== QUIZ =====
function renderQuiz(){
  const el=document.getElementById('quizContent');
  const bar=document.getElementById('quizBar');
  if(quizStep>=QUIZ_QUESTIONS.length){
    bar.style.width='100%';
    const result=QUIZ_RESULTS[quizStep % QUIZ_RESULTS.length];
    el.innerHTML=`<div class="quiz-result">
      <div class="quiz-result-icon">${result.icon}</div>
      <div class="quiz-result-title">Your Perfect Scent: ${result.name}</div>
      <p class="quiz-result-desc">${result.desc}</p>
      <button class="btn-primary" onclick="window.location.href='${getPagePath('product-detail.html')}?id=${result.id}'" style="margin-right:0.75rem">View Fragrance →</button>
      <button class="btn-outline" onclick="quizStep=0;quizAnswers=[];renderQuiz()">Retake Quiz</button>
    </div>`;
    return;
  }
  bar.style.width=((quizStep/QUIZ_QUESTIONS.length)*100)+'%';
  const q=QUIZ_QUESTIONS[quizStep];
  el.innerHTML=`
    <div class="quiz-question">Q${quizStep+1}. ${q.q}</div>
    <div class="quiz-options">
      ${q.opts.map((o,i)=>`<div class="quiz-option" onclick="quizAnswers.push(${i});quizStep++;renderQuiz()">
        <span class="quiz-option-icon">${o.icon}</span>
        <span class="quiz-option-text">${o.t}</span>
      </div>`).join('')}
    </div>
    ${quizStep>0?`<button onclick="quizStep--;quizAnswers.pop();renderQuiz()" style="background:none;border:none;color:var(--text3);cursor:pointer;margin-top:1.5rem;font-size:0.85rem;">← Previous</button>`:''}
  `;
}

// ===== BLOG =====
function renderBlog(){
  document.getElementById('blogGrid').innerHTML=BLOG_POSTS.map(p=>`
    <div class="blog-card">
      <div class="blog-cover">${p.icon}</div>
      <div class="blog-body">
        <div class="blog-cat">${p.cat}</div>
        <div class="blog-title">${p.title}</div>
        <p class="blog-excerpt">${p.excerpt}</p>
        <div class="blog-date">${p.date}</div>
      </div>
    </div>
  `).join('');
}

// ===== REVIEWS =====
let selectedRating = 5;
let detailSelectedRating = 5;

function reviewCard(r){ return `<div class="review-card"><div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p class="review-text">"${r.text}"</p><div class="reviewer"><div class="reviewer-avatar">${r.avatar||'👤'}</div><div><div class="reviewer-name">${r.name}</div><div class="reviewer-loc">${r.product||''} · ${r.loc}</div></div></div></div>`; }
function renderReviews(){
  const all=[...BASE_REVIEWS,...getReviews()];
  document.getElementById('reviewsGrid').innerHTML=all.map(r=>reviewCard(r)).join('');
  const sel=document.getElementById('revProduct');
  if(sel) sel.innerHTML=PRODUCTS.map(p=>`<option>${p.name}</option>`).join('');
}
function setRating(n){
  selectedRating=n;
  const stars=document.getElementById('starPicker').children;
  for(let i=0;i<5;i++) stars[i].textContent=i<n?'★':'☆';
  for(let i=0;i<n;i++) stars[i].style.color='var(--accent)';
  for(let i=n;i<5;i++) stars[i].style.color='var(--text3)';
}
async function submitReview(){
  const name=document.getElementById('revName').value.trim();
  const text=document.getElementById('revText').value.trim();
  const prodName=document.getElementById('revProduct').value;
  const orderNum=document.getElementById('revOrderNum').value.trim().toUpperCase();
  
  if(!name||!text||!orderNum){ showToast('⚠️','Please fill all fields, including Order Number'); return; }
  
  // Verify order number exists and contains the product
  const orders = getOrders();
  const matchedOrder = orders.find(o => o.id.toUpperCase() === orderNum);
  if (!matchedOrder) {
    showToast('⚠️', 'Invalid Order Number. Please check and try again.');
    return;
  }
  
  // Find product by name to get its id
  const targetProduct = [...PRODUCTS, ...GIFT_SETS].find(p => p.name === prodName);
  if (!targetProduct) {
    showToast('⚠️', 'Product not found.');
    return;
  }
  
  // Check if targetProduct.id is in matchedOrder.items
  const hasPurchased = matchedOrder.items.some(item => item.id === targetProduct.id);
  if (!hasPurchased) {
    showToast('⚠️', `You did not purchase "${prodName}" in Order ${orderNum}`);
    return;
  }
  
  const btn = document.querySelector('button[onclick="submitReview()"]');
  const originalText = btn ? btn.textContent : 'Submit Review';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Submitting...';
  }
  
  try {
    const r={name,rating:selectedRating,text,product:prodName,loc:'Pakistan',avatar:'👤',date:new Date().toLocaleDateString()};
    const revs=getReviews(); revs.unshift(r); 
    await saveReviews(revs);
    document.getElementById('revName').value=''; document.getElementById('revText').value='';
    document.getElementById('revOrderNum').value='';
    renderReviews(); showToast('⭐','Verified review submitted!');
  } catch (err) {
    console.error("Review submission failed:", err);
    showToast('❌', 'Submission failed. Please try again.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }
}

function setDetailRating(n){
  detailSelectedRating=n;
  const stars=document.getElementById('detailStarPicker').children;
  for(let i=0;i<5;i++) stars[i].textContent=i<n?'★':'☆';
  for(let i=0;i<n;i++) stars[i].style.color='var(--accent)';
  for(let i=n;i<5;i++) stars[i].style.color='var(--text3)';
}
async function submitDetailReview(productName, productId){
  const name=document.getElementById('detailRevName').value.trim();
  const text=document.getElementById('detailRevText').value.trim();
  const orderNum=document.getElementById('detailOrderNum').value.trim().toUpperCase();
  
  if(!name||!text||!orderNum){ showToast('⚠️','Please fill all fields, including Order Number'); return; }
  
  // Verify order number exists and contains the product
  const orders = getOrders();
  const matchedOrder = orders.find(o => o.id.toUpperCase() === orderNum);
  if (!matchedOrder) {
    showToast('⚠️', 'Invalid Order Number. Please check and try again.');
    return;
  }
  
  // Check if productId is in matchedOrder.items
  const hasPurchased = matchedOrder.items.some(item => item.id === productId);
  if (!hasPurchased) {
    showToast('⚠️', `You did not purchase this product in Order ${orderNum}`);
    return;
  }

  const btn = document.querySelector('button[onclick*="submitDetailReview"]');
  const originalText = btn ? btn.textContent : 'Submit Review';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Submitting...';
  }

  try {
    const r={name,rating:detailSelectedRating,text,product:productName,loc:'Pakistan',avatar:'👤',date:new Date().toLocaleDateString()};
    const revs=getReviews(); revs.unshift(r); 
    await saveReviews(revs);
    document.getElementById('detailRevName').value=''; document.getElementById('detailRevText').value='';
    document.getElementById('detailOrderNum').value='';
    setDetailRating(5);
    showToast('⭐','Verified review submitted!');
    showProduct(productId);
  } catch (err) {
    console.error("Review submission failed:", err);
    showToast('❌', 'Submission failed. Please try again.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }
}

// ===== WISHLIST =====
function renderWishlist(){
  const ids=getWishlist();
  const el=document.getElementById('wishlistGrid');
  if(!ids.length){ el.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">♡</div><div class="empty-title">Your wishlist is empty</div><p style="color:var(--text3);margin-bottom:1.5rem">Save fragrances you love for later.</p><button class="btn-primary" onclick="showPage('shop')">Explore Shop</button></div>`; return; }
  el.innerHTML=PRODUCTS.filter(p=>ids.includes(p.id)).map(p=>productCard(p)).join('');
}

// ===== ACCOUNT =====
function showPanel(id,el){
  document.querySelectorAll('.account-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.account-nav-link').forEach(a=>a.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  if(el) el.classList.add('active');
}
function renderAccount(){
  const prof=getProfile();
  if(prof.name){ document.getElementById('accName').textContent=prof.name; document.getElementById('profName').value=prof.name; }
  if(prof.phone) document.getElementById('profPhone').value=prof.phone;
  if(prof.email) document.getElementById('profEmail').value=prof.email||'';
  if(prof.address) document.getElementById('profAddr').value=prof.address||'';
  document.getElementById('loyaltyPts').textContent=getLoyalty();
  const orders=getOrders();
  const el=document.getElementById('ordersList');
  if(!orders.length){ el.innerHTML=`<div class="empty-state"><div class="empty-icon">📦</div><div class="empty-title">No orders yet</div><button class="btn-primary" onclick="showPage('shop')" style="margin-top:1rem">Start Shopping</button></div>`; return; }
  el.innerHTML=orders.map(o=>`<div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:1.25rem;margin-bottom:1rem;box-shadow:var(--shadow);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
      <div><div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:600;color:var(--text)">#${o.id}</div><div style="font-size:0.78rem;color:var(--text3)">${o.date}</div></div>
      <span style="background:rgba(196,163,90,0.15);color:var(--accent);padding:4px 12px;border-radius:20px;font-size:0.75rem;border:1px solid rgba(196,163,90,0.3)">${o.status}</span>
    </div>
    <div style="font-size:0.88rem;color:var(--text2);margin-bottom:0.5rem">${o.payment} · ${o.addr}</div>
    <div style="font-weight:500;color:var(--accent)">Rs. ${o.total.toLocaleString()}</div>
  </div>`).join('');
}
function saveProfile(){
  const p={name:document.getElementById('profName').value,phone:document.getElementById('profPhone').value,email:document.getElementById('profEmail').value,address:document.getElementById('profAddr').value};
  saveProfileData(p);
  document.getElementById('accName').textContent=p.name||'My Account';
  showToast('✓','Profile saved!');
}

// ===== GIFTING =====
function renderGifting(){
  document.getElementById('giftGrid').innerHTML=GIFT_SETS.map(p=>productCard(p)).join('');
}

// ===== CONTACT =====
function sendContact(){
  const n=document.getElementById('cName').value.trim();
  const m=document.getElementById('cMsg').value.trim();
  if(!n||!m){ showToast('⚠️','Please fill name and message'); return; }
  document.getElementById('cName').value='';
  document.getElementById('cEmail').value='';
  document.getElementById('cMsg').value='';
  showToast('✉️','Message sent! We\'ll reply within 24 hours.');
}
function saveGiftMsg(){
  const msg=document.getElementById('giftMsg').value.trim();
  if(msg){ ls('scentara_giftmsg',msg); showToast('🎁','Gift message saved!'); }
}

// ===== TOAST =====
function showToast(icon,msg){
  const t=document.getElementById('toast');
  document.getElementById('toastIcon').textContent=icon;
  document.getElementById('toastMsg').textContent=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2800);
}

function updateNavbarWishlistIcon() {
  const wishNavBtn = document.querySelector('button[title="Wishlist"]');
  if (wishNavBtn) {
    const isWishlistPage = window.location.pathname.includes('wishlist.html');
    wishNavBtn.innerHTML = `
      <svg class="nav-heart-icon${isWishlistPage ? ' active' : ''}" viewBox="0 0 24 24" style="width:18px;height:18px;stroke:${isWishlistPage ? 'var(--accent)' : 'currentColor'};stroke-width:2.2;fill:${isWishlistPage ? 'var(--accent)' : 'none'};vertical-align:middle;transition:all 0.3s;">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `;
  }
}

// ===== INIT =====
async function initApp() {
  initTheme();
  updateCartBadge();
  updateNavbarWishlistIcon();
  
  const isSub = isSubPage();
  const jsonPath = isSub ? '../data/products.json' : 'data/products.json';
  
  try {
    const res = await fetch(jsonPath);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    PRODUCTS = data.products || [];
    GIFT_SETS = data.giftSets || [];
  } catch (err) {
    console.error("Failed to load products from products.json:", err);
  }

  // Page-specific initializers based on element existence (render static templates immediately)
  if (document.getElementById('homeProducts')) renderHome();
  if (document.getElementById('shopProducts')) renderShop();
  if (document.getElementById('cartContainer')) renderCart();
  if (document.getElementById('checkoutOrderTableContainer')) renderCheckout();
  if (document.getElementById('quizContent')) { quizStep=0; quizAnswers=[]; renderQuiz(); }
  if (document.getElementById('blogGrid')) renderBlog();
  if (document.getElementById('wishlistGrid')) renderWishlist();
  if (document.getElementById('giftGrid')) renderGifting();
  
  let detailId = null;
  if (document.getElementById('productDetail')) {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    if (id) {
      detailId = id;
      showProduct(id);
    } else {
      window.location.href = 'shop.html';
    }
  }
  if (document.getElementById('reviewsGrid')) renderReviews();
  if (document.getElementById('ordersList')) renderAccount();
  if (document.getElementById('orderNumber')) renderOrderSuccess();

  // Load reviews and orders from server API or Google Sheets in the background
  loadGlobalData().then(() => {
    // Re-render only the components that depend on remote dynamic data
    if (detailId) showProduct(detailId);
    if (document.getElementById('reviewsGrid')) renderReviews();
    if (document.getElementById('ordersList')) renderAccount();
    if (document.getElementById('orderNumber')) renderOrderSuccess();
  }).catch(err => console.warn("Background global data sync failed:", err));
}

function renderOrderSuccess() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    window.location.href = '../index.html';
    return;
  }
  const orders = getOrders();
  const order = orders.find(o => o.id === id);
  if (!order) return;
  
  document.getElementById('orderNumber').textContent = 'ORDER #' + order.id;
  let successMsg = `Thank you, ${order.name.split(' ')[0]}! Your order has been placed and will be delivered within 3–5 working days.`;
  if (order.isGift) {
    successMsg += ` 🎁 Since this is a gift, we will include your custom note and wrap it beautifully.`;
  }
  document.getElementById('orderMsg').textContent = successMsg;
  document.getElementById('orderDetails').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;font-size:0.88rem;color:var(--text2)">
      <div><span style="color:var(--text3)">Payment Method:</span> ${order.payment}</div>
      <div><span style="color:var(--text3)">Total Amount:</span> <span style="color:var(--accent);font-weight:600">Rs. ${order.total.toLocaleString()}</span></div>
      <div style="grid-column:1/-1"><span style="color:var(--text3)">Shipping Address:</span> ${order.addr}</div>
      ${order.isGift ? `<div style="grid-column:1/-1;margin-top:0.5rem;"><span style="color:var(--text3)">🎁 Gift Note:</span> "${order.giftMessage}"</div>` : ''}
    </div>
  `;
}

initApp();
