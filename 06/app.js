/* ============================================
   WEED MAICAO — app.js
   ============================================ */

// ---- CIGARROS DE MARIHUANA ----
const cigarrosProducts = [
  { id:1, name:'full sativa',      category:'Sativa',  thc:'22% THC | 0.8% CBD', price:15000, badge:'nuevo',      tipo:'sativa',  img:'imagenes/weedlove.jpg', bg:'#1a1200' },
  { id:2, name:'Baro casero ',     category:'Indica',  thc:'19% THC | 1.2% CBD', price:2000, oldPrice:18000, badge:'oferta', tipo:'indica',  img:'imagenes/marimba.jpg', bg:'#1a0a1a' },
  { id:3, name:'hibrida full', category:'Híbrida', thc:'25% THC | 0.5% CBD', price:4000, badge:'agotandose', tipo:'hibrida', img:'imagenes/hibrida.jpg', bg:'#0d1a0d' },
];

// ---- DESTILADOS THC & ELECTRÓNICOS ----
const destiladosProducts = [
  { id:101, name:'Destilado Electronico THC',           category:'Electrónico', thc:'THC 85% | Terpenos', price:95000,  badge:'nuevo',       tipo:'electronico', img:'imagenes/electronico.png', bg:'#1a0505' },
  { id:102, name:'Vapers', category:'Electrónico', thc:'THC 0% | CBD 2%',   price:33000,  oldPrice:95000, badge:'oferta', tipo:'electronico', img:'imagenes/vaperssss.jpg', bg:'#050f1a' },
  { id:103, name:'Capsula de recarga del destilado',  category:'Cartucho',    thc:'THC 85% puro',       price:45000, badge:'agotandose',  tipo:'cartucho',    img:'imagenes/capsula.jpg', bg:'#0d1a05' },
];

let cart = [];
let cigarrosFiltro = 'all';
let destiladosFiltro = 'all';

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});
function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .product-card, .filter-tab').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ---- NAV ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

// ---- MOBILE MENU ----
document.getElementById('menuBtn').addEventListener('click', () => document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('closeMenu').addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open')));

// ---- CONTADOR HERO ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const start = performance.now();
  function update(now) {
    const p = Math.min((now - start) / 1800, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target).toLocaleString('es-CO');
    if (p < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('es-CO');
  }
  requestAnimationFrame(update);
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { document.querySelectorAll('.stat-num').forEach(animateCounter); statsObs.disconnect(); } });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObs.observe(heroStats);

// ---- EMOJI POR TIPO ----
function emojiForTipo(tipo) {
  const map = {
    sativa:'🌿', indica:'🌱', hibrida:'🍃',
    electronico:'💨', cartucho:'🔋', aceite:'🧴',
    tintura:'💧', concentrado:'🔬'
  };
  return map[tipo] || '🌿';
}

// ---- BUILD CARD ----
function buildCard(p) {
  const imgContent = p.img
    ? `<img src="${p.img}" alt="${p.name}" />`
    : `<span style="font-size:60px">${emojiForTipo(p.tipo)}</span>`;

  return `
    <div class="product-card fade-up" data-id="${p.id}">
      <div class="product-img" style="background:${p.bg}">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'nuevo' ? 'Nuevo' : p.badge === 'oferta' ? 'Oferta' : 'Últimas unidades'}</span>` : ''}
        ${imgContent}
        <div class="product-actions">
          <button class="action-btn" title="Me gusta">♡</button>
          <button class="action-btn" title="Info">ℹ</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <p class="product-name">${p.name}</p>
        <p class="product-thc"><span>${p.thc}</span></p>
        <div class="product-footer">
          <div class="product-price">
            $${p.price.toLocaleString('es-CO')}
            ${p.oldPrice ? `<span class="old-price">$${p.oldPrice.toLocaleString('es-CO')}</span>` : ''}
          </div>
          <button class="add-cart-btn" data-id="${p.id}">+</button>
        </div>
      </div>
    </div>`;
}

function renderSection(products, gridId, filtro) {
  const grid = document.getElementById(gridId);
  const filtered = filtro === 'all' ? products : products.filter(p => p.tipo === filtro);
  grid.innerHTML = filtered.map(buildCard).join('');

  setTimeout(() => {
    grid.querySelectorAll('.product-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 50);

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width/2) / (r.width/2);
      const dy = (e.clientY - r.top - r.height/2) / (r.height/2);
      card.style.transform = `perspective(1000px) rotateY(${dx*7}deg) rotateX(${-dy*7}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });

  grid.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(parseInt(btn.dataset.id)); });
  });
}

// ---- FILTROS ----
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const section = tab.dataset.section;
    const filter = tab.dataset.filter;
    document.querySelectorAll(`.filter-tab[data-section="${section}"]`).forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    if (section === 'cigarros') {
      cigarrosFiltro = filter;
      renderSection(cigarrosProducts, 'cigarrosGrid', cigarrosFiltro);
    } else {
      destiladosFiltro = filter;
      renderSection(destiladosProducts, 'destiladosGrid', destiladosFiltro);
    }
  });
});

// ---- CARRITO ----
function allProductsCombined() { return [...cigarrosProducts, ...destiladosProducts]; }

