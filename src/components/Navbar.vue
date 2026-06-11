<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useTheme } from '../composables/useTheme'
import logoSvg from '../assets/logo.svg'

const { locale, t, toggleLocale } = useI18n()
const { theme, toggleTheme } = useTheme()

// --- Scroll state ---
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('hero')

const handleScroll = () => {
  isScrolled.value = window.scrollY > 60
  const sections = ['about', 'operations', 'stats', 'sustainability', 'contact']
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i])
    if (el && el.getBoundingClientRect().top <= 120) {
      activeSection.value = sections[i]
      return
    }
  }
  activeSection.value = 'hero'
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const scrollTo = (href: string) => {
  const el = document.getElementById(href.replace('#', ''))
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  isMobileMenuOpen.value = false
}

const isActive = (href: string) => activeSection.value === href.replace('#', '')

const navKeys = ['about', 'operations', 'stats', 'sustainability', 'contact'] as const
const navHrefs: Record<string, string> = {
  about: '#about', operations: '#operations', stats: '#stats',
  sustainability: '#sustainability', contact: '#contact',
}
</script>

<template>
  <header :class="['navbar', { 'navbar--scrolled': isScrolled }]" role="banner">
    <div class="navbar__container">

      <!-- Logo -->
      <a class="navbar__brand" href="#" @click.prevent="scrollTo('#hero')" aria-label="AuraMinerals Group">
        <img :src="logoSvg" alt="AuraMinerals Group Logo" class="navbar__logo" width="120" height="40" />
      </a>

      <!-- Desktop Nav -->
      <nav class="navbar__nav" aria-label="Main Navigation">
        <ul class="navbar__links" role="list">
          <li v-for="key in navKeys" :key="key">
            <a
              :href="navHrefs[key]"
              :class="['navbar__link', { 'navbar__link--active': isActive(navHrefs[key]) }]"
              @click.prevent="scrollTo(navHrefs[key])"
            >
              {{ t.nav[key as keyof typeof t.nav] }}
              <span class="navbar__link-indicator" aria-hidden="true"></span>
            </a>
          </li>
        </ul>
      </nav>

      <!-- Controls group -->
      <div class="navbar__controls">
        <!-- Theme toggle -->
        <button
          class="ctrl-btn"
          @click="toggleTheme"
          :aria-label="theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          :title="theme === 'dark' ? 'Light Mode' : 'Dark Mode'"
        >
          <span v-if="theme === 'dark'" class="ctrl-icon">
            <!-- Sun icon -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          </span>
          <span v-else class="ctrl-icon">
            <!-- Moon icon -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </span>
        </button>

        <!-- Language toggle -->
        <button
          class="ctrl-btn lang-btn"
          @click="toggleLocale"
          :aria-label="`Switch to ${locale === 'en' ? 'Bahasa Indonesia' : 'English'}`"
          :title="`Switch to ${locale === 'en' ? 'Bahasa Indonesia' : 'English'}`"
        >
          <span class="lang-label">{{ locale === 'en' ? 'ID' : 'EN' }}</span>
          <span class="lang-divider">|</span>
          <span class="lang-active">{{ locale === 'en' ? 'EN' : 'ID' }}</span>
        </button>

        <!-- CTA -->
        <a
          href="#contact"
          class="navbar__cta btn"
          @click.prevent="scrollTo('#contact')"
        >
          {{ t.nav.cta }}
        </a>

        <!-- Hamburger -->
        <button
          class="navbar__hamburger"
          :class="{ 'navbar__hamburger--open': isMobileMenuOpen }"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle menu"
        >
          <span class="bar bar--top"></span>
          <span class="bar bar--mid"></span>
          <span class="bar bar--bot"></span>
        </button>
      </div>
    </div>

    <!-- Mobile dropdown -->
    <Transition name="mobile-menu">
      <div v-if="isMobileMenuOpen" class="navbar__mobile" id="mobile-menu">
        <ul class="navbar__mobile-links" role="list">
          <li v-for="key in navKeys" :key="key">
            <a
              :href="navHrefs[key]"
              :class="['navbar__mobile-link', { 'navbar__mobile-link--active': isActive(navHrefs[key]) }]"
              @click.prevent="scrollTo(navHrefs[key])"
            >
              <span class="mobile-link-dot"></span>
              {{ t.nav[key as keyof typeof t.nav] }}
            </a>
          </li>
        </ul>
        <!-- Mobile controls row -->
        <div class="navbar__mobile-controls">
          <button class="ctrl-btn" @click="toggleTheme" :aria-label="theme === 'dark' ? 'Light Mode' : 'Dark Mode'">
            <span v-if="theme === 'dark'">☀️ Light</span>
            <span v-else>🌙 Dark</span>
          </button>
          <button class="ctrl-btn lang-btn" @click="toggleLocale">
            {{ locale === 'en' ? '🇮🇩 Bahasa Indonesia' : '🇬🇧 English' }}
          </button>
        </div>
        <a href="#contact" class="btn navbar__mobile-cta" @click.prevent="scrollTo('#contact')">
          {{ t.nav.cta }}
        </a>
      </div>
    </Transition>

    <!-- Backdrop -->
    <Transition name="fade">
      <div v-if="isMobileMenuOpen" class="navbar__backdrop" @click="isMobileMenuOpen = false" aria-hidden="true"/>
    </Transition>
  </header>
