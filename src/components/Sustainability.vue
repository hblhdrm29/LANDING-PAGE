<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import susImg from '../assets/komitmen.png'

const { t } = useI18n()
</script>

<template>
  <section id="sustainability" class="sustainability">
    <div class="container">
      <div class="sus-grid">
        <!-- AI-generated ESG image -->
        <div class="sus-visual">
          <div class="img-frame">
            <img :src="susImg" alt="Sustainability - reforestation, solar panels and wind turbines" class="sus-img" loading="lazy"/>
            <div class="img-caption">
              {{ t.sustainability.title.includes('Komitmen') 
                ? 'Rehabilitasi lahan, energi terbarukan & program komunitas'
                : 'Land rehabilitation, renewable energy & community programs' }}
            </div>
          </div>
        </div>

        <div class="sus-text">
          <h2>{{ t.sustainability.title }}</h2>
          <div class="accent-line"></div>
          <p>{{ t.sustainability.description }}</p>

          <!-- ESG Badges -->
          <div class="sus-badges">
            <div v-for="badge in t.sustainability.badges" :key="badge" class="sus-badge">
              <span class="badge-check">✓</span>
              {{ badge }}
            </div>
          </div>

          <button class="btn" style="margin-top: 2rem;">{{ t.sustainability.cta }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sustainability {
  background-color: var(--bg-secondary);
}

.sus-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.sus-text { order: 2; }
.sus-visual { order: 1; width: 100%; }

.accent-line {
  width: 60px;
  height: 4px;
  background-color: var(--accent-gold);
  margin-bottom: 1.5rem;
}

p {
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.8;
}

/* ESG Badge list */
.sus-badges {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.sus-badge {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
}

.badge-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(76, 175, 80, 0.15);
  border: 1px solid rgba(76, 175, 80, 0.4);
  color: #4caf50;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

/* AI image */
.img-frame {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border-color);
  box-shadow: 0 16px 48px var(--shadow-color);
}

.sus-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  transition: transform 0.5s ease;
}

.img-frame:hover .sus-img { transform: scale(1.03); }

.img-caption {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 0.75rem 1rem;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
  color: rgba(255,255,255,0.75);
  font-size: 0.75rem;
  font-style: italic;
  text-align: center;
}

@media (max-width: 768px) {
  .sus-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .sus-text { order: 1; }
  .sus-visual { order: 2; }
}
</style>