function addToCart(id) {
  const product = allProductsCombined().find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty = (existing.qty || 1) + 1;
  else cart.push({ ...product, qty: 1 });
  updateCart();
  showToast(`✓ ${product.name} agregado`);
}

function updateCart() {
  const cartCount = document.getElementById('cartCount');
  const totalItems = cart.reduce((s, i) => s + (i.qty || 1), 0);
  cartCount.textContent = totalItems;
  cartCount.classList.toggle('show', totalItems > 0);

  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="cart-empty"><span>🛍️</span><p>Tu carrito está vacío</p></div>`;
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => {
      const iconContent = item.img
        ? `<img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px">`
        : `<span style="font-size:24px">${emojiForTipo(item.tipo)}</span>`;
      return `
        <div class="cart-item">
          <div class="cart-item-icon">${iconContent}</div>
          <div class="cart-item-details">
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-price">$${(item.price * (item.qty||1)).toLocaleString('es-CO')}</p>
          </div>
          <div class="cart-qty-controls">
            <button class="qty-btn qty-minus" data-id="${item.id}">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">✕</button>
        </div>`;
    }).join('');

    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => { cart = cart.filter(i => i.id !== parseInt(btn.dataset.id)); updateCart(); });
    });
    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = cart.find(i => i.id === parseInt(btn.dataset.id));
        if (item) { item.qty--; if (item.qty <= 0) cart = cart.filter(i => i.id !== item.id); }
        updateCart();
      });
    });
    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = cart.find(i => i.id === parseInt(btn.dataset.id));
        if (item) item.qty++;
        updateCart();
      });
    });

    cartTotal.textContent = '$' + cart.reduce((s, i) => s + i.price * (i.qty||1), 0).toLocaleString('es-CO');
    cartFooter.style.display = 'block';
  }
}

const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

cartBtn.addEventListener('click', () => { cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; });
function closeCartFn() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); document.body.style.overflow = ''; }
closeCart.addEventListener('click', closeCartFn);
cartOverlay.addEventListener('click', closeCartFn);

// ---- TOAST ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ---- NEWSLETTER ----
document.getElementById('nlBtn').addEventListener('click', () => {
  const input = document.getElementById('nlEmail');
  if (input.value && input.value.includes('@')) { showToast('🎉 ¡Suscripción exitosa!'); input.value = ''; }
  else showToast('⚠️ Ingresa un correo válido');
});

// ---- SCROLL REVEAL ----
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.section-header, .promo-content, .about-text, .about-visual, .nl-inner').forEach(el => {
  el.classList.add('fade-up'); fadeObs.observe(el);
});

// ---- CHECKOUT MODAL ----
const WHATSAPP_NUMBER = '573001234567'; // ← CAMBIA ESTE NÚMERO

const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutModal   = document.getElementById('checkoutModal');
const checkoutClose   = document.getElementById('checkoutClose');

function openCheckout() {
  if (cart.length === 0) { showToast('⚠️ Tu carrito está vacío'); return; }
  const summary = document.getElementById('checkoutSummary');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  summary.innerHTML = `
    <p class="cs-title">Resumen del pedido</p>
    ${cart.map(i => `<div class="cs-row"><span>${i.name} x${i.qty}</span><span>$${(i.price*i.qty).toLocaleString('es-CO')}</span></div>`).join('')}
    <div class="cs-total"><span>Total</span><span>$${total.toLocaleString('es-CO')}</span></div>
  `;
  checkoutModal.classList.add('open');
  checkoutOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  checkoutModal.classList.remove('open');
  checkoutOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
checkoutClose.addEventListener('click', closeCheckout);
checkoutOverlay.addEventListener('click', closeCheckout);

document.getElementById('sendWhatsApp').addEventListener('click', () => {
  const nombre    = document.getElementById('coNombre').value.trim();
  const direccion = document.getElementById('coDireccion').value.trim();
  const telefono  = document.getElementById('coTelefono').value.trim();
  const nota      = document.getElementById('coNota').value.trim();

  if (!nombre)    { showToast('⚠️ Escribe tu nombre'); return; }
  if (!direccion) { showToast('⚠️ Escribe tu dirección'); return; }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const productos = cart.map(i => `  • ${i.name} x${i.qty} = $${(i.price*i.qty).toLocaleString('es-CO')}`).join('\n');

  const msg = `🛍️ *NUEVO PEDIDO — WEED MAICAO*\n\n`
    + `👤 *Nombre:* ${nombre}\n`
    + `📍 *Dirección:* ${direccion}\n`
    + (telefono ? `📞 *Teléfono:* ${telefono}\n` : '')
    + (nota     ? `📝 *Nota:* ${nota}\n`         : '')
    + `\n*Productos:*\n${productos}\n\n`
    + `💰 *Total: $${total.toLocaleString('es-CO')}*`;

  const url = `https://wa.me/${573236422471}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  closeCheckout();
  cart = [];
  updateCart();
  showToast('✅ ¡Pedido enviado por WhatsApp!');
});

// ---- INIT ----
renderSection(cigarrosProducts, 'cigarrosGrid', 'all');
renderSection(destiladosProducts, 'destiladosGrid', 'all');
updateCart();