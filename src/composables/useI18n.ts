import { ref, computed, readonly } from 'vue'

export type Locale = 'en' | 'id'

// ─── Translation dictionary ────────────────────────────────────────────────
const translations = {
  en: {
    nav: {
      about: 'About',
      operations: 'Operations',
      stats: 'Stats',
      sustainability: 'Sustainability',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    hero: {
      headline: 'Powering the Future, Responsibly.',
      subheadline: 'Global leaders in sustainable resource extraction and critical minerals.',
      cta1: 'Explore Operations',
      cta2: 'Contact Us',
    },
    about: {
      title: 'About AuraMinerals Group',
      body: 'AuraMinerals Group has been at the forefront of the global mining sector for over 30 years. We combine cutting-edge technology with rigorous safety and environmental standards to supply the resources that build the modern world.',
    },
    operations: {
      title: 'Core Operations',
      items: [
        { id: 'nickel', name: 'Nickel', description: 'Driving the electric vehicle revolution with high-grade nickel production.' },
        { id: 'gold',   name: 'Gold',   description: 'Operating tier-1 gold assets with exceptional safety records.' },
        { id: 'copper', name: 'Copper', description: 'Supplying the essential conductive material for global electrification.' },
        { id: 'coal',   name: 'Metallurgical Coal', description: 'High-quality coal essential for global steel production.' },
      ],
    },
    stats: [
      { id: 'production', value: '2.5M+', label: 'Tons Annual Production' },
      { id: 'safety',     value: '15M',   label: 'LTI-Free Hours' },
      { id: 'employees',  value: '10,000+', label: 'Global Employees' },
      { id: 'investment', value: '$500M', label: 'Green Tech Investment' },
    ],
    sustainability: {
      title: 'Commitment to Tomorrow',
      description: 'Our operations are built on the principle of Zero Harm. We are committed to achieving net-zero emissions by 2050, extensive land rehabilitation, and empowering local communities.',
      cta: 'Read ESG Report',
      badges: ['Zero Harm Policy', 'Net-Zero by 2050', 'Land Rehabilitation', 'Community Empowerment'],
    },
    contact: {
      title: 'Partner with Us',
      subtitle: 'Interested in our operations or looking for investment opportunities? Contact our corporate team.',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email Address',
      messagePlaceholder: 'Your Message',
      sendBtn: 'Send Inquiry',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },

  id: {
    nav: {
      about: 'Tentang Kami',
      operations: 'Operasi',
      stats: 'Statistik',
      sustainability: 'Keberlanjutan',
      contact: 'Kontak',
      cta: 'Hubungi Kami',
    },
    hero: {
      headline: 'Menggerakkan Masa Depan, Dengan Bertanggung Jawab.',
      subheadline: 'Pemimpin global dalam ekstraksi sumber daya berkelanjutan dan mineral kritis.',
      cta1: 'Jelajahi Operasi',
      cta2: 'Hubungi Kami',
    },
    about: {
      title: 'Tentang AuraMinerals Group',
      body: 'AuraMinerals Group telah berada di garis terdepan sektor pertambangan global selama lebih dari 30 tahun. Kami menggabungkan teknologi mutakhir dengan standar keselamatan dan lingkungan yang ketat untuk menyediakan sumber daya yang membangun dunia modern.',
    },
    operations: {
      title: 'Operasi Utama',
      items: [
        { id: 'nickel', name: 'Nikel',  description: 'Mendorong revolusi kendaraan listrik dengan produksi nikel berkadar tinggi.' },
        { id: 'gold',   name: 'Emas',   description: 'Mengoperasikan aset emas kelas satu dengan catatan keselamatan luar biasa.' },
        { id: 'copper', name: 'Tembaga', description: 'Menyediakan bahan konduktif esensial untuk elektrifikasi global.' },
        { id: 'coal',   name: 'Batu Bara Metalurgi', description: 'Batu bara berkualitas tinggi yang penting untuk produksi baja dunia.' },
      ],
    },
    stats: [
      { id: 'production', value: '2,5 Jt+', label: 'Ton Produksi Tahunan' },
      { id: 'safety',     value: '15 Jt',   label: 'Jam Bebas Cedera Serius' },
      { id: 'employees',  value: '10.000+', label: 'Karyawan Global' },
      { id: 'investment', value: '$500 Jt', label: 'Investasi Teknologi Hijau' },
    ],
    sustainability: {
      title: 'Komitmen untuk Masa Depan',
      description: 'Operasi kami dibangun di atas prinsip Zero Harm. Kami berkomitmen untuk mencapai emisi nol bersih pada 2050, rehabilitasi lahan yang ekstensif, dan pemberdayaan komunitas lokal.',
      cta: 'Baca Laporan ESG',
      badges: ['Kebijakan Zero Harm', 'Net-Zero pada 2050', 'Rehabilitasi Lahan', 'Pemberdayaan Komunitas'],
    },
    contact: {
      title: 'Bermitra dengan Kami',
      subtitle: 'Tertarik dengan operasi kami atau mencari peluang investasi? Hubungi tim korporat kami.',
      namePlaceholder: 'Nama Lengkap',
      emailPlaceholder: 'Alamat Email',
      messagePlaceholder: 'Pesan Anda',
      sendBtn: 'Kirim Pertanyaan',
      emailLabel: 'Email',
      phoneLabel: 'Telepon',
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
    },
  },
} as const

// ─── Singleton reactive state (shared across all components) ───────────────
const _locale = ref<Locale>((localStorage.getItem('aura-locale') as Locale) ?? 'en')

export function useI18n() {
  const locale = _locale

  const t = computed(() => translations[_locale.value])

  const setLocale = (lang: Locale) => {
    _locale.value = lang
    localStorage.setItem('aura-locale', lang)
    document.documentElement.setAttribute('lang', lang)
  }

  const toggleLocale = () => setLocale(_locale.value === 'en' ? 'id' : 'en')

  return { locale: readonly(locale), t, setLocale, toggleLocale }
}
