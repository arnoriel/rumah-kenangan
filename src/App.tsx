import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, type ReactNode } from 'react'
import {
  MapPin, Star, Wifi, Coffee, Utensils, Wind, ArrowRight,
  Phone, Mail, Instagram, Menu, X, ChevronDown, Heart,
  Clock, Users, CheckCircle, MessageCircle, Bed, Leaf,
} from 'lucide-react'
import './index.css'

// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────

const ROOMS = [
  {
    name: 'Kamar Jati',
    subtitle: 'Nuansa kayu tua yang menenangkan',
    price: 280_000,
    size: '20 m²',
    guests: 2,
    gradient: 'linear-gradient(145deg,rgba(122,61,30,0.65) 0%,rgba(200,97,74,0.55) 55%,rgba(226,168,112,0.45) 100%)',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    tags: ['King Bed', 'AC', 'Kamar Mandi Dalam', 'WiFi'],
    featured: true,
  },
  {
    name: 'Kamar Bambu',
    subtitle: 'Segar, alami, penuh cahaya pagi',
    price: 200_000,
    size: '16 m²',
    guests: 2,
    gradient: 'linear-gradient(145deg,rgba(59,96,64,0.65) 0%,rgba(122,148,104,0.55) 55%,rgba(181,201,160,0.45) 100%)',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80',
    tags: ['Double Bed', 'AC', 'Kamar Mandi Luar', 'WiFi'],
    featured: false,
  },
  {
    name: 'Kamar Seruni',
    subtitle: 'Cozy, simpel, dan bisa buat rebahan seharian',
    price: 160_000,
    size: '12 m²',
    guests: 2,
    gradient: 'linear-gradient(145deg,rgba(168,100,67,0.65) 0%,rgba(226,185,126,0.55) 55%,rgba(240,217,187,0.45) 100%)',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
    tags: ['Twin Bed', 'Kipas', 'Kamar Mandi Luar', 'WiFi'],
    featured: false,
  },
]

const TESTIMONIALS = [
  {
    name: 'Budi Santoso',
    city: 'Jakarta',
    rating: 5,
    text: 'Tempatnya beneran kayak rumah sendiri. Ibu Sari ramah banget, sarapannya enak, dan harganya worth it banget buat backpacker kayak aku.',
    stay: 'Kamar Bambu · 3 malam',
    initials: 'BS',
    color: '#C8614A',
  },
  {
    name: 'Ratna Dewi',
    city: 'Surabaya',
    rating: 5,
    text: 'Sudah 3× balik ke sini. Lokasinya strategis, kamarnya bersih, suasananya homey banget. Gak bakal nyesel deh kalau nginep di sini.',
    stay: 'Kamar Jati · 5 malam',
    initials: 'RD',
    color: '#7A9468',
  },
  {
    name: 'Thomas van Dijk',
    city: 'Netherlands',
    rating: 5,
    text: 'Very authentic local experience. The hosts are incredibly kind. This is exactly what I was looking for — real Indonesian hospitality.',
    stay: 'Kamar Seruni · 7 malam',
    initials: 'TV',
    color: '#8B6914',
  },
  {
    name: 'Citra Lestari',
    city: 'Bandung',
    rating: 5,
    text: 'Rumah Kenangan memang bikin kangen. Tiap kali ke sini ngerasa diterima banget, bukan sekadar tamu. Highly recommended!',
    stay: 'Kamar Jati · 2 malam',
    initials: 'CL',
    color: '#A34B38',
  },
]

const FACILITIES = [
  { icon: Coffee,   label: 'Sarapan Gratis',    desc: 'Tiap pagi, selama menginap' },
  { icon: Wifi,     label: 'WiFi Kenceng',       desc: 'Cocok buat WFH atau rebahan' },
  { icon: Utensils, label: 'Dapur Bersama',      desc: 'Masak sendiri? Silakan!' },
  { icon: Wind,     label: 'AC & Kipas',         desc: 'Tidur nyaman tanpa gerah' },
  { icon: MapPin,   label: 'Lokasi Strategis',   desc: 'Dekat pusat kota & wisata' },
  { icon: Clock,    label: 'Check-in 24 Jam',    desc: 'Datang kapan aja, kita siap' },
  { icon: Heart,    label: 'Suasana Homey',      desc: 'Bukan hotel biasa' },
  { icon: Users,    label: 'Host Lokal Asli',    desc: 'Tanya wisata? Kami ahlinya' },
]

