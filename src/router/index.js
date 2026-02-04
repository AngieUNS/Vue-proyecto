import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import Products from '@/views/Products.vue'
import Analytics from '@/views/Analytics.vue'
import Settings from '@/views/Settings.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: 'Dashboard',
    },
  },
  {
    path: '/products',
    name: 'Products',
    component: Products,
    meta: {
      title: 'Productos',
    },
  },
  {
    path: '/analytics',
    name: 'Analytics',
    component: Analytics,
    meta: {
      title: 'Análisis',
    },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: {
      title: 'Configuración',
    },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Actualizar título de la página
router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'Dashboard'} | Dashboard de Productos`
  next()
})

export default router
