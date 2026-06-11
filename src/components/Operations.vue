<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import mineralNickel from '../assets/nikel.png'
import mineralGold from '../assets/emas.png'
import mineralCopper from '../assets/tembaga.png'
import mineralCoal from '../assets/batubara.png'

const { t } = useI18n()

// Map mineral images
const mineralImages = {
  nickel: mineralNickel,
  gold: mineralGold,
  copper: mineralCopper,
  coal: mineralCoal,
}

// Color scheme untuk setiap komoditas
const commodityColors = {
  nickel: '#66bb6a',
  gold: '#ffb300',
  copper: '#ff6f00',
  coal: '#616161',
}
</script>

<template>
  <section id="operations" class="operations">
    <div class="container">
      <div class="section-header">
        <h2>{{ t.operations.title }}</h2>
        <div class="accent-line center"></div>
        <p class="section-sub">
          {{ t.operations.title.includes('Utama') 
            ? 'Portofolio mineral kritis kami yang mendorong ekonomi global'
            : 'Our critical minerals portfolio powering the global economy' }}
        </p>
      </div>

      <div class="operations-grid">
        <div
          v-for="item in t.operations.items"
          :key="item.id"
          class="operation-card"
          :style="{ '--card-color': commodityColors[item.id as keyof typeof commodityColors] } as any"
        >
          <!-- Mineral image background -->
          <div class="card-image-wrapper">
            <img
              :src="mineralImages[item.id as keyof typeof mineralImages]"
              :alt="`${item.name} mineral`"
              class="card-mineral-image"
              loading="lazy"
            />
            <!-- Overlay gradient -->
            <div class="card-overlay"></div>
          </div>

          <!-- Content -->
          <div class="card-content">
            <h3>{{ item.name }}</h3>
            <p class="card-description">{{ item.description }}</p>
            
            <div class="card-footer">
              <span class="card-tag">{{ t.operations.title.includes('Utama') ? 'Aktif' : 'Active' }}</span>
              <span class="card-arrow">→</span>
            </div>
          </div>

          <!-- Accent border -->
          <div class="card-accent-border"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.operations {
  background-color: var(--bg-primary);
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-sub {
  color: var(--text-secondary);
  font-size: 1rem;
  margin-top: 1rem;
  max-width: 560px;
  margin-left: auto;
  margin-right: auto;
}

.accent-line.center {
  margin: 0.75rem auto 0;
  width: 60px;
  height: 4px;
  background-color: var(--accent-gold);
  border-radius: 2px;
}

.operations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

/* Card styling */
.operation-card {
  position: relative;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: pointer;
}

.operation-card:hover {
  transform: translateY(-12px);
  border-color: var(--card-color);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(var(--card-color-rgb), 0.2);
}

/* Mineral image section */
.card-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
}

.card-mineral-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.operation-card:hover .card-mineral-image {
  transform: scale(1.08);
}

/* Overlay gradient */
.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(0, 0, 0, 0.3) 50%,
    rgba(0, 0, 0, 0.7) 100%
  );
  pointer-events: none;
}

/* Content section */
.card-content {
  padding: 1.75rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

h3 {
  margin: 0;
  color: var(--text-primary);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.card-description {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  flex: 1;
  margin: 0;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.card-tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--card-color);
  background: rgba(var(--card-color-rgb), 0.1);
  padding: 0.35rem 0.8rem;
  border-radius: 12px;
  border: 1px solid rgba(var(--card-color-rgb), 0.3);
}

.card-arrow {
  color: var(--card-color);
  font-size: 1.3rem;
  font-weight: 700;
  transition: transform 0.3s ease;
}

.operation-card:hover .card-arrow {
  transform: translateX(6px);
}

/* Accent border bottom */
.card-accent-border {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--card-color);
  transition: height 0.3s ease;
}

.operation-card:hover .card-accent-border {
  height: 5px;
}

/* Responsive */
@media (max-width: 768px) {
  .operations-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }

  .card-content {
    padding: 1.25rem;
  }

  h3 {
    font-size: 1.1rem;
  }

  .card-description {
    font-size: 0.85rem;
  }
}
</style>
