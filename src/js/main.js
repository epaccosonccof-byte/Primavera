import { SUPABASE_URL, SUPABASE_ANON_KEY } from './supabase-config.js';

// ========================================
// 1. ELEMENTOS DEL DOCUMENTO
// ========================================

const $ = (selector) => document.querySelector(selector);

const productGrid = $('#productGrid');
const cartCounter = $('#cartCount');
const toast = $('#toast');

// ========================================
// 2. PRODUCTOS DE RESPALDO
// Se muestran si Supabase no está disponible.
// ========================================

const fallbackProducts = [
  {
    id: 'camisa-lino-niebla',
    name: 'Camisa Lino Niebla',
    category: 'Camisas',
    color: 'Natural',
    price: 189,
    image_url: 'assets/images/Image (Camisa Lino Niebla).webp',
    badge: 'NUEVO',
    description: 'Camisa de silueta relajada en tono natural.'
  },
  {
    id: 'pantalon-aura',
    name: 'Pantalón Aura',
    category: 'Pantalones',
    color: 'Piedra',
    price: 229,
    image_url: 'assets/images/Button - Ver Pantalón Aura.webp',
    badge: '',
    description: 'Pantalón cómodo de líneas atemporales.'
  },
  {
    id: 'polo-esencial',
    name: 'Polo Esencial',
    category: 'Polos',
    color: 'Hueso',
    price: 119,
    image_url: 'assets/images/Image (Polo Esencial).webp',
    badge: 'ORGÁNICO',
    description: 'Polo esencial para todos los días.'
  },
  {
    id: 'chaqueta-calma',
    name: 'Chaqueta Calma',
    category: 'Chaquetas',
    color: 'Oliva',
    price: 329,
    image_url: 'assets/images/Image (Chaqueta Calma).webp',
    badge: '',
    description: 'Chaqueta ligera de textura natural.'
  }
];

// ========================================
// 3. FUNCIONES AUXILIARES
// ========================================

const formatPrice = (amount) =>
  `S/ ${Number(amount).toFixed(2)}`;

const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

// ========================================
// 4. VARIABLES GLOBALES
// ========================================

let supabase = null;
let products = [];
let cartItems = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem('primavera-cart') || '[]'
  );

  cartItems = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {
  console.warn('No se pudo recuperar el carrito:', error);
  cartItems = [];
}

let toastTimeout;

// ========================================
// 5. VARIABLES Y TIPOS DE DATOS
// ========================================

const storeName = 'PRIMAVERA';
const taxRate = 0.18;

let isStoreConnected = false;
let featuredProductCount = 4;

const currency = 'PEN';

const hasFreeShipping = (subtotal) => subtotal >= 299;

console.log('Proyecto:', storeName);
console.log('Moneda:', currency, '| IVA referencial:', taxRate);
console.log('Productos destacados:', featuredProductCount);
console.log('Envío gratis desde S/ 299:', hasFreeShipping(299));
console.log('Operación básica: 189 + 229 =', 189 + 229);

// ========================================
// 6. NOTIFICACIONES
// ========================================

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  window.clearTimeout(toastTimeout);

  toastTimeout = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

// ========================================
// 7. CONEXIÓN CON SUPABASE
// ========================================

async function connectSupabase() {
  try {
    const { createClient } = await import(
      'https://esm.sh/@supabase/supabase-js@2'
    );

    supabase = createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );

    isStoreConnected = true;

    console.log('Supabase inicializado correctamente.');

    return true;

  } catch (error) {
    isStoreConnected = false;
    supabase = null;

    console.error(
      'No se pudo inicializar Supabase:',
      error
    );

    const status = $('#productStatus');

    if (status) {
      status.textContent = 'Colección de demostración';
    }

    return false;
  }
}

// ========================================
// 8. CARGAR PRODUCTOS
// ========================================

