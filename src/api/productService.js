import axios from 'axios'

/**
 * ProductService - Clase singleton para gestionar peticiones a la API de productos
 * Implementa patrón POO con métodos para CRUD y filtrado de productos
 */
class ProductService {
  constructor() {
    this.apiClient = axios.create({
      baseURL: 'https://fakestoreapi.com',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Interceptor para manejo de errores
    this.apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('[ProductService] Error:', error.message)
        return Promise.reject({
          message: error.response?.data?.message || error.message,
          status: error.response?.status,
          data: error.response?.data,
        })
      },
    )
  }

  /**
   * Obtiene todos los productos de la API
   * @returns {Promise<Array>} Lista de productos
   */
  async getProducts() {
    try {
      const { data } = await this.apiClient.get('/products')
      return data
    } catch (error) {
      console.error('[ProductService] Error fetching products:', error)
      throw error
    }
  }

  /**
   * Obtiene productos filtrados por categoría
   * @param {string} category - Nombre de la categoría
   * @returns {Promise<Array>} Productos de la categoría
   */
  async getProductsByCategory(category) {
    try {
      const { data } = await this.apiClient.get(`/products/category/${category}`)
      return data
    } catch (error) {
      console.error('[ProductService] Error fetching category:', error)
      throw error
    }
  }

  /**
   * Obtiene todas las categorías disponibles
   * @returns {Promise<Array>} Lista de categorías
   */
  async getCategories() {
    try {
      const { data } = await this.apiClient.get('/products/categories')
      return data
    } catch (error) {
      console.error('[ProductService] Error fetching categories:', error)
      throw error
    }
  }

  /**
   * Obtiene un producto específico por ID
   * @param {number} id - ID del producto
   * @returns {Promise<Object>} Datos del producto
   */
  async getProductById(id) {
    try {
      const { data } = await this.apiClient.get(`/products/${id}`)
      return data
    } catch (error) {
      console.error('[ProductService] Error fetching product:', error)
      throw error
    }
  }

  /**
   * Calcula estadísticas de los productos
   * @param {Array} products - Array de productos
   * @returns {Object} Objeto con estadísticas
   */
  calculateProductStats(products) {
    if (!products || products.length === 0) {
      return {
        totalProducts: 0,
        totalCategories: 0,
        averagePrice: 0,
        averageRating: 0,
      }
    }

    const totalProducts = products.length
    const categories = new Set(products.map((p) => p.category))
    const totalCategories = categories.size
    const averagePrice =
      products.reduce((sum, p) => sum + (p.price || 0), 0) / totalProducts
    const averageRating =
      products.reduce((sum, p) => sum + (p.rating?.rate || 0), 0) / totalProducts

    return {
      totalProducts,
      totalCategories,
      averagePrice: parseFloat(averagePrice.toFixed(2)),
      averageRating: parseFloat(averageRating.toFixed(2)),
    }
  }

  /**
   * Filtra productos localmente por búsqueda y categoría
   * @param {Array} products - Array de productos
   * @param {string} searchTerm - Término de búsqueda
   * @param {string} category - Categoría para filtrar
   * @returns {Array} Productos filtrados
   */
  filterProducts(products, searchTerm = '', category = '') {
    return products.filter((product) => {
      const matchesSearch =
        !searchTerm ||
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = !category || product.category === category

      return matchesSearch && matchesCategory
    })
  }
}

// Exportar instancia singleton
export default new ProductService()
