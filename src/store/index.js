import { createStore } from 'vuex'
import productService from '@/api/productService.js'

/**
 * Vuex Store - Gestión global del estado de la aplicación
 * Maneja productos, categorías, filtros y estado de carga
 */
export default createStore({
  state: {
    // Productos
    products: [],
    categories: [],

    // Estados de carga
    isLoading: false,
    loadingProducts: false,
    loadingCategories: false,

    // Errores
    error: null,
    productsError: null,

    // Filtros
    selectedCategory: '',
    searchTerm: '',

    // Estadísticas
    stats: {
      totalProducts: 0,
      totalCategories: 0,
      averagePrice: 0,
      averageRating: 0,
    },
  },

  mutations: {
    // Productos
    SET_PRODUCTS(state, products) {
      state.products = products
    },

    SET_CATEGORIES(state, categories) {
      state.categories = categories
    },

    // Estados de carga
    SET_LOADING(state, isLoading) {
      state.isLoading = isLoading
    },

    SET_LOADING_PRODUCTS(state, isLoading) {
      state.loadingProducts = isLoading
    },

    SET_LOADING_CATEGORIES(state, isLoading) {
      state.loadingCategories = isLoading
    },

    // Errores
    SET_ERROR(state, error) {
      state.error = error
    },

    SET_PRODUCTS_ERROR(state, error) {
      state.productsError = error
    },

    // Filtros
    SET_SELECTED_CATEGORY(state, category) {
      state.selectedCategory = category
    },

    SET_SEARCH_TERM(state, term) {
      state.searchTerm = term
    },

    // Estadísticas
    SET_STATS(state, stats) {
      state.stats = stats
    },

    CLEAR_ERROR(state) {
      state.error = null
    },

    CLEAR_PRODUCTS_ERROR(state) {
      state.productsError = null
    },
  },

  actions: {
    /**
     * Carga todos los productos desde la API
     */
    async fetchProducts({ commit }) {
      commit('SET_LOADING_PRODUCTS', true)
      commit('SET_PRODUCTS_ERROR', null)

      try {
        const products = await productService.getProducts()
        commit('SET_PRODUCTS', products)

        // Calcular estadísticas
        const stats = productService.calculateProductStats(products)
        commit('SET_STATS', stats)

        return products
      } catch (error) {
        console.error('[Store] Error fetching products:', error)
        commit('SET_PRODUCTS_ERROR', error.message || 'Error al cargar productos')
        throw error
      } finally {
        commit('SET_LOADING_PRODUCTS', false)
      }
    },

    /**
     * Carga las categorías disponibles
     */
    async fetchCategories({ commit }) {
      commit('SET_LOADING_CATEGORIES', true)
      commit('SET_ERROR', null)

      try {
        const categories = await productService.getCategories()
        commit('SET_CATEGORIES', categories)
        return categories
      } catch (error) {
        console.error('[Store] Error fetching categories:', error)
        commit('SET_ERROR', error.message || 'Error al cargar categorías')
        throw error
      } finally {
        commit('SET_LOADING_CATEGORIES', false)
      }
    },

    /**
     * Actualiza el filtro de categoría seleccionada
     */
    updateSelectedCategory({ commit }, category) {
      commit('SET_SELECTED_CATEGORY', category)
    },

    /**
     * Actualiza el término de búsqueda
     */
    updateSearchTerm({ commit }, term) {
      commit('SET_SEARCH_TERM', term)
    },

    /**
     * Limpia los errores
     */
    clearError({ commit }) {
      commit('CLEAR_ERROR')
    },

    clearProductsError({ commit }) {
      commit('CLEAR_PRODUCTS_ERROR')
    },
  },

  getters: {
    /**
     * Obtiene productos filtrados según búsqueda y categoría
     */
    filteredProducts(state) {
      return productService.filterProducts(
        state.products,
        state.searchTerm,
        state.selectedCategory,
      )
    },

    /**
     * Obtiene productos por categoría específica
     */
    productsByCategory: (state) => (category) => {
      return state.products.filter((p) => p.category === category)
    },

    /**
     * Obtiene el total de productos
     */
    totalProducts(state) {
      return state.products.length
    },

    /**
     * Verifica si está cargando datos
     */
    isLoadingAny(state) {
      return state.isLoading || state.loadingProducts || state.loadingCategories
    },

    /**
     * Obtiene las primeras 6 productos para destacar
     */
    featuredProducts(state) {
      return state.products.slice(0, 6)
    },
  },
})
