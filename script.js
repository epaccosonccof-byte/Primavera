import { SUPABASE_URL, SUPABASE_ANON_KEY } from './src/js/supabase-config.js';

const $ = (selector) => document.querySelector(selector);
const productGrid = $('#productGrid');
const cartCounter = $('#cartCount');
const toast = $('#toast');

const fallbackProducts = [
  { id: 'camisa-lino-niebla', name: 'Camisa Lino Niebla', category: 'Camisas', color: 'Natural', price: 189, image_url: 'assets/images/Image (Camisa Lino Niebla).webp', badge: 'NUEVO', description: 'Camisa de silueta relajada en tono natural.' },
  { id: 'pantalon-aura', name: 'Pantalón Aura', category: 'Pantalones', color: 'Piedra', price: 229, image_url: 'assets/images/Button - Ver Pantalón Aura.webp', badge: '', description: 'Pantalón cómodo de líneas atemporales.' },
  { id: 'polo-esencial', name: 'Polo Esencial', category: 'Polos', color: 'Hueso', price: 119, image_url: 'assets/images/Image (Polo Esencial).webp', badge: 'ORGÁNICO', description: 'Polo esencial para todos los días.' },
  { id: 'chaqueta-calma', name: 'Chaqueta Calma', category: 'Chaquetas', color: 'Oliva', price: 329, image_url: 'assets/images/Image (Chaqueta Calma).webp', badge: '', description: 'Chaqueta ligera de textura natural.' }
];

const formatPrice = (amount) => `S/ ${Number(amount).toFixed(2)}`;
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

let supabase = null;
let products = [];
let cartItems = JSON.parse(localStorage.getItem('primavera-cart') || '[]');
let toastTimeout;

// Variables y tipos de datos solicitados en la actividad.
const storeName = 'PRIMAVERA';          // string
const taxRate = 0.18;                   // number
let isStoreConnected = false;           // boolean
let featuredProductCount = 4;           // number
const currency = 'PEN';                 // string
const hasFreeShipping = (subtotal) => subtotal >= 299; // función y operador de comparación

console.log('Proyecto:', storeName);
console.log('Moneda:', currency, '| IVA referencial:', taxRate);
console.log('Productos destacados previstos:', featuredProductCount);
console.log('Envío gratis desde S/ 299:', hasFreeShipping(299));
console.log('Operación básica de ejemplo: 189 + 229 =', 189 + 229);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

async function connectSupabase() {
  try {
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    isStoreConnected = true;
    console.log('Supabase inicializado correctamente.');
    return true;
  } catch (error) {
    isStoreConnected = false;
    console.error('No se pudo inicializar Supabase:', error);
    $('#productStatus').textContent = 'Colección de demostración';
    return false;
  }
}

async function loadProducts() {
  productGrid.innerHTML = '<p class="loading-message">Cargando colección…</p>';
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('id, slug, name, description, category, color, price, image_url, badge')
      .eq('active', true)
      .order('display_order', { ascending: true });

    if (!error && Array.isArray(data) && data.length > 0) {
      products = data;
      $('#productStatus').textContent = 'Productos desde Supabase';
      console.log('Productos cargados desde la base de datos:', data);
    } else {
      if (error) console.warn('No se pudo leer products. Se mostrarán datos locales:', error.message);
      products = fallbackProducts;
      $('#productStatus').textContent = 'Colección de demostración';
    }
  } else {
    products = fallbackProducts;
    $('#productStatus').textContent = 'Colección de demostración';
  }
  featuredProductCount = products.length;
  renderProducts(products);
  renderCart();
}

port { SUPABASE_URL, SUPABASE_ANON_KEY } from './src/js/supabase-config.js';

const $ = (selector) => document.querySelector(selector);
const productGrid = $('#productGrid');
const cartCounter = $('#cartCount');
const toast = $('#toast');

const fallbackProducts = [
  { id: 'camisa-lino-niebla', name: 'Camisa Lino Niebla', category: 'Camisas', color: 'Natural', price: 189, image_url: 'assets/images/Image (Camisa Lino Niebla).webp', badge: 'NUEVO', description: 'Camisa de silueta relajada en tono natural.' },
  { id: 'pantalon-aura', name: 'Pantalón Aura', category: 'Pantalones', color: 'Piedra', price: 229, image_url: 'assets/images/Button - Ver Pantalón Aura.webp', badge: '', description: 'Pantalón cómodo de líneas atemporales.' },
  { id: 'polo-esencial', name: 'Polo Esencial', category: 'Polos', color: 'Hueso', price: 119, image_url: 'assets/images/Image (Polo Esencial).webp', badge: 'ORGÁNICO', description: 'Polo esencial para todos los días.' },
  { id: 'chaqueta-calma', name: 'Chaqueta Calma', category: 'Chaquetas', color: 'Oliva', price: 329, image_url: 'assets/images/Image (Chaqueta Calma).webp', badge: '', description: 'Chaqueta ligera de textura natural.' }
];

