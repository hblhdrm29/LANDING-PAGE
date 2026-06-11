# AuraMinerals Group - Mining Industry Landing Page

> **A fictional Vue 3 + Vite landing page project showcasing a premium mining and mineral extraction company**

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Vue](https://img.shields.io/badge/Vue-3.5.34-green)
![Vite](https://img.shields.io/badge/Vite-8.0.16-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents

- [About This Project](#about-this-project)
- [Project Features](#project-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Tutorial: Building the Landing Page](#tutorial-building-the-landing-page)
- [Customization Guide](#customization-guide)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Disclaimer](#disclaimer)

---

## About This Project

### 🎯 What is AuraMinerals?

**AuraMinerals Group** is a **fictional mining and mineral extraction company** created as a demonstration project for modern web development practices. This project serves as a **production-ready landing page template** showcasing:

- A global mining operation specializing in critical minerals (Nickel, Gold, Copper, Metallurgical Coal)
- Commitment to sustainable practices and environmental responsibility
- 30+ years of fictional operational experience
- State-of-the-art safety records and green technology investments

### ⚠️ Disclaimer

**This project is entirely fictional.** AuraMinerals Group, its operations, statistics, employees, and all associated information are created for educational and demonstration purposes only. This is NOT a real company, and all data presented is illustrative.

---

## Project Features

### 🚀 Core Features

✅ **Multi-Language Support (i18n)**
- English (EN) & Bahasa Indonesia (ID)
- Real-time language switching
- Persistent language preference (localStorage)

✅ **Dark/Light Theme Switcher**
- Smooth theme transitions (0.35s)
- System preference detection
- Persistent theme preference (localStorage)
- CSS variables-based theming

✅ **Responsive Design**
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Optimized for all devices

✅ **Modern UI Components**
- Fixed sticky navbar with logo
- Smooth scroll behavior with active link tracking
- Hero section with background image
- Bento-grid statistics cards with icons
- Real mineral product showcase
- ESG/Sustainability section
- Contact form + footer

✅ **Animations & Interactions**
- Entrance animations (fade-in, slide-up, stagger)
- Hover effects on cards
- Animated counter for statistics
- Smooth page transitions

✅ **AI-Generated Assets**
- All images created with AI (no stock photos)
- Custom SVG icons for statistics
- Hero, About, Sustainability, and Mineral product visuals

---

## Tech Stack

### Frontend Framework
- **Vue 3.5.34** - Progressive JavaScript framework
- **Vite 8.0.16** - Lightning-fast build tool
- **TypeScript** - Type-safe development

### Styling
- **CSS 3** - Custom properties (CSS variables)
- **Responsive Grid & Flexbox** - Layout system
- **CSS Animations** - Smooth transitions

### State Management
- **Composables** - Vue 3 Composition API
- **localStorage API** - Persistent preferences

### Build & Deployment
- **Vite** - Next-generation build tool
- **npm** - Package manager
- **ESBuild** - Bundler

---

## Getting Started

### Prerequisites

- **Node.js** 16+ (recommended: 18+)
- **npm** 8+ or **yarn**
- **Git** (optional, for version control)

### Installation

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd vue-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Building for Production

```bash
npm run build
```

Output files will be in `dist/` directory, ready for deployment.

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
vue-app/
├── public/                    # Static assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/               # Images & SVG icons
│   │   ├── tambang1.png      # Hero background
│   │   ├── tambang2.png      # About section
│   │   ├── nikel.png         # Mineral: Nickel
│   │   ├── emas.png          # Mineral: Gold
│   │   ├── tembaga.png       # Mineral: Copper
│   │   ├── batubara.png      # Mineral: Coal
│   │   ├── komitmen.png      # Sustainability/ESG
│   │   ├── logo.svg          # AuraMinerals logo
│   │   ├── icon-production.svg
│   │   ├── icon-safety.svg
│   │   ├── icon-employees.svg
│   │   └── icon-investment.svg
│   ├── components/           # Vue components
│   │   ├── Navbar.vue        # Navigation bar
│   │   ├── Hero.vue          # Hero section
│   │   ├── About.vue         # About company
│   │   ├── Operations.vue    # Core operations
│   │   ├── Stats.vue         # Statistics cards
│   │   ├── Sustainability.vue # ESG commitment
│   │   └── Contact.vue       # Contact form + footer
│   ├── composables/          # Vue composables
│   │   ├── useI18n.ts        # i18n logic & translations
│   │   └── useTheme.ts       # Theme switcher logic
│   ├── data/
│   │   └── siteData.ts       # Static site data
│   ├── App.vue               # Root component
│   ├── main.js               # Entry point
│   ├── style.css             # Global styles & theme variables
│   └── vite-env.d.ts         # Vite type definitions
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite configuration
├── README.md                 # This file
└── .gitignore               # Git ignore rules
```

---

## Tutorial: Building the Landing Page

### Step 1: Project Setup (✅ Already Done)

The project was initialized with:
```bash
npx create-vite@latest vue-app --template vue
cd vue-app
npm install
```

### Step 2: Theme System

We use **CSS variables** for theming. Check `src/style.css`:

```css
:root,
[data-theme="dark"] {
  --bg-primary: #121212;
  --text-primary: #f5f5f5;
  --accent-gold: #ffb300;
  /* ... more variables */
}

[data-theme="light"] {
  --bg-primary: #f7f4ef;
  --text-primary: #1a1610;
  /* ... light theme variables */
}
```

To use theme variables in components:
```css
background-color: var(--bg-primary);
color: var(--text-primary);
```

### Step 3: Multi-Language (i18n)

Check `src/composables/useI18n.ts` for translation system:

```ts
const translations = {
  en: {
    nav: { about: 'About', operations: 'Operations', ... },
    hero: { headline: '...', subheadline: '...' },
    // ... all translations
  },
  id: {
    nav: { about: 'Tentang Kami', operations: 'Operasi', ... },
    // ... Indonesian translations
  }
}
```

**Usage in components:**
```vue
<script setup>
const { t } = useI18n()
</script>

<template>
  <h2>{{ t.hero.headline }}</h2>
  <p>{{ t.hero.subheadline }}</p>
</template>
```

### Step 4: Components Architecture

Each section is a separate Vue component:

**Navbar.vue** - Navigation with language & theme switchers
```vue
<script setup>
import { useI18n } from '../composables/useI18n'
import { useTheme } from '../composables/useTheme'

const { t, toggleLocale } = useI18n()
const { theme, toggleTheme } = useTheme()
</script>
```

**Hero.vue** - Full-screen hero section with AI background
```vue
<template>
  <section class="hero" id="hero">
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBg})` }"></div>
    <div class="hero-overlay"></div>
    <!-- Hero content -->
  </section>
</template>
```

**Stats.vue** - Bento grid statistics with animated counters
```vue
<div class="stats-grid">
  <div v-for="(stat, idx) in t.stats" :key="stat.id" class="stat-card">
    <div class="stat-value">{{ formatCount(counts[idx], idx) }}</div>
    <div class="stat-label">{{ stat.label }}</div>
  </div>
</div>
```

### Step 5: localStorage for Preferences

Language and theme preferences are saved to localStorage:

```ts
// In useI18n.ts
const setLocale = (lang: Locale) => {
  _locale.value = lang
  localStorage.setItem('aura-locale', lang)
}

// In useTheme.ts
const setTheme = (t: Theme) => {
  _theme.value = t
  localStorage.setItem('aura-theme', t)
}
```

### Step 6: Animations

CSS animations are applied globally:

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}

.element {
  animation: fadeIn 0.6s ease-out;
}
```

---

## Customization Guide

### 1. Change Company Name

Edit `src/data/siteData.ts`:
```ts
export const siteData = {
  companyName: "Your Company Name",
  // ...
}
```

### 2. Update Content

Edit translations in `src/composables/useI18n.ts`:
```ts
const translations = {
  en: {
    hero: {
      headline: "Your headline here",
      subheadline: "Your subtitle here"
    }
  }
}
```

### 3. Change Colors

Update CSS variables in `src/style.css`:
```css
:root,
[data-theme="dark"] {
  --accent-gold: #YOUR_COLOR;
  --bg-primary: #YOUR_BG;
}
```

### 4. Replace Images

Replace images in `src/assets/`:
- `tambang1.png` - Hero background
- `tambang2.png` - About section
- Mineral images: `nikel.png`, `emas.png`, `tembaga.png`, `batubara.png`
- `komitmen.png` - Sustainability section

### 5. Modify Components

Edit Vue components in `src/components/`:
- Add new sections by creating new `.vue` files
- Import and render in `src/App.vue`
- Follow existing component patterns

### 6. Update Navigation

Edit `src/data/siteData.ts`:
```ts
navLinks: [
  { label: "Your Link", href: "#your-section" },
  // ...
]
```

---

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel automatically detects Vite project
4. Deploy with one click

### Deploy to Netlify

1. Run `npm run build`
2. Connect GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to Static Host

```bash
npm run build
# Upload 'dist' folder to your hosting provider
```

---

## File Size & Performance

### Build Output
```
dist/index.html                    0.45 kB (gzip: 0.29 kB)
dist/assets/index.css             22.17 kB (gzip: 4.64 kB)
dist/assets/index.js              94.24 kB (gzip: 36.29 kB)
dist/assets/*.png                 ~12 MB total (images)
```

### Performance Metrics
- ⚡ Fast initial load (Vite optimization)
- 📱 Mobile-optimized
- ♿ Accessible (semantic HTML, ARIA labels)
- 🌍 SEO-friendly (meta tags, semantic structure)

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Contributing

This is a demonstration/educational project. Feel free to:
- Fork and modify
- Use as a template for your own projects
- Learn from the code structure
- Implement additional features

---

## License

MIT License - Feel free to use for personal and commercial projects.

---

## Disclaimer

**IMPORTANT:** This project is purely fictional and educational.

- ❌ AuraMinerals Group is NOT a real company
- ❌ All statistics and data are fabricated for demonstration
- ❌ The operations, locations, and employees are fictional
- ❌ This project should NOT be used to misrepresent a real business
- ✅ Use this as a template for legitimate landing pages
- ✅ Use this to learn modern web development practices

---

## Project Statistics

| Metric | Value |
|--------|-------|
| **Lines of Code** | ~2,500+ |
| **Vue Components** | 7 |
| **Languages** | 2 (EN, ID) |
| **Theme Modes** | 2 (Dark, Light) |
| **Custom SVG Icons** | 4 |
| **Animations** | 10+ |
| **Responsive Breakpoints** | 4 |
| **Build Time** | ~750ms |

---

## Resources & Tools Used

### Development
- [Vue 3 Documentation](https://vuejs.org)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript](https://www.typescriptlang.org)

### Design & Assets
- AI-generated images (Midjourney/DALL-E style descriptions)
- Custom SVG icons
- CSS animations & transitions

### Hosting & Deployment
- Vercel
- Netlify
- GitHub Pages

---

## FAQ

**Q: Can I use this for my real business?**
A: Yes, absolutely! This is a template. Just replace the fictional content with your actual company information.

**Q: How do I add more languages?**
A: Edit `src/composables/useI18n.ts` and add new language objects in the `translations` object.

**Q: How do I change the color scheme?**
A: Update CSS variables in `src/style.css` or modify theme values in individual component `<style>` blocks.

**Q: Can I use this for a portfolio project?**
A: Yes! This makes an excellent portfolio project showcase for web development skills.

**Q: Is this mobile-friendly?**
A: Yes, fully responsive with mobile-first design principles.

---

## Support & Questions

For questions about this project:
- Check the code comments
- Review component documentation
- Refer to Vue 3 & Vite official docs
- Explore the project structure

---

## Credits

**Created:** June 2026
**Purpose:** Educational / Demonstration
**Status:** Production-Ready

---

**Happy coding! 🚀**
