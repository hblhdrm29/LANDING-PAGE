<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import heroBg from '../assets/tambang1.png'

const { t } = useI18n()
</script>

<template>
  <section class="hero" id="hero">
    <!-- Mining background image -->
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBg})` }"></div>
    <!-- Dark overlay for text readability -->
    <div class="hero-overlay"></div>
    <!-- Animated particle dots -->
    <div class="hero-particles" aria-hidden="true">
      <span v-for="n in 18" :key="n" class="particle" :style="{
        left: (n * 5.5 % 100) + '%',
        top: (n * 7.3 % 60) + '%',
        animationDelay: (n * 0.38) + 's',
        width: (n % 3 === 0 ? 3 : n % 2 === 0 ? 2 : 1.5) + 'px',
        height: (n % 3 === 0 ? 3 : n % 2 === 0 ? 2 : 1.5) + 'px',
      }"/>
    </div>

    <div class="container hero-content">
      <!-- Eyebrow label -->
      <div class="hero-eyebrow">
        <span class="eyebrow-dot"></span>
        AuraMinerals Group
        <span class="eyebrow-dot"></span>
      </div>

      <h1>{{ t.hero.headline }}</h1>
      <p class="subheadline">{{ t.hero.subheadline }}</p>

      <div class="cta-group">
        <a href="#operations" class="btn" @click.prevent="$el.closest('section').nextElementSibling?.scrollIntoView({ behavior: 'smooth' })">
          {{ t.hero.cta1 }}
        </a>
        <a href="#contact" class="btn btn-outline">
          {{ t.hero.cta2 }}
        </a>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator" aria-hidden="true">
        <div class="scroll-line"></div>
        <div class="scroll-dot"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 0;
}

/* Mining background image */
.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

/* Overlay */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: var(--hero-overlay);
  background-image: linear-gradient(
    to bottom,
    rgba(0,0,0,0.2) 0%,
    rgba(0,0,0,0.1) 40%,
    rgba(0,0,0,0.5) 100%
  );
}

/* Particle dots */
.hero-particles { position: absolute; inset: 0; pointer-events: none; }
.particle {
  position: absolute;
  border-radius: 50%;
  background-color: var(--accent-gold);
  opacity: 0;
  animation: floatParticle 6s ease-in-out infinite;
}
@keyframes floatParticle {
  0%   { opacity: 0; transform: translateY(0); }
  20%  { opacity: 0.6; }
  80%  { opacity: 0.3; }
  100% { opacity: 0; transform: translateY(-40px); }
}

/* Content */
.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding-top: 80px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent-gold);
  margin-bottom: 1.5rem;
  opacity: 0.9;
}
.eyebrow-dot {
  display: inline-block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent-gold);
}

h1 {
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  color: #ffffff;
  text-shadow: 0 2px 20px rgba(0,0,0,0.6);
  margin-bottom: 1.5rem;
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.subheadline {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: rgba(255, 255, 255, 0.82);
  margin-bottom: 2.5rem;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.7;
}

.cta-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Scroll indicator */
.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-top: 4rem;
  opacity: 0.5;
}
.scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, transparent, var(--accent-gold));
  animation: scrollPulse 2s ease-in-out infinite;
}
.scroll-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-gold);
  animation: scrollPulse 2s ease-in-out infinite 0.3s;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}
</style>