const GALLERY = [
  {
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    label: 'Ruang Tamu',
    span: 'col-span-2 row-span-2',
  },
  {
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    label: 'Kamar Jati',
    span: 'col-span-1 row-span-1',
  },
  {
    image: 'https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=600&q=80',
    label: 'Taman Belakang',
    span: 'col-span-1 row-span-1',
  },
  {
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    label: 'Sarapan Pagi',
    span: 'col-span-1 row-span-1',
  },
  {
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80',
    label: 'Sudut Baca',
    span: 'col-span-1 row-span-1',
  },
  {
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    label: 'Dapur Bersama',
    span: 'col-span-2 row-span-1',
  },
]

// ─────────────────────────────────────────────
//  ANIMATION VARIANTS
// ─────────────────────────────────────────────

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
}

const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
}

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
}

// ─────────────────────────────────────────────
//  SECTION WRAPPER (scroll trigger)
// ─────────────────────────────────────────────

function Section({
  children,
  id,
  className = '',
  variant = 'stagger',
}: {
  children: ReactNode
  id?: string
  className?: string
  variant?: 'stagger' | 'fadeIn'
}) {
  const ref  = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variant === 'stagger' ? stagger : fadeIn}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// ─────────────────────────────────────────────
//  DECORATIVE ELEMENTS
// ─────────────────────────────────────────────

const DecorCircles = ({ className = '', color = 'white', opacity = 0.15 }: { className?: string; color?: string; opacity?: number }) => (
  <svg className={`absolute pointer-events-none ${className}`} width="220" height="220" viewBox="0 0 220 220" aria-hidden>
    <circle cx="110" cy="110" r="100" stroke={color} strokeWidth="1"   fill="none" opacity={opacity} />
    <circle cx="110" cy="110" r="72"  stroke={color} strokeWidth="1"   fill="none" opacity={opacity} strokeDasharray="4 8" />
    <circle cx="110" cy="110" r="44"  stroke={color} strokeWidth="1"   fill="none" opacity={opacity} />
    <circle cx="110" cy="110" r="16"  fill={color} opacity={opacity * 0.6} />
  </svg>
)

const WaveDivider = ({ flip = false, topColor = '#F5EAD8', bottomColor = '#3A1D0B' }: { flip?: boolean; topColor?: string; bottomColor?: string }) => (
  <div className="relative h-16 overflow-hidden" style={{ background: flip ? topColor : bottomColor }}>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden>
      {flip
        ? <path d="M0,32 C360,0 1080,64 1440,32 L1440,0 L0,0 Z" fill={bottomColor} />
        : <path d="M0,32 C360,64 1080,0 1440,32 L1440,0 L0,0 Z" fill={topColor} />
      }
    </svg>
  </div>
)