async function loadProducts() {
  if (!productGrid) {
    console.error(
      'No se encontró el contenedor #productGrid en index.html.'
    );
    return;
  }

  productGrid.innerHTML =
    '<p class="loading-message">Cargando colección…</p>';

  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('products')
        .select(`
          id,
          slug,
          name,
          description,
          category,
          color,
          price,
          image_url,
          badge
        `)
        .eq('active', true)
        .order('display_order', {
          ascending: true
        });

      if (error) {
        throw error;
      }

      if (Array.isArray(data) && data.length > 0) {
        products = data;

        const status = $('#productStatus');

        if (status) {
          status.textContent = 'Productos desde Supabase';
        }

        console.log(
          'Productos cargados desde Supabase:',
          data
        );

      } else {
        products = fallbackProducts;

        const status = $('#productStatus');

        if (status) {
          status.textContent = 'Colección de demostración';
        }

        console.warn(
          'No hay productos activos. Se mostrarán los productos locales.'
        );
      }

    } else {
      products = fallbackProducts;

      const status = $('#productStatus');

      if (status) {
        status.textContent = 'Colección de demostración';
      }
    }

  } catch (error) {
    console.error(
      'Error al cargar productos desde Supabase:',
      error
    );

    products = fallbackProducts;

    const status = $('#productStatus');

    if (status) {
      status.textContent = 'Colección de demostración';
    }

  } finally {
    featuredProductCount = products.length;

    renderProducts(products);
    renderCart();
  }
}

// ========================================
// 9. IMÁGENES RESPONSIVE
// ========================================

function responsiveSrcSet(imageUrl) {
  return '';
}

// ========================================
// 10. MOSTRAR PRODUCTOS
// ========================================

function renderProducts(items) {
  if (!productGrid) return;

  if (!items.length) {
    productGrid.innerHTML = '';

    const emptyProducts = $('#emptyProducts');

    if (emptyProducts) {
      emptyProducts.hidden = false;
    }

    return;
  }

  const emptyProducts = $('#emptyProducts');

  if (emptyProducts) {
    emptyProducts.hidden = true;
  }

  productGrid.innerHTML = items.map((product) => `
    <article class="product-card">

      <div class="product-image">

        <img
          src="${escapeHTML(product.image_url)}"
          alt="${escapeHTML(product.name)}"
          width="700"
          height="900"
          loading="lazy"
        >

        ${
          product.badge
            ? `<span class="tag">${escapeHTML(product.badge)}</span>`
            : ''
        }

        <button
          class="add-cart"
          type="button"
          data-product-id="${escapeHTML(product.id)}"
          aria-label="Añadir ${escapeHTML(product.name)} al carrito"
        >
          +
        </button>

      </div>

      <div class="product-info">

        <div>
          <h3>${escapeHTML(product.name)}</h3>

          <p>
            ${escapeHTML(
              product.color ||
              product.category ||
              'Colección Primavera'
            )}
          </p>
        </div>

        <strong>${formatPrice(product.price)}</strong>

      </div>

    </article>
  `).join('');
}

// ========================================
// 11. GUARDAR CARRITO
// ========================================

function saveCart() {
  try {
    localStorage.setItem(
      'primavera-cart',
      JSON.stringify(cartItems)
    );
  } catch (error) {
    console.error('No se pudo guardar el carrito:', error);
  }
}

// ========================================
// 12. AGREGAR PRODUCTOS AL CARRITO
// ========================================

