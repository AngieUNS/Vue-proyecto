<template>
  <header class="navbar">
    <div class="navbar-container">
      <!-- Left Section -->
      <div class="navbar-left">
        <h1 class="page-title">{{ currentPageTitle }}</h1>
      </div>

      <!-- Right Section -->
      <div class="navbar-right">
        <!-- Notifications -->
        <button class="icon-btn" @click="toggleNotifications" title="Notificaciones">
          <Bell :size="20" />
          <span class="notification-badge">3</span>
        </button>

        <!-- Search -->
        <div class="search-bar">
          <Search :size="18" />
          <input
            type="text"
            placeholder="Buscar productos..."
            @input="handleSearch"
            @keydown.escape="clearSearch"
          />
        </div>

        <!-- User Menu -->
        <div class="user-menu">
          <button class="user-button" @click="toggleUserMenu">
            <div class="user-avatar">
              <User :size="20" />
            </div>
            <ChevronDown :size="18" />
          </button>

          <!-- Dropdown Menu -->
          <div v-if="showUserMenu" class="dropdown-menu">
            <a href="#" class="dropdown-item">
              <User :size="16" />
              Perfil
            </a>
            <a href="#" class="dropdown-item">
              <Settings :size="16" />
              Configuración
            </a>
            <a href="#" class="dropdown-item">
              <LogOut :size="16" />
              Cerrar Sesión
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Bell, Search, User, ChevronDown, Settings, LogOut } from 'lucide-vue-next'

const router = useRouter()
const showUserMenu = ref(false)

const pageTitle = computed(() => {
  const route = router.currentRoute.value
  const titles = {
    Dashboard: 'Dashboard',
    Products: 'Productos',
    Analytics: 'Análisis',
    Settings: 'Configuración',
  }
  return titles[route.name] || 'Dashboard'
})

const currentPageTitle = computed(() => pageTitle.value)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const toggleNotifications = () => {
  console.log('[Navbar] Notificaciones click')
}

const handleSearch = (event) => {
  console.log('[Navbar] Search:', event.target.value)
}

const clearSearch = () => {
  console.log('[Navbar] Clear search')
}

// Cerrar menú cuando hace click fuera
const closeMenu = () => {
  showUserMenu.value = false
}
</script>

<style scoped>
.navbar {
  background-color: var(--surface);
  border-bottom: 1px solid var(--border-color);
  padding: var(--spacing-md) var(--spacing-lg);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-sm);
}

.navbar-container {
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

.navbar-left {
  flex: 1;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover {
  background-color: var(--surface-secondary);
  color: var(--primary);
}

.notification-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: var(--error);
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  background-color: var(--surface-secondary);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  flex: 1;
  max-width: 250px;
}

.search-bar input {
  background: none;
  border: none;
  color: var(--foreground);
  font-size: 0.875rem;
  width: 100%;
  padding: 0;

  &::placeholder {
    color: var(--text-secondary);
  }

  &:focus {
    outline: none;
  }
}

.user-menu {
  position: relative;
}

.user-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  background-color: var(--surface-secondary);
  border: 1px solid var(--border-color);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.user-button:hover {
  background-color: var(--background);
  color: var(--primary);
}

.user-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: var(--primary);
  color: white;
  border-radius: 50%;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm) 0;
  min-width: 200px;
  margin-top: var(--spacing-sm);
  box-shadow: var(--shadow-lg);
  animation: slideDown 150ms ease-out;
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

.dropdown-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  color: var(--foreground);
  text-decoration: none;
  transition: all var(--transition-fast);
  cursor: pointer;

  &:hover {
    background-color: var(--surface-secondary);
    color: var(--primary);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .navbar {
    padding: var(--spacing-md);
  }

  .navbar-container {
    gap: var(--spacing-md);
  }

  .page-title {
    font-size: 1.25rem;
  }

  .search-bar {
    display: none;
  }

  .navbar-right {
    gap: var(--spacing-sm);
  }
}
</style>
