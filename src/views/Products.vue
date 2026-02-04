<template>
  <div class="products-page">
    <!-- Header -->
    <div class="page-header">
      <h1>Gestión de Productos</h1>
      <button class="btn btn-primary" @click="openModal">
        <Plus :size="20" />
        Agregar Producto
      </button>
    </div>

    <!-- Error Banner -->
    <div v-if="productsError" class="error-banner">
      <AlertCircle :size="20" />
      <div>
        <p class="error-title">Error al cargar productos</p>
        <p class="error-desc">{{ productsError }}</p>
      </div>
      <button @click="dismissError" class="close-error">
        <X :size="18" />
      </button>
    </div>

    <!-- Filters -->
    <div class="filters-section">
      <!-- Search -->
      <div class="search-input-wrapper">
        <Search :size="18" />
        <input
          type="text"
          placeholder="Buscar por nombre o descripción..."
          class="search-input"
          @input="updateSearch"
        />
      </div>

      <!-- Category Filter -->
      <select v-model="selectedCategory" class="category-select" @change="updateCategory">
        <option value="">Todas las categorías</option>
        <option v-for="cat in categories" :key="cat" :value="cat">
          {{ capitalizeCategory(cat) }}
        </option>
      </select>

      <!-- Results Counter -->
      <span class="results-count">{{ filteredProducts.length }} productos</span>
    </div>

    <!-- Product Table -->
    <ProductTable
      :products="filteredProducts"
      :is-loading="isLoadingProducts"
      :error="productsError"
      @edit="editProduct"
      @delete="deleteProduct"
    />

    <!-- Add Product Modal -->
    <AddProductModal
      :is-open="showModal"
      :categories="categories"
      @close="closeModal"
      @submit="handleAddProduct"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { Plus, Search, AlertCircle, X } from 'lucide-vue-next'
import ProductTable from '@/components/products/ProductTable.vue'
import AddProductModal from '@/components/products/AddProductModal.vue'

const store = useStore()

const showModal = ref(false)
const selectedCategory = ref('')
const searchTerm = ref('')

const isLoadingProducts = computed(() => store.state.loadingProducts)
const productsError = computed(() => store.state.productsError)
const categories = computed(() => store.state.categories)
const allProducts = computed(() => store.state.products)

const filteredProducts = computed(() => {
  let products = allProducts.value

  if (selectedCategory.value) {
    products = products.filter((p) => p.category === selectedCategory.value)
  }

  if (searchTerm.value) {
    const search = searchTerm.value.toLowerCase()
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search),
    )
  }

  return products
})

const updateSearch = (event) => {
  searchTerm.value = event.target.value
}

const updateCategory = () => {
  // El cambio se refleja automáticamente en selectedCategory.value
}

const openModal = () => {
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const handleAddProduct = (product) => {
  console.log('[Products] New product added:', product)
  // Aquí se podría hacer POST a la API
  alert(`Producto "${product.title}" agregado exitosamente`)
  closeModal()
}

const editProduct = (product) => {
  console.log('[Products] Edit product:', product)
  alert(`Funcionalidad de edición disponible para: ${product.title}`)
}

const deleteProduct = (id) => {
  console.log('[Products] Delete product:', id)
  alert(`Producto ${id} eliminado exitosamente`)
}

const dismissError = () => {
  store.dispatch('clearProductsError')
}

const capitalizeCategory = (category) => {
  return category.charAt(0).toUpperCase() + category.slice(1)
}

onMounted(async () => {
  try {
    if (allProducts.value.length === 0) {
      await store.dispatch('fetchProducts')
    }
    if (categories.value.length === 0) {
      await store.dispatch('fetchCategories')
    }
  } catch (error) {
    console.error('[Products] Error loading data:', error)
  }
})
</script>

<style scoped>
.products-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Page Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

.page-header h1 {
  margin: 0;
  font-size: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-light);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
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

/* Filters Section */
.filters-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  padding: var(--spacing-lg);
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex: 1;
  min-width: 250px;
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--surface-secondary);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
}

.search-input {
  background: none;
  border: none;
  color: var(--foreground);
  font-size: 0.875rem;
  width: 100%;
  padding: 0;
}

.search-input::placeholder {
  color: var(--text-secondary);
}

.search-input:focus {
  outline: none;
}

.category-select {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--surface);
  color: var(--foreground);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.category-select:hover {
  border-color: var(--primary);
}

.category-select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(31, 58, 147, 0.1);
}

.results-count {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--surface-secondary);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Responsive */
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .filters-section {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .search-input-wrapper {
    min-width: 100%;
  }

  .category-select {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .page-header h1 {
    font-size: 1.5rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
