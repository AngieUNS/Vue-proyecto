<template>
  <div class="stats-card" :class="{ 'is-loading': isLoading }">
    <!-- Loading State -->
    <div v-if="isLoading" class="skeleton-wrapper">
      <div class="skeleton skeleton-icon"></div>
      <div class="skeleton-content">
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-value"></div>
      </div>
    </div>

    <!-- Content -->
    <template v-else>
      <div class="card-header">
        <div class="icon-box" :style="{ backgroundColor: `${color}20` }">
          <component :is="icon" :size="24" :style="{ color }" />
        </div>
        <div v-if="trend" class="trend-badge" :class="trendClass">
          <TrendingUp v-if="trend > 0" :size="16" />
          <TrendingDown v-else :size="16" />
          <span>{{ Math.abs(trend) }}%</span>
        </div>
      </div>

      <div class="card-content">
        <p class="card-label">{{ label }}</p>
        <h3 class="card-value">{{ formattedValue }}</h3>
        <p v-if="description" class="card-description">{{ description }}</p>
      </div>
    </template>
  </div>
</template>

<script setup>
import { Package } from 'lucide-vue-next'
import { computed } from 'vue'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

const props = defineProps({
  icon: {
    type: [Object, Function],
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  color: {
    type: String,
    default: '#1f3a93',
  },
  trend: {
    type: Number,
    default: null,
  },
  description: {
    type: String,
    default: null,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
})

const formattedValue = computed(() => {
  const val = props.value
  if (typeof val === 'number') {
    if (val > 1000) {
      return `$${(val / 1000).toFixed(1)}k`
    }
    return val.toFixed(2)
  }
  return val
})

const trendClass = computed(() => {
  if (!props.trend) return ''
  return props.trend > 0 ? 'trend-positive' : 'trend-negative'
})
</script>

<style scoped>
.stats-card {
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.stats-card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.stats-card:hover .icon-box {
  transform: scale(1.1);
}

.trend-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
}

.trend-positive {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--success);
}

.trend-negative {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--error);
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

.card-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0;
}

.card-description {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin: 0;
}

/* Skeleton Loading */
.skeleton-wrapper {
  display: flex;
  gap: var(--spacing-md);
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
  border-radius: var(--radius-md);
}

.skeleton-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
}

.skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-text {
  width: 60%;
  height: 16px;
}

.skeleton-value {
  width: 80%;
  height: 32px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .stats-card {
    padding: var(--spacing-md);
  }

  .card-value {
    font-size: 1.5rem;
  }

  .icon-box {
    width: 40px;
    height: 40px;
  }
}
</style>
