<template>
  <div class="analytics-page">
    <h1>Análisis de Productos</h1>

    <!-- Stats Overview -->
    <section class="stats-overview">
      <div class="stat-item">
        <div class="stat-icon">
          <Package :size="32" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Total de Productos</p>
          <h3 class="stat-value">{{ stats.totalProducts }}</h3>
        </div>
      </div>

      <div class="stat-item">
        <div class="stat-icon">
          <Grid :size="32" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Categorías</p>
          <h3 class="stat-value">{{ stats.totalCategories }}</h3>
        </div>
      </div>

      <div class="stat-item">
        <div class="stat-icon">
          <DollarSign :size="32" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Precio Promedio</p>
          <h3 class="stat-value">${{ stats.averagePrice }}</h3>
        </div>
      </div>

      <div class="stat-item">
        <div class="stat-icon">
          <Star :size="32" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Calificación Promedio</p>
          <h3 class="stat-value">{{ stats.averageRating }} ★</h3>
        </div>
      </div>
    </section>

    <!-- Placeholder for Charts -->
    <section class="charts-section">
      <div class="chart-placeholder">
        <BarChart3 :size="48" />
        <h3>Gráficos de Análisis</h3>
        <p>
          Aquí irán gráficos detallados de ventas, categorías y tendencias. Esta sección
          está lista para ser extendida con Recharts o Chart.js.
        </p>
      </div>
    </section>

    <!-- Data Table -->
    <section class="data-section">
      <h2>Resumen por Categoría</h2>
      <table class="summary-table">
        <thead>
          <tr>
            <th>Categoría</th>
            <th>Cantidad</th>
            <th>Precio Promedio</th>
            <th>Calificación Promedio</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="cat in categoryStats" :key="cat.name">
            <td class="category-name">{{ capitalizeCategory(cat.name) }}</td>
            <td class="center">{{ cat.count }}</td>
            <td class="center">${{ cat.avgPrice }}</td>
            <td class="center">{{ cat.avgRating }} ★</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import {
  Package,
  Grid,
  DollarSign,
  Star,
  BarChart3,
} from 'lucide-vue-next'

const store = useStore()

const stats = computed(() => store.state.stats)
const products = computed(() => store.state.products)
const categories = computed(() => store.state.categories)

const categoryStats = computed(() => {
  return categories.value.map((cat) => {
    const categoryProducts = products.value.filter((p) => p.category === cat)
    const count = categoryProducts.length
    const avgPrice =
      count > 0
        ? (
            categoryProducts.reduce((sum, p) => sum + (p.price || 0), 0) / count
          ).toFixed(2)
        : 0
    const avgRating =
      count > 0
        ? (
            categoryProducts.reduce((sum, p) => sum + (p.rating?.rate || 0), 0) / count
          ).toFixed(2)
        : 0

    return {
      name: cat,
      count,
      avgPrice,
      avgRating,
    }
  })
})

onMounted(async () => {
  await store.dispatch('fetchProducts')
  await store.dispatch('fetchCategories')
})

const capitalizeCategory = (category) => {
  return category.charAt(0).toUpperCase() + category.slice(1)
}
</script>

<style scoped>
.analytics-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

h1 {
  margin: 0;
  font-size: 2rem;
}

h2 {
  margin: 0 0 var(--spacing-lg) 0;
  font-size: 1.5rem;
}

/* Stats Overview */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.stat-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: all var(--transition-base);
}

.stat-item:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background-color: rgba(31, 58, 147, 0.1);
  border-radius: var(--radius-md);
  color: var(--primary);
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0 0 4px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0;
}

/* Charts Section */
.charts-section {
  padding: var(--spacing-xl);
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.chart-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  padding: var(--spacing-2xl);
  text-align: center;
  color: var(--text-secondary);
}

.chart-placeholder h3 {
  margin: 0;
  color: var(--foreground);
  font-size: 1.25rem;
}

.chart-placeholder p {
  margin: 0;
  max-width: 500px;
}

.chart-placeholder svg {
  color: var(--primary);
  opacity: 0.5;
}

/* Data Section */
.data-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.summary-table {
  width: 100%;
  border-collapse: collapse;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.summary-table thead {
  background-color: var(--surface-secondary);
  border-bottom: 2px solid var(--border-color);
}

.summary-table th {
  padding: var(--spacing-md) var(--spacing-lg);
  text-align: left;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.summary-table td {
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
  color: var(--foreground);
}

.summary-table tbody tr:hover {
  background-color: var(--surface-secondary);
}

.category-name {
  font-weight: 600;
}

.center {
  text-align: center;
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  h1 {
    font-size: 1.5rem;
  }

  .stats-overview {
    grid-template-columns: 1fr;
  }

  .stat-item {
    flex-direction: column;
  }

  .stat-icon {
    width: 50px;
    height: 50px;
  }
}
</style>