function addToCart(productId) {
  const product = products.find(
    (item) => String(item.id) === String(productId)
  );

  if (!product) return;

  const existing = cartItems.find(
    (item) => String(item.id) === String(product.id)
  );

  if (existing) {
    existing.quantity += 1;

  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  showToast(`${product.name} se añadió a tu bolsa.`);
}

// ========================================
// 13. ELIMINAR PRODUCTOS DEL CARRITO
// ========================================

function removeFromCart(productId) {
  cartItems = cartItems.filter(
    (item) => String(item.id) !== String(productId)
  );

  saveCart();
  renderCart();
}

// ========================================
// 14. MOSTRAR CARRITO
// ========================================

function renderCart() {
  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartCounter) {
    cartCounter.textContent = totalQuantity;
  }

  const cartTotal = $('#cartTotal');

  if (cartTotal) {
    cartTotal.textContent = formatPrice(subtotal);
  }

  const cartContainer = $('#cartItems');

  if (cartContainer) {
    cartContainer.innerHTML = cartItems.length
      ? cartItems.map((item) => `
          <div class="cart-line">

            <img
              src="${escapeHTML(item.image_url)}"
              alt=""
            >

            <div>
              <h3>${escapeHTML(item.name)}</h3>

              <p>
                ${item.quantity} × ${formatPrice(item.price)}
              </p>

              <button
                type="button"
                data-remove-id="${escapeHTML(item.id)}"
              >
                Eliminar
              </button>
            </div>

            <strong>
              ${formatPrice(item.price * item.quantity)}
            </strong>

          </div>
        `).join('')
      : '<p class="cart-empty">Tu bolsa está vacía.</p>';
  }

  const checkoutMessage = $('#checkoutMessage');

  if (checkoutMessage) {
    checkoutMessage.textContent =
      subtotal > 0 && hasFreeShipping(subtotal)
        ? '¡Tu pedido alcanza el envío gratuito en Lima!'
        : '';
  }

  console.log('Carrito actualizado:', {
    totalQuantity,
    subtotal,
    hasFreeShipping: hasFreeShipping(subtotal)
  });
}

// ========================================
// 15. ABRIR CARRITO
// ========================================

function openCart() {
  const cartDrawer = $('#cartDrawer');
  const backdrop = $('#drawerBackdrop');

  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');

  backdrop.hidden = false;

  document.body.classList.add('drawer-open');

  $('#closeCart')?.focus();
}

// ========================================
// 16. CERRAR CARRITO
// ========================================

function closeCart() {
  const cartDrawer = $('#cartDrawer');
  const backdrop = $('#drawerBackdrop');

  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');

  backdrop.hidden = true;

  document.body.classList.remove('drawer-open');

  $('#cartToggle')?.focus();
}

// ========================================
// 17. MENÚ MÓVIL
// ========================================

const menuToggle = $('.menu-toggle');
const mainNav = $('#mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');

      menuToggle.setAttribute(
        'aria-expanded',
        'false'
      );
    });
  });
}

// ========================================
// 18. EVENTOS DEL CARRITO
// ========================================

if (productGrid) {
  productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-product-id]');

    if (button) {
      addToCart(button.dataset.productId);
    }
  });
}

const cartItemsContainer = $('#cartItems');

if (cartItemsContainer) {
  cartItemsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-id]');

    if (button) {
      removeFromCart(button.dataset.removeId);
    }
  });
}

$('#cartToggle')?.addEventListener('click', openCart);
$('#closeCart')?.addEventListener('click', closeCart);
$('#drawerBackdrop')?.addEventListener('click', closeCart);

// ========================================
// 19. EVENTO DE TECLADO
// ========================================

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeCart();

    const searchPanel = $('#searchPanel');

    if (searchPanel) {
      searchPanel.hidden = true;
    }
  }
});

// ========================================
// 20. BÚSQUEDA DE PRODUCTOS
// ========================================

$('#searchToggle')?.addEventListener('click', () => {
  const searchPanel = $('#searchPanel');

  if (!searchPanel) return;

  searchPanel.hidden = !searchPanel.hidden;

  if (!searchPanel.hidden) {
    $('#productSearch')?.focus();
  }
});

$('#closeSearch')?.addEventListener('click', () => {
  const searchPanel = $('#searchPanel');

  if (searchPanel) {
    searchPanel.hidden = true;
  }
});

$('#productSearch')?.addEventListener('input', (event) => {
  const query = event.target.value
    .trim()
    .toLocaleLowerCase('es');

  const filtered = products.filter((product) =>
    `${product.name} ${product.category || ''} ${product.color || ''}`
      .toLocaleLowerCase('es')
      .includes(query)
  );

  renderProducts(filtered);
});

