<!-- src/App.vue -->
<template>
  <div class="app-container" :class="currentTheme">
    <!-- BANNER DE PRESENTACIÓN AUDIOVISUAL -->
    <div class="theme-switcher-bar">
      <span class="theme-label">Presentación:</span>
      <div class="theme-toggle-group">
        <button
          type="button"
          class="btn-theme theme-silver"
          :class="{ active: currentTheme === 'theme-silver' }"
          @click="currentTheme = 'theme-silver'"
        >
          <span class="dot silver-dot"></span> Blanco &amp; Plata
        </button>
        <button
          type="button"
          class="btn-theme theme-gold"
          :class="{ active: currentTheme === 'theme-gold' }"
          @click="currentTheme = 'theme-gold'"
        >
          <span class="dot gold-dot"></span> Negro &amp; Dorado
        </button>
      </div>
    </div>

    <!-- PANTALLA 1: CATÁLOGO -->
    <main v-if="currentStep === 'catalog'" class="step-container">
      <header class="catalog-header">
        <div class="brand-badge">Sustentable &amp; Local</div>
        <h2 class="metallic-title">Reparación &amp; Calce Perfecto</h2>
        <p class="subtitle">Dale una segunda vida a tus prendas favoritas</p>
      </header>

      <!-- SECCIÓN ¿CÓMO FUNCIONA? -->
      <section class="visual-procedure">
        <h3 class="section-title">Tu servicio en 4 simples pasos</h3>
        <div class="procedure-grid">
          <article class="procedure-card">
            <div class="proc-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=400&q=80"
                alt="Marcar prenda"
                loading="lazy"
              />
              <span class="step-number">1</span>
            </div>
            <h4>1. Selecciona</h4>
            <p>Elige el servicio. Si es directo, marca el doblez en casa con un alfiler.</p>
          </article>

          <article class="procedure-card">
            <div class="proc-image-wrapper">
              <img
                :src="pickupImage"
                alt="Retiro a domicilio"
                loading="lazy"
                @error="handlePickupImageError"
              />
              <span class="step-number">2</span>
            </div>
            <h4>2. Retiramos</h4>
            <p>Retiramos y despachamos de 16:00 a 22:00 hrs, con recargo fijo de $2.500 CLP. También puedes dejarla en nuestro punto.</p>
          </article>

          <article class="procedure-card">
            <div class="proc-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=400&q=80"
                alt="Modista trabajando"
                loading="lazy"
              />
              <span class="step-number">3</span>
            </div>
            <h4>3. Taller</h4>
            <p>Modistas expertas procesan tu requerimiento con terminaciones de boutique.</p>
          </article>

          <article class="procedure-card">
            <div class="proc-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80"
                alt="Prenda devuelta"
                loading="lazy"
              />
              <span class="step-number">4</span>
            </div>
            <h4>4. Recibe</h4>
            <p>Te devolvemos tu prenda lista para usar en perfectas condiciones.</p>
          </article>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- BUSCADOR -->
      <div class="catalog-search">
        <label for="service-search">Buscar servicio</label>
        <div class="search-input-wrap">
          <span aria-hidden="true">⌕</span>
          <input
            id="service-search"
            v-model="searchQuery"
            type="search"
            placeholder="Ej: basta, cierre, costados..."
            autocomplete="off"
          />
        </div>
        <button
          v-if="searchQuery"
          type="button"
          class="btn-clear-search"
          @click="searchQuery = ''"
        >
          Limpiar
        </button>
      </div>

      <!-- PESTAÑAS DE CATEGORÍAS -->
      <div class="filter-bar-shell">
        <button
          type="button"
          class="filter-arrow filter-arrow-left"
          aria-label="Ver categorías anteriores"
          @click="scrollCategories(-240)"
        >
          ‹
        </button>
        <div ref="categoryBar" class="filter-bar" role="tablist" aria-label="Categorías de servicios">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="selectedCategory === cat"
            :class="{ active: selectedCategory === cat }"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
        <button
          type="button"
          class="filter-arrow filter-arrow-right"
          aria-label="Ver categorías siguientes"
          @click="scrollCategories(240)"
        >
          ›
        </button>
      </div>

      <!-- LISTA DE TARJETAS DE SERVICIO -->
      <article v-if="selectedCategory === 'Servicio Especial / Otros'" class="special-service-card">
        <span class="special-badge">Cotización personalizada</span>
        <h3>¿Tu arreglo no aparece en el catálogo?</h3>
        <p>Cuéntanos qué necesitas y enviaremos una cotización personalizada por WhatsApp.</p>

        <div class="special-form">
          <label for="garment-type">
            Tipo de prenda <span>(opcional)</span>
            <select id="garment-type" v-model="specialGarmentType">
              <option value="">Seleccionar tipo</option>
              <option value="Diaria">Diaria</option>
              <option value="Gala/Fiesta">Gala/Fiesta</option>
              <option value="Cuero/Delicada">Cuero/Delicada</option>
              <option value="Uniforme">Uniforme</option>
              <option value="Otro">Otro</option>
            </select>
          </label>

          <label for="special-description">
            Describe el arreglo que necesitas
            <textarea
              id="special-description"
              v-model="specialDescription"
              rows="5"
              maxlength="1000"
              placeholder="Indica la prenda, el ajuste, zonas que deseas modificar y cualquier detalle importante..."
            ></textarea>
          </label>

          <button
            type="button"
            class="btn-special-whatsapp"
            :disabled="!specialDescription.trim()"
            @click="sendSpecialWhatsApp"
          >
            Consultar por WhatsApp
          </button>
        </div>
      </article>

      <div v-else class="services-grid">
        <article
          v-for="service in filteredServices"
          :key="service.id"
          class="service-card"
        >
          <div class="service-meta">
            <span class="service-tag">{{ service.tag }}</span>
            <h4>{{ service.name }}</h4>
            <p v-if="service.description" class="service-desc">{{ service.description }}</p>
            <p class="price">Desde ${{ service.price.toLocaleString('es-CL') }}</p>
          </div>
          <button
            type="button"
            class="btn-add"
            :class="{ added: isAdded(service.id) }"
            @click="toggleCart(service)"
          >
            {{ isAdded(service.id) ? '✓ Añadido' : '+ Agregar' }}
          </button>
        </article>
        <div v-if="filteredServices.length === 0" class="empty-state">
          No encontramos servicios con esos criterios.
        </div>
      </div>

      <!-- GARANTÍA -->
      <section class="guarantee-section">
        <div class="guarantee-badge">🪡 Compromiso de Atelier</div>
        <h3>Garantía de Calce Perfecto</h3>
        <p>
          Nuestra prioridad es que tu ropa te quede impecable. Si el ajuste no queda exactamente como lo imaginaste en la primera entrega,
          <strong>lo reajustamos sin costo adicional</strong> dentro de los primeros 10 días.
        </p>
      </section>

      <!-- FAQ -->
      <section class="faq-section">
        <h3 class="section-title">Preguntas Frecuentes</h3>
        <div class="faq-container">
          <div
            v-for="(faq, index) in faqs"
            :key="faq.question"
            class="faq-item"
            :class="{ open: faq.isOpen }"
          >
            <button
              type="button"
              class="faq-question"
              :aria-expanded="faq.isOpen"
              @click="toggleFaq(index)"
            >
              <span>{{ faq.question }}</span>
              <span class="faq-arrow">{{ faq.isOpen ? '▲' : '▼' }}</span>
            </button>
            <div v-if="faq.isOpen" class="faq-answer">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- BARRA FLOTANTE DE CARRITO -->
      <div v-if="cartCount > 0" class="floating-cart-bar">
        <div class="cart-info">
          <span>{{ cartCount }} {{ cartCount === 1 ? 'servicio' : 'servicios' }}</span>
          <strong>Subtotal: ${{ cartTotal.toLocaleString('es-CL') }}</strong>
        </div>
        <button type="button" class="btn-continue" @click="currentStep = 'checkout'">
          Configurar Entrega ➔
        </button>
      </div>
    </main>

    <!-- PANTALLA 2: CHECKOUT -->
    <section v-else class="step-container checkout-view">
      <button type="button" class="btn-back" @click="currentStep = 'catalog'">
        ⬅ Volver al Catálogo
      </button>
      <h2>Resumen de tu Orden</h2>

      <div class="cart-summary">
        <div v-for="entry in cart" :key="entry.item.id" class="cart-item">
          <div>
            <span class="item-title">{{ entry.item.name }}</span>
            <span class="item-tag-sub">{{ entry.item.tag }}</span>
          </div>
          <div class="cart-item-actions">
            <button type="button" @click="decrementItem(entry.item.id)" aria-label="Restar unidad">−</button>
            <span>{{ entry.qty }}</span>
            <button type="button" @click="incrementItem(entry.item.id)" aria-label="Sumar unidad">+</button>
            <strong>${{ (entry.item.price * entry.qty).toLocaleString('es-CL') }}</strong>
          </div>
        </div>
        <div class="cart-total-row">
          <span>Subtotal:</span>
          <strong>${{ cartTotal.toLocaleString('es-CL') }}</strong>
        </div>
        <div class="cart-total-row">
          <span>Retiro/despacho:</span>
          <strong>${{ deliveryCharge.toLocaleString('es-CL') }}</strong>
        </div>
        <div class="cart-total-row">
          <span>Total estimado:</span>
          <strong>${{ orderTotal.toLocaleString('es-CL') }}</strong>
        </div>
      </div>

      <hr class="section-divider" />

      <div class="form-section">
        <h3>1. Método de Entrega</h3>
        <div class="options-grid">
          <button
            type="button"
            :class="{ active: deliveryMethod === 'domicilio' }"
            @click="deliveryMethod = 'domicilio'"
          >
            🛵 Retiro a Domicilio (+$2.500)
          </button>
          <button
            type="button"
            :class="{ active: deliveryMethod === 'tienda' }"
            @click="deliveryMethod = 'tienda'"
          >
            🏪 Dejar en Tienda
          </button>
        </div>
        <p class="delivery-note">
          El retiro y despacho a domicilio se coordina entre 16:00 y 22:00 hrs e incluye un recargo fijo de $2.500 CLP.
        </p>
      </div>

      <button
        type="button"
        class="btn-whatsapp"
        :disabled="cart.length === 0"
        @click="sendToWhatsApp"
      >
        💬 Enviar Pedido a WhatsApp y Coordinar
      </button>
    </section>

    <!-- ACCESO ADMIN -->
    <button
      type="button"
      class="btn-admin-trigger"
      title="Panel de Administración"
      @click="isAdminOpen = true"
    >
      ⚙️ Admin
    </button>

    <AdminModal
      :is-open="isAdminOpen"
      @close="isAdminOpen = false"
      @update-services="syncServicesFromStorage"
    />

    <!-- WHATSAPP FLOTANTE -->
    <div
      class="whatsapp-wrapper"
      :class="{ 'with-cart': cartCount > 0 && currentStep === 'catalog' }"
    >
      <span class="whatsapp-label">¿Necesitas ayuda? Escríbenos aquí</span>
      <a
        :href="supportWhatsAppUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-floating-circle"
        aria-label="Contacto Humano WhatsApp"
      >
        <svg class="ws-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#FFF"
            d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.424 2.517 1.209 3.507l-.795 2.903 2.973-.779A5.722 5.722 0 0 0 12.029 17.7c3.182 0 5.767-2.586 5.768-5.766-.001-3.182-2.587-5.762-5.766-5.762zm3.393 8.163c-.147.414-.744.757-1.029.802-.278.046-.57.068-.879-.033a5.07 5.07 0 0 1-2.423-1.417 5.61 5.61 0 0 1-1.31-2.1c-.139-.413-.016-.641.09-.763.102-.118.232-.278.349-.414.116-.135.155-.226.232-.376.078-.151.039-.283-.019-.396-.059-.114-.523-1.263-.717-1.728-.188-.453-.38-.391-.523-.399-.131-.006-.282-.008-.433-.008-.151 0-.396.057-.604.283-.207.227-.792.774-.792 1.888 0 1.113.811 2.188.924 2.34.113.151 1.562 2.385 3.791 3.344.53.227.944.364 1.267.466.533.17 1.018.146 1.4.089.426-.064 1.309-.536 1.493-1.053.184-.517.184-.961.129-1.053-.054-.093-.201-.147-.447-.269z"
          />
        </svg>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import AdminModal from './components/AdminModal.vue';
