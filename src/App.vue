<script setup lang="ts">
import { useTheme } from './composables/useTheme'
import { useI18n } from './composables/useI18n'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Operations from './components/Operations.vue'
import Stats from './components/Stats.vue'
import Sustainability from './components/Sustainability.vue'
import Contact from './components/Contact.vue'

// Initialize persisted preferences on app start
const { theme } = useTheme()
const { locale } = useI18n()

// Set lang attribute on html element
document.documentElement.setAttribute('lang', locale.value)
</script>

<template>
  <div :data-theme="theme">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Operations />
      <Stats />
      <Sustainability />
      <Contact />
    </main>
  </div>
</template>

<style>
/* Remove default #app constraints from old template */
#app {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  text-align: left;
  border: none;
}
</style>