// ─────────────────────────────────────────────
//  APP
// ─────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', contact: '', checkin: '', checkout: '', room: '', message: '' })
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleWA = () => {
    const msg = `Halo Rumah Kenangan! 👋\n\nSaya *${formData.name}* ingin menanyakan ketersediaan kamar:\n\n📅 Check-in: ${formData.checkin || '-'}\n📅 Check-out: ${formData.checkout || '-'}\n🛏 Kamar: ${formData.room || '-'}\n📱 Kontak: ${formData.contact}\n\n💬 ${formData.message || 'Tolong informasikan harga dan ketersediaan. Terima kasih!'}`
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank')
    setFormSent(true)
  }

  const navLinks = ['Kamar', 'Fasilitas', 'Cerita Kami', 'Galeri']

  return (
    <div className="bg-cream-light font-body overflow-x-hidden">

      {/* ══════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream-light/96 backdrop-blur-lg shadow-sm border-b border-cream-dark/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a href="#" className="font-display text-xl md:text-2xl font-medium text-bark-dark tracking-tight">
            Rumah{' '}
            <span className="text-terracotta italic font-light">Kenangan</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm text-bark/70 hover:text-terracotta transition-colors duration-200 font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#pesan"
            className="hidden md:inline-flex items-center gap-2 bg-terracotta text-cream-light text-sm font-medium px-5 py-2.5 rounded-full hover:bg-terracotta-dark transition-colors duration-200 shadow-md shadow-terracotta/20"
          >
            <MessageCircle size={14} />
            Pesan Sekarang
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden p-1.5 rounded-lg text-bark-dark"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="md:hidden bg-cream-light border-t border-cream-dark/50 px-5 py-5 flex flex-col gap-3 overflow-hidden"
            >
              {navLinks.map(item => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-bark font-medium text-base py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="#pesan"
                className="mt-2 bg-terracotta text-cream-light text-center py-3 rounded-full font-medium flex items-center justify-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle size={14} />
                Pesan Sekarang
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* BG photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&q=80)' }}
        />

        {/* Dark gradient overlay — preserves legibility + brand color */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(130deg,rgba(58,29,11,0.92) 0%,rgba(122,61,30,0.80) 30%,rgba(200,97,74,0.65) 65%,rgba(226,185,126,0.55) 100%)' }}
        />

        {/* Noise overlay */}
        <div className="absolute inset-0 bg-noise opacity-[0.07]" />

        {/* Glow orbs */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #E2B97E 0%, transparent 65%)' }} />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, #C8614A 0%, transparent 65%)' }} />

        {/* Decorative circles top-right */}
        <DecorCircles className="top-20 right-10 md:right-28 opacity-100" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-24 pb-16 w-full grid md:grid-cols-[1fr_420px] gap-10 md:gap-16 items-center">

          {/* LEFT: Headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-cream-light/90 text-xs font-medium px-4 py-2 rounded-full mb-7 tracking-wide"
            >
              <MapPin size={11} />
              Yogyakarta, Indonesia
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease }}
              className="font-display text-[clamp(2.8rem,8vw,5.5rem)] text-cream-light font-light leading-[1.04] mb-7"
            >
              Pulang,<br />
              <em className="font-light">walau baru</em><br />
              pertama datang.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-cream-light/75 text-base md:text-lg leading-relaxed max-w-md mb-9"
            >
              Guesthouse budget-friendly di jantung Jogja. Bukan sekadar tempat tidur — ini pengalaman yang bakal kamu rindukan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#kamar"
                className="inline-flex items-center gap-2 bg-cream-light text-bark-dark font-medium px-6 py-3.5 rounded-full hover:bg-sand transition-colors shadow-xl"
              >
                Lihat Kamar <ArrowRight size={15} />
              </a>
              <a
                href="#pesan"
                className="inline-flex items-center gap-2 border border-cream-light/40 text-cream-light font-medium px-6 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Pesan Sekarang
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-9 flex items-center gap-3"
            >
              <div className="flex -space-x-1">
                {['BS','RD','TV'].map((i, idx) => (
                  <div
                    key={idx}
                    className="w-8 h-8 rounded-full border-2 border-cream-dark/30 flex items-center justify-center text-[10px] font-semibold text-white"
                    style={{ background: ['#C8614A','#7A9468','#8B6914'][idx] }}
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-cream-light/75 text-sm">
                <div className="flex">
                  {[1,2,3,4,5].map(s => <Star key={s} size={13} className="text-sand fill-sand" />)}
                </div>
                <span><strong className="text-cream-light">4.9</strong> · 200+ tamu senang</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="hidden md:flex flex-col gap-4"
          >
            {/* Featured room preview with actual photo */}
            <div className="relative rounded-3xl overflow-hidden h-[280px] shadow-2xl">
              {/* Real photo */}
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"
                alt="Kamar Jati"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg,rgba(122,61,30,0.45) 0%,rgba(200,97,74,0.35) 55%,rgba(226,168,112,0.25) 100%)' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-bark-dark/80 via-transparent to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="bg-terracotta text-cream-light text-[11px] font-semibold px-3 py-1 rounded-full">
                  Terpopuler
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-cream-light/50 text-[11px] uppercase tracking-widest mb-1">Kamar Unggulan</div>
                <div className="font-display text-cream-light text-[1.6rem] leading-tight mb-3">Kamar Jati</div>
                <div className="flex items-center justify-between">
                  <div className="text-cream-light/80 text-sm">
                    Mulai <span className="text-sand font-semibold text-base">Rp 280.000</span>
                    <span className="text-cream-light/40">/malam</span>
                  </div>
                  <span className="bg-sage/30 backdrop-blur text-cream-light text-[11px] px-3 py-1 rounded-full border border-sage/30">
                    ✓ Tersedia
                  </span>
                </div>
              </div>
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Coffee, label: 'Sarapan Gratis', sub: 'Setiap pagi', color: '#E2A870' },
                { icon: Clock,  label: 'Check-in 24 Jam', sub: 'Kapan aja bisa', color: '#7A9468' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4"
                >
                  <card.icon size={20} style={{ color: card.color }} className="mb-2" />
                  <div className="text-cream-light font-medium text-sm leading-tight">{card.label}</div>
                  <div className="text-cream-light/50 text-xs mt-0.5">{card.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cream-light/40"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════ */}
      <div className="bg-bark-dark">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { v: '200+',   l: 'Tamu Bahagia' },
              { v: 'Rp 160rb', l: 'Mulai Dari' },
              { v: '4.9 ★',  l: 'Rating Rata-rata' },
              { v: '100%',   l: 'Sarapan Gratis' },
            ].map((s, i) => (
              <div key={i} className="text-center py-1 px-4 first:pl-0 last:pr-0">
                <div className="font-display text-[1.7rem] text-sand font-medium leading-none">{s.v}</div>
                <div className="text-cream-light/45 text-[11px] uppercase tracking-widest mt-1.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          STORY / ABOUT
      ══════════════════════════════════════ */}
      <Section id="cerita-kami" className="py-24 md:py-32 px-5 md:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Visual — now with real photo */}
          <motion.div variants={fadeUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl">
              {/* Real photo of a warm Indonesian home interior */}
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Suasana Rumah Kenangan"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Warm tint overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(150deg,rgba(226,185,126,0.25) 0%,rgba(200,97,74,0.15) 45%,rgba(122,61,30,0.2) 100%)' }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-7 bg-gradient-to-t from-bark-dark/75 to-transparent">
                <p className="font-display text-cream-light text-xl italic leading-snug">
                  "Setiap tamu adalah keluarga."
                </p>
                <p className="text-cream-light/55 text-sm mt-1.5">— Pak & Bu Sari, Host Rumah Kenangan</p>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              whileHover={{ rotate: -4, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="absolute -right-5 top-10 bg-cream-light border border-cream-dark shadow-xl rounded-2xl p-4 w-36 text-center"
            >
              <Heart size={22} className="text-terracotta fill-terracotta mx-auto mb-1" />
              <div className="font-display text-bark-dark text-xl font-semibold">Sejak 2018</div>
              <div className="text-bark/50 text-[11px] mt-0.5">Melayani dengan hati</div>
            </motion.div>

            {/* Bottom badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-4 -bottom-4 bg-terracotta text-cream-light rounded-2xl p-4 shadow-lg shadow-terracotta/30"
            >
              <Leaf size={18} className="mb-1" />
              <div className="font-medium text-sm leading-tight">Nuansa<br/>Lokal Asli</div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.p variants={fadeUp} className="text-terracotta text-xs font-semibold tracking-[0.18em] uppercase mb-4">
              Cerita Kami
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-bark-dark font-light leading-[1.1] mb-7">
              Bukan sekadar<br /><em>tempat menginap.</em>
            </motion.h2>
            <motion.div variants={fadeUp} className="space-y-4 text-bark/65 leading-[1.8] text-base">
              <p>
                Hai! Kami Pak dan Bu Sari, pasangan yang memulai Rumah Kenangan dari satu niat sederhana: bikin setiap tamu ngerasa kayak pulang ke rumah.
              </p>
              <p>
                Rumah ini awalnya memang rumah kami sendiri. Suatu hari kami iseng membuka pintu untuk backpacker yang lewat — dan ternyata pengalaman itulah yang bikin kami ketagihan ketemu orang-orang baru dari seluruh penjuru dunia.
              </p>
              <p>
                Sejak 2018, sudah lebih dari 200 tamu yang datang dan pergi — dan banyak yang balik lagi. Itu yang bikin kami terus semangat setiap harinya.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex items-center gap-8">
              {[['6+', 'Tahun Beroperasi'], ['15+', 'Negara Asal Tamu'], ['3', 'Tipe Kamar']].map(([v, l], i) => (
                <>
                  {i > 0 && <div key={`sep-${i}`} className="w-px h-10 bg-cream-dark" />}
                  <div key={v}>
                    <div className="font-display text-[2rem] text-terracotta font-medium leading-none">{v}</div>
                    <div className="text-bark/50 text-xs mt-1.5 leading-tight">{l}</div>
                  </div>
                </>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          ROOMS
      ══════════════════════════════════════ */}
      <Section id="kamar" className="py-24 md:py-32 px-5 md:px-8 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-terracotta text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              Pilih Kamarmu
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-bark-dark font-light">
              Kamar yang <em>bikin betah</em>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 md:gap-6 items-start">
            {ROOMS.map((room, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className={`bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 ${room.featured ? 'ring-2 ring-terracotta/25' : ''}`}
              >
                {/* Room photo with gradient overlay */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Brand-colored tint overlay */}
                  <div className="absolute inset-0" style={{ background: room.gradient }} />

                  {room.featured && (
                    <span className="absolute top-4 left-4 bg-terracotta text-cream-light text-[11px] font-semibold px-3 py-1 rounded-full shadow z-10">
                      Terpopuler ✨
                    </span>
                  )}
                  <div className="absolute bottom-4 right-4 flex gap-2 z-10">
                    <span className="bg-black/30 backdrop-blur text-white text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Bed size={10} /> {room.guests} tamu
                    </span>
                    <span className="bg-black/30 backdrop-blur text-white text-[11px] px-2.5 py-1 rounded-full">
                      {room.size}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display text-xl text-bark-dark font-semibold mb-0.5">{room.name}</h3>
                  <p className="text-bark/55 text-sm mb-4">{room.subtitle}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {room.tags.map(tag => (
                      <span key={tag} className="text-[11px] bg-bone text-bark/70 px-2.5 py-1 rounded-md font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-end justify-between pt-4 border-t border-cream-dark/50">
                    <div>
                      <span className="font-display text-2xl text-terracotta font-semibold">
                        Rp {room.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-bark/40 text-sm">/malam</span>
                    </div>
                    <a
                      href="#pesan"
                      className="flex items-center gap-1.5 text-sm text-terracotta font-semibold hover:gap-2.5 transition-all duration-200"
                    >
                      Pesan <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p variants={fadeUp} className="text-center text-bark/40 text-xs mt-8">
            * Semua harga sudah termasuk sarapan pagi & WiFi kenceng. Minimum 1 malam.
          </motion.p>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          FACILITIES
      ══════════════════════════════════════ */}
      <Section id="fasilitas" className="py-24 md:py-32 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-terracotta text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              Yang Kamu Dapat
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-bark-dark font-light">
              Fasilitas yang <em>nggak bikin kecewa</em>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {FACILITIES.map((f) => (
              <motion.div
                key={f.label}
                variants={fadeUp}
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: 'spring', stiffness: 280 }}
                className="bg-bone rounded-2xl p-5 md:p-6 hover:bg-sand/30 hover:shadow-md transition-all duration-300 group cursor-default"
              >
                <f.icon size={26} className="text-terracotta mb-4 group-hover:scale-110 transition-transform duration-200" />
                <div className="font-semibold text-bark-dark text-sm mb-1">{f.label}</div>
                <div className="text-bark/50 text-xs leading-relaxed">{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <div>
        <WaveDivider topColor="#FBF7F1" bottomColor="#3A1D0B" />
        <Section id="testimoni" className="py-24 md:py-32 px-5 md:px-8 bg-bark-dark">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-sand text-xs font-semibold tracking-[0.18em] uppercase mb-3">
                Kata Mereka
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-cream-light font-light">
                Yang bikin kami<br /><em>terus semangat</em>
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-5">
              {TESTIMONIALS.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/6 border border-white/10 rounded-3xl p-6 md:p-7 hover:bg-white/10 transition-colors duration-200"
                >
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-sand fill-sand" />
                    ))}
                  </div>
                  <p className="text-cream-light/75 leading-[1.8] text-sm md:text-base mb-5">
                    "{t.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ background: t.color }}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <div className="text-cream-light font-medium text-sm">{t.name}</div>
                        <div className="text-cream-light/40 text-xs flex items-center gap-1 mt-0.5">
                          <MapPin size={9} /> {t.city}
                        </div>
                      </div>
                    </div>
                    <div className="text-cream-light/30 text-xs text-right hidden sm:block">{t.stay}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
        <WaveDivider flip topColor="#FBF7F1" bottomColor="#3A1D0B" />
      </div>

      {/* ══════════════════════════════════════
          GALLERY
      ══════════════════════════════════════ */}
      <Section id="galeri" className="py-24 md:py-32 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-terracotta text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              Galeri
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-bark-dark font-light">
              Sekilas <em>Rumah Kenangan</em>
            </motion.h2>
          </div>

          <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[480px] md:h-[560px]">
            {GALLERY.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.02, zIndex: 10 }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer group ${item.span}`}
              >
                {/* Real photo */}
                <img
                  src={item.image}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bark-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-cream-light text-sm font-medium">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          BOOKING / LEAD FORM
      ══════════════════════════════════════ */}
      <Section id="pesan" className="py-24 md:py-32 px-5 md:px-8 bg-cream">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-terracotta text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              Yuk, Pesan Sekarang
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-[2.4rem] md:text-[3.2rem] text-bark-dark font-light mb-4">
              Kita sambut kamu<br /><em>dengan hangat</em>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-bark/55 text-sm md:text-base leading-relaxed">
              Isi form di bawah dan kami akan langsung balas via WhatsApp. Biasanya respon dalam &lt; 1 jam!
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl shadow-xl border border-cream-dark/30 overflow-hidden"
          >
            {formSent ? (
              <div className="text-center py-16 px-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle size={52} className="text-sage mx-auto mb-5" strokeWidth={1.5} />
                </motion.div>
                <h3 className="font-display text-2xl text-bark-dark mb-2">Pesanmu Terkirim! 🎉</h3>
                <p className="text-bark/55 text-sm leading-relaxed">
                  Kami akan segera menghubungimu via WhatsApp.<br />
                  Sampai ketemu di Rumah Kenangan, ya!
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="mt-6 text-terracotta text-sm font-medium underline underline-offset-2"
                >
                  Kirim pesan lagi
                </button>
              </div>
            ) : (
              <div className="p-7 md:p-8 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-bark-dark text-sm font-semibold mb-1.5 block">Nama Lengkap</span>
                    <input
                      type="text"
                      placeholder="Nama kamu"
                      className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark placeholder-bark/35 focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm"
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    />
                  </label>
                  <label className="block">
                    <span className="text-bark-dark text-sm font-semibold mb-1.5 block">No. WhatsApp / Email</span>
                    <input
                      type="text"
                      placeholder="08xx... / email@..."
                      className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark placeholder-bark/35 focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm"
                      value={formData.contact}
                      onChange={e => setFormData(p => ({ ...p, contact: e.target.value }))}
                    />
                  </label>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-bark-dark text-sm font-semibold mb-1.5 block">Tanggal Check-in</span>
                    <input
                      type="date"
                      className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm"
                      value={formData.checkin}
                      onChange={e => setFormData(p => ({ ...p, checkin: e.target.value }))}
                    />
                  </label>
                  <label className="block">
                    <span className="text-bark-dark text-sm font-semibold mb-1.5 block">Tanggal Check-out</span>
                    <input
                      type="date"
                      className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm"
                      value={formData.checkout}
                      onChange={e => setFormData(p => ({ ...p, checkout: e.target.value }))}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-bark-dark text-sm font-semibold mb-1.5 block">Pilih Kamar</span>
                  <select
                    className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm"
                    value={formData.room}
                    onChange={e => setFormData(p => ({ ...p, room: e.target.value }))}
                  >
                    <option value="">Pilih tipe kamar...</option>
                    <option value="Kamar Jati">Kamar Jati — Rp 280.000/malam ⭐ Terpopuler</option>
                    <option value="Kamar Bambu">Kamar Bambu — Rp 200.000/malam</option>
                    <option value="Kamar Seruni">Kamar Seruni — Rp 160.000/malam</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-bark-dark text-sm font-semibold mb-1.5 block">
                    Pesan / Pertanyaan{' '}
                    <span className="font-normal text-bark/40">(opsional)</span>
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Ada request khusus? Mau tanya-tanya dulu? Santai aja tulis di sini..."
                    className="w-full bg-bone border border-cream-dark rounded-xl px-4 py-3 text-bark-dark placeholder-bark/35 focus:outline-none focus:ring-2 focus:ring-terracotta/25 focus:border-terracotta transition-all text-sm resize-none"
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  />
                </label>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleWA}
                  className="w-full bg-terracotta hover:bg-terracotta-dark text-cream-light font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-terracotta/25 flex items-center justify-center gap-2.5 text-sm"
                >
                  <MessageCircle size={18} />
                  Kirim via WhatsApp
                </motion.button>

                <p className="text-center text-bark/35 text-xs leading-relaxed">
                  Kamu akan diarahkan ke WhatsApp. Tidak ada biaya untuk mengirim pesan ini.
                </p>
              </div>
            )}
          </motion.div>

          {/* Alt contacts */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-5 text-bark/50 text-sm"
          >
            <a href="tel:+6281234567890" className="flex items-center gap-2 hover:text-terracotta transition-colors">
              <Phone size={13} /> +62 812-3456-7890
            </a>
            <span className="text-cream-dark hidden sm:block">·</span>
            <a href="mailto:hello@rumahkenangan.id" className="flex items-center gap-2 hover:text-terracotta transition-colors">
              <Mail size={13} /> hello@rumahkenangan.id
            </a>
            <span className="text-cream-dark hidden sm:block">·</span>
            <a href="#" className="flex items-center gap-2 hover:text-terracotta transition-colors">
              <Instagram size={13} /> @rumahkenangan.jgj
            </a>
          </motion.div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="bg-bark-dark text-cream-light pt-16 pb-8 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16 mb-14">
            {/* Brand */}
            <div className="max-w-xs">
              <div className="font-display text-2xl font-medium mb-3">
                Rumah <span className="text-sand italic font-light">Kenangan</span>
              </div>
              <p className="text-cream-light/45 text-sm leading-[1.75]">
                Guesthouse budget-friendly di jantung Yogyakarta. Hangat, homey, dan selalu ada cerita baru menunggu.
              </p>
              <div className="mt-5 flex gap-3">
                <a href="#" className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center hover:bg-white/15 transition-colors">
                  <Instagram size={15} className="text-cream-light/60" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center hover:bg-white/15 transition-colors">
                  <MessageCircle size={15} className="text-cream-light/60" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center hover:bg-white/15 transition-colors">
                  <Mail size={15} className="text-cream-light/60" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <div className="text-sand text-[11px] font-semibold uppercase tracking-widest mb-4">Navigasi</div>
              <div className="space-y-2.5">
                {['Kamar', 'Fasilitas', 'Cerita Kami', 'Galeri', 'Pesan Sekarang'].map(item => (
                  <a key={item} href="#" className="block text-cream-light/50 text-sm hover:text-cream-light transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="text-sand text-[11px] font-semibold uppercase tracking-widest mb-4">Kontak</div>
              <div className="space-y-3 text-cream-light/50 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin size={13} className="mt-0.5 flex-shrink-0" />
                  <span>Jl. Kaliurang No. 42,<br />Yogyakarta</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={13} />
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail size={13} />
                  <span>hello@rumahkenangan.id</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-cream-light/25 text-xs">
            <span>© 2025 Rumah Kenangan. Dibuat dengan ❤️ di Yogyakarta.</span>
            <span>Semua hak dilindungi.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}