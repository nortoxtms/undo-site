/* ============================================================
   35 — Application Logic
   Shared header/footer, cart, and page controllers.
   ============================================================ */

/* ---------- Icon library ---------- */
const IC = {
  search:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  user:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',
  bag:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  heart:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  menu:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  truck:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
  shield:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  scissors:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 8l12 10M8 16L20 6"/></svg>',
  leather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16v14H4z"/><path d="M4 5l16 14M20 5L4 19" opacity=".4"/></svg>',
  award:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>',
  star:    '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
  starE:   '<svg viewBox="0 0 24 24" class="empty" fill="none"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
  trash:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
  check:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12l5 5 9-11"/></svg>',
  filter:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>',
  ig:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8c0-.6.4-1 1-1z"/></svg>',
  pin:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2a9 9 0 0 0-3 17.5c-.2-1-.4-2.5 0-3.6l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8A9 9 0 0 0 12 2z"/></svg>',
};

/* ---------- Foto görseller (assets/) ---------- */
const ASSETS = {
  hero:   "assets/hero.webp",
  story:  "assets/story.webp",
  footer: "assets/footer.webp",
  cat: {
    kadin:      "assets/cat-kadin.webp",
    erkek:      "assets/cat-erkek.webp",
    aksesuar:   "assets/cat-aksesuar.webp",
    koleksiyon: "assets/cat-koleksiyon.webp",
  },
};

/* ---------- Cart store (persists across pages) ---------- */
const Cart = {
  KEY: "atelier35_cart",
  read() { try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch { return []; } },
  write(items) { localStorage.setItem(this.KEY, JSON.stringify(items)); updateCartCount(); },
  add(item) {
    const items = this.read();
    const match = items.find(i => i.id === item.id && i.color === item.color && i.size === item.size);
    if (match) match.qty += item.qty; else items.push(item);
    this.write(items);
  },
  setQty(idx, qty) { const items = this.read(); if (items[idx]) { items[idx].qty = Math.max(1, qty); this.write(items); } },
  remove(idx) { const items = this.read(); items.splice(idx, 1); this.write(items); },
  count() { return this.read().reduce((s,i)=>s+i.qty, 0); },
  subtotal() { return this.read().reduce((s,i)=>s + i.price*i.qty, 0); },
  /* seçili para biriminde, satır fiyatlarıyla tutarlı toplam */
  displayTotal(items) { return (items || this.read()).reduce((s,i)=>s + priceIn(i.price)*i.qty, 0); },
  clear() { this.write([]); },
};

/* Gerçek numara gelince doldurun (ör. "905xxxxxxxxx"): ürün sayfasında soru bağlantısı çıkar */
const CONTACT = { whatsapp: "" };
const SHIP_COST = 0; // free shipping in this demo

function updateCartCount() {
  const c = Cart.count();
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = c;
    el.classList.toggle("show", c > 0);
  });
}
function updateWishCount() {
  const c = (typeof Wishlist !== "undefined") ? Wishlist.count() : 0;
  document.querySelectorAll(".wish-count").forEach(el => {
    el.textContent = c;
    el.classList.toggle("show", c > 0);
  });
}
function toggleWish(id, el) {
  const active = Wishlist.toggle(id);
  document.querySelectorAll(`.wish[data-id="${id}"]`).forEach(b => b.classList.toggle("active", active));
  updateWishCount();
  toast(active ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
}

/* ---------- Toast ---------- */
function toast(msg) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; wrap.setAttribute("role", "status"); wrap.setAttribute("aria-live", "polite"); document.body.appendChild(wrap); }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `${IC.check}<span>${msg}</span>`;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(()=>t.remove(), 500); }, 2600);
}

/* ---------- Header & Footer (shared) ---------- */
const NAV = [
  { href: "shop.html", label: "Tüm Ürünler" },
  { href: "shop.html?cat=kadin", label: "Kadın" },
  { href: "shop.html?cat=erkek", label: "Erkek" },
  { href: "about.html", label: "Hakkımızda" },
];

function langSwitch() {
  const langs = Object.keys(LANGS).map(k => `<button type="button" class="${k===LANG?'active':''}" aria-pressed="${k===LANG}" onclick="setLang('${k}')">${LANGS[k].label}</button>`).join("");
  const curs = Object.keys(CURRENCIES).map(k => `<button type="button" class="${k===CURRENCY?'active':''}" aria-pressed="${k===CURRENCY}" aria-label="${CURRENCIES[k].name}" title="${CURRENCIES[k].name}" onclick="setCurrency('${k}')">${CURRENCIES[k].symbol}</button>`).join("");
  return `<div class="locale-switch"><div class="lang-switch" role="group" aria-label="Dil seçimi">${langs}</div><span class="locale-sep" aria-hidden="true"></span><div class="lang-switch" role="group" aria-label="Para birimi">${curs}</div></div>`;
}
function renderHeader(active) {
  if (document.body.dataset.page === "shop") {
    active = { kadin: "Kadın", erkek: "Erkek" }[qs("cat")] || "Tüm Ürünler";
  }
  const links = NAV.map(n => `<a href="${n.href}" data-label="${n.label}" class="${active===n.label?'active':''}">${n.label}</a>`).join("");
  const mlinks = NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join("");
  const html = `
  <div class="topbar"><span>Türkiye'nin dört bir yanına ücretsiz ve sigortalı kargo · 35 yıllık ustalık</span>${langSwitch()}</div>
  <header class="site-header">
    <div class="wrap header-inner">
      <button class="menu-toggle" aria-label="Menü" onclick="toggleMenu(true)">${IC.menu}</button>
      <a href="index.html" class="brand" aria-label="UNDO ana sayfa">
        <span class="mark">UNDO</span>
      </a>
      <nav class="main-nav">${links}</nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" aria-label="Ara" aria-expanded="false" id="search-toggle" onclick="toggleSearch()">${IC.search}</button>
        <a href="account.html?tab=favorites" class="icon-btn" aria-label="Favorilerim">${IC.heart}<span class="cart-count wish-count"></span></a>
        <a href="account.html" class="icon-btn" aria-label="${Auth.isLoggedIn()?'Hesabım':'Giriş Yap'}" title="${Auth.isLoggedIn()?txf('Merhaba, {name}',{name:Auth.current().name}):'Giriş Yap'}">${IC.user}${Auth.isLoggedIn()?'<span class="acct-dot"></span>':''}</a>
        <a href="cart.html" class="icon-btn" aria-label="Sepet" onclick="return openCartDrawer(event)">${IC.bag}<span class="cart-count"></span></a>
      </div>
    </div>
    <form class="search-bar" id="search-bar" action="shop.html" role="search" onsubmit="return goSearch(event)">
      <div class="wrap search-bar-inner">
        ${IC.search}
        <input type="search" name="q" id="search-input" placeholder="Ürün, renk veya malzeme ara…" aria-label="Ürün ara" autocomplete="off" value="${escapeAttr(qs("q") || "")}" oninput="renderSearch(this.value)">
        <button class="btn btn-ghost-dark btn-sm" type="submit">Ara</button>
      </div>
      <div class="search-live" id="search-live" aria-live="polite" data-lenis-prevent></div>
    </form>
  </header>
  <div class="scrim" onclick="closeOverlays()"></div>
  <nav class="mobile-nav">
    <button class="close" onclick="toggleMenu(false)" aria-label="Kapat">${IC.close}</button>
    ${mlinks}
    ${langSwitch()}
  </nav>
  <div class="cart-scrim" onclick="closeCartDrawer()"></div>
  <aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Sepetim" data-lenis-prevent></aside>`;
  const mount = document.getElementById("site-header");
  if (mount) mount.innerHTML = html;
  updateCartCount();
  updateWishCount();
}