import pickupImage from './assets/pickup.svg?no-inline';
import { CATEGORIES, DEFAULT_SERVICES } from './data/services';
import type { ServiceItem } from './types/catalog';

interface CartEntry {
  item: ServiceItem;
  qty: number;
}

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

const STORAGE_KEY = 'app_prices';
const phoneNumber = import.meta.env.VITE_WHATSAPP_PHONE || '56973489845';
const deliveryFee = 2500;
const pickupImageFallback = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#f2eadf"/><stop offset="1" stop-color="#d9c8b3"/></linearGradient><linearGradient id="bag"><stop stop-color="#c5ad91"/><stop offset=".5" stop-color="#e0ceb7"/><stop offset="1" stop-color="#b99f82"/></linearGradient></defs><rect width="400" height="240" fill="url(#bg)"/><path d="M0 177c86-16 196-12 400 4v59H0z" fill="#d5c4af"/><path d="M132 91c14-35 33-49 57-49s43 14 57 49" fill="none" stroke="#8a725b" stroke-width="7" stroke-linecap="round"/><path d="M117 84h144l-10 112H127z" fill="url(#bag)"/><path d="M145 87c8-20 21-31 38-31s30 11 38 31" fill="none" stroke="#e8dccb" stroke-width="5"/><path d="M147 87c-8 16-11 27-9 37 2 10 10 11 18 2l18-21 27 43c7 11 17 10 19-1 2-9-5-26-17-44l-9-15z" fill="#eee7dc"/></svg>'
)}`;

const handlePickupImageError = (event: Event) => {
  const image = event.currentTarget;
  if (!(image instanceof HTMLImageElement)) return;
  image.onerror = null;
  image.src = pickupImageFallback;
};

const savedTheme = localStorage.getItem('app_theme');
const currentTheme = ref<'theme-silver' | 'theme-gold'>(
  savedTheme === 'theme-gold' ? 'theme-gold' : 'theme-silver'
);
watch(currentTheme, theme => localStorage.setItem('app_theme', theme));
const currentStep = ref<'catalog' | 'checkout'>('catalog');
const isAdminOpen = ref(false);

const categories = CATEGORIES;

const selectedCategory = ref('Todos');
const searchQuery = ref('');
const categoryBar = ref<HTMLDivElement | null>(null);
const specialGarmentType = ref('');
const specialDescription = ref('');

const scrollCategories = (distance: number) => {
  categoryBar.value?.scrollBy({ left: distance, behavior: 'smooth' });
};

const services = ref<ServiceItem[]>([]);

const syncServicesFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        services.value = parsed;
        return;
      }
    } catch {
      // Fallback a catálogo por defecto si el JSON está corrupto
    }
  }
  services.value = DEFAULT_SERVICES;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SERVICES));
};

onMounted(syncServicesFromStorage);

const faqs = ref<FaqItem[]>([
  {
    question: '¿Cómo marco mi prenda si elijo Envío Directo?',
    answer: 'Ponte la prenda en casa, mide el largo deseado frente a un espejo y fija el doblez con un alfiler de gancho o de cabeza.',
    isOpen: false
  },
  {
    question: '¿Qué pasa si no sé qué servicio técnico necesito?',
    answer: 'Escríbenos por WhatsApp con fotos de tu prenda y te orientamos con el presupuesto antes de agendar.',
    isOpen: false
  },
  {
    question: '¿Cómo funciona el retiro y la entrega a domicilio?',
    answer: 'Coordinamos el retiro y despacho a domicilio entre 16:00 y 22:00 hrs, con un recargo fijo de $2.500 CLP. Retiramos en puerta o conserjería y devolvemos tu prenda terminada.',
    isOpen: false
  },
  {
    question: '¿Mis prendas están seguras en el proceso?',
    answer: 'Sí, cada prenda se registra al ingresar y cuenta con nuestra Garantía de Calce Perfecto por 10 días.',
    isOpen: false
  }
]);

const cart = ref<CartEntry[]>([]);

const filteredServices = computed(() => {
  const normalizedQuery = searchQuery.value.trim().toLocaleLowerCase('es');
  if (selectedCategory.value === 'Servicio Especial / Otros') return [];
  return services.value.filter(service => {
    const matchesCategory =
      selectedCategory.value === 'Todos' || service.category === selectedCategory.value;
    const searchableText =
      `${service.name} ${service.category} ${service.tag} ${service.description ?? ''}`.toLocaleLowerCase('es');
    const matchesSearch = !normalizedQuery || searchableText.includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
});

const cartCount = computed(() => cart.value.reduce((sum, e) => sum + e.qty, 0));
const cartTotal = computed(() => cart.value.reduce((sum, e) => sum + e.item.price * e.qty, 0));
const deliveryCharge = computed(() => deliveryMethod.value === 'domicilio' ? deliveryFee : 0);
const orderTotal = computed(() => cartTotal.value + deliveryCharge.value);
const isAdded = (id: string) => cart.value.some(e => e.item.id === id);

const toggleCart = (service: ServiceItem) => {
  const idx = cart.value.findIndex(e => e.item.id === service.id);
  if (idx > -1) {
    cart.value.splice(idx, 1);
  } else {
    cart.value.push({ item: service, qty: 1 });
  }
};

const incrementItem = (id: string) => {
  const entry = cart.value.find(e => e.item.id === id);
  if (entry) entry.qty += 1;
};

const decrementItem = (id: string) => {
  const idx = cart.value.findIndex(e => e.item.id === id);
  if (idx === -1) return;
  if (cart.value[idx].qty > 1) {
    cart.value[idx].qty -= 1;
  } else {
    cart.value.splice(idx, 1);
  }
};

const toggleFaq = (index: number) => {
  const item = faqs.value[index];
  if (item) item.isOpen = !item.isOpen;
};

const deliveryMethod = ref<'domicilio' | 'tienda'>('domicilio');

const supportWhatsAppUrl = computed(() => {
  const text = 'Hola! Me gustaría recibir ayuda para coordinar la reparación de mis prendas.';
  return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(text)}`;
});

