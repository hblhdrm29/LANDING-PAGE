<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'
import iconProduction from '../assets/icon-production.svg'
import iconSafety from '../assets/icon-safety.svg'
import iconEmployees from '../assets/icon-employees.svg'
import iconInvestment from '../assets/icon-investment.svg'

const { t } = useI18n()

// Animated counter
const counts = ref([0, 0, 0, 0])
const targets = [2.5, 15, 10, 500]
const animated = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const section = document.getElementById('stats')
  if (!section) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !animated.value) {
        animated.value = true
        targets.forEach((target, i) => {
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current = Math.min(current + increment, target)
            counts.value[i] = current
            if (current >= target) clearInterval(timer)
          }, duration / steps)
        })
      }
    },
    { threshold: 0.3 }
  )
  observer.observe(section)
})

onUnmounted(() => observer?.disconnect())

function formatCount(value: number, idx: number): string {
  if (idx === 0) return value.toFixed(1) + 'M+'
  if (idx === 1) return Math.round(value) + 'M'
  if (idx === 2) return Math.round(value) + ',000+'
  return '$' + Math.round(value) + 'M'
}

// Icon mapping
const icons = [
  { src: iconProduction, alt: 'Production icon' },
  { src: iconSafety, alt: 'Safety icon' },
  { src: iconEmployees, alt: 'Employees icon' },
  { src: iconInvestment, alt: 'Investment icon' },
]

// Stat data with colors
const statColors = [
  { accent: '#8B7355', name: 'production' },
  { accent: '#4caf50', name: 'safety' },
  { accent: '#2196F3', name: 'employees' },
  { accent: '#FFB300', name: 'investment' },
]
</script>

<template>
  <section id="stats" class="stats">
    <div class="container">
      <div class="stats-grid">
        <!-- Stat 1: Production -->
        <div 
          v-for="(stat, idx) in t.stats"
          :key="stat.id"
          class="stat-card"
          :class="{ 'stat-card--highlight': stat.id === 'safety' }"
          :style="{ '--accent-color': statColors[idx].accent } as any"
        >
          <!-- Icon -->
          <div class="stat-icon">
            <img :src="icons[idx].src" :alt="icons[idx].alt" loading="lazy"/>
          </div>

          <!-- Content -->
          <div class="stat-content">
            <div class="stat-value">
              {{ animated ? formatCount(counts[idx], idx) : stat.value }}
            </div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>

          <!-- Safety Badge (only for safety card) -->
          <div v-if="stat.id === 'safety'" class="stat-badge">
            Safety First
          </div>

          <!-- Accent line -->
          <div class="stat-accent-line"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  background-color: var(--bg-primary);
  padding: 5rem 0;
  position: relative;
}

.stats::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 20% 50%, rgba(255,179,0,0.03) 0%, transparent 50%);
  pointer-events: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
  position: relative;
  z-index: 1;
}

/* Stat Card - Base */
.stat-card {
  position: relative;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  animation: statEnter 0.6s ease-out backwards;
  cursor: pointer;
  overflow: hidden;
}

@keyframes statEnter {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-card:nth-child(1) { animation-delay: 0.1s; }
.stat-card:nth-child(2) { animation-delay: 0.2s; }
.stat-card:nth-child(3) { animation-delay: 0.3s; }
.stat-card:nth-child(4) { animation-delay: 0.4s; }

/* Hover effect */
.stat-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent-color);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

/* Stat Card - Highlight (Safety) */
.stat-card--highlight {
  grid-column: span 1;
  grid-row: span 2;
  padding: 2.5rem;
  background: linear-gradient(135deg, var(--bg-card) 0%, rgba(76, 175, 80, 0.05) 100%);
  border: 1.5px solid var(--accent-color);
}

/* Icon */
.stat-icon {
  width: 3.5rem;
  height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(var(--accent-color-rgb), 0.08);
  border-radius: 10px;
  transition: all 0.3s ease;
}

.stat-card--highlight .stat-icon {
  width: 5rem;
  height: 5rem;
  background: rgba(76, 175, 80, 0.12);
}

.stat-icon img {
  width: 60%;
  height: 60%;
  object-fit: contain;
}

.stat-card:hover .stat-icon {
  background: rgba(var(--accent-color-rgb), 0.15);
  transform: scale(1.05);
}

/* Content */
.stat-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stat-value {
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.stat-card--highlight .stat-value {
  font-size: 3.5rem;
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--text-secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

/* Badge (Safety) */
.stat-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(76, 175, 80, 0.15);
  border: 1px solid rgba(76, 175, 80, 0.4);
  border-radius: 20px;
  color: #4caf50;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: fit-content;
}

.stat-badge::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4caf50;
}

/* Accent line */
.stat-accent-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--accent-color);
  transition: height 0.3s ease;
}

.stat-card:hover .stat-accent-line {
  height: 4px;
}

/* Responsive */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .stat-card--highlight {
    grid-column: span 2;
    grid-row: span 1;
  }

  .stat-value {
    font-size: 1.8rem;
  }

  .stat-card--highlight .stat-value {
    font-size: 2.8rem;
  }
}

@media (max-width: 768px) {
  .stats {
    padding: 3rem 0;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .stat-card--highlight {
    grid-column: span 1;
    padding: 2rem;
  }

  .stat-icon {
    width: 2.8rem;
    height: 2.8rem;
  }

  .stat-card--highlight .stat-icon {
    width: 3.5rem;
    height: 3.5rem;
  }

  .stat-value {
    font-size: 1.6rem;
  }

  .stat-card--highlight .stat-value {
    font-size: 2.2rem;
  }
}
</style>