function toggleMenu(open) {
  document.querySelector(".mobile-nav")?.classList.toggle("open", open);
  document.querySelector(".scrim")?.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

function toggleSearch(open) {
  const bar = document.getElementById("search-bar");
  if (!bar) return;
  const next = (open === undefined) ? !bar.classList.contains("open") : open;
  bar.classList.toggle("open", next);
  document.getElementById("search-toggle")?.setAttribute("aria-expanded", next);
  if (next) { const i = document.getElementById("search-input"); renderSearch(i ? i.value : ""); i?.focus(); }
}

/* ---------- Canlı arama: yazarken sonuç, tek sonuçta doğrudan ürün ---------- */
function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function searchProducts(q) {
  const terms = foldText(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return PRODUCTS.filter(p => matchesSearch(p, q))
    .map(p => { const name = foldText(p.name + " " + tx(p.name)); return { p, score: terms.reduce((s, t) => s + (name.includes(t) ? 3 : 1), 0) + hasFrontPhoto(p) + p.reviews / 1000 }; })
    .sort((a, b) => b.score - a.score).map(x => x.p);
}
const POPULAR_SEARCHES = ["Biker", "Bomber", "Blazer", "Parka", "Süet", "Kuzu Derisi"];
function searchMini(p) {
  return `<a class="search-item" href="product.html?id=${p.id}">
    <img src="${p.images[p.colors[0]]}" alt="" loading="lazy" decoding="async">
    <span><b>${p.name}</b><small>${p.material}</small><em>${TL(p.price)}</em></span>
  </a>`;
}
function renderSearch(q) {
  const box = document.getElementById("search-live");
  if (!box) return;
  q = (q || "").trim();
  const chips = `<div class="search-chips">${POPULAR_SEARCHES.map(s => `<button type="button" onclick="setSearch('${s}')">${s}</button>`).join("")}</div>`;
  if (!q) {
    const best = PRODUCTS.filter(hasFrontPhoto).sort((a, b) => b.reviews - a.reviews).slice(0, 4);
    box.innerHTML = `<div class="wrap"><h5>Popüler aramalar</h5>${chips}<h5>En çok tercih edilenler</h5><div class="search-results">${best.map(searchMini).join("")}</div></div>`;
    return;
  }
  const res = searchProducts(q), safe = escapeHTML(q);
  if (!res.length) { box.innerHTML = `<div class="wrap"><p class="search-empty">${txf("“{q}” için sonuç bulunamadı. Şunlardan birini deneyin:", { q: safe })}</p>${chips}</div>`; return; }
  box.innerHTML = `<div class="wrap"><h5>${txf("{n} ürün", { n: res.length })}</h5><div class="search-results">${res.slice(0, 6).map(searchMini).join("")}</div>
    <a class="search-all" href="shop.html?q=${encodeURIComponent(q)}">${txf("“{q}” için tüm sonuçları gör", { q: safe })} ${IC.arrow}</a></div>`;
}
function setSearch(s) { const i = document.getElementById("search-input"); if (i) { i.value = s; i.focus(); } renderSearch(s); }
function goSearch(e) {
  const q = document.getElementById("search-input")?.value.trim();
  if (!q) { e?.preventDefault(); return false; }
  const res = searchProducts(q);
  if (res.length === 1) { e?.preventDefault(); location.href = `product.html?id=${res[0].id}`; return false; }
  return true; // normal gönderim: shop.html?q=…
}
document.addEventListener("keydown", e => {
  const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
  if (e.key === "/" && !typing) { e.preventDefault(); toggleSearch(true); }
});

/* ---------- Yan panel sepet (sayfa değiştirmeden) ---------- */
function bumpCart() {
  document.querySelectorAll('.header-actions a[href="cart.html"]').forEach(a => { a.classList.remove("bump"); void a.offsetWidth; a.classList.add("bump"); });
}
function renderCartDrawer(added) {
  const el = document.getElementById("cart-drawer");
  if (!el) return;
  const items = Cart.read(), count = Cart.count();
  const isAdded = i => added && i.id === added.id && i.color === added.color && i.size === added.size;
  const head = `
    <div class="cd-head">
      <h3>${added ? `${IC.check} <span>Sepete eklendi</span>` : "<span>Sepetim</span>"} <small>${count ? txf("{n} ürün", { n: count }) : ""}</small></h3>
      <button type="button" class="cd-close" onclick="closeCartDrawer()" aria-label="Sepeti kapat">${IC.close}</button>
    </div>`;
  if (!items.length) {
    el.innerHTML = head + `<div class="cd-empty">${IC.bag}<p>Sepetiniz şu an boş.</p>
      <a href="shop.html?cat=kadin" class="btn btn-outline btn-block">Kadın</a>
      <a href="shop.html?cat=erkek" class="btn btn-outline btn-block">Erkek</a></div>`;
    return;
  }
  el.innerHTML = head + `
    <div class="cd-items">${items.map((i, idx) => `
      <div class="cd-item ${isAdded(i) ? "is-added" : ""}">
        <a href="product.html?id=${i.id}" class="cd-thumb"><img src="${i.img}" alt=""></a>
        <div class="cd-info">
          <a href="product.html?id=${i.id}" class="cd-name">${i.name}</a>
          <span class="cd-var">${txf("Renk: {color} · Beden: {size}", { color: tx(i.colorName), size: i.size })}</span>
          <div class="cd-row">
            <div class="qty-stepper sm">
              <button type="button" onclick="drawerQty(${idx},-1)" aria-label="Azalt">−</button>
              <input value="${i.qty}" readonly aria-label="Adet">
              <button type="button" onclick="drawerQty(${idx},1)" aria-label="Arttır">+</button>
            </div>
            <span class="cd-price">${formatMoney(priceIn(i.price) * i.qty)}</span>
          </div>
        </div>
        <button type="button" class="cd-remove" onclick="drawerRemove(${idx})" aria-label="Kaldır">${IC.trash}</button>
      </div>`).join("")}
    </div>
    <div class="cd-foot">
      <div class="cd-total"><span>Ara toplam</span><b>${formatMoney(Cart.displayTotal(items))}</b></div>
      <p class="cd-ship">${IC.truck}<span>Ücretsiz ve sigortalı kargo · 14 gün içinde kolay iade</span></p>
      <a href="checkout.html" class="btn btn-solid btn-block">Güvenli Ödemeye Geç</a>
      <div class="cd-links"><a href="cart.html">Sepeti görüntüle</a><button type="button" onclick="closeCartDrawer()">Alışverişe devam et</button></div>
      <div class="cd-trust">${IC.shield}<span>256-bit SSL · 3D Secure ile güvenli ödeme</span></div>
    </div>`;
}
function openCartDrawer(e, added) {
  const page = document.body.dataset.page;
  if (page === "cart" || page === "checkout") return true;  // bu sayfalarda normal bağlantı
  if (e) e.preventDefault();
  toggleSearch(false);
  renderCartDrawer(added);
  document.body.classList.add("cart-open");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.querySelector(".cd-close")?.focus(), 80);
  return false;
}
function closeCartDrawer() {
  if (!document.body.classList.contains("cart-open")) return;
  document.body.classList.remove("cart-open");
  document.body.style.overflow = "";
}
function drawerQty(idx, d) { const items = Cart.read(); if (!items[idx]) return; Cart.setQty(idx, items[idx].qty + d); renderCartDrawer(); }
function drawerRemove(idx) { Cart.remove(idx); renderCartDrawer(); }
function closeOverlays() {
  toggleMenu(false);
  toggleFilters(false);
  toggleSearch(false);
  closeCartDrawer();
  if (typeof closeSizeGuide === "function") closeSizeGuide();
}
document.addEventListener("keydown", e => { if (e.key === "Escape") closeOverlays(); });

function renderFooter() {
  const html = `
  <div class="trust-bar">
    <div class="wrap trust-grid">
      <div class="trust">${IC.truck}<div><h4>Ücretsiz Kargo</h4><p>Tüm siparişlerde geçerli</p></div></div>
      <div class="trust">${IC.refresh}<div><h4>14 Gün İçinde İade</h4><p>Kolay iade ve değişim</p></div></div>
      <div class="trust">${IC.shield}<div><h4>Güvenli Ödeme</h4><p>Tüm kartlara 3D Secure</p></div></div>
    </div>
  </div>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="mark">UNDO</div>
          <p>1989'dan bu yana hakiki deriyi zamansız tasarımla buluşturuyoruz. Her dikişte ustalık, her üründe tutku.</p>
          <div class="socials">
            <a href="#" aria-label="Instagram">${IC.ig}</a>
            <a href="#" aria-label="Facebook">${IC.fb}</a>
            <a href="#" aria-label="Pinterest">${IC.pin}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Alışveriş</h4>
          <a href="shop.html">Tüm Ürünler</a>
          <a href="shop.html?cat=kadin">Kadın</a>
          <a href="shop.html?cat=erkek">Erkek</a>
        </div>
        <div class="footer-col">
          <h4>Kurumsal</h4>
          <a href="about.html">Hakkımızda</a>
          <a href="about.html">Ustalığımız</a>
          <a href="#">Mağazalar</a>
          <a href="#">İletişim</a>
        </div>
        <div class="footer-col">
          <h4>Yardım</h4>
          <a href="#">Kargo & Teslimat</a>
          <a href="#">İade & Değişim</a>
          <a href="#">Beden Rehberi</a>
          <a href="#">Deri Bakımı</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 UNDO. Tüm hakları saklıdır.</p>
        <div class="pay-icons"><span>Visa</span><span>Mastercard</span><span>Troy</span><span>3D Secure</span></div>
      </div>
    </div>
  </footer>`;
  const mount = document.getElementById("site-footer");
  if (mount) mount.innerHTML = html;
}

/* ---------- Product card ---------- */
function starHTML(rating) {
  let s = "";
  for (let i=1;i<=5;i++) s += (i<=Math.round(rating)) ? IC.star : IC.starE;
  return `<span class="stars">${s}</span>`;
}
function swatchDots(colors) {
  return colors.map(c => `<span class="swatch" style="background:${LEATHER_TONES[c].hex}" title="${LEATHER_TONES[c].name}"></span>`).join("");
}
function productCard(p) {
  const img = p.images[p.colors[0]];
  const alt = p.gallery[1];
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="thumb">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <button class="wish ${(typeof Wishlist!=="undefined"&&Wishlist.has(p.id))?'active':''}" data-id="${p.id}" aria-label="Favorilere ekle" onclick="event.preventDefault();toggleWish('${p.id}')">${IC.heart}</button>
      <a href="product.html?id=${p.id}" aria-label="${p.name}"><img src="${img}" alt="${p.name}" loading="lazy" decoding="async">${alt ? `<img class="thumb-alt" src="${alt.src}" alt="" loading="lazy" decoding="async">` : ""}</a>
      <button class="qa-toggle" type="button" aria-label="Hızlı sepete ekle" onclick="toggleQuick(this)">${IC.bag}</button>
      <div class="quick-add">
        <span class="qa-label">Beden seçin</span>
        <div class="qa-sizes">${p.sizes.map(s => `<button type="button" onclick="quickAdd('${p.id}','${s}',this)">${s}</button>`).join("")}</div>
      </div>
    </div>
    <div class="product-info">
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <span class="product-material">${p.material}</span>
      <div class="product-meta">
        <span class="price">${p.old?`<span class="old">${TL(p.old)}</span>`:""}${TL(p.price)}</span>
        <span class="swatch-row">${swatchDots(p.colors)}</span>
      </div>
    </div>
  </article>`;
}

function toggleQuick(btn) {
  const card = btn.closest(".product-card");
  document.querySelectorAll(".product-card.qa-open").forEach(c => { if (c !== card) c.classList.remove("qa-open"); });
  card.classList.toggle("qa-open");
}
function quickAdd(id, size, btn) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const color = p.colors[0];
  Cart.add({ id: p.id, name: p.name, price: p.price, color, colorName: LEATHER_TONES[color].name, size, qty: 1, img: p.images[color] });
  btn?.closest(".product-card")?.classList.remove("qa-open");
  bumpCart();
  openCartDrawer(null, { id: p.id, color, size });
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !els.length) { els.forEach(e=>e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 });
  els.forEach(e=>io.observe(e));
}

/* ---------- Query helper ---------- */
function qs(name) { return new URLSearchParams(location.search).get(name); }
function escapeAttr(s) { return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

/* ============================================================
   PAGE CONTROLLERS
   ============================================================ */

/* ---- HOME ---- */
function initHome() {
  // category cards
  const catMount = document.getElementById("home-cats");
  if (catMount) {
    const cats = [
      { key:"kadin", label:"Kadın", tone:"bordo" },
      { key:"erkek", label:"Erkek", tone:"kahve" },
    ];
    catMount.innerHTML = cats.map(c=>`
      <a class="cat-card" href="shop.html?cat=${c.key}">
        <img class="ph" src="${ASSETS.cat[c.key] || scenePH(c.tone)}" alt="${c.label}">
        <div class="cat-label"><h3>${c.label}</h3><span>Keşfet ${IC.arrow}</span></div>
      </a>`).join("");
  }
  // featured products
  const prodMount = document.getElementById("home-products");
  if (prodMount) {
    const featured = PRODUCTS.filter(p=>["turuncu-suet-biker","bordo-kruvaze-blazer","siyah-puskullu-biker","yilan-desenli-ceket","taba-suet-blazer","zeytin-deri-parka","siyah-orgu-bomber","kahve-eskitme-ceket"].includes(p.id));
    const fill = PRODUCTS.filter(p=>!featured.includes(p)).slice(0, Math.max(0, 8 - featured.length));
    prodMount.innerHTML = [...featured, ...fill].slice(0,8).map(productCard).join("");
  }
}

/* ---- SHOP LISTING ---- */
const ShopState = { cat:"all", kinds:new Set(), colors:new Set(), materials:new Set(), sizes:new Set(), tags:new Set(), maxPrice: 25000, topPrice: 25000, sort:"pop", q:"" };
const SHOP_TAGS = { yeni: { label: "Yeni", test: p => p.badge === "Yeni" }, indirim: { label: "İndirim", test: p => !!p.old } };
/* Türkçe karakter ve büyük/küçük harf farkını yok sayarak arama */
function foldText(s) { return (s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
function matchesSearch(p, q) {
  const tones = p.colors.map(c => LEATHER_TONES[c].name);
  const hay = foldText([p.name, tx(p.name), p.material, tx(p.material), tx(PRODUCT_KINDS[kindOf(p)]), ...tones, ...tones.map(tx)].join(" "));
  return foldText(q).split(/\s+/).filter(Boolean).every(w => hay.includes(w));
}
function initShop() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  const urlCat = qs("cat");
  if (urlCat) ShopState.cat = urlCat;
  ShopState.q = (qs("q") || "").trim();
  // seçimler adreste durur: ürüne gidip geri dönünce kaybolmaz; katalogda olmayan değer yok sayılır
  const params = new URLSearchParams(location.search);
  const pick = (name, allowed) => new Set(params.getAll(name).filter(v => allowed.includes(v)));
  // fiyat filtresi katalogdaki en yüksek fiyatı kapsasın (panelden yüksek fiyat girilebilir)
  const topPrice = Math.max(ShopState.maxPrice, ...PRODUCTS.map(p => p.price));
  ShopState.topPrice = topPrice;
  const urlPrice = +params.get("fiyat");
  ShopState.maxPrice = (urlPrice > 0 && urlPrice < topPrice) ? urlPrice : topPrice;
  const priceInput = document.querySelector('.filter-block input[type="range"]');
  if (priceInput) { priceInput.max = Math.ceil(topPrice / 500) * 500; priceInput.value = ShopState.maxPrice < topPrice ? ShopState.maxPrice : priceInput.max; }
  const priceVal = document.getElementById("price-val");
  if (priceVal) priceVal.textContent = TL(+(priceInput ? priceInput.value : topPrice));
  const priceMin = document.getElementById("price-min");
  if (priceMin && priceInput) priceMin.textContent = TL(+priceInput.min);

  renderShopHeading();

  // build color filter dynamically
  const allColors = [...new Set(PRODUCTS.flatMap(p=>p.colors))];
  ShopState.colors = pick("renk", allColors);
  const colorMount = document.getElementById("filter-colors");
  if (colorMount) colorMount.innerHTML = allColors.map(c=>`<button type="button" class="color-dot ${ShopState.colors.has(c)?'active':''}" style="background:${LEATHER_TONES[c].hex}" title="${LEATHER_TONES[c].name}" aria-label="${LEATHER_TONES[c].name}" data-color="${c}" onclick="toggleColor('${c}',this)"></button>`).join("");

  // beden, malzeme ve tür filtreleri katalogdan gelir: boş seçenek çıkmaz
  const sizeOrder = ["XS","S","M","L","XL","2XL","S/M","L/XL"];
  const allSizes = [...new Set(PRODUCTS.flatMap(p=>p.sizes))].sort((a,b)=>sizeOrder.indexOf(a)-sizeOrder.indexOf(b));
  ShopState.sizes = pick("beden", allSizes);
  const sizeMount = document.getElementById("filter-sizes");
  if (sizeMount) sizeMount.innerHTML = allSizes.map(z=>`<button type="button" class="size-chip ${ShopState.sizes.has(z)?'active':''}" aria-pressed="${ShopState.sizes.has(z)}" onclick="toggleSize('${z}',this)">${z}</button>`).join("");
  const allMaterials = [...new Set(PRODUCTS.map(p=>p.material))].sort((a,b)=>a.localeCompare(b,"tr"));
  ShopState.materials = pick("malzeme", allMaterials);
  const matMount = document.getElementById("filter-materials");
  if (matMount) matMount.innerHTML = allMaterials.map(m=>`<div class="filter-opt ${ShopState.materials.has(m)?'active':''}" onclick="toggleMaterial('${m}',this)"><input type="checkbox" tabindex="-1" ${ShopState.materials.has(m)?'checked':''}> ${m}</div>`).join("");
  const allKinds = Object.keys(PRODUCT_KINDS).filter(k=>PRODUCTS.some(p=>kindOf(p)===k));
  ShopState.kinds = pick("tur", allKinds);
  const kindMount = document.getElementById("filter-kinds");
  ShopState.tags = pick("etiket", Object.keys(SHOP_TAGS));
  if (kindMount) kindMount.innerHTML = allKinds.map(k=>`<div class="filter-opt ${ShopState.kinds.has(k)?'active':''}" data-kind="${k}" onclick="toggleKind('${k}',this)"><input type="checkbox" tabindex="-1" ${ShopState.kinds.has(k)?'checked':''}> ${PRODUCT_KINDS[k]}</div>`).join("");

  // category filter list
  const catMount = document.getElementById("filter-cats");
  if (catMount) {
    const cats = [["all","Tümü"],["kadin","Kadın"],["erkek","Erkek"]];
    catMount.innerHTML = cats.map(([k,l])=>`<div class="filter-opt ${ShopState.cat===k?'active':''}" data-cat="${k}" onclick="setCat('${k}',this)"><input type="radio" name="cat" ${ShopState.cat===k?'checked':''}> ${l}</div>`).join("");
  }
  const sortSel = document.getElementById("sort-select");
  if (sortSel) {
    const urlSort = params.get("sira");
    if ([...sortSel.options].some(o=>o.value===urlSort)) { ShopState.sort = urlSort; sortSel.value = urlSort; }
    sortSel.addEventListener("change", e=>{ ShopState.sort=e.target.value; renderShop(); });
  }
  renderShop();
}
function renderShopHeading() {
  const titles = { all:"Tüm Ürünler", kadin:"Kadın Koleksiyonu", erkek:"Erkek Koleksiyonu" };
  const heading = ShopState.q ? txf("“{q}” için sonuçlar", { q: ShopState.q }) : tx(titles[ShopState.cat] || "Koleksiyon");
  document.title = `${heading} · UNDO`;
  const titleEl = document.getElementById("shop-title");
  const crumbEl = document.getElementById("shop-crumb");
  if (titleEl) titleEl.textContent = heading;
  if (crumbEl) crumbEl.textContent = heading;
  const navLabel = { kadin:"Kadın", erkek:"Erkek" }[ShopState.cat] || "Tüm Ürünler";
  document.querySelectorAll(".main-nav a").forEach(a=>a.classList.toggle("active", a.dataset.label===navLabel));
}
/* Kaydırıcı çok sık tetiklediği için adres kısa bir beklemeyle güncellenir */
let shopUrlTimer = null;
function syncShopUrl() {
  clearTimeout(shopUrlTimer);
  shopUrlTimer = setTimeout(() => {
    const u = new URLSearchParams();
    if (ShopState.cat !== "all") u.set("cat", ShopState.cat);
    if (ShopState.q) u.set("q", ShopState.q);
    ShopState.kinds.forEach(v=>u.append("tur", v));
    ShopState.sizes.forEach(v=>u.append("beden", v));
    ShopState.colors.forEach(v=>u.append("renk", v));
    ShopState.materials.forEach(v=>u.append("malzeme", v));
    ShopState.tags.forEach(v=>u.append("etiket", v));
    if (ShopState.maxPrice < ShopState.topPrice) u.set("fiyat", ShopState.maxPrice);
    if (ShopState.sort !== "pop") u.set("sira", ShopState.sort);
    const s = u.toString();
    history.replaceState(null, "", s ? `${location.pathname}?${s}` : location.pathname);
  }, 120);
}
function setCat(k, el) { ShopState.cat=k; document.querySelectorAll("[data-cat]").forEach(x=>{x.classList.remove("active"); x.querySelector("input").checked=false;}); el.classList.add("active"); el.querySelector("input").checked=true; renderShopHeading(); renderShop(); }
function toggleKind(k, el) { const on=!ShopState.kinds.has(k); if (on) ShopState.kinds.add(k); else ShopState.kinds.delete(k); el.classList.toggle("active",on); el.querySelector("input").checked=on; renderShop(); }
function toggleColor(c, el) { if (ShopState.colors.has(c)) ShopState.colors.delete(c); else ShopState.colors.add(c); el.classList.toggle("active"); renderShop(); }
function toggleSize(z, el) { const on=!ShopState.sizes.has(z); if (on) ShopState.sizes.add(z); else ShopState.sizes.delete(z); el.classList.toggle("active",on); el.setAttribute("aria-pressed",on); renderShop(); }
function toggleMaterial(m, el) { const on=!ShopState.materials.has(m); if (on) ShopState.materials.add(m); else ShopState.materials.delete(m); el.classList.toggle("active",on); el.querySelector("input").checked=on; renderShop(); }
function setMaxPrice(v) { ShopState.maxPrice=+v; document.getElementById("price-val").textContent=TL(+v); renderShop(); }
function renderShop() {
  let list = PRODUCTS.slice();
  if (ShopState.cat!=="all" && ["kadin","erkek"].includes(ShopState.cat)) list = list.filter(p=>p.cat===ShopState.cat);
  if (ShopState.q) list = list.filter(p=>matchesSearch(p, ShopState.q));
  if (ShopState.kinds.size) list = list.filter(p=>ShopState.kinds.has(kindOf(p)));
  if (ShopState.colors.size) list = list.filter(p=>p.colors.some(c=>ShopState.colors.has(c)));
  if (ShopState.sizes.size) list = list.filter(p=>p.sizes.some(z=>ShopState.sizes.has(z)));
  if (ShopState.materials.size) list = list.filter(p=>ShopState.materials.has(p.material));
  ShopState.tags.forEach(t => { list = list.filter(SHOP_TAGS[t].test); });
  list = list.filter(p=>p.price<=ShopState.maxPrice);
  const sorters = { pop:(a,b)=>hasFrontPhoto(b)-hasFrontPhoto(a) || b.reviews-a.reviews, "price-asc":(a,b)=>a.price-b.price, "price-desc":(a,b)=>b.price-a.price, rating:(a,b)=>b.rating-a.rating, new:(a,b)=>(b.badge==="Yeni")-(a.badge==="Yeni") };
  list.sort(sorters[ShopState.sort]||sorters.pop);
  const grid = document.getElementById("shop-grid");
  const count = document.getElementById("result-count");
  if (count) count.textContent = txf("{n} ürün bulundu", { n: list.length });
  grid.innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty-state" style="grid-column:1/-1">${IC.bag}<h3>Ürün bulunamadı</h3><p>${ShopState.q ? "Aramanızla eşleşen ürün yok. Farklı bir kelime deneyin." : "Bu seçimde ürün yok. Filtreleri değiştirmeyi deneyin."}</p><a href="shop.html" class="btn btn-outline btn-sm">Tüm Ürünler</a></div>`;
  renderQuickFilters();
  syncShopUrl();
}
/* Izgaranın üstünde yapışkan çipler: tek dokunuşla tür / yeni / indirim; kenar çubuğuyla senkron */
function quickBase() {
  let list = PRODUCTS.slice();
  if (["kadin","erkek"].includes(ShopState.cat)) list = list.filter(p=>p.cat===ShopState.cat);
  if (ShopState.q) list = list.filter(p=>matchesSearch(p, ShopState.q));
  return list;
}
function renderQuickFilters() {
  const mount = document.getElementById("quick-filters");
  if (!mount) return;
  const base = quickBase();
  const kinds = Object.keys(PRODUCT_KINDS).filter(k => base.some(p => kindOf(p) === k));
  const chip = (on, label, n, fn) => `<button type="button" class="qf-chip ${on?'active':''}" aria-pressed="${on}" onclick="${fn}"${!n && !on ? " disabled" : ""}>${label} <small>${n}</small></button>`;
  mount.innerHTML =
    (ShopState.q ? `<button type="button" class="qf-chip active" onclick="clearQuery()">“${escapeHTML(ShopState.q)}” ×</button><span class="qf-sep"></span>` : "") +
    kinds.map(k => chip(ShopState.kinds.has(k), PRODUCT_KINDS[k], base.filter(p => kindOf(p) === k).length, `quickKind('${k}')`)).join("") +
    `<span class="qf-sep"></span>` +
    Object.entries(SHOP_TAGS).map(([k, t]) => chip(ShopState.tags.has(k), t.label, base.filter(t.test).length, `toggleTag('${k}')`)).join("");
}
function quickKind(k) {
  const el = document.querySelector(`#filter-kinds [data-kind="${k}"]`);
  if (el) { toggleKind(k, el); return; }
  if (ShopState.kinds.has(k)) ShopState.kinds.delete(k); else ShopState.kinds.add(k);
  renderShop();
}
function toggleTag(k) { if (ShopState.tags.has(k)) ShopState.tags.delete(k); else ShopState.tags.add(k); renderShop(); }
function clearQuery() {
  ShopState.q = "";
  const i = document.getElementById("search-input"); if (i) i.value = "";
  renderShopHeading(); renderShop();
}
function toggleFilters(open){ document.querySelector(".filters")?.classList.toggle("open", open); document.querySelector(".scrim")?.classList.toggle("open", open); }

/* ---- PRODUCT DETAIL ---- */
let PDP = { product:null, color:null, size:null, view:0, viewer:null, viewerLoading:false };
function initProduct() {
  const mount = document.getElementById("pdp-root");
  if (!mount) return;
  const id = qs("id") || PRODUCTS[0].id;
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  PDP.product = p; PDP.color = p.colors[0]; PDP.size = null; PDP.view = 0;
  document.title = `${tx(p.name)} · UNDO`;

  document.getElementById("pdp-crumb").textContent = p.name;
  document.getElementById("pdp-crumb-cat").textContent = p.cat==="kadin"?"Kadın":p.cat==="erkek"?"Erkek":"Koleksiyon";
  document.getElementById("pdp-crumb-cat").href = "shop.html?cat="+p.cat;

  initGallery();
  renderPDP();
  renderRelated(p);
  initStickyBuy();
}
function initStickyBuy() {
  const bar = document.getElementById("pdp-sticky");
  const target = document.querySelector(".pdp-actions");
  if (!bar || !target || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(([e]) => {
    // yalnızca düğme yukarıda kaldığında göster; henüz ulaşılmadıysa galeriyi kapatma
    const show = !e.isIntersecting && e.boundingClientRect.top < window.innerHeight / 2;
    bar.classList.toggle("show", show);
    document.body.classList.toggle("has-sticky-buy", show);
  }, { rootMargin: "-80px 0px 0px 0px" }).observe(target);
}
function pdpStickyAction() {
  if (PDP.size) { pdpAddToCart(); return; }
  nudgeSizes();
}
function renderPDP() {
  const p = PDP.product;
  const shot = p.gallery[PDP.view] || p.gallery[0];
  document.getElementById("pdp-shot").innerHTML = `<button type="button" class="main-image-zoom" onclick="openLightbox()" aria-label="Görseli büyüt"><img src="${shot.src}" alt="${tx(p.name)} — ${tx(shot.label)}"><span class="zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></span></button>`;
  document.getElementById("pdp-thumbs").innerHTML = p.gallery.map((g,i)=>`<button type="button" class="${i===PDP.view?'active':''}" aria-label="${txf('{label} görünümü',{label:tx(g.label)})}" ${i===PDP.view?'aria-current="true"':''} onclick="setView(${i})"><img src="${g.src}" alt=""></button>`).join("");
  document.getElementById("pdp-thumbs").hidden = p.gallery.length < 2;

  document.getElementById("pdp-name").textContent = p.name;
  const _r = pdpRating(p);
  document.getElementById("pdp-rating").innerHTML = `${starHTML(_r.rating)} <span>${txf("{rating} · {n} değerlendirme", { rating:_r.rating.toFixed(1), n:_r.count })}</span>`;
  document.getElementById("pdp-price").innerHTML = `${p.old?`<span class="old">${TL(p.old)}</span>`:""}${TL(p.price)}`;
  document.getElementById("pdp-sticky-name").textContent = p.name;
  document.getElementById("pdp-sticky-price").textContent = TL(p.price);
  document.getElementById("pdp-sticky-btn").textContent = PDP.size ? txf("Sepete Ekle · {size}", { size:PDP.size }) : "Beden Seç";
  document.getElementById("pdp-desc").textContent = p.desc;
  document.getElementById("pdp-material").innerHTML = `<strong>${p.material}</strong> · ${tx(LEATHER_TONES[PDP.color].name)}`;
  document.getElementById("pdp-color-row").hidden = p.colors.length < 2;
  document.getElementById("pdp-colorname").textContent = LEATHER_TONES[PDP.color].name;
  document.getElementById("pdp-colors").innerHTML = p.colors.map(c=>`<button type="button" class="color-dot ${c===PDP.color?'active':''}" style="background:${LEATHER_TONES[c].hex}" title="${LEATHER_TONES[c].name}" aria-label="${LEATHER_TONES[c].name}" onclick="setColor('${c}')"></button>`).join("");
  document.getElementById("pdp-sizes").innerHTML = p.sizes.map(s=>`<button class="size-btn ${s===PDP.size?'active':''}" onclick="setSize('${s}')">${s}</button>`).join("");

  // kalıp notu ve ölçü tablosu
  const chart = chartOf(p);
  document.getElementById("pdp-fit").textContent = chart.fit;
  const rows = p.sizes.filter(z=>chart.rows[z]);
  document.getElementById("sec-fit").innerHTML = `
    <p>${chart.fit}</p>
    ${rows.length ? `<div class="size-table-wrap"><table class="size-table">
      <thead><tr><th scope="col">Beden</th>${chart.cols.map(c=>`<th scope="col">${c}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(z=>`<tr class="${z===PDP.size?'active':''}"><th scope="row">${z}</th>${chart.rows[z].map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div><p class="size-note">Ölçüler santimetredir, ürün düz zeminde serilerek alınır.</p>` : ""}`;

  // malzeme ve bakım
  document.getElementById("sec-material").innerHTML = `
    <p>Her parça, alanında 35 yıllık deneyime sahip ustalarımız tarafından tek tek elden geçirilir. Kullandıkça yumuşayan ve size özel bir patina kazanan hakiki deri, yıllar boyu yanınızda kalır.</p>
    ${passportHTML(p)}`;
  renderDelivery();
  if (PDP.viewer) PDP.viewer.setColor(LEATHER_TONES[PDP.color].hex, isSuede(p));
  const note = document.getElementById("l3d-note");
  if (note) note.textContent = `${tx(p.material)} · ${tx(LEATHER_TONES[PDP.color].name)} · ${tx("temsili numune")}`;
  document.getElementById("sec-care").innerHTML = `<ul>${careOf(p).map(c=>`<li>${c}</li>`).join("")}</ul>`;

  // soru kanalı: numara tanımlıysa görünür
  const contact = document.getElementById("pdp-contact");
  contact.hidden = !CONTACT.whatsapp;
  if (CONTACT.whatsapp) {
    const text = encodeURIComponent(txf("Merhaba, {name} hakkında bilgi almak istiyorum.", { name:tx(p.name) }));
    contact.innerHTML = `Bedeninizden emin değil misiniz? <a href="https://wa.me/${CONTACT.whatsapp}?text=${text}" target="_blank" rel="noopener">Bize yazın</a>`;
  }

  // favori butonu
  const wishBtn = document.getElementById("pdp-wish");
  if (wishBtn) {
    const fav = Wishlist.has(p.id);
    wishBtn.className = "pdp-wish-btn" + (fav ? " active" : "");
    wishBtn.innerHTML = `${IC.heart} ${fav ? "Favorilerde" : "Favorilere Ekle"}`;
  }
  renderReviews(p);
}

/* ---- PDP: puan & değerlendirme ---- */
function pdpRating(p) {
  const uAvg = Reviews.avg(p.id), uCount = Reviews.count(p.id);
  if (!uCount) return { rating: p.rating, count: p.reviews };
  const rating = (p.rating * p.reviews + uAvg * uCount) / (p.reviews + uCount);
  return { rating, count: p.reviews + uCount };
}
function pdpToggleWish() { toggleWish(PDP.product.id); renderPDP(); }

let REVIEW_DRAFT = 0;
function starPicker(current) {
  let s = "";
  for (let i = 1; i <= 5; i++) s += `<button type="button" class="star-pick ${i<=current?'on':''}" onclick="setReviewStar(${i})" aria-label="${txf('{n} yıldız',{n:i})}">${i<=current?IC.star:IC.starE}</button>`;
  return s;
}
function setReviewStar(v) { REVIEW_DRAFT = v; const el = document.getElementById("review-stars"); if (el) el.innerHTML = starPicker(v); }
function submitReview() {
  const p = PDP.product;
  if (!Auth.isLoggedIn()) { toast("Puan vermek için giriş yapın"); location.href = "account.html?next=product&id=" + p.id; return; }
  if (!REVIEW_DRAFT) { toast("Lütfen yıldız seçin"); return; }
  const comment = (document.getElementById("review-comment") || {}).value || "";
  Reviews.add(p.id, REVIEW_DRAFT, comment);
  toast("Değerlendirmeniz kaydedildi");
  renderPDP();
}
function renderReviews(p) {
  const mount = document.getElementById("tab-reviews");
  if (!mount) return;
  const list = Reviews.forProduct(p.id);
  const mine = Reviews.mine(p.id);
  const avg = Reviews.avg(p.id) || p.rating;
  const loggedIn = Auth.isLoggedIn();
  REVIEW_DRAFT = mine ? mine.rating : 0;

  const summary = `
    <div class="rev-summary">
      <div class="rev-big">${avg.toFixed(1)}</div>
      <div>${starHTML(avg)}<div class="muted" style="font-size:13px;margin-top:4px">${txf("{n} kullanıcı değerlendirmesi", { n:list.length })}</div></div>
    </div>`;

  const form = `
    <div class="rev-form">
      <h4>${mine ? "Değerlendirmeni güncelle" : "Bu ürünü değerlendir"}</h4>
      ${loggedIn ? `
        <div class="star-picker" id="review-stars">${starPicker(REVIEW_DRAFT)}</div>
        <textarea id="review-comment" placeholder="Yorumun (isteğe bağlı)…" rows="3">${mine ? (mine.comment || "") : ""}</textarea>
        <button class="btn btn-solid btn-sm" onclick="submitReview()">${mine ? "Güncelle" : "Gönder"}</button>
      ` : `<p class="muted">Puan ve yorum bırakmak için <a href="account.html?next=product&id=${p.id}" style="color:var(--tan)">giriş yapın</a>.</p>`}
    </div>`;

  const reviews = list.length ? list.map(r => `
    <div class="rev-item">
      <div class="rev-head"><strong>${r.name}</strong> ${starHTML(r.rating)}</div>
      ${r.comment ? `<p>${r.comment}</p>` : ""}
    </div>`).join("") : `<p class="muted" style="margin-top:18px">Henüz kullanıcı yorumu yok. İlk değerlendiren siz olun.</p>`;

  mount.innerHTML = summary + form + `<div class="rev-list">${reviews}</div>`;
}
function setColor(c){ PDP.color=c; if (!PDP.product.views) PDP.view=PDP.product.colors.indexOf(c); renderPDP(); }
function setView(i){ PDP.view=i; renderPDP(); }

/* ---------- Tam ekran görsel ---------- */
const LB = { index:0, zoom:1, ox:50, oy:50, touchX:null, touchY:null, lastX:0, lastY:0, moved:false, pinch:null };
const LB_MAX_ZOOM = 2.5;
function openLightbox(){
  LB.index = PDP.product.gallery[PDP.view] ? PDP.view : 0;
  renderLightbox();
  document.getElementById("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#lightbox .lb-close").focus();
}
function closeLightbox(){
  document.getElementById("lightbox").hidden = true;
  document.body.style.overflow = "";
  if (LB.index !== PDP.view) setView(LB.index);
  document.querySelector(".main-image-zoom")?.focus();
}
function renderLightbox(){
  const g = PDP.product.gallery, shot = g[LB.index];
  const img = document.getElementById("lb-img");
  img.src = shot.src;
  img.alt = `${tx(PDP.product.name)} — ${tx(shot.label)}`;
  document.getElementById("lb-caption").textContent = g.length > 1 ? `${tx(shot.label)} · ${LB.index+1} / ${g.length}` : tx(shot.label);
  document.querySelectorAll("#lightbox .lb-nav").forEach(b => { b.hidden = g.length < 2; });
  LB.ox = LB.oy = 50;
  applyLightboxOrigin();
  lightboxZoom(1);
}
function applyLightboxOrigin(){
  LB.ox = Math.min(100, Math.max(0, LB.ox));
  LB.oy = Math.min(100, Math.max(0, LB.oy));
  document.getElementById("lb-img").style.transformOrigin = `${LB.ox}% ${LB.oy}%`;
}
function lightboxOriginAt(x, y){
  const img = document.getElementById("lb-img");
  LB.ox = (x - img.offsetLeft) / img.offsetWidth * 100;
  LB.oy = (y - img.offsetTop) / img.offsetHeight * 100;
  applyLightboxOrigin();
}
function lightboxZoom(z){
  LB.zoom = z < 1.05 ? 1 : Math.min(LB_MAX_ZOOM, z);
  const zoomed = LB.zoom > 1;
  document.getElementById("lb-img").style.transform = zoomed ? `scale(${LB.zoom})` : "";
  document.getElementById("lightbox").classList.toggle("zoomed", zoomed);
  const btn = document.querySelector("#lightbox .lb-zoom");
  btn.setAttribute("aria-label", zoomed ? "Uzaklaştır" : "Yakınlaştır");
  btn.setAttribute("aria-pressed", zoomed);
}
function lightboxToggleZoom(){ lightboxZoom(LB.zoom > 1 ? 1 : LB_MAX_ZOOM); }
function lightboxImgClick(e){
  if (LB.moved) { LB.moved = false; return; }
  if (LB.zoom === 1) lightboxOriginAt(e.clientX, e.clientY);
  lightboxToggleZoom();
}
function lightboxMouseMove(e){
  if (LB.zoom > 1 && !e.target.closest("button")) lightboxOriginAt(e.clientX, e.clientY);
}
function lightboxWheel(e){
  e.preventDefault();
  if (LB.zoom === 1) lightboxOriginAt(e.clientX, e.clientY);
  lightboxZoom(LB.zoom * (e.deltaY < 0 ? 1.2 : 1/1.2));
}
function lightboxStep(d){
  const n = PDP.product.gallery.length;
  LB.index = (LB.index + d + n) % n;
  renderLightbox();
}
function lightboxBackdrop(e){
  if (e.target.id === "lightbox" || e.target.classList.contains("lb-figure")) closeLightbox();
}
function touchDistance(t){ return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
function lightboxTouchStart(e){
  if (e.touches.length === 2) {
    LB.pinch = { d: touchDistance(e.touches), z: LB.zoom };
    LB.touchX = null;
    LB.moved = true;
    if (LB.zoom === 1) lightboxOriginAt((e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
    document.getElementById("lb-img").style.transition = "none";
  } else if (e.touches.length === 1) {
    LB.touchX = LB.lastX = e.touches[0].clientX;
    LB.touchY = LB.lastY = e.touches[0].clientY;
    LB.moved = false;
  }
}
function lightboxTouchMove(e){
  if (LB.pinch && e.touches.length === 2) { lightboxZoom(LB.pinch.z * touchDistance(e.touches) / LB.pinch.d); return; }
  if (LB.touchX === null || e.touches.length !== 1) return;
  const t = e.touches[0];
  if (Math.hypot(t.clientX - LB.touchX, t.clientY - LB.touchY) > 8) LB.moved = true;
  if (LB.zoom > 1) {
    const img = document.getElementById("lb-img");
    LB.ox -= (t.clientX - LB.lastX) / (LB.zoom - 1) / img.offsetWidth * 100;
    LB.oy -= (t.clientY - LB.lastY) / (LB.zoom - 1) / img.offsetHeight * 100;
    applyLightboxOrigin();
  }
  LB.lastX = t.clientX;
  LB.lastY = t.clientY;
}
function lightboxTouchEnd(e){
  if (LB.pinch) {
    if (e.touches.length < 2) { LB.pinch = null; document.getElementById("lb-img").style.transition = ""; }
    return;
  }
  if (LB.touchX === null || LB.zoom > 1) { LB.touchX = null; return; }
  const dx = e.changedTouches[0].clientX - LB.touchX;
  LB.touchX = null;
  if (Math.abs(dx) > 50 && PDP.product.gallery.length > 1) lightboxStep(dx < 0 ? 1 : -1);
}
document.addEventListener("keydown", e => {
  const box = document.getElementById("lightbox");
  if (!box || box.hidden) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft" && PDP.product.gallery.length > 1) lightboxStep(-1);
  else if (e.key === "ArrowRight" && PDP.product.gallery.length > 1) lightboxStep(1);
  else if (e.key === "+" || e.key === "=") lightboxZoom(LB.zoom * 1.25);
  else if (e.key === "-") lightboxZoom(LB.zoom / 1.25);
  else if (e.key === "Tab") {
    const items = [...box.querySelectorAll("button")].filter(b => !b.hidden);
    const first = items[0], last = items[items.length-1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
function setSize(s){ PDP.size=s; renderPDP(); }
function nudgeSizes() {
  const sz = document.getElementById("pdp-sizes");
  sz.scrollIntoView({ behavior:"smooth", block:"center" });
  sz.classList.remove("attn"); void sz.offsetWidth; sz.classList.add("attn");
}
function pdpAddToCart(){
  const p = PDP.product;
  if (!PDP.size) { toast("Lütfen bir beden seçin"); nudgeSizes(); return; }
  Cart.add({ id:p.id, name:p.name, price:p.price, color:PDP.color, colorName:LEATHER_TONES[PDP.color].name, size:PDP.size, qty:1, img:p.images[PDP.color] });
  bumpCart();
  openCartDrawer(null, { id:p.id, color:PDP.color, size:PDP.size });
}

/* ---- PDP: galeri (Fotoğraf / 3D Deri) ----
   3D görünüm ürünün kendisi değil, ürünün deri türü ve rengindeki temsili bir numunedir. */
function isSuede(p) { return /süet/i.test(p.material || ""); }
function initGallery() {
  const main = document.getElementById("pdp-main");
  if (!main) return;
  main.innerHTML = `
    <div class="pdp-shot" id="pdp-shot"></div>
    <div class="leather-3d" id="leather-3d" hidden>
      <span class="l3d-hint">Sürükleyin · ışığı gezdirip dokuyu görün</span>
      <span class="l3d-note" id="l3d-note"></span>
    </div>
    <div class="view-toggle" role="tablist" aria-label="Görünüm">
      <button type="button" role="tab" class="active" aria-selected="true" data-view="photo" onclick="setPdpView('photo')">Fotoğraf</button>
      <button type="button" role="tab" aria-selected="false" data-view="3d" onclick="setPdpView('3d')">3D Deri</button>
    </div>`;
}
function setPdpView(v) {
  const box = document.getElementById("leather-3d"), shot = document.getElementById("pdp-shot");
  document.querySelectorAll(".view-toggle button").forEach(b => { const on = b.dataset.view === v; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
  box.hidden = v !== "3d"; shot.hidden = v === "3d";
  if (v === "3d" && !PDP.viewer && !PDP.viewerLoading) {
    PDP.viewerLoading = true; box.classList.add("loading");
    import("./pdp3d.js?v=3").then(m => {
      PDP.viewer = m.mountLeatherViewer(box, { hex: LEATHER_TONES[PDP.color].hex, suede: isSuede(PDP.product) });
      box.classList.remove("loading");
    }).catch(() => { box.classList.remove("loading"); PDP.viewerLoading = false; toast("3D görünüm bu tarayıcıda açılamadı"); setPdpView("photo"); });
  }
}

/* ---- PDP: Deri Pasaportu — yalnızca sitede beyan edilen bilgiler.
   Ürüne p.passport = { tabakhane, usta, parti } eklenirse o satırlar otomatik görünür. ---- */
function passportHTML(p) {
  const x = p.passport || {};
  const rows = [
    ["Deri", txf("%100 Hakiki {material}", { material: tx(p.material) })],
    ["Renk", tx(LEATHER_TONES[PDP.color].name)],
    x.tabakhane ? ["Tabakhane", x.tabakhane] : ["Kaynak", "Güvenilir tabakhanelerden, doğrudan"],
    ["Tabaklama", "Doğal tabaklama yöntemleri tercih edilir"],
    x.usta ? ["Usta", x.usta] : ["Üretim", "El işçiliği ile üretim"],
    ["İç yüzey", "Astarlı iç yüzey"],
    ["Aksesuar", "Dayanıklı metal aksesuarlar"],
    x.parti ? ["Parti No", x.parti] : null,
    ["Zamanla", "Yumuşar, size özel bir patina kazanır"],
  ].filter(Boolean);
  return `<div class="passport" aria-label="Deri Pasaportu">
    <div class="passport-head"><span class="eyebrow">Deri Pasaportu</span><span class="passport-seal">UNDO · 1989</span></div>
    <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join("")}</dl>
  </div>`;
}

/* ---- PDP: kargo tarihi (sitede beyan: 1-3 iş günü içinde kargoya verilir) ---- */
function addBusinessDays(d, n) { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0 && x.getDay() !== 6) n--; } return x; }
function renderDelivery() {
  const el = document.getElementById("pdp-delivery");
  if (!el) return;
  const by = addBusinessDays(new Date(), 3).toLocaleDateString(currentLocale(), { day: "numeric", month: "long", weekday: "long" });
  el.innerHTML = `${IC.truck}<span>${txf("Bugün sipariş verin, en geç {date} kargoda.", { date: `<b>${by}</b>` })}</span>`;
}

/* ---- Beden asistanı ----
   Ölçü tablosu products.js'teki SIZE_CHARTS'tır (MOCK). Boy/kilo eşlemesi standart hazır giyim
   aralıklarına göre TAHMİNİDİR; markanın kendi verisiyle güncellenmelidir. */
const SIZE_ORDER = ["XS","S","S/M","M","L","L/XL","XL","2XL"];
const SIZE_POS = { XS:0, S:1, "S/M":1.5, M:2, L:3, "L/XL":3.5, XL:4, "2XL":5 };
const WEIGHT_BANDS = { kadin: [[51,0],[57,1],[64,2],[72,3],[999,4]], erkek: [[68,1],[76,2],[85,3],[95,4],[999,5]] };
function recommendSize(p, height, weight, fit) {
  const bands = WEIGHT_BANDS[p.cat] || WEIGHT_BANDS.erkek;
  let pos = bands.find(([w]) => weight < w)[1];
  const tall = p.cat === "kadin" ? 175 : 188, short = p.cat === "kadin" ? 158 : 168;
  if (height >= tall) pos++;      // uzun boy: kol ve beden boyu için bir üst
  if (height <= short) pos -= .5;
  if (fit === "rahat") pos++;     // kat altına / bol giyim
  const avail = p.sizes.filter(z => z in SIZE_POS);
  if (!avail.length) return { size: p.sizes[0], exact: false };
  const best = avail.slice().sort((a, b) => Math.abs(SIZE_POS[a] - pos) - Math.abs(SIZE_POS[b] - pos))[0];
  return { size: best, exact: Math.abs(SIZE_POS[best] - pos) <= .5 };
}
function openSizeGuide() {
  const p = PDP.product, chart = chartOf(p);
  let m = document.getElementById("size-modal");
  if (!m) { m = document.createElement("div"); m.id = "size-modal"; m.className = "size-modal"; m.setAttribute("data-lenis-prevent", ""); document.body.appendChild(m); }
  const saved = (() => { try { return JSON.parse(localStorage.getItem("undo_fit")) || {}; } catch { return {}; } })();
  const rows = p.sizes.filter(z => chart.rows[z]);
  m.innerHTML = `
    <div class="sm-scrim" onclick="closeSizeGuide()"></div>
    <div class="sm-box" role="dialog" aria-modal="true" aria-labelledby="sm-title">
      <button class="sm-close" type="button" onclick="closeSizeGuide()" aria-label="Kapat">${IC.close}</button>
      <span class="eyebrow">Beden Asistanı</span>
      <h3 id="sm-title">Bedeninizi 10 saniyede bulun</h3>
      <form class="sm-form" onsubmit="event.preventDefault(); runSizeAdvisor()">
        <label>Boy (cm)<input id="sm-h" type="number" inputmode="numeric" min="140" max="210" required value="${saved.h || ""}"></label>
        <label>Kilo (kg)<input id="sm-w" type="number" inputmode="numeric" min="38" max="160" required value="${saved.w || ""}"></label>
        <fieldset><legend>Nasıl giymeyi seversiniz?</legend>
          <label class="sm-radio"><input type="radio" name="sm-fit" value="tam" ${saved.fit !== "rahat" ? "checked" : ""}> Tam oturan</label>
          <label class="sm-radio"><input type="radio" name="sm-fit" value="rahat" ${saved.fit === "rahat" ? "checked" : ""}> Rahat · kat altına</label>
        </fieldset>
        <button class="btn btn-solid btn-block" type="submit">Bedenimi Bul</button>
      </form>
      <div class="sm-result" id="sm-result" aria-live="polite"></div>
      ${rows.length ? `<details class="sm-chart"><summary>Ölçü tablosu</summary>
        <table class="size-table"><thead><tr><th scope="col">Beden</th>${chart.cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead>
        <tbody>${rows.map(z => `<tr><th scope="row">${z}</th>${chart.rows[z].map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>
        <p>${chart.fit}</p>
      </details>` : ""}
      <p class="sm-note">Öneri tahminidir. 14 gün içinde ücretsiz değişim yapabilirsiniz.</p>
    </div>`;
  requestAnimationFrame(() => m.classList.add("open"));
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById(saved.h ? "sm-w" : "sm-h")?.focus(), 80);
}
function closeSizeGuide() {
  const m = document.getElementById("size-modal");
  if (!m || !m.classList.contains("open")) return;
  m.classList.remove("open"); document.body.style.overflow = "";
}
function runSizeAdvisor() {
  const p = PDP.product;
  const h = +document.getElementById("sm-h").value, w = +document.getElementById("sm-w").value;
  const fit = document.querySelector('input[name="sm-fit"]:checked')?.value || "tam";
  if (!h || !w) return;
  try { localStorage.setItem("undo_fit", JSON.stringify({ h, w, fit })); } catch {}
  const r = recommendSize(p, h, w, fit);
  document.getElementById("sm-result").innerHTML = `
    <div class="sm-rec"><span>Önerimiz</span><b>${r.size}</b></div>
    <p>${r.exact
      ? txf("{h} cm boy ve {w} kg için {size} beden uygun görünüyor.", { h, w, size: `<b>${r.size}</b>` })
      : txf("Bu üründe size en yakın beden {size}.", { size: `<b>${r.size}</b>` })}</p>
    <button class="btn btn-outline btn-block" type="button" onclick="setSize('${r.size}'); closeSizeGuide(); toast(txf('{size} beden seçildi', { size: '${r.size}' }))">${txf("{size} Bedeni Seç", { size: r.size })}</button>`;
}
function renderRelated(p) {
  const mount = document.getElementById("pdp-related");
  if (!mount) return;
  const rel = PRODUCTS.filter(x=>x.id!==p.id && x.cat===p.cat && hasFrontPhoto(x)).slice(0,4);
  const fill = PRODUCTS.filter(x=>x.id!==p.id && !rel.includes(x)).slice(0,4-rel.length);
  mount.innerHTML = [...rel, ...fill].slice(0,4).map(productCard).join("");
}

/* ---- CART ---- */
function initCart() {
  const mount = document.getElementById("cart-root");
  if (!mount) return;
  renderCart();
}
function renderCart() {
  const items = Cart.read();
  const itemsMount = document.getElementById("cart-items");
  const layout = document.getElementById("cart-layout");
  const empty = document.getElementById("cart-empty");
  if (!items.length) {
    if (layout) layout.style.display="none";
    if (empty) empty.style.display="block";
    return;
  }
  if (layout) layout.style.display="grid";
  if (empty) empty.style.display="none";
  itemsMount.innerHTML = items.map((i,idx)=>`
    <div class="cart-row">
      <div class="cart-thumb"><img src="${i.img}" alt="${i.name}"></div>
      <div class="cart-detail">
        <h3>${i.name}</h3>
        <div class="variant">${txf("Renk: {color} · Beden: {size}", { color:tx(i.colorName), size:i.size })}</div>
        <div class="row-controls">
          <div class="qty-stepper">
            <button onclick="cartQty(${idx},-1)" aria-label="Azalt">−</button>
            <input value="${i.qty}" readonly aria-label="Adet">
            <button onclick="cartQty(${idx},1)" aria-label="Arttır">+</button>
          </div>
          <button class="remove-btn" onclick="cartRemove(${idx})">${IC.trash} Kaldır</button>
        </div>
      </div>
      <div class="line-price">${formatMoney(priceIn(i.price)*i.qty)}</div>
    </div>`).join("");
  renderSummary("cart");
}
function cartQty(idx,d){ const items=Cart.read(); Cart.setQty(idx,(items[idx].qty||1)+d); renderCart(); }
function cartRemove(idx){ Cart.remove(idx); renderCart(); }
function renderSummary(context) {
  const sub = Cart.displayTotal();
  const el = document.getElementById(context+"-summary");
  if (!el) return;
  el.innerHTML = `
    <div class="summary-row"><span>Ara Toplam</span><span>${formatMoney(sub)}</span></div>
    <div class="summary-row"><span>Kargo</span><span>${SHIP_COST===0?"Ücretsiz":TL(SHIP_COST)}</span></div>
    <div class="summary-row total"><span>Toplam</span><span>${formatMoney(sub+priceIn(SHIP_COST))}</span></div>
    <div class="free-ship-note">${IC.truck} Ücretsiz ve sigortalı kargo</div>`;
}

/* ---- CHECKOUT ---- */
function initCheckout() {
  const mount = document.getElementById("checkout-root");
  if (!mount) return;
  const items = Cart.read();
  if (!items.length) { location.href="cart.html"; return; }
  // giriş yapmışsa iletişim bilgilerini önceden doldur
  const cu = Auth.current();
  if (cu) {
    const f = document.getElementById("checkout-form");
    if (f.email && !f.email.value) f.email.value = cu.email;
    if (cu.name && f.firstname && !f.firstname.value) { const parts = cu.name.split(" "); f.firstname.value = parts[0]; if (f.lastname) f.lastname.value = parts.slice(1).join(" "); }
    if (cu.phone && f.phone && !f.phone.value) f.phone.value = cu.phone;
    if (cu.address && f.address && !f.address.value) f.address.value = cu.address;
  }
  // bu cihazda hatırlanan iletişim/adres (kart bilgisi asla saklanmaz)
  const f0 = document.getElementById("checkout-form");
  const KEEP = ["email","firstname","lastname","phone","address","city","district","zip"];
  const saved = (() => { try { return JSON.parse(localStorage.getItem("undo_checkout")) || null; } catch { return null; } })();
  if (saved) {
    KEEP.forEach(k => { if (f0[k] && !f0[k].value && saved[k]) f0[k].value = saved[k]; });
    const rem = document.getElementById("co-remember"); if (rem) rem.checked = true;
  }
  const linesHTML = items.map(i=>`
    <div class="order-line">
      <div class="cart-thumb"><img src="${i.img}" alt="${i.name}"></div>
      <div class="ol-info"><h4>${i.name}</h4><span>${txf("{color} · {size} · {n} adet", { color:tx(i.colorName), size:i.size, n:i.qty })}</span></div>
      <div class="ol-price">${formatMoney(priceIn(i.price)*i.qty)}</div>
    </div>`).join("");
  const grand = formatMoney(Cart.displayTotal(items) + priceIn(SHIP_COST));
  document.getElementById("order-lines").innerHTML = linesHTML;
  const mLines = document.getElementById("order-lines-mobile");
  if (mLines) mLines.innerHTML = linesHTML + `<div class="summary-row total"><span>Toplam</span><span>${grand}</span></div>`;
  ["co-mobile-total","co-sticky-total"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = grand; });
  renderSummary("checkout");
  // ödeme yöntemi: kart alanları yalnızca kartta görünür ve zorunludur
  const cardFields = document.getElementById("card-fields");
  const syncPay = () => {
    const card = f0.querySelector('input[name="pay"]:checked')?.value === "card";
    if (cardFields) { cardFields.hidden = !card; cardFields.querySelectorAll("input").forEach(i => i.required = card); }
  };
  document.querySelectorAll(".pay-method").forEach(pm=>{
    pm.addEventListener("click", ()=>{ document.querySelectorAll(".pay-method").forEach(x=>x.classList.remove("active")); pm.classList.add("active"); pm.querySelector("input").checked=true; syncPay(); });
  });
  syncPay();
  // kart alanı biçimlendirme
  const cc = document.getElementById("co-cc"), exp = document.getElementById("co-exp"), cvc = document.getElementById("co-cvc");
  if (cc) cc.addEventListener("input", () => { cc.value = cc.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})(?=\d)/g,"$1 "); });
  if (exp) exp.addEventListener("input", () => { const d = exp.value.replace(/\D/g,"").slice(0,4); exp.value = d.length > 2 ? d.slice(0,2)+"/"+d.slice(2) : d; });
  if (cvc) cvc.addEventListener("input", () => { cvc.value = cvc.value.replace(/\D/g,"").slice(0,4); });
  f0.querySelectorAll("input").forEach(i => i.addEventListener("input", () => i.closest(".field")?.classList.remove("invalid")));
  // telefonda sabit buton: asıl buton görünürken gizlenir
  const sticky = document.getElementById("co-sticky"), placeBtn = document.getElementById("place-order");
  if (sticky && "IntersectionObserver" in window) new IntersectionObserver(([e]) => sticky.classList.toggle("hide", e.isIntersecting)).observe(placeBtn);
  f0.addEventListener("submit", e => { e.preventDefault(); placeBtn.click(); });
  placeBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    const form = document.getElementById("checkout-form");
    const bad = [...form.querySelectorAll("input[required]")].filter(i => !i.checkValidity());
    form.querySelectorAll(".field.invalid").forEach(x => x.classList.remove("invalid"));
    if (bad.length) {
      bad.forEach(i => i.closest(".field")?.classList.add("invalid"));
      bad[0].scrollIntoView({ behavior:"smooth", block:"center" });
      setTimeout(() => bad[0].focus({ preventScroll:true }), 300);
      toast(bad.length === 1 ? tx("Lütfen işaretli alanı doldurun") : txf("Lütfen işaretli {n} alanı doldurun", { n: bad.length }));
      return;
    }
    try {
      if (document.getElementById("co-remember")?.checked) {
        const keep = {}; KEEP.forEach(k => { if (form[k]) keep[k] = form[k].value; });
        localStorage.setItem("undo_checkout", JSON.stringify(keep));
      } else localStorage.removeItem("undo_checkout");
    } catch {}
    // siparişi oluştur ve kaydet
    const order = {
      no: Orders.genNo(),
      at: Date.now(),
      email: (form.email?.value || Auth.current()?.email || "").trim().toLowerCase(),
      name: [form.firstname?.value, form.lastname?.value].filter(Boolean).join(" ").trim() || (Auth.current()?.name || "Misafir"),
      phone: form.phone?.value || "",
      address: [form.address?.value, form.district?.value, form.city?.value].filter(Boolean).join(", "),
      items: Cart.read(),
      total: Cart.subtotal(),
    };
    Orders.add(order);
    Cart.clear();
    document.getElementById("checkout-root").innerHTML = `
      <div class="empty-state" style="padding:90px 20px">
        <div style="width:70px;height:70px;border-radius:999px;background:var(--tan-deep);display:flex;align-items:center;justify-content:center;margin:0 auto 24px">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" style="width:34px;height:34px"><path d="M5 12l5 5 9-11"/></svg>
        </div>
        <h3>Siparişiniz Alındı</h3>
        <p>Sipariş numaranız: <strong>${order.no}</strong><br>Teşekkürler! Sipariş onayınız e-posta adresinize gönderildi.<br>Bu bir demo mağazasıdır — gerçek bir ödeme alınmamıştır.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:6px">
          <a href="account.html?tab=orders" class="btn btn-solid">Siparişlerim</a>
          <a href="account.html?tab=track&no=${order.no}" class="btn btn-outline">Siparişi Takip Et</a>
        </div>
      </div>`;
    sticky?.remove();
    document.querySelectorAll(".co-steps li").forEach((li, i) => { li.classList.toggle("done", i < 2); li.classList.toggle("current", i === 2); });
    updateCartCount();
    window.scrollTo({top:0,behavior:"smooth"});
  });
}

/* ============================================================
   HESAP SAYFASI  (account.html)
   ============================================================ */
const ICG = {
  google: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z"/><path fill="#FBBC05" d="M5.4 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg>',
  apple:  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.02-2.02 1.65-2.99 1.73-3.04-.94-1.38-2.41-1.57-2.93-1.59-1.25-.13-2.44.73-3.07.73-.63 0-1.61-.71-2.65-.69-1.36.02-2.62.79-3.32 2.01-1.42 2.46-.36 6.1 1.01 8.1.67.98 1.47 2.08 2.51 2.04 1.01-.04 1.39-.65 2.61-.65s1.56.65 2.62.63c1.08-.02 1.77-1 2.43-1.98.77-1.13 1.09-2.22 1.11-2.28-.02-.01-2.13-.82-2.15-3.25zM15.03 6.6c.56-.68.94-1.62.83-2.56-.81.03-1.79.54-2.37 1.22-.52.6-.97 1.56-.85 2.48.9.07 1.83-.46 2.39-1.14z"/></svg>',
};

function initAccount() {
  const root = document.getElementById("account-root");
  if (!root) return;
  if (!Auth.isLoggedIn()) renderAuthScreen(root);
  else renderAccountShell(root);
}

/* ---- Giriş / Kayıt ekranı ---- */
function renderAuthScreen(root, mode) {
  mode = mode || "login";
  root.innerHTML = `
    <div class="auth-card">
      <div class="auth-head">
        <div class="mark">UNDO</div>
        <h1>${mode==="login" ? "Tekrar Hoş Geldiniz" : "Hesap Oluştur"}</h1>
        <p class="muted">${mode==="login" ? "Hesabınıza giriş yapın" : "Birkaç saniyede üye olun"}</p>
      </div>
      <div class="auth-tabs">
        <button class="${mode==="login"?"active":""}" onclick="renderAuthScreen(document.getElementById('account-root'),'login')">Giriş Yap</button>
        <button class="${mode==="register"?"active":""}" onclick="renderAuthScreen(document.getElementById('account-root'),'register')">Kayıt Ol</button>
      </div>
      <div class="auth-social">
        <button class="btn btn-outline btn-block" type="button" onclick="authProvider('Google')">${ICG.google} Google ile devam et</button>
        <button class="btn btn-outline btn-block" type="button" onclick="authProvider('Apple')">${ICG.apple} Apple ile devam et</button>
      </div>
      <div class="auth-divider"><span>veya e-posta ile</span></div>
      <form class="auth-form" onsubmit="return authSubmit(event,'${mode}')">
        ${mode==="register" ? `<div class="field"><label>Ad Soyad</label><input type="text" name="name" placeholder="Adınız Soyadınız"></div>` : ""}
        <div class="field"><label>E-posta</label><input type="email" name="email" required placeholder="ornek@eposta.com"></div>
        <div class="field"><label>Şifre</label><input type="password" name="password" required placeholder="••••••••" minlength="4"></div>
        <button class="btn btn-solid btn-block" type="submit">${mode==="login" ? "Giriş Yap" : "Kayıt Ol"}</button>
      </form>
      <p class="auth-note">Demo mağaza — Google/Apple girişi simülasyondur ve tüm veriler yalnızca bu tarayıcıda saklanır.</p>
    </div>`;
}
function authSubmit(e, mode) {
  e.preventDefault();
  const f = e.target;
  const data = { name: f.name?.value, email: f.email.value, password: f.password.value };
  const res = mode==="login" ? Auth.login(data) : Auth.register(data);
  if (!res.ok) { toast(res.error); return false; }
  afterLogin(); return false;
}
function authProvider(provider) {
  const res = Auth.loginProvider(provider);
  if (!res.ok) { toast(res.error || "Giriş başarısız"); return; }
  toast(txf("{provider} ile giriş yapıldı (demo)", { provider }));
  afterLogin();
}
function afterLogin() {
  const next = qs("next"), id = qs("id");
  if (next === "product" && id) { location.href = "product.html?id=" + id; return; }
  location.href = "account.html";
}

/* ---- Hesap paneli ---- */
const ACCT_TABS = [
  { key:"profile",   label:"Profilim" },
  { key:"favorites", label:"Favorilerim" },
  { key:"orders",    label:"Siparişlerim" },
  { key:"track",     label:"Sipariş Takibi" },
];
function renderAccountShell(root, tab) {
  const u = Auth.current();
  tab = tab || qs("tab") || "profile";
  if (!ACCT_TABS.some(t=>t.key===tab)) tab = "profile";
  root.innerHTML = `
    <div class="account-head">
      <div><span class="eyebrow">Hesabım</span><h1>${txf("Merhaba, {name}", { name:u.name })}</h1></div>
      <button class="btn btn-outline btn-sm" onclick="accountLogout()">Çıkış Yap</button>
    </div>
    <div class="account-layout">
      <aside class="account-nav">
        ${ACCT_TABS.map(t=>`<button class="${t.key===tab?'active':''}" data-tab="${t.key}" onclick="accountTab('${t.key}')">${t.label}</button>`).join("")}
      </aside>
      <div class="account-body" id="account-body"></div>
    </div>`;
  accountRenderTab(tab);
}
function accountTab(tab) {
  history.replaceState(null, "", "account.html?tab=" + tab);
  document.querySelectorAll(".account-nav button").forEach(b=>b.classList.toggle("active", b.dataset.tab===tab));
  accountRenderTab(tab);
}
function accountRenderTab(tab) {
  const body = document.getElementById("account-body");
  if (!body) return;
  ({ profile:renderProfileTab, favorites:renderFavoritesTab, orders:renderOrdersTab, track:renderTrackTab }[tab] || renderProfileTab)(body);
}
function renderProfileTab(body) {
  const u = Auth.current();
  body.innerHTML = `
    <h2>Profil Bilgileri</h2>
    <form class="account-form" onsubmit="return saveProfile(event)">
      <div class="field"><label>Ad Soyad</label><input type="text" name="name" value="${u.name||""}"></div>
      <div class="field"><label>E-posta</label><input type="email" value="${u.email}" disabled></div>
      <div class="field"><label>Telefon</label><input type="tel" name="phone" value="${u.phone||""}" placeholder="+90 5xx xxx xx xx"></div>
      <div class="field"><label>Adres</label><input type="text" name="address" value="${u.address||""}" placeholder="Teslimat adresiniz"></div>
      <button class="btn btn-solid" type="submit">Kaydet</button>
    </form>
    <div class="account-meta">${txf("Üyelik türü: {type} · Katılım: {date}", { type:u.provider==="email"?tx("E-posta"):u.provider, date:new Date(u.createdAt).toLocaleDateString(currentLocale()) })}</div>`;
}
function saveProfile(e) {
  e.preventDefault();
  const f = e.target;
  Auth.updateProfile({ name:f.name.value.trim(), phone:f.phone.value.trim(), address:f.address.value.trim() });
  toast("Profil güncellendi");
  renderAccountShell(document.getElementById("account-root"), "profile");
  return false;
}
function renderFavoritesTab(body) {
  const prods = Wishlist.list().map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  body.innerHTML = `<h2>${txf("Favorilerim ({n})", { n:prods.length })}</h2>` + (prods.length
    ? `<div class="product-grid cols-3">${prods.map(productCard).join("")}</div>`
    : `<div class="empty-state" style="padding:50px 20px">${IC.heart}<h3>Favori listeniz boş</h3><p>Beğendiğiniz ürünlerdeki kalbe dokunun, burada toplansın.</p><a href="shop.html" class="btn btn-solid">Ürünleri Keşfet</a></div>`);
}
function renderOrdersTab(body) {
  const orders = Orders.mine();
  body.innerHTML = `<h2>${txf("Siparişlerim ({n})", { n:orders.length })}</h2>` + (orders.length
    ? `<div class="order-list">${orders.map(orderCard).join("")}</div>`
    : `<div class="empty-state" style="padding:50px 20px">${IC.bag}<h3>Henüz siparişiniz yok</h3><p>İlk siparişinizi vermek için koleksiyonu keşfedin.</p><a href="shop.html" class="btn btn-solid">Alışverişe Başla</a></div>`);
}
function orderCard(o) {
  const st = Orders.status(o);
  const first = o.items[0] || {name:"—", img:""};
  const more = o.items.length>1 ? " " + txf("+{n} ürün", { n:o.items.length-1 }) : "";
  return `
    <div class="order-card">
      <div class="order-card-top">
        <div><strong>${o.no}</strong><span class="muted"> · ${new Date(o.at).toLocaleDateString(currentLocale())}</span></div>
        <span class="order-status s${st.step}">${st.label}</span>
      </div>
      <div class="order-card-body">
        <div class="order-thumbs">${o.items.slice(0,3).map(i=>`<img src="${i.img}" alt="">`).join("")}</div>
        <div class="order-info"><p>${tx(first.name)}${more}</p><strong>${formatMoney(Cart.displayTotal(o.items))}</strong></div>
        <button class="btn btn-outline btn-sm" onclick="accountTrack('${o.no}')">Takip Et</button>
      </div>
    </div>`;
}
function accountTrack(no) {
  renderAccountShell(document.getElementById("account-root"), "track");
  const inp = document.getElementById("track-input");
  if (inp) { inp.value = no; trackOrder(); }
}
function renderTrackTab(body) {
  const preNo = qs("no") || "";
  body.innerHTML = `
    <h2>Sipariş Takibi</h2>
    <p class="muted">Sipariş numaranızı girerek kargonuzun durumunu görüntüleyin.</p>
    <div class="track-search">
      <input type="text" id="track-input" placeholder="Örn: 35-A1B2C3" value="${preNo}">
      <button class="btn btn-solid" onclick="trackOrder()">Sorgula</button>
    </div>
    <div id="track-result"></div>`;
  if (preNo) trackOrder();
}
function trackOrder() {
  const no = (document.getElementById("track-input").value || "").trim();
  const result = document.getElementById("track-result");
  if (!no) { result.innerHTML = ""; return; }
  const o = Orders.find(no);
  if (!o) { result.innerHTML = `<div class="track-empty">${IC.search}<p>${txf("«{no}» numaralı sipariş bulunamadı.", { no })}</p></div>`; return; }
  const st = Orders.status(o);
  result.innerHTML = `
    <div class="track-card">
      <div class="track-card-head">
        <div><strong>${o.no}</strong><div class="muted">${new Date(o.at).toLocaleDateString(currentLocale())} · ${formatMoney(Cart.displayTotal(o.items))}</div></div>
        <span class="order-status s${st.step}">${st.label}</span>
      </div>
      <div class="timeline">
        ${Orders.STEPS.map((s,i)=>`
          <div class="tl-step ${i<=st.step?'done':''} ${i===st.step?'current':''}">
            <div class="tl-dot">${i<st.step?IC.check:(i+1)}</div>
            <div class="tl-label">${s}</div>
          </div>`).join("")}
      </div>
      <div class="track-items">${o.items.map(i=>`<div class="track-item"><img src="${i.img}" alt=""><span>${tx(i.name)} · ${txf("{color} · {size} · {n} adet", { color:tx(i.colorName), size:i.size, n:i.qty })}</span></div>`).join("")}</div>
    </div>`;
}
function accountLogout() {
  Auth.logout();
  toast("Çıkış yapıldı");
  location.href = "index.html";
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader(document.body.dataset.nav || "");
  renderFooter();
  initReveal();
  const page = document.body.dataset.page;
  ({ home:initHome, shop:initShop, product:initProduct, cart:initCart, checkout:initCheckout, account:initAccount }[page] || (()=>{}))();
});