const sendToWhatsApp = () => {
  if (cart.value.length === 0) return;

  const lines = cart.value.map(
    e => `- ${e.qty}x ${e.item.name} (${e.item.tag}) -> $${(e.item.price * e.qty).toLocaleString('es-CL')}`
  );
  const entrega = deliveryMethod.value === 'domicilio'
    ? 'Retiro y despacho a domicilio (16:00 a 22:00 hrs)'
    : 'Dejar en tienda';

  const message = [
    '¡Hola! Vengo de la plataforma y quiero coordinar un servicio:',
    '',
    '*SERVICIOS SELECCIONADOS:*',
    ...lines,
    '',
    `*LOGÍSTICA:* ${entrega}`,
    `*Subtotal:* $${cartTotal.value.toLocaleString('es-CL')}`,
    `*Retiro/despacho:* $${deliveryCharge.value.toLocaleString('es-CL')}`,
    `*Total estimado:* $${orderTotal.value.toLocaleString('es-CL')}`
  ].join('\n');

  window.open(
    `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
};

const sendSpecialWhatsApp = () => {
  const description = specialDescription.value.trim();
  if (!description) return;

  const garmentType = specialGarmentType.value || 'No especificado';
  const message = [
    '¡Hola! Quiero consultar por un servicio especial:',
    '',
    `*Tipo de prenda:* ${garmentType}`,
    `*Arreglo solicitado:* ${description}`,
    '',
    'Podré enviar fotos por este chat para ayudarte a evaluar el trabajo y cotizarlo.'
  ].join('\n');

  window.open(
    `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
};

interface OrderPayload {
  source: 'atelier-catalogo';
  createdAt: string;
  deliveryMethod: 'domicilio' | 'tienda';
  deliveryCharge: number;
  items: Array<{
    id: string;
    name: string;
    category: string;
    tag: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
  }>;
  total: number;
}

declare global {
  interface Window {
    buildOrderPayload: () => OrderPayload;
  }
}

const buildOrderPayload = (): OrderPayload => ({
  source: 'atelier-catalogo',
  createdAt: new Date().toISOString(),
  deliveryMethod: deliveryMethod.value,
  deliveryCharge: deliveryCharge.value,
  items: cart.value.map(entry => ({
    id: entry.item.id,
    name: entry.item.name,
    category: entry.item.category,
    tag: entry.item.tag,
    unitPrice: entry.item.price,
    quantity: entry.qty,
    subtotal: entry.item.price * entry.qty
  })),
  total: orderTotal.value
});

window.buildOrderPayload = buildOrderPayload;
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  padding: 24px 16px 96px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.theme-switcher-bar {
  max-width: 960px;
  margin: 0 auto 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.theme-toggle-group {
  display: flex;
  gap: 8px;
}

.btn-theme {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #0f172a;
  cursor: pointer;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.silver-dot { background: #94a3b8; }
.gold-dot { background: #d4af37; }

.step-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 28px;
  border-radius: 20px;
}

/* Tema Plata */
.app-container.theme-silver { background: #f1f5f9; color: #1e293b; }
.theme-silver .step-container { background: #fff; border: 1px solid #cbd5e1; }
.theme-silver .btn-add { border: 1px solid #94a3b8; color: #334155; background: #f8fafc; }
.theme-silver .btn-add.added { background: #16a34a; color: #fff; border-color: #16a34a; }

/* Tema Dorado */
.app-container.theme-gold { background: #0f1115; color: #f8fafc; }
.theme-gold .step-container { background: #171a21; border: 1px solid #332b16; }
.theme-gold .service-card { background: #1f242d; border: 1px solid #3f351a; }
.theme-gold .btn-add { border: 1px solid #d4af37; color: #f3d27a; background: transparent; }
.theme-gold .btn-add.added { background: #15803d; color: #fff; border-color: #15803d; }

.procedure-grid,
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.proc-image-wrapper { position: relative; border-radius: 12px; overflow: hidden; }
.proc-image-wrapper img { width: 100%; height: 140px; object-fit: cover; display: block; }
.step-number {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #0f172a;
  color: #fff;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.85rem;
}

.filter-bar-shell {
  position: relative;
  display: block;
  width: 100%;
  margin: 20px 0;
  padding: 0 44px;
  overflow: visible;
  z-index: 1;
}
.filter-bar {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  width: 100%;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 4px 2px 10px;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: #94a3b8 #e2e8f0;
}
.filter-bar::-webkit-scrollbar { height: 8px; }
.filter-bar::-webkit-scrollbar-track { background: #e2e8f0; border-radius: 999px; }
.filter-bar::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 999px; }
.filter-bar button {
  flex: 0 0 auto;
  white-space: nowrap;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  cursor: pointer;
}
.filter-bar button.active { background: #0f172a; color: #fff; border-color: #0f172a; }
.filter-arrow {
  position: absolute;
  top: 50%;
  z-index: 20;
  display: grid;
  place-items: center;
  flex: 0 0 34px;
  width: 34px;
  height: 34px;
  padding: 0;
  transform: translateY(-65%);
  border: 1px solid #cbd5e1;
  border-radius: 50%;
  background: #fff;
  color: #334155;
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}
.filter-arrow-left { left: 2px; }
.filter-arrow-right { right: 2px; }

.catalog-search {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  margin: 12px 0 20px;
}
.catalog-search label { font-weight: 700; }
.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 0 12px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #fff;
  color: #475569;
}
.search-input-wrap input {
  width: 100%;
  min-width: 0;
  height: 42px;
  border: 0;
  outline: 0;
  background: transparent;
  color: #0f172a;
  font: inherit;
}
.btn-clear-search {
  height: 42px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #f8fafc;
  color: #334155;
  cursor: pointer;
}
.theme-gold .search-input-wrap,
.theme-gold .btn-clear-search { background: #111318; border-color: #4b4226; color: #f8fafc; }
.theme-gold .search-input-wrap input { color: #f8fafc; }
.theme-gold .filter-arrow { background: #171a21; border-color: #4b4226; color: #f3d27a; }
.theme-gold .filter-bar { scrollbar-color: #d4af37 #332b16; }
.theme-gold .filter-bar::-webkit-scrollbar-track { background: #332b16; }
.theme-gold .filter-bar::-webkit-scrollbar-thumb { background: #d4af37; }
.theme-gold .filter-bar button { background: #1f242d; border-color: #4b4226; color: #f8fafc; }
.theme-gold .filter-bar button.active { background: #d4af37; border-color: #d4af37; color: #171a21; }

.service-card { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; padding: 16px; border-radius: 14px; border: 1px solid #e2e8f0; }

.service-meta { min-width: 0; }
.service-tag { display: inline-block; margin-bottom: 6px; color: #64748b; font-size: 0.78rem; }
.service-card h4 { margin: 0 0 6px; }
.service-desc { margin: 0 0 8px; color: #64748b; }
.price { margin: 0; font-weight: 800; }
.empty-state { grid-column: 1 / -1; padding: 24px; text-align: center; color: #64748b; }

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: 0;
  color: inherit;
  padding: 14px 0;
  text-align: left;
  cursor: pointer;
}

.floating-cart-bar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: min(92vw, 680px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-radius: 16px;
  background: #0f172a;
  color: #fff;
  z-index: 40;
}

.btn-admin-trigger {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 50;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #0f172a;
  cursor: pointer;
}

.whatsapp-wrapper { position: fixed; right: 20px; bottom: 20px; z-index: 45; display: flex; align-items: center; gap: 8px; }
.whatsapp-wrapper.with-cart { bottom: 92px; }
.whatsapp-floating-circle { width: 54px; height: 54px; border-radius: 50%; background: #22c55e; display: grid; place-items: center; }
.ws-icon { width: 28px; height: 28px; }

.btn-whatsapp,
.btn-continue,
.btn-back {
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
.btn-whatsapp { width: 100%; margin-top: 20px; background: #16a34a; color: #fff; }
.btn-back { margin-bottom: 16px; background: #e2e8f0; color: #334155; }
.cart-summary { display: grid; gap: 8px; }
.cart-item,
.cart-total-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.cart-item { padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
.item-title,
.item-tag-sub { display: block; }
.item-tag-sub { color: #64748b; font-size: 0.78rem; }
.cart-item-actions { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.cart-item-actions button { width: 36px; height: 36px; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; }
.cart-total-row { margin-top: 12px; font-size: 1.1rem; }
.options-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.options-grid.vertical { grid-template-columns: 1fr; }
.options-grid button { min-height: 48px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; cursor: pointer; }
.options-grid button.active { border-color: #16a34a; background: #dcfce7; color: #166534; }
.guarantee-section,
.faq-section,
.visual-procedure { margin-top: 28px; }
.procedure-card { border: 1px solid #e2e8f0; border-radius: 14px; padding-bottom: 12px; overflow: hidden; }
.procedure-card h4,
.procedure-card p { margin-inline: 12px; }
.faq-item { border-bottom: 1px solid #e2e8f0; }
.faq-answer p { margin: 0 0 14px; }
.special-service-card {
  display: grid;
  gap: 12px;
  max-width: 760px;
  margin: 0 auto;
  padding: 22px;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  background: linear-gradient(135deg, #f8fafc, #fff);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
}
.special-badge {
  width: fit-content;
  padding: 6px 10px;
  border-radius: 999px;
  background: #0f172a;
  color: #fff;
  font-size: 0.78rem;
  font-weight: 800;
}
.special-service-card h3 { margin: 2px 0 0; }
.special-service-card > p { margin: 0; color: #64748b; }
.special-form { display: grid; gap: 14px; }
.special-form label { display: grid; gap: 7px; font-weight: 700; }
.special-form label span { color: #64748b; font-weight: 400; }
.special-form select,
.special-form textarea {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #fff;
  color: #0f172a;
  font: inherit;
}
.special-form select { height: 44px; padding: 0 10px; }
.special-form textarea { resize: vertical; min-height: 120px; padding: 10px; }
.btn-special-whatsapp {
  min-height: 46px;
  border: 0;
  border-radius: 10px;
  background: #16a34a;
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}
.btn-special-whatsapp:disabled { opacity: 0.55; cursor: not-allowed; }
.theme-gold .special-service-card {
  border-color: #4b4226;
  background: linear-gradient(135deg, #1f242d, #171a21);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
}
.theme-gold .special-badge { background: #d4af37; color: #171a21; }
.theme-gold .special-service-card > p { color: #cbd5e1; }
.theme-gold .special-form select,
.theme-gold .special-form textarea { background: #111318; border-color: #4b4226; color: #f8fafc; }

@media (max-width: 640px) {
  .app-container { padding: 12px 10px 112px; }
  .theme-switcher-bar { align-items: flex-start; }
  .theme-toggle-group { width: 100%; display: grid; grid-template-columns: 1fr 1fr; }
  .btn-theme { justify-content: center; padding-inline: 8px; font-size: 0.82rem; }
  .step-container { padding: 18px 14px; border-radius: 14px; }
  .catalog-header { text-align: center; }
  .brand-badge { display: inline-block; }
  .procedure-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
  .proc-image-wrapper img { height: 110px; }
  .procedure-card h4,
  .procedure-card p { margin-inline: 8px; }
  .procedure-card p { font-size: 0.82rem; }
  .catalog-search { grid-template-columns: 1fr auto; }
  .catalog-search label { grid-column: 1 / -1; }
  .filter-bar-shell { margin: 16px 0; padding: 0 40px; }
  .filter-arrow { width: 32px; height: 32px; flex-basis: 32px; }
  .filter-arrow-left { left: 0; }
  .filter-arrow-right { right: 0; }
  .filter-bar { padding-bottom: 10px; }
  .filter-bar button { flex: 0 0 auto; }
  .services-grid { grid-template-columns: 1fr; }
  .service-card { align-items: center; }
  .btn-add { flex: 0 0 auto; min-height: 44px; }
  .options-grid { grid-template-columns: 1fr; }
  .cart-item { align-items: flex-start; }
  .cart-item-actions { flex-wrap: wrap; justify-content: flex-end; }
  .floating-cart-bar { bottom: 10px; width: calc(100vw - 20px); padding: 10px 12px; }
  .btn-continue { min-height: 44px; padding: 8px 10px; }
  .whatsapp-wrapper { right: 12px; bottom: 12px; }
  .whatsapp-wrapper.with-cart { bottom: 82px; }
  .whatsapp-label { display: none; }
  .btn-admin-trigger { top: 10px; right: 10px; }
}

@media (max-width: 420px) {
  .procedure-grid { grid-template-columns: 1fr; }
  .theme-label { width: 100%; }
  .cart-item-actions strong { width: 100%; text-align: right; }
}
</style>