const formatPrice = (amount) => `S/ ${Number(amount).toFixed(2)}`;
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

let supabase = null;
let products = [];
let cartItems = JSON.parse(localStorage.getItem('primavera-cart') || '[]');
let toastTimeout;

// Variables y tipos de datos solicitados en la actividad.
const storeName = 'PRIMAVERA';          // string
const taxRate = 0.18;                   // number
let isStoreConnected = false;           // boolean
let featuredProductCount = 4;           // number
const currency = 'PEN';                 // string
const hasFreeShipping = (subtotal) => subtotal >= 299; // función y operador de comparación

console.log('Proyecto:', storeName);
console.log('Moneda:', currency, '| IVA referencial:', taxRate);
console.log('Productos destacados previstos:', featuredProductCount);
console.log('Envío gratis desde S/ 299:', hasFreeShipping(299));
console.log('Operación básica de ejemplo: 189 + 229 =', 189 + 229);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

async function connectSupabase() {
  try {
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    isStoreConnected = true;
    console.log('Supabase inicializado correctamente.');
    return true;
  } catch (error) {
    isStoreConnected = false;
    console.error('No se pudo inicializar Supabase:', error);
    $('#productStatus').textContent = 'Colección de demostración';
    return false;
  }
}

async function loadProducts() {
  productGrid.innerHTML = '<p class="loading-message">Cargando colección…</p>';
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('id, slug, name, description, category, color, price, image_url, badge')
      .eq('active', true)
      .order('display_order', { ascending: true });

    if (!error && Array.isArray(data) && data.length > 0) {
      products = data;
      $('#productStatus').textContent = 'Productos desde Supabase';
      console.log('Productos cargados desde la base de datos:', data);
    } else {
      if (error) console.warn('No se pudo leer products. Se mostrarán datos locales:', error.message);
      products = fallbackProducts;
      $('#productStatus').textContent = 'Colección de demostración';
    }
  } else {
    products = fallbackProducts;
    $('#productStatus').textContent = 'Colección de demostración';
  }
  featuredProductCount = products.length;
  renderProducts(products);
  renderCart();
}

function responsiveSrcSet(imageUrl) {
  // Los productos del catálogo son fotografías de 422 px; se conserva el WebP original.
  // Las imágenes editoriales y el hero sí usan srcset en el HTML estático.
  return '';
}

