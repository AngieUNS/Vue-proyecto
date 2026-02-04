<template>
  <div class="product-table-wrapper">
    <!-- Desktop Table -->
    <table class="product-table desktop-only">
      <thead>
        <tr>
          <th class="col-image">Imagen</th>
          <th class="col-name">Producto</th>
          <th class="col-category">Categoría</th>
          <th class="col-price">Precio</th>
          <th class="col-rating">Calificación</th>
          <th class="col-actions">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <!-- Loading State -->
        <tr v-if="isLoading" class="loading-row">
          <td colspan="6" class="loading-cell">
            <div class="skeleton-rows">
              <div v-for="i in 5" :key="i" class="skeleton-row">
                <div class="skeleton skeleton-img"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
              </div>
            </div>
          </td>
        </tr>

        <!-- Error State -->
        <tr v-else-if="error" class="error-row">
          <td colspan="6" class="error-cell">
            <div class="error-message">
              <AlertCircle :size="24" />
              <div>
                <p class="error-title">Error al cargar productos</p>
                <p class="error-desc">{{ error }}</p>
              </div>
            </div>
          </td>
        </tr>

        <!-- Empty State -->
        <tr v-else-if="products.length === 0" class="empty-row">
          <td colspan="6" class="empty-cell">
            <div class="empty-message">
              <Package :size="32" />
              <p>No hay productos disponibles</p>
            </div>
          </td>
        </tr>

        <!-- Data Rows -->
        <tr v-for="product in products" :key="product.id" class="product-row">
          <td class="col-image">
            <img :src="product.image" :alt="product.title" class="product-image" />
          </td>
          <td class="col-name">
            <div class="product-info">
              <p class="product-title">{{ product.title }}</p>
              <p class="product-id">ID: {{ product.id }}</p>
            </div>
          </td>
          <td class="col-category">
            <span class="category-badge">{{ product.category }}</span>
          </td>
          <td class="col-price">
            <span class="price">{{ formatPrice(product.price) }}</span>
          </td>
          <td class="col-rating">
            <div class="rating">
              <span class="stars">★</span>
              <span class="rating-value">{{ product.rating?.rate || 0 }}</span>
              <span class="rating-count">({{ product.rating?.count || 0 }})</span>
            </div>
          </td>
          <td class="col-actions">
            <button class="action-btn" title="Editar" @click="editProduct(product)">
              <Edit2 :size="18" />
            </button>
            <button class="action-btn delete" title="Eliminar" @click="deleteProduct(product.id)">
              <Trash2 :size="18" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Mobile Cards -->
    <div class="mobile-cards mobile-only">
      <!-- Loading State -->
      <div v-if="isLoading" class="skeleton-cards">
        <div v-for="i in 5" :key="i" class="skeleton-card">
          <div class="skeleton skeleton-img"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text"></div>
        </div>
      </div>

      <!-- Data Cards -->
      <template v-else>
        <div v-for="product in products" :key="product.id" class="product-card">
          <img :src="product.image" :alt="product.title" class="card-image" />
          <div class="card-content">
            <h4 class="card-title">{{ product.title }}</h4>
            <p class="card-category">{{ product.category }}</p>
            <div class="card-footer">
              <span class="card-price">{{ formatPrice(product.price) }}</span>
              <span class="card-rating">
                ★ {{ product.rating?.rate || 0 }}
              </span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { AlertCircle, Package, Edit2, Trash2 } from 'lucide-vue-next'

const props = defineProps({
  products: {
    type: Array,
    default: () => [],
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['edit', 'delete'])

const formatPrice = (price) => {
  return `$${parseFloat(price || 0).toFixed(2)}`
}

const editProduct = (product) => {
  emit('edit', product)
}

const deleteProduct = (id) => {
  if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    emit('delete', id)
  }
}
</script>

<style scoped>
.product-table-wrapper {
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

/* Desktop Table */
.product-table {
  width: 100%;
  border-collapse: collapse;
}

.product-table thead {
  background-color: var(--surface-secondary);
  border-bottom: 2px solid var(--border-color);
}

.product-table th {
  padding: var(--spacing-md) var(--spacing-lg);
  text-align: left;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-table tbody tr {
  border-bottom: 1px solid var(--border-color);
  transition: background-color var(--transition-fast);
}

.product-table tbody tr:hover {
  background-color: var(--surface-secondary);
}

.product-table td {
  padding: var(--spacing-md) var(--spacing-lg);
  vertical-align: middle;
}

.col-image {
  width: 60px;
}

.col-name {
  flex: 1;
  min-width: 200px;
}

.col-category {
  width: 120px;
}

.col-price {
  width: 100px;
}

.col-rating {
  width: 150px;
}

.col-actions {
  width: 100px;
}

.product-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-title {
  font-weight: 500;
  color: var(--foreground);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.product-id {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin: 0;
}

.category-badge {
  display: inline-block;
  padding: 4px 8px;
  background-color: rgba(31, 58, 147, 0.1);
  color: var(--primary);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}

.price {
  font-weight: 700;
  color: var(--primary);
  font-size: 1rem;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
}

.stars {
  color: var(--warning);
  font-size: 1.25rem;
}

.rating-value {
  font-weight: 600;
  color: var(--foreground);
}

.rating-count {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 4px;
}

.action-btn:hover {
  background-color: var(--surface-secondary);
  color: var(--primary);
}

.action-btn.delete:hover {
  color: var(--error);
}

/* Skeleton Loading */
.skeleton-rows {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.skeleton-row {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--surface-secondary) 25%,
    var(--border-color) 50%,
    var(--surface-secondary) 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: var(--radius-sm);
}

.skeleton-img {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
}

.skeleton-text {
  flex: 1;
  height: 16px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Error & Empty States */
.error-cell,
.empty-cell,
.loading-cell {
  padding: var(--spacing-xl);
  text-align: center;
}

.error-message,
.empty-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  color: var(--text-secondary);
}

.error-title {
  font-weight: 600;
  color: var(--error);
  margin: 0;
}

.error-desc {
  font-size: 0.875rem;
  margin: 0;
}

.empty-message p {
  margin: 0;
  font-weight: 500;
  color: var(--foreground);
}

/* Mobile Cards */
.mobile-cards {
  display: none;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
}

.skeleton-cards {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.skeleton-card {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.product-card {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.product-card:active {
  box-shadow: var(--shadow-md);
}

.card-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-title {
  font-weight: 600;
  color: var(--foreground);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-category {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin: 0;
  text-transform: capitalize;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.card-price {
  font-weight: 700;
  color: var(--primary);
}

.card-rating {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* Responsive */
@media (max-width: 768px) {
  .desktop-only {
    display: none;
  }

  .mobile-only {
    display: flex;
    flex-direction: column;
  }
}
</style>
