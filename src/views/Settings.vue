<template>
  <div class="settings-page">
    <h1>Configuración</h1>

    <!-- Account Settings -->
    <section class="settings-section">
      <div class="section-header">
        <User :size="24" />
        <div>
          <h2>Cuenta</h2>
          <p>Administra tu información personal</p>
        </div>
      </div>

      <div class="settings-form">
        <div class="form-group">
          <label>Nombre Completo</label>
          <input type="text" class="form-input" value="Administrador Dashboard" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" class="form-input" value="admin@dashboard.com" />
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input type="tel" class="form-input" placeholder="+1 (555) 000-0000" />
        </div>
        <button class="btn btn-primary">Guardar Cambios</button>
      </div>
    </section>

    <!-- Notification Settings -->
    <section class="settings-section">
      <div class="section-header">
        <Bell :size="24" />
        <div>
          <h2>Notificaciones</h2>
          <p>Controla qué notificaciones recibes</p>
        </div>
      </div>

      <div class="settings-form">
        <div class="toggle-item">
          <div class="toggle-label">
            <p class="toggle-title">Notificaciones de Productos</p>
            <p class="toggle-desc">Recibe alertas cuando se agregan nuevos productos</p>
          </div>
          <input type="checkbox" class="toggle-checkbox" checked />
        </div>
        <div class="toggle-item">
          <div class="toggle-label">
            <p class="toggle-title">Alertas de Inventario</p>
            <p class="toggle-desc">Notificaciones cuando el inventario es bajo</p>
          </div>
          <input type="checkbox" class="toggle-checkbox" checked />
        </div>
        <div class="toggle-item">
          <div class="toggle-label">
            <p class="toggle-title">Reportes Semanales</p>
            <p class="toggle-desc">Resumen semanal de actividad</p>
          </div>
          <input type="checkbox" class="toggle-checkbox" />
        </div>
        <div class="toggle-item">
          <div class="toggle-label">
            <p class="toggle-title">Notificaciones por Email</p>
            <p class="toggle-desc">Recibe notificaciones por correo electrónico</p>
          </div>
          <input type="checkbox" class="toggle-checkbox" checked />
        </div>
      </div>
    </section>

    <!-- Security Settings -->
    <section class="settings-section">
      <div class="section-header">
        <Lock :size="24" />
        <div>
          <h2>Seguridad</h2>
          <p>Protege tu cuenta</p>
        </div>
      </div>

      <div class="settings-form">
        <div class="form-group">
          <label>Contraseña Actual</label>
          <input type="password" class="form-input" placeholder="Ingresa tu contraseña" />
        </div>
        <div class="form-group">
          <label>Nueva Contraseña</label>
          <input type="password" class="form-input" placeholder="Nueva contraseña" />
        </div>
        <div class="form-group">
          <label>Confirmar Contraseña</label>
          <input type="password" class="form-input" placeholder="Confirma tu contraseña" />
        </div>
        <button class="btn btn-primary">Cambiar Contraseña</button>
      </div>
    </section>

    <!-- Appearance Settings -->
    <section class="settings-section">
      <div class="section-header">
        <Palette :size="24" />
        <div>
          <h2>Apariencia</h2>
          <p>Personaliza tu experiencia</p>
        </div>
      </div>

      <div class="settings-form">
        <div class="form-group">
          <label>Tema</label>
          <div class="theme-selector">
            <button
              v-for="theme in themes"
              :key="theme"
              class="theme-option"
              :class="{ active: selectedTheme === theme }"
              @click="selectedTheme = theme"
            >
              {{ theme === 'light' ? '☀️ Claro' : '🌙 Oscuro' }}
            </button>
          </div>
        </div>
        <div class="form-group">
          <label>Lenguaje</label>
          <select class="form-input">
            <option>Español</option>
            <option>English</option>
            <option>Português</option>
            <option>Français</option>
          </select>
        </div>
      </div>
    </section>

    <!-- Danger Zone -->
    <section class="settings-section danger-section">
      <div class="section-header">
        <AlertTriangle :size="24" />
        <div>
          <h2>Zona de Peligro</h2>
          <p>Acciones irreversibles</p>
        </div>
      </div>

      <div class="danger-actions">
        <button class="btn btn-danger">Eliminar Cuenta</button>
        <button class="btn btn-danger">Cerrar Sesión</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { User, Bell, Lock, Palette, AlertTriangle } from 'lucide-vue-next'

const selectedTheme = ref('light')
const themes = ['light', 'dark']
</script>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  max-width: 800px;
}

h1 {
  margin: 0;
  font-size: 2rem;
}

/* Settings Section */
.settings-section {
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  transition: all var(--transition-base);
}

.settings-section:hover {
  box-shadow: var(--shadow-md);
}

.danger-section {
  border-color: rgba(239, 68, 68, 0.3);
  background-color: rgba(239, 68, 68, 0.05);
}

.section-header {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
}

.section-header svg {
  color: var(--primary);
  flex-shrink: 0;
}

.danger-section .section-header svg {
  color: var(--error);
}

.section-header h2 {
  margin: 0 0 4px 0;
  font-size: 1.25rem;
}

.section-header p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* Form Styling */
.settings-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.form-group label {
  font-weight: 600;
  color: var(--foreground);
  font-size: 0.875rem;
}

.form-input,
.form-input:focus {
  padding: var(--spacing-md);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--background);
  color: var(--foreground);
  font-size: 0.875rem;
  font-family: var(--font-sans);
  transition: all var(--transition-fast);
}

.form-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(31, 58, 147, 0.1);
}

/* Toggle Items */
.toggle-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  background-color: var(--surface-secondary);
  border-radius: var(--radius-md);
  gap: var(--spacing-md);
}

.toggle-label {
  flex: 1;
}

.toggle-title {
  margin: 0;
  font-weight: 600;
  color: var(--foreground);
  font-size: 0.875rem;
}

.toggle-desc {
  margin: 4px 0 0 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.toggle-checkbox {
  width: 44px;
  height: 24px;
  cursor: pointer;
  flex-shrink: 0;
}

/* Theme Selector */
.theme-selector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

.theme-option {
  padding: var(--spacing-md);
  border: 2px solid var(--border-color);
  background-color: var(--background);
  border-radius: var(--radius-md);
  color: var(--foreground);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.theme-option:hover {
  border-color: var(--primary);
  background-color: var(--surface);
}

.theme-option.active {
  border-color: var(--primary);
  background-color: rgba(31, 58, 147, 0.1);
  color: var(--primary);
}

/* Buttons */
.btn {
  padding: var(--spacing-md) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background-color: var(--primary);
  color: white;
  align-self: flex-start;
}

.btn-primary:hover {
  background-color: var(--primary-light);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.btn-danger {
  background-color: var(--error);
  color: white;
  align-self: flex-start;
}

.btn-danger:hover {
  background-color: #dc2626;
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

/* Danger Actions */
.danger-actions {
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 768px) {
  .settings-page {
    gap: var(--spacing-lg);
  }

  h1 {
    font-size: 1.5rem;
  }

  .settings-section {
    padding: var(--spacing-lg);
  }

  .section-header {
    flex-direction: column;
  }

  .section-header svg {
    flex-shrink: 0;
  }

  .theme-selector {
    grid-template-columns: 1fr;
  }

  .btn {
    width: 100%;
  }

  .danger-actions {
    flex-direction: column;
  }

  .btn-danger {
    align-self: stretch;
  }
}
</style>