</template>

<style scoped>
/* ─── Base ───────────────────────────────────────────────────── */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  transition: background-color 0.35s ease, box-shadow 0.35s ease;
  background-color: transparent;
}

.navbar--scrolled {
  background-color: var(--navbar-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.4), 0 1px 0 rgba(255, 179, 0, 0.12);
}

/* ─── Container ──────────────────────────────────────────────── */
.navbar__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* ─── Brand ──────────────────────────────────────────────────── */
.navbar__brand { display: flex; align-items: center; flex-shrink: 0; text-decoration: none; }
.navbar__brand:hover { opacity: 0.85; }
.navbar__logo { display: block; height: 38px; width: auto; }

/* ─── Nav links ──────────────────────────────────────────────── */
.navbar__nav { display: flex; flex: 1; justify-content: center; }
.navbar__links { display: flex; gap: 0.15rem; list-style: none; align-items: center; }

.navbar__link {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 0.45rem 0.8rem;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.2s ease;
  gap: 3px;
}
.navbar__link:hover { color: var(--accent-gold); }
.navbar__link--active { color: var(--accent-gold); }

.navbar__link-indicator {
  display: block;
  height: 2px;
  width: 0;
  background: var(--accent-gold);
  border-radius: 2px;
  transition: width 0.25s ease;
}
.navbar__link:hover .navbar__link-indicator,
.navbar__link--active .navbar__link-indicator { width: 100%; }

/* ─── Controls group ─────────────────────────────────────────── */
.navbar__controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

/* ─── Control buttons (theme + lang) ────────────────────────── */
.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.7rem;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  color: var(--text-primary);
  cursor: pointer;
  font-size: 0.8rem;
  font-family: var(--font-main);
  font-weight: 500;
  letter-spacing: 0.04em;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
}
.ctrl-btn:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
}

.ctrl-icon { display: flex; align-items: center; }

/* Language button styling */
.lang-label { color: var(--text-secondary); font-size: 0.75rem; }
.lang-divider { color: var(--border-color); margin: 0 1px; }
.lang-active { color: var(--accent-gold); font-weight: 700; }

/* ─── CTA ────────────────────────────────────────────────────── */
.navbar__cta {
  padding: 0.5rem 1.2rem;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

/* ─── Hamburger ──────────────────────────────────────────────── */
.navbar__hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  background: none;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  cursor: pointer;
  padding: 8px;
  flex-shrink: 0;
  transition: border-color 0.2s ease;
}
.navbar__hamburger:hover { border-color: var(--accent-gold); }

.bar {
  display: block;
  width: 20px;
  height: 2px;
  background-color: var(--text-primary);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform-origin: center;
}
.navbar__hamburger:hover .bar { background-color: var(--accent-gold); }
.navbar__hamburger--open .bar--top { transform: translateY(7px) rotate(45deg); }
.navbar__hamburger--open .bar--mid { opacity: 0; transform: scaleX(0); }
.navbar__hamburger--open .bar--bot { transform: translateY(-7px) rotate(-45deg); }

/* ─── Mobile Dropdown ────────────────────────────────────────── */
.navbar__mobile {
  position: absolute;
  top: 70px; left: 0; right: 0;
  background-color: var(--bg-secondary);
  border-top: 1px solid rgba(255, 179, 0, 0.2);
  border-bottom: 1px solid var(--border-color);
  padding: 1.5rem 2rem 2rem;
  z-index: 999;
  backdrop-filter: blur(16px);
}

.navbar__mobile-links {
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.navbar__mobile-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  border-bottom: 1px solid var(--border-color);
  transition: color 0.2s ease;
}
.navbar__mobile-link:hover,
.navbar__mobile-link--active { color: var(--accent-gold); }

.mobile-link-dot {
  display: block;
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--border-color);
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}
.navbar__mobile-link:hover .mobile-link-dot,
.navbar__mobile-link--active .mobile-link-dot { background: var(--accent-gold); }

.navbar__mobile-controls {
  display: flex;
  gap: 0.75rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.navbar__mobile-cta {
  width: 100%;
  text-align: center;
  display: block;
  margin-top: 0.5rem;
}

/* ─── Backdrop ───────────────────────────────────────────────── */
.navbar__backdrop {
  position: fixed;
  inset: 70px 0 0 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 998;
}

/* ─── Transitions ────────────────────────────────────────────── */
.mobile-menu-enter-active, .mobile-menu-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.mobile-menu-enter-from, .mobile-menu-leave-to { opacity: 0; transform: translateY(-8px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ─── Responsive ─────────────────────────────────────────────── */
@media (max-width: 900px) {
  .navbar__nav { display: none; }
  .navbar__cta { display: none; }
  .navbar__hamburger { display: flex; }
  /* show only theme + lang on mobile controls, hide full CTA */
}

@media (min-width: 901px) {
  .navbar__mobile, .navbar__backdrop { display: none !important; }
}
</style>