// ========================================
// 21. CONSULTA A API EXTERNA
// ========================================

async function fetchExternalProducts() {
  const button = $('#fetchProducts');
  const results = $('#apiResults');
  const errorBox = $('#apiError');

  if (!button || !results || !errorBox) return;

  button.disabled = true;
  button.textContent = 'Consultando…';

  errorBox.hidden = true;

  results.innerHTML =
    '<p class="api-placeholder">Conectando con el servicio externo…</p>';

  try {
    const response = await fetch(
      'https://dummyjson.com/products?limit=3&select=title,price,category',
      {
        headers: {
          Accept: 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const jsonData = await response.json();

    console.log('Respuesta JSON de API externa:', jsonData);

    const externalProducts = jsonData.products || [];

    if (externalProducts.length === 0) {
      throw new Error('La API no devolvió productos.');
    }

    results.innerHTML = externalProducts
      .slice(0, 3)
      .map((item, index) => `
        <div class="api-product">

          <span>
            ${index + 1}. ${escapeHTML(item.title)}

            <br>

            <small>${escapeHTML(item.category)}</small>
          </span>

          <strong>
            US$ ${Number(item.price).toFixed(2)}
          </strong>

        </div>
      `).join('');

  } catch (error) {
    console.error('Error al consultar la API:', error);

    results.innerHTML = '';

    errorBox.textContent =
      'No se pudo obtener la información. Comprueba tu conexión e inténtalo nuevamente.';

    errorBox.hidden = false;

  } finally {
    button.disabled = false;

    button.innerHTML =
      'Consultar información <span aria-hidden="true">→</span>';
  }
}

$('#fetchProducts')?.addEventListener(
  'click',
  fetchExternalProducts
);

// ========================================
// 22. SUSCRIPCIÓN AL NEWSLETTER
// ========================================

$('#newsletterForm')?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const emailInput = $('#email');
  const message = $('#newsletterMessage');

  if (!emailInput || !message) return;

  const email = emailInput.value.trim().toLowerCase();

  const form = event.currentTarget;
  const submitButton = form.querySelector('button');

  submitButton.disabled = true;
  message.textContent = 'Enviando…';

  try {
    if (!supabase) {
      throw new Error(
        'La conexión con la base de datos no está disponible.'
      );
    }

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email });

    if (error) {
      if (error.code === '23505') {
        throw new Error('Este correo ya está suscrito.');
      }

      throw error;
    }

    message.textContent =
      '¡Gracias! Tu correo quedó registrado.';

    form.reset();

    console.log('Nueva suscripción registrada.');

  } catch (error) {
    console.error(
      'No se pudo registrar la suscripción:',
      error
    );

    message.textContent =
      error.message ||
      'No se pudo completar la suscripción. Inténtalo más tarde.';

  } finally {
    submitButton.disabled = false;
  }
});

// ========================================
// 23. BOTÓN DE FINALIZAR COMPRA
// ========================================

$('#checkoutButton')?.addEventListener('click', () => {
  const checkoutMessage = $('#checkoutMessage');

  if (!checkoutMessage) return;

  checkoutMessage.textContent = cartItems.length
    ? 'Carrito de demostración: el pago en línea aún no está habilitado.'
    : 'Añade productos a tu bolsa para continuar.';
});

// ========================================
// 24. AÑO ACTUAL DEL FOOTER
// ========================================

const currentYear = $('#currentYear');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ========================================
// 25. INICIALIZAR TIENDA
// ========================================

async function initializeStore() {
  console.log('Inicializando tienda Primavera...');

  const connected = await connectSupabase();

  console.log(
    'Estado de conexión a Supabase:',
    connected,
    '| Productos locales disponibles:',
    fallbackProducts.length
  );

  await loadProducts();

  renderCart();

  console.log('Tienda Primavera inicializada.');
}

initializeStore();