function renderProducts(items) {
  if (!items.length) {
    productGrid.innerHTML = '';
    $('#emptyProducts').hidden = false;
    return;
  }
  $('#emptyProducts').hidden = true;
  productGrid.innerHTML = items.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image_url)}" alt="${escapeHTML(product.name)}" width="700" height="900" loading="lazy">
        ${product.badge ? `<span class="tag">${escapeHTML(product.badge)}</span>` : ''}
        <button class="add-cart" type="button" data-product-id="${escapeHTML(product.id)}" aria-label="Añadir ${escapeHTML(product.name)} al carrito">+</button>
      </div>
      <div class="product-info">
        <div><h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(product.color || product.category || 'Colección Primavera')}</p></div>
        <strong>${formatPrice(product.price)}</strong>
      </div>
    </article>
  `).join('');
}

function saveCart() {
  localStorage.setItem('primavera-cart', JSON.stringify(cartItems));
}

function addToCart(productId) {
  const product = products.find((item) => String(item.id) === String(productId));
  if (!product) return;
  const existing = cartItems.find((item) => String(item.id) === String(product.id));
  if (existing) existing.quantity += 1;
  else cartItems.push({ id: product.id, name: product.name, price: Number(product.price), image_url: product.image_url, quantity: 1 });
  saveCart();
  renderCart();
  showToast(`${product.name} se añadió a tu bolsa.`);
}

function removeFromCart(productId) {
  cartItems = cartItems.filter((item) => String(item.id) !== String(productId));
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCounter.textContent = totalQuantity;
  $('#cartTotal').textContent = formatPrice(subtotal);
  $('#cartItems').innerHTML = cartItems.length ? cartItems.map((item) => `
    <div class="cart-line">
      <img src="${escapeHTML(item.image_url)}" alt="">
      <div><h3>${escapeHTML(item.name)}</h3><p>${item.quantity} × ${formatPrice(item.price)}</p>
      <button type="button" data-remove-id="${escapeHTML(item.id)}">Eliminar</button></div>
      <strong>${formatPrice(item.price * item.quantity)}</strong>
    </div>
  `).join('') : '<p class="cart-empty">Tu bolsa está vacía.</p>';
  $('#checkoutMessage').textContent = subtotal > 0 && hasFreeShipping(subtotal)
    ? '¡Tu pedido alcanza el envío gratuito en Lima!'
    : '';
  console.log('Carrito actualizado:', { totalQuantity, subtotal, hasFreeShipping: hasFreeShipping(subtotal) });
}

function openCart() {
  $('#cartDrawer').classList.add('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  $('#drawerBackdrop').hidden = false;
  document.body.classList.add('drawer-open');
  $('#closeCart').focus();
}
function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#drawerBackdrop').hidden = true;
  document.body.classList.remove('drawer-open');
  $('#cartToggle').focus();
}

// Menú móvil y navegación.
const menuToggle = $('.menu-toggle');
const mainNav = $('#mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Eventos delegados para las tarjetas de productos y el carrito.
productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-product-id]');
  if (button) addToCart(button.dataset.productId);
});
$('#cartItems').addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove-id]');
  if (button) removeFromCart(button.dataset.removeId);
});
$('#cartToggle').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
$('#drawerBackdrop').addEventListener('click', closeCart);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeCart();
    $('#searchPanel').hidden = true;
  }
});

// Búsqueda local de productos.
$('#searchToggle').addEventListener('click', () => {
  $('#searchPanel').hidden = !$('#searchPanel').hidden;
  if (!$('#searchPanel').hidden) $('#productSearch').focus();
});
$('#closeSearch').addEventListener('click', () => { $('#searchPanel').hidden = true; });
$('#productSearch').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLocaleLowerCase('es');
  const filtered = products.filter((product) =>
    `${product.name} ${product.category || ''} ${product.color || ''}`.toLocaleLowerCase('es').includes(query)
  );
  renderProducts(filtered);
});

// Consulta HTTP externa, procesamiento JSON y visualización de tres datos.
async function fetchExternalProducts() {
  const button = $('#fetchProducts');
  const results = $('#apiResults');
  const errorBox = $('#apiError');
  button.disabled = true;
  button.textContent = 'Consultando…';
  errorBox.hidden = true;
  results.innerHTML = '<p class="api-placeholder">Conectando con el servicio externo…</p>';
  try {
    const response = await fetch('https://dummyjson.com/products?limit=3&select=title,price,category', {
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
    const jsonData = await response.json();
    console.log('Respuesta JSON de API externa:', jsonData);
    const externalProducts = jsonData.products || [];
    if (externalProducts.length === 0) throw new Error('La API no devolvió productos.');
    results.innerHTML = externalProducts.slice(0, 3).map((item, index) => `
      <div class="api-product">
        <span>${index + 1}. ${escapeHTML(item.title)}<br><small>${escapeHTML(item.category)}</small></span>
        <strong>US$ ${Number(item.price).toFixed(2)}</strong>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error al consultar la API:', error);
    results.innerHTML = '';
    errorBox.textContent = 'No se pudo obtener la información. Comprueba tu conexión e inténtalo nuevamente.';
    errorBox.hidden = false;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Consultar información <span aria-hidden="true">→</span>';
  }
}
$('#fetchProducts').addEventListener('click', fetchExternalProducts);

// Suscripción de correo guardada en Supabase.
$('#newsletterForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const emailInput = $('#email');
  const message = $('#newsletterMessage');
  const email = emailInput.value.trim().toLowerCase();
  const submitButton = event.currentTarget.querySelector('button');
  submitButton.disabled = true;
  message.textContent = 'Enviando…';

  try {
    if (!supabase) throw new Error('La conexión con la base de datos no está disponible.');
    const { error } = await supabase.from('newsletter_subscribers').insert({ email });
    if (error) {
      if (error.code === '23505') throw new Error('Este correo ya está suscrito.');
      throw error;
    }
    message.textContent = '¡Gracias! Tu correo quedó registrado.';
    event.currentTarget.reset();
    console.log('Nueva suscripción registrada.');
  } catch (error) {
    console.error('No se pudo registrar la suscripción:', error);
    message.textContent = error.message || 'No se pudo completar la suscripción. Inténtalo más tarde.';
  } finally {
    submitButton.disabled = false;
  }
});

// El prototipo no procesa pagos; evita simular una compra real.
$('#checkoutButton').addEventListener('click', () => {
  $('#checkoutMessage').textContent = cartItems.length
    ? 'Carrito de demostración: el pago en línea aún no está habilitado.'
    : 'Añade productos a tu bolsa para continuar.';
});

$('#currentYear').textContent = new Date().getFullYear();

async function initializeStore() {
  const connected = await connectSupabase();
  console.log('Estado de conexión a Supabase:', connected, '| productos locales disponibles:', fallbackProducts.length);
  await loadProducts();
  renderCart();
}
initializeStore();
