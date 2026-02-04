<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <!-- Header -->
      <div class="modal-header">
        <h2>Agregar Nuevo Producto</h2>
        <button class="close-btn" @click="close" title="Cerrar">
          <X :size="24" />
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="submitForm" class="form">
        <!-- Título -->
        <div class="form-group">
          <label for="title">Título del Producto *</label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            class="form-control"
            placeholder="Ingrese el título del producto"
            required
          />
        </div>

        <!-- Descripción -->
        <div class="form-group">
          <label for="description">Descripción *</label>
          <textarea
            id="description"
            v-model="form.description"
            class="form-control"
            placeholder="Ingrese la descripción del producto"
            required
          ></textarea>
        </div>

        <!-- Categoría -->
        <div class="form-group">
          <label for="category">Categoría *</label>
          <select id="category" v-model="form.category" class="form-control" required>
            <option value="">Seleccione una categoría</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <!-- Grid para Precio e Imagen -->
        <div class="form-grid">
          <div class="form-group">
            <label for="price">Precio ($) *</label>
            <input
              id="price"
              v-model.number="form.price"
              type="number"
              class="form-control"
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div class="form-group">
            <label for="image">URL de la Imagen *</label>
            <input
              id="image"
              v-model="form.image"
              type="url"
              class="form-control"
              placeholder="https://..."
              required
            />
          </div>
        </div>

        <!-- Previsualización de Imagen -->
        <div v-if="form.image" class="image-preview">
          <img :src="form.image" :alt="form.title" class="preview-img" />
          <p class="preview-text">{{ form.title || 'Vista previa' }}</p>
        </div>

        <!-- Rating (Opcional) -->
        <div class="form-grid">
          <div class="form-group">
            <label for="rate">Calificación (0-5)</label>
            <input
              id="rate"
              v-model.number="form.rating.rate"
              type="number"
              class="form-control"
              placeholder="4.5"
              step="0.1"
              min="0"
              max="5"
            />
          </div>

          <div class="form-group">
            <label for="count">Número de Valoraciones</label>
            <input
              id="count"
              v-model.number="form.rating.count"
              type="number"
              class="form-control"
              placeholder="100"
              min="0"
            />
          </div>
        </div>

        <!-- Actions -->
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" @click="close">
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
            <Loader v-if="isSubmitting" :size="18" class="spinner" />
            {{ isSubmitting ? 'Guardando...' : 'Agregar Producto' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { X, Loader } from 'lucide-vue-next'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  categories: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['close', 'submit'])

const isSubmitting = ref(false)

const form = reactive({
  title: '',
  description: '',
  category: '',
  price: 0,
  image: '',
  rating: {
    rate: 0,
    count: 0,
  },
})

const resetForm = () => {
  form.title = ''
  form.description = ''
  form.category = ''
  form.price = 0
  form.image = ''
  form.rating = {
    rate: 0,
    count: 0,
  }
}

const close = () => {
  resetForm()
  emit('close')
}

const submitForm = async () => {
  isSubmitting.value = true

  // Simular envío del formulario
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newProduct = {
      id: Date.now(),
      ...form,
    }

    emit('submit', newProduct)
    resetForm()
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
  animation: fadeIn 200ms ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background-color: var(--surface);
  border-radius: var(--radius-lg);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
  animation: slideUp 300ms ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  background-color: var(--surface);
  z-index: 10;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: var(--foreground);
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background-color: var(--surface-secondary);
  color: var(--primary);
}

.form {
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-weight: 600;
  color: var(--foreground);
  font-size: 0.875rem;
}

.form-control {
  padding: var(--spacing-md);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  transition: all var(--transition-fast);
}

.form-control:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(31, 58, 147, 0.1);
}

.form-control::placeholder {
  color: var(--text-secondary);
}

textarea.form-control {
  resize: vertical;
  min-height: 100px;
  font-family: var(--font-sans);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

.image-preview {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--surface-secondary);
  border-radius: var(--radius-md);
  border: 1px dashed var(--border-color);
}

.preview-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.preview-text {
  flex: 1;
  color: var(--text-secondary);
  margin: 0;
  font-size: 0.875rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-actions {
  display: flex;
  gap: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
  margin-top: var(--spacing-lg);
}

.btn {
  flex: 1;
  padding: var(--spacing-md) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
}

.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-light);
  box-shadow: var(--shadow-md);
}

.btn-secondary {
  background-color: var(--surface-secondary);
  color: var(--foreground);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover:not(:disabled) {
  background-color: var(--border-color);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Mobile */
@media (max-width: 768px) {
  .modal-content {
    max-height: 100vh;
    border-radius: 0;
  }

  .modal-header {
    padding: var(--spacing-md);
  }

  .form {
    padding: var(--spacing-md);
  }
}
</style>
