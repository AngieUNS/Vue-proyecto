<template>
  <aside class="sidebar">
    <!-- Branding -->
    <div class="sidebar-header">
      <router-link to="/" class="logo">
        <div class="logo-icon">
          <LayoutDashboard :size="24" />
        </div>
        <span class="logo-text">Dashboard</span>
      </router-link>
    </div>

    <!-- Navigation Menu -->
    <nav class="nav-menu">
      <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.name) }"
      >
        <component :is="item.icon" :size="20" />
        <span class="nav-label">{{ item.label }}</span>
      </router-link>
    </nav>

    <!-- Footer -->
    <div class="sidebar-footer">
      <div class="user-info">
        <div class="avatar">
          <User :size="20" />
        </div>
        <div class="user-details">
          <p class="user-name">Admin</p>
          <p class="user-role">Administrador</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
// Importamos los nombres originales para evitar confusiones
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Settings,
  User
} from 'lucide-vue-next'

const router = useRouter()

const menuItems = ref([
  {
    name: 'Dashboard',
    path: '/',
    label: 'Dashboard',
    icon: LayoutDashboard, // Usamos la variable importada arriba
  },
  {
    name: 'Products',
    path: '/products',
    label: 'Productos',
    icon: Package,
  },
  {
    name: 'Analytics',
    path: '/analytics',
    label: 'Análisis',
    icon: BarChart3,
  },
  {
    name: 'Settings',
    path: '/settings',
    label: 'Configuración',
    icon: Settings,
  },
])

const isActive = (itemName) => {
  return router.currentRoute.value.name === itemName
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  background-color: var(--surface);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  height: 100vh;
  /* Elimina position: fixed, left y top para que no se amontone */
  position: sticky;
  top: 0;
  flex-shrink: 0; /* Evita que el sidebar se encoja si el contenido es grande */
}

.sidebar-header {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  text-decoration: none;
  color: var(--primary);
  font-weight: 700;
  font-size: 1.25rem;
  transition: all var(--transition-fast);
}

.logo:hover {
  color: var(--primary-light);
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: rgba(31, 58, 147, 0.1);
  border-radius: var(--radius-md);
  color: var(--primary);
}

.logo-text {
  display: none;
}

@media (min-width: 768px) {
  .logo-text {
    display: inline;
  }
}

.nav-menu {
  flex: 1;
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  text-decoration: none;
  transition: all var(--transition-fast);
  position: relative;
}

.nav-item:hover {
  background-color: var(--surface-secondary);
  color: var(--primary);
}

.nav-item.active {
  background-color: rgba(31, 58, 147, 0.1);
  color: var(--primary);
  font-weight: 600;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: var(--primary);
  border-radius: 0 2px 2px 0;
}

.nav-label {
  display: none;
  flex: 1;
}

@media (min-width: 768px) {
  .nav-label {
    display: block;
  }
}

.sidebar-footer {
  padding: var(--spacing-lg);
  border-top: 1px solid var(--border-color);
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: var(--surface-secondary);
  border-radius: 50%;
  color: var(--primary);
}

.user-details {
  display: none;
  flex: 1;
}

@media (min-width: 768px) {
  .user-details {
    display: block;
  }
}

.user-name {
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0;
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-bottom: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar {
    width: 80px;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
    position: static;
    flex-direction: row;
    justify-content: space-between;
  }

  .sidebar-header {
    padding: var(--spacing-md);
    border-bottom: none;
    border-right: 1px solid var(--border-color);
  }

  .nav-menu {
    flex-direction: row;
    padding: var(--spacing-md);
    gap: 0;
    flex: 1;
  }

  .nav-item {
    padding: var(--spacing-md);
    justify-content: center;
    gap: 0;
  }

  .sidebar-footer {
    padding: var(--spacing-md);
    border-top: none;
    border-left: 1px solid var(--border-color);
  }
}

/* Scroll */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-secondary);
}
</style>
