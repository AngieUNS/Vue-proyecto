<template>
  <div class="dashboard">
    <!-- Error Banner -->
    <div v-if="productsError" class="error-banner">
      <AlertCircle :size="20" />
      <div>
        <p class="error-title">Error al cargar datos</p>
        <p class="error-desc">{{ productsError }}</p>
      </div>
      <button @click="dismissError" class="close-error">
        <X :size="18" />
      </button>
    </div>

    <!-- Stats Cards -->
    <section class="stats-section">
      <h2>Resumen</h2>
      <div class="stats-grid">
        <StatsCard
            :icon="Package"
          label="Total Productos"
          :value="stats.totalProducts"
          color="#1f3a93"
          :trend="5"
          :is-loading="isLoadingProducts"
        />
        <StatsCard
          :icon="Grid"
          label="Categorías"
          :value="stats.totalCategories"
          color="#4a5f8f"
          :trend="2"
          :is-loading="isLoadingProducts"
        />
        <StatsCard
          :icon="DollarSign"
          label="Precio Promedio"
          :value="stats.averagePrice"
          color="#10b981"
          :trend="-3"
          :is-loading="isLoadingProducts"
          description="Costo medio de inventario"
        />
        <StatsCard
          :icon="Star"
          label="Calificación Promedio"
          :value="stats.averageRating"
          color="#f59e0b"
          :trend="1"
          :is-loading="isLoadingProducts"
          description="Basado en valoraciones"
        />
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section">
      <div class="section-header">
        <h2>Productos Destacados</h2>
        <router-link to="/products" class="view-all-link">
          Ver todos →
        </router-link>
      </div>

      <!-- Category Filter -->
      <div class="filter-section">
        <button
          v-for="category in ['todos', ...categories]"
          :key="category"
          class="filter-btn"
          :class="{ active: activeCategory === category }"
          @click="selectCategory(category)"
        >
          {{ capitalizeCategory(category) }}
        </button>
      </div>

      <!-- Products Grid -->
      <div class="products-grid">
        <div
          v-for="product in filteredFeaturedProducts"
          :key="product.id"
          class="product-card"
        >
          <div class="product-image-wrapper">
            <img :src="product.image" :alt="product.title" class="product-image" />
            <span class="product-category">{{ product.category }}</span>
          </div>
          <div class="product-details">
            <h3 class="product-title">{{ truncateText(product.title, 50) }}</h3>
            <p class="product-description">{{ truncateText(product.description, 80) }}</p>
            <div class="product-footer">
              <span class="product-price">{{ formatPrice(product.price) }}</span>
              <div class="product-rating">
                <span class="stars">★</span>
                <span class="rating-value">{{ product.rating?.rate || 0 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { AlertCircle, X } from 'lucide-vue-next'
import StatsCard from '@/components/dashboard/StatsCard.vue'
import {
  Package,
  Grid,
  DollarSign,
  Star} from 'lucide-vue-next'


const store = useStore()

const activeCategory = ref('todos')

const isLoadingProducts = computed(() => store.state.loadingProducts)
const productsError = computed(() => store.state.productsError)
const stats = computed(() => store.state.stats)
const categories = computed(() => store.state.categories)
const featuredProducts = computed(() => store.getters.featuredProducts)

const filteredFeaturedProducts = computed(() => {
  if (activeCategory.value === 'todos') {
    return featuredProducts.value
  }
  return featuredProducts.value.filter((p) => p.category === activeCategory.value)
})

const dismissError = () => {
  store.dispatch('clearProductsError')
}

const selectCategory = (category) => {
  activeCategory.value = category
}

const formatPrice = (price) => {
  return `$${parseFloat(price || 0).toFixed(2)}`
}

const truncateText = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const capitalizeCategory = (category) => {
  if (category === 'todos') return 'Todos'
  return category.charAt(0).toUpperCase() + category.slice(1)
}

onMounted(async () => {
  try {
    await store.dispatch('fetchProducts')
    await store.dispatch('fetchCategories')
  } catch (error) {
    console.error('[Dashboard] Error loading data:', error)
  }
})
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Error Banner */
.error-banner {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background-color: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-lg);
  color: var(--error);
  animation: slideDown 300ms ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.error-title {
  font-weight: 600;
  margin: 0;
  color: var(--error);
}

.error-desc {
  font-size: 0.875rem;
  margin: 4px 0 0 0;
  color: var(--error);
}

.close-error {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--error);
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  margin-left: auto;
}

.close-error:hover {
  background-color: rgba(239, 68, 68, 0.2);
}

/* Stats Section */
.stats-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.stats-section h2 {
  margin: 0;
  font-size: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

/* Featured Section */
.featured-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.section-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.view-all-link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.view-all-link:hover {
  color: var(--primary-light);
}

/* Filter Section */
.filter-section {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  border: 1px solid var(--border-color);
  background-color: transparent;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  text-transform: capitalize;
}

.filter-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.filter-btn.active {
  background-color: var(--primary);
  border-color: var(--primary);
  color: white;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.product-card {
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-base);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
  transform: translateY(-4px);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: var(--surface-secondary);
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-category {
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(31, 58, 147, 0.9);
  color: white;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}

.product-details {
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  flex: 1;
}

.product-title {
  font-weight: 600;
  color: var(--foreground);
  margin: 0;
  font-size: 1rem;
}

.product-description {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary);
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
}

.stars {
  color: var(--warning);
  font-size: 1rem;
}

.rating-value {
  font-weight: 600;
  color: var(--foreground);
}

/* Responsive */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }

  .product-image-wrapper {
    height: 150px;
  }

  .product-details {
    padding: var(--spacing-md);
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
