/* ============================
   بيانات المنتجات
   ============================ */
const products = [
  { id: 1, name: "حلوى شموع ملونة", price: 12, desc: "شموع حلوى بألوان قوس قزح مع نكهة الفراولة الطبيعية.", color: "#ff6b9d", emoji: "🍭" },
  { id: 2, name: "دببة المطاطية", price: 8, desc: "دببة حلوى مطاطية بنكهة الفواكه المشكلة، مناسب للأطفال.", color: "#ffd166", emoji: "🐻" },
  { id: 3, name: "شوكولاتة لؤلؤية", price: 18, desc: "قطع شوكولاتة فاخرة مغطاة باللؤلؤ السكري الأبيض.", color: "#8ecae6", emoji: "🍫" },
  { id: 4, name: "حلوى القطن الملون", price: 10, desc: "حلوى قطن ناعمة ذائبة في الفم بنكهة التوت الأزرق.", color: "#ff9ff3", emoji: "🍬" },
  { id: 5, name: "مارشميلو قوس قزح", price: 14, desc: "مارشميلو ملون بطبقات قوس قزح مع نكهة الفانيليا.", color: "#feca57", emoji: "🍡" },
/* ============================
   حالة سلة التسوق
   ============================ */
let cart = [];

const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function formatPrice(n) { return n.toFixed(2) + ' ر.س'; }

function updateCartUI() {
  cartCountEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartTotalEl.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">سلة التسوق فارغة</p>';
    return;
  }
  cartItemsEl.innerHTML = '';
  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="item-thumb" style="background: linear-gradient(135deg, ${item.color}, ${item.color}dd)"></div>
      <div class="item-details">
        <span class="item-name">${item.emoji} ${item.name}</span>
        <span class="item-qty">الكمية: ${item.qty} × ${formatPrice(item.price)}</span>
      </div>
      <button class="item-remove" data-id="${item.id}">&times;</button>
    `;
    cartItemsEl.appendChild(el);
  });

  cartItemsEl.querySelectorAll('.item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      cart = cart.filter(i => i.id !== id);
      updateCartUI();
      showToast('تم إزالة المنتج من السلة');
    });
  });
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  const exists = cart.find(i => i.id === id);
  if (exists) exists.qty += 1;
  else cart.push({ ...p, qty: 1 });
  updateCartUI();
  showToast(`أضيف ${p.name} إلى السلة`);
}

function toggleCart() {
  const open = cartSidebar.classList.toggle('open');
  cartOverlay.classList.toggle('open');
  cartBtn.setAttribute('aria-expanded', open);
}

cartBtn.addEventListener('click', toggleCart);
closeCart.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('سلة التسوق فارغة');
    return;
  }
  showToast('جاري إتمام الطلب... شكراً لك!');
  setTimeout(() => { cart = []; updateCartUI(); toggleCart(); }, 1500);
});
  { id: 6, name: "حلوى الهلام الشفافة", price: 11, desc: "حلوى هلام شفافة بنكهة الليمون والنعناع المنعش.", color: "#48dbfb", emoji: "🧊" },
];
/* ============================
   عرض المنتجات في الشبكة
   ============================ */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = products.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-media">
        <div style="font-size: 72px; filter: drop-shadow(0 8px 12px rgba(0,0,0,0.15));">${p.emoji}</div>
      </div>
      <div class="product-info">
        <div class="product-name">${p.emoji} ${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-price">${formatPrice(p.price)}</div>
        <div class="product-actions">
          <button class="add-btn" data-id="${p.id}">أضف للسلة</button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });
}

/* ============================
   مشهد ثلاثي الأبعاد - القسم الرئيسي
   ============================ */
let scene, camera, renderer, candies = [], clock;

function initHero3D() {
  const canvas = document.getElementById('heroCanvas');
  const wrap = document.getElementById('heroCanvasWrap');

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfff7f7);
  scene.fog = new THREE.FogExp2(0xfff7f7, 0.015);

  camera = new THREE.PerspectiveCamera(45, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
  camera.position.set(0, 2, 6);

  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);
  const dir = new THREE.DirectionalLight(0xffffff, 1);
  dir.position.set(5, 10, 7);
  scene.add(dir);
  const fill = new THREE.PointLight(0xffb6c1, 0.8);
  fill.position.set(-5, 2, 5);
  scene.add(fill);

  const floorGeo = new THREE.PlaneGeometry(40, 40);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xffecec, roughness: 0.6, metalness: 0.1 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  function createCandy() {
    const group = new THREE.Group();
    const geo = new THREE.TorusKnotGeometry(0.45, 0.18, 60, 20);
    const hue = Math.random();
    const color = new THREE.Color().setHSL(hue, 0.7, 0.6);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.2 });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);

    for (let i = 0; i < 12; i++) {
      const sGeo = new THREE.BoxGeometry(0.08, 0.08, 0.14);
      const sMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
      const s = new THREE.Mesh(sGeo, sMat);
      const angle = (i / 12) * Math.PI * 2;
      const r = 0.62;
      s.position.set(Math.sin(angle) * r, Math.cos(angle) * r, 0);
      s.rotation.z = angle;
      s.rotation.x = 0.3;
      group.add(s);
    }

    group.position.set((Math.random() - 0.5) * 8, 0.6, (Math.random() - 0.5) * 8);
    group.userData = {
      rotX: (Math.random() - 0.5) * 0.02,
      rotY: (Math.random() - 0.5) * 0.02,
      bob: Math.random() * Math.PI * 2,
      bobSpeed: 0.5 + Math.random()
    };
    scene.add(group);
    return group;
  }

  for (let i = 0; i < 14; i++) candies.push(createCandy());

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  clock = new THREE.Clock();

  window.addEventListener('resize', onHeroResize);
  animateHero();
}

function onHeroResize() {
  const wrap = document.getElementById('heroCanvasWrap');
  if (!camera || !renderer) return;
  camera.aspect = wrap.clientWidth / wrap.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
}

function animateHero() {
  requestAnimationFrame(animateHero);
  const t = clock.getElapsedTime();
  candies.forEach(c => {
    c.rotation.x += c.userData.rotX;
    c.rotation.y += c.userData.rotY;
    c.rotation.z += 0.01;
    c.position.y = 0.6 + Math.sin(t * c.userData.bobSpeed + c.userData.bob) * 0.15;
  });
  renderer.render(scene, camera);
}
/* ============================
   تأثير بطاقة "عن المتجر" ثلاثي الأبعاد
   ============================ */
function initAboutCard() {
  const card = document.getElementById('aboutCard');
  if (!card) return;
  const container = card.parentElement;
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -15;
    const rotateY = ((x - cx) / cx) * 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05,1.05,1.05)`;
  });
  container.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
  });
}

/* ============================
   النموذج والسمات والتنقل
   ============================ */
function initApp() {
  document.getElementById('year').textContent = new Date().getFullYear();

  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    if (scene) scene.background = new THREE.Color(document.body.classList.contains('dark') ? 0x1a1a1a : 0xfff7f7);
    if (scene) scene.fog = new THREE.FogExp2(scene.background.getHex(), 0.015);
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!');
    form.reset();
  });
}

/* ============================
   بدء التشغيل
   ============================ */
renderProducts();
initHero3D();
initAboutCard();
initApp();