<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import aboutImg from '../assets/tambang2.png'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-text">
          <h2>{{ t.about.title }}</h2>
          <div class="accent-line"></div>
          <p>{{ t.about.body }}</p>

          <!-- Credentials badges -->
          <div class="badges">
            <span class="badge">ISO 45001</span>
            <span class="badge">ISO 14001</span>
            <span class="badge">30+ {{ t.about.title.includes('Tentang') ? 'Tahun' : 'Years' }}</span>
            <span class="badge">{{ t.about.title.includes('Tentang') ? 'Beroperasi Global' : 'Global Operations' }}</span>
          </div>
        </div>

        <div class="about-visual">
          <!-- Mining company image -->
          <div class="img-frame">
            <img :src="aboutImg" alt="AuraMinerals Group operations" class="about-img" loading="lazy"/>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background-color: var(--bg-secondary);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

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

/* Credential badges */
.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 2rem;
}

.badge {
  display: inline-block;
  padding: 0.3rem 0.85rem;
  border: 1px solid var(--accent-gold);
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--accent-gold);
  background: transparent;
  text-transform: uppercase;
  opacity: 0.85;
}

/* AI image frame */
.about-visual { width: 100%; }

.img-frame {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border-color);
  box-shadow: 0 16px 48px var(--shadow-color);
}

.about-img {
  width: 100%;
  height: auto;
  display: block;
  aspect-ratio: 4/3;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.img-frame:hover .about-img {
  transform: scale(1.03);
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
