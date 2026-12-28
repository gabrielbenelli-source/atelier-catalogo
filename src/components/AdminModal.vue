<template>
  <div v-if="isOpen" class="modal-backdrop" @click.self="emit('close')">
    <div class="modal-card" role="dialog" aria-modal="true" aria-label="Administración de precios">
      <div class="modal-header">
        <h3>Panel de Administración</h3>
        <button type="button" @click="emit('close')">✕</button>
      </div>
      <p class="modal-hint">
        Edita o restaura el catálogo guardado en <code>localStorage</code> (<code>app_prices</code>).
      </p>
      <form class="create-form" @submit.prevent="createService">
        <h4>Crear servicio</h4>
        <label>
          Nombre
          <input v-model="newService.name" required maxlength="120" />
        </label>
        <label>
          Categoría
          <select v-model="newService.category" required>
            <option v-for="category in CATEGORIES.filter(item => item !== 'Todos' && item !== 'Servicio Especial / Otros')" :key="category">
              {{ category }}
            </option>
          </select>
        </label>
        <label>
          Etiqueta
          <input v-model="newService.tag" required maxlength="80" />
        </label>
        <label>
          Precio
          <input v-model.number="newService.price" type="number" min="0" step="100" required />
        </label>
        <button type="submit" class="btn-save">Agregar servicio</button>
      </form>

      <div class="service-admin-list">
        <h4>Servicios ({{ services.length }})</h4>
        <div v-for="service in services" :key="service.id" class="service-admin-row">
          <div class="service-admin-info">
            <strong>{{ service.name }}</strong>
            <span>{{ service.category }}</span>
          </div>
          <label class="price-editor">
            Precio
            <input
              :value="service.price"
              type="number"
              min="0"
              step="100"
              @change="updatePrice(service.id, $event)"
            />
          </label>
          <button type="button" class="btn-delete" @click="deleteService(service.id)">
            Eliminar
          </button>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-reset" @click="resetCatalog">Restaurar catálogo base</button>
        <button type="button" @click="emit('close')">Cerrar</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { CATEGORIES, DEFAULT_SERVICES } from '../data/services';
import type { ServiceItem } from '../types/catalog';

const STORAGE_KEY = 'app_prices';

const props = defineProps<{ isOpen: boolean }>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'update-services'): void;
}>();

const services = ref<ServiceItem[]>([]);
const newService = reactive({
  name: '',
  category: CATEGORIES.find(category => category !== 'Todos' && category !== 'Servicio Especial / Otros') ?? 'Camisas & Blusas',
  tag: '',
  price: 0
});

const loadServices = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    services.value = DEFAULT_SERVICES.map(service => ({ ...service }));
    return;
  }
  try {
    const parsed: unknown = JSON.parse(stored);
    services.value = Array.isArray(parsed) ? (parsed as ServiceItem[]) : DEFAULT_SERVICES.map(service => ({ ...service }));
  } catch {
    services.value = DEFAULT_SERVICES.map(service => ({ ...service }));
  }
};

watch(() => props.isOpen, open => {
  if (open) loadServices();
}, { immediate: true });

const persist = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(services.value));
  emit('update-services');
};

const createService = () => {
  const name = newService.name.trim();
  const tag = newService.tag.trim();
  if (!name || !tag || newService.price < 0) return;
  services.value.push({
    id: `custom-${Date.now()}`,
    name,
    category: newService.category,
    tag,
    price: newService.price
  });
  persist();
  newService.name = '';
  newService.tag = '';
  newService.price = 0;
};

const updatePrice = (id: string, event: Event) => {
  const input = event.target as HTMLInputElement;
  const price = Number(input.value);
  if (!Number.isFinite(price) || price < 0) return;
  const service = services.value.find(item => item.id === id);
  if (!service) return;
  service.price = price;
  persist();
};

const deleteService = (id: string) => {
  services.value = services.value.filter(service => service.id !== id);
  persist();
};

const resetCatalog = () => {
  services.value = DEFAULT_SERVICES.map(service => ({ ...service }));
  persist();
};
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.65);
  display: grid;
  place-items: center;
  z-index: 100;
  padding: 16px;
}
.modal-card {
  width: min(94vw, 680px);
  max-height: 90vh;
  overflow-y: auto;
  background: #fff;
  color: #0f172a;
  border-radius: 16px;
  padding: 20px;
}
.modal-header { display: flex; justify-content: space-between; align-items: center; }
.modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
.modal-hint { color: #64748b; }
.create-form {
  display: grid;
  grid-template-columns: 1.5fr 1.2fr 1fr 0.7fr;
  gap: 10px;
  align-items: end;
  padding: 14px;
  border-radius: 12px;
  background: #f8fafc;
}
.create-form h4 { grid-column: 1 / -1; margin: 0; }
.create-form label,
.price-editor { display: grid; gap: 5px; font-size: 0.82rem; }
.create-form input,
.create-form select,
.price-editor input {
  width: 100%;
  min-width: 0;
  height: 40px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 0 8px;
  background: #fff;
  color: #0f172a;
}
.btn-save,
.btn-reset,
.btn-delete { min-height: 40px; border: 0; border-radius: 8px; cursor: pointer; }
.btn-save { background: #16a34a; color: #fff; }
.service-admin-list { margin-top: 18px; }
.service-admin-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 120px auto;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #e2e8f0;
}
.service-admin-info { min-width: 0; }
.service-admin-info strong,
.service-admin-info span { display: block; }
.service-admin-info span { color: #64748b; font-size: 0.78rem; }
.btn-delete { padding: 0 10px; background: #fee2e2; color: #991b1b; }
.btn-reset { padding: 0 12px; background: #e2e8f0; color: #334155; }

@media (max-width: 640px) {
  .create-form { grid-template-columns: 1fr; }
  .create-form h4 { grid-column: 1; }
  .service-admin-row { grid-template-columns: minmax(0, 1fr) 110px; }
  .service-admin-row .btn-delete { grid-column: 1 / -1; }
  .modal-actions { flex-wrap: wrap; }
}
</style>