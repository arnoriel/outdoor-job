import { useState, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from 'framer-motion'
import {
  MapPin,
  Mountain,
  TreePine,
  Waves,
  Star,
  Menu,
  X,
  ArrowRight,
  Users,
  Briefcase,
  Globe,
  CheckCircle,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  ChevronDown,
  Leaf,
  Camera,
  Award,
  Compass,
  DollarSign,
} from 'lucide-react'

// ============================================================
// TYPES
// ============================================================
interface JobCategory {
  id: number
  title: string
  subtitle: string
  count: string
  icon: ReactNode
  image: string
  color: string
}

interface FeaturedJob {
  id: number
  title: string
  company: string
  location: string
  type: string
  salary: string
  tags: string[]
  urgent: boolean
}

interface Testimonial {
  id: number
  name: string
  role: string
  location: string
  text: string
  rating: number
  avatar: string
}

interface StatItem {
  value: number
  suffix: string
  label: string
}

interface BenefitItem {
  icon: ReactNode
  title: string
  subtitle: string
  description: string
}

// ============================================================
// DATA
// ============================================================
const jobCategories: JobCategory[] = [
  {
    id: 1,
    title: 'PARK RANGER',
    subtitle: 'Conservation & Wildlife',
    count: '340+',
    icon: <TreePine size={22} />,
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&q=80&auto=format&fit=crop',
    color: '#7DC67E',
  },
  {
    id: 2,
    title: 'MARINE RESEARCH',
    subtitle: 'Ocean & Aquatic Science',
    count: '180+',
    icon: <Waves size={22} />,
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=700&q=80&auto=format&fit=crop',
    color: '#4A90D9',
  },
  {
    id: 3,
    title: 'MOUNTAIN GUIDE',
    subtitle: 'Expedition & Adventure',
    count: '290+',
    icon: <Mountain size={22} />,
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80&auto=format&fit=crop',
    color: '#E8A030',
  },
  {
    id: 4,
    title: 'WILDLIFE PHOTO',
    subtitle: 'Nature Photography',
    count: '150+',
    icon: <Camera size={22} />,
    image:
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=700&q=80&auto=format&fit=crop',
    color: '#D4896A',
  },
  {
    id: 5,
    title: 'ENV. SCIENCE',
    subtitle: 'Research & Field Analysis',
    count: '420+',
    icon: <Leaf size={22} />,
    image:
      'https://images.unsplash.com/photo-1542401886-65d6c61db217?w=700&q=80&auto=format&fit=crop',
    color: '#6FCF97',
  },
  {
    id: 6,
    title: 'OUTDOOR EDU',
    subtitle: 'Teaching & Coaching',
    count: '210+',
    icon: <Award size={22} />,
    image:
      'https://media.istockphoto.com/id/1055442684/photo/searching-the-river-for-wildlife.jpg?s=612x612&w=0&k=20&c=Q-r58UGljBf5oJfOm0wVN8spBJvlRlc7zBKOZcrsbGg=',
    color: '#BB6BD9',
  },
]

const featuredJobs: FeaturedJob[] = [
  {
    id: 1,
    title: 'Senior Park Ranger',
    company: 'National Park Service',
    location: 'Yellowstone, Wyoming, USA',
    type: 'Full-time',
    salary: '$58,000 – $72,000 / yr',
    tags: ['Wildlife Management', 'Law Enforcement', 'Conservation'],
    urgent: true,
  },
  {
    id: 2,
    title: 'Marine Research Coordinator',
    company: 'Ocean Institute Global',
    location: 'Great Barrier Reef, QLD, AU',
    type: 'Contract',
    salary: '$65,000 – $85,000 / yr',
    tags: ['Marine Biology', 'Field Research', 'Data Analysis'],
    urgent: false,
  },
  {
    id: 3,
    title: 'Lead Mountain Guide',
    company: 'Alpine Expeditions Co.',
    location: 'Zermatt, Switzerland',
    type: 'Seasonal',
    salary: '$70,000 – $95,000 / yr',
    tags: ['Technical Climbing', 'Safety Management', 'Leadership'],
    urgent: true,
  },
  {
    id: 4,
    title: 'Wildlife Conservation Officer',
    company: 'African Wildlife Foundation',
    location: 'Serengeti, Tanzania',
    type: 'Full-time',
    salary: '$52,000 – $68,000 / yr',
    tags: ['Anti-Poaching', 'Community Relations', 'Ecology'],
    urgent: false,
  },
]

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Senior Park Ranger',
    location: 'Grand Canyon, USA',
    text: 'TERRA WORK completely transformed my career path. Within three weeks of joining, I had landed my dream position. The platform connected me to opportunities I never thought possible from behind a desk.',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&q=80&auto=format&fit=crop&crop=faces',
  },
  {
    id: 2,
    name: 'James Kowalski',
    role: 'Marine Research Biologist',
    location: 'Coral Sea, Australia',
    text: 'The quality and curation of listings here is unmatched by anything else. Every role is verified, every employer is legitimate, and the support team genuinely invests in your success. A true game-changer.',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&q=80&auto=format&fit=crop&crop=faces',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Lead Mountain Guide',
    location: 'Patagonia, Chile',
    text: "I went from a corporate desk job to leading expeditions across three continents — all because of TERRA WORK. If you're serious about an outdoor career, stop waiting and start here.",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&q=80&auto=format&fit=crop&crop=faces',
  },
]

const stats: StatItem[] = [
  { value: 2400, suffix: '+', label: 'Active Listings' },
  { value: 85, suffix: '', label: 'Countries' },
  { value: 15000, suffix: '+', label: 'Professionals Placed' },
  { value: 4.9, suffix: '/5', label: 'Average Rating' },
]

const benefits: BenefitItem[] = [
  {
    icon: <Globe size={34} />,
    title: 'WORK ANYWHERE',
    subtitle: 'Global Opportunities',
    description:
      'Access roles across 85 countries — from national parks in Patagonia to marine reserves in the Maldives. The world becomes your office.',
  },
  {
    icon: <DollarSign size={34} />,
    title: 'EARN SERIOUSLY',
    subtitle: 'Competitive Packages',
    description:
      'Outdoor careers command real salaries. Our listings average $62,000 annually, with many senior and specialist roles exceeding six figures.',
  },
  {
    icon: <Users size={34} />,
    title: 'JOIN A TRIBE',
    subtitle: 'Passionate Community',
    description:
      'Connect with 15,000+ outdoor professionals who share your values. Build bonds forged in nature that last a lifetime — not just a LinkedIn connection.',
  },
]

const featureChecklist: string[] = [
  'Verified Employers',
  'Instant Applications',
  'Salary Transparency',
  'Career Coaching',
  'Resume Builder',
  'Interview Prep',
  'Visa Guidance',
  'Relocation Support',
]

// ============================================================
// ANIMATED COUNTER
// ============================================================
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState<number>(0)
  const isDecimal = value % 1 !== 0

  useEffect(() => {
    if (!isInView) return
    const duration = 2200
    const totalSteps = 70
    let step = 0
    const timer = setInterval(() => {
      step++
      const ease = 1 - Math.pow(1 - step / totalSteps, 3) // ease-out cubic
      const current = value * ease
      if (step >= totalSteps) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current))
      }
    }, duration / totalSteps)
    return () => clearInterval(timer)
  }, [isInView, value, isDecimal])

  const displayValue: string = isDecimal
    ? count.toFixed(1)
    : count >= 1000
    ? count.toLocaleString()
    : count.toString()

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}

// ============================================================
// SECTION HEADER COMPONENT
// ============================================================
interface SectionHeaderProps {
  badge: string
  badgeColor?: string
  title: ReactNode
  subtitle?: string
  align?: 'left' | 'center'
}

function SectionHeader({
  badge,
  badgeColor = '#E8A030',
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 md:mb-20 ${align === 'center' ? 'text-center' : ''}`}
    >
      <span
        className="text-xs font-body font-semibold tracking-[6px] uppercase mb-4 block"
        style={{ color: badgeColor }}
      >
        {badge}
      </span>
      <div className="font-display text-[clamp(38px,5.5vw,78px)] text-cream leading-none tracking-wide">
        {title}
      </div>
      {subtitle && (
        <p className="mt-4 text-cream/50 font-body text-base leading-relaxed max-w-md">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

// ============================================================
// NAVBAR
// ============================================================
const navLinks: string[] = ['Jobs', 'Categories', 'About', 'Stories', 'Contact']

function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav py-3 md:py-4' : 'bg-transparent py-5 md:py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-amber-outdoor flex items-center justify-center group-hover:bg-amber-light transition-colors duration-300">
              <Compass size={15} className="text-forest-900" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl md:text-2xl text-cream tracking-[5px]">
              TERRA WORK
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-cream/55 hover:text-amber-outdoor transition-colors duration-300 text-xs font-body font-medium tracking-[3px] uppercase"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="#"
              className="text-cream/55 hover:text-cream transition-colors duration-300 text-sm font-body"
            >
              Sign In
            </a>
            <a
              href="#"
              className="bg-amber-outdoor text-forest-900 px-5 py-2.5 text-xs font-body font-bold tracking-[3px] uppercase hover:bg-amber-light transition-all duration-300 btn-shine"
            >
              Post a Job
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-cream/80 hover:text-cream transition-colors p-1"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-forest-900 flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-5 border-b border-white/5">
              <span className="font-display text-xl text-cream tracking-[5px]">TERRA WORK</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-cream/60 hover:text-cream transition-colors p-1"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col items-start px-8 pt-12 gap-2 flex-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1, duration: 0.4 }}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-5xl text-cream/80 hover:text-amber-outdoor transition-colors duration-200 tracking-widest py-2"
                >
                  {link.toUpperCase()}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 + 0.2 }}
                className="mt-auto pb-10 w-full"
              >
                <a
                  href="#"
                  className="w-full bg-amber-outdoor text-forest-900 py-4 font-body font-bold tracking-[3px] uppercase text-sm flex items-center justify-center btn-shine"
                >
                  Get Started Free
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ============================================================
// HERO SECTION
// ============================================================
function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
    >
      {/* Background with Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[125%] -top-[12%]"
      >
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&auto=format&fit=crop"
          alt="Mountain landscape at sunrise"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest-900/35 to-forest-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/55 via-transparent to-forest-900/20" />
        <div className="absolute inset-0 bg-forest-900/10" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center max-w-5xl mx-auto px-5 md:px-8 w-full"
      >
        {/* Live Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 border border-amber-outdoor/35 bg-amber-outdoor/10 backdrop-blur-md px-5 py-2 mb-7 md:mb-9 badge-pulse"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-outdoor animate-pulse" />
          <span className="text-amber-outdoor text-[10px] md:text-xs font-body font-semibold tracking-[4px] uppercase">
            2,400+ Opportunities Worldwide
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-outdoor animate-pulse" />
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display leading-[0.92] tracking-widest mb-4">
            <span className="block text-[clamp(52px,9.5vw,130px)] text-cream">FIND YOUR</span>
            <span className="block text-[clamp(52px,9.5vw,130px)] text-gradient-amber">
              CALLING
            </span>
            <span className="block text-[clamp(52px,9.5vw,130px)] text-cream">IN THE WILD</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="font-dm-serif italic text-cream/65 text-lg md:text-2xl mt-4 mb-9 max-w-xl mx-auto leading-relaxed"
        >
          Where adventure meets purpose. Join 15,000+ professionals who chose
          the path less taken.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#jobs"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-amber-outdoor text-forest-900 px-8 py-4 font-body font-bold tracking-[3px] uppercase text-sm hover:bg-amber-light transition-all duration-300 btn-shine"
          >
            Explore Jobs
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1.5 transition-transform duration-300"
            />
          </a>
          <a
            href="#categories"
            className="w-full sm:w-auto flex items-center justify-center gap-3 border border-cream/25 text-cream px-8 py-4 font-body font-medium tracking-[3px] uppercase text-sm hover:border-cream/50 hover:bg-white/5 transition-all duration-300"
          >
            Browse Categories
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex items-center justify-center gap-6 flex-wrap"
        >
          {['Verified Employers', 'Zero Application Fees', 'Global Network'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle size={13} className="text-sage-400" />
              <span className="text-cream/45 text-xs font-body tracking-wide">{item}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-cream/35 text-[10px] font-body tracking-[4px] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-amber-outdoor" />
        </motion.div>
      </motion.div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 divider-x" />
    </section>
  )
}

// ============================================================
// STATS SECTION
// ============================================================
function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-forest-800 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center px-4 py-10 md:py-14 border-b md:border-b-0 border-white/[0.06]"
            >
              <div className="font-display text-[clamp(38px,4.5vw,64px)] text-amber-outdoor leading-none mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-cream/45 text-[10px] md:text-xs font-body tracking-[3px] uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// JOB CATEGORIES SECTION
// ============================================================
function JobCategoriesSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section id="categories" className="section-padding">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <SectionHeader
            badge="What We Offer"
            title={
              <>
                EXPLORE BY
                <br />
                <span className="text-gradient-sage">CATEGORY</span>
              </>
            }
          />
          <div className="flex flex-col gap-3 md:text-right pb-3">
            <p className="text-cream/45 text-sm font-body leading-relaxed max-w-xs md:ml-auto">
              From high-altitude expeditions to ocean depths — we have outdoor
              roles for every passion and skill level.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-amber-outdoor font-body text-xs font-bold tracking-[3px] uppercase group hover:gap-3 transition-all duration-300 md:justify-end"
            >
              All Categories <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Category Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {jobCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="cat-card group relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4 / 3' }}
            >
              {/* Image */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="cat-card-img w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/40 to-forest-900/5" />
                {/* Color tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity duration-600"
                  style={{
                    background: `linear-gradient(135deg, ${cat.color}55, transparent 60%)`,
                  }}
                />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-between">
                {/* Icon badge */}
                <div
                  className="w-10 h-10 flex items-center justify-center self-start"
                  style={{
                    color: cat.color,
                    background: `${cat.color}18`,
                    border: `1px solid ${cat.color}35`,
                  }}
                >
                  {cat.icon}
                </div>

                {/* Bottom content */}
                <div>
                  <span
                    className="text-[10px] font-body font-bold tracking-[4px] uppercase mb-1.5 block"
                    style={{ color: cat.color }}
                  >
                    {cat.count} Open Roles
                  </span>
                  <h3 className="font-display text-[clamp(22px,3vw,30px)] text-cream tracking-wider mb-0.5 leading-none">
                    {cat.title}
                  </h3>
                  <p className="text-cream/55 text-xs font-body mb-4">{cat.subtitle}</p>

                  {/* CTA reveals on hover */}
                  <div
                    className="flex items-center gap-2 text-[10px] font-body font-bold tracking-[3px] uppercase
                                opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
                                transition-all duration-400"
                    style={{ color: cat.color }}
                  >
                    Explore Roles <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// FEATURED JOBS SECTION
// ============================================================
function FeaturedJobsSection() {
  return (
    <section id="jobs" className="section-padding bg-forest-800">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14 md:mb-18">
          <SectionHeader
            badge="Latest Openings"
            badgeColor="#7DC67E"
            title={
              <>
                FEATURED
                <br />
                <span className="text-gradient-amber">POSITIONS</span>
              </>
            }
          />
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-amber-outdoor font-body text-xs font-bold tracking-[3px] uppercase group hover:gap-3 transition-all duration-300 mb-20 md:mb-0"
          >
            View All Jobs <ArrowRight size={14} />
          </motion.a>
        </div>

        <div className="space-y-3 md:space-y-4">
          {featuredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-5 md:p-7 hover:border-amber-outdoor/20 cursor-pointer group transition-all duration-400"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                {/* Company avatar */}
                <div
                  className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0 flex items-center justify-center
                              bg-gradient-to-br from-forest-700 to-forest-600 border border-white/10"
                >
                  <span className="font-display text-xl text-amber-outdoor">
                    {job.company.charAt(0)}
                  </span>
                </div>

                {/* Job info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap mb-0.5">
                        <h3 className="font-body font-bold text-cream text-base md:text-lg leading-tight">
                          {job.title}
                        </h3>
                        {job.urgent && (
                          <span className="bg-amber-outdoor/15 text-amber-outdoor text-[9px] font-body font-bold px-2.5 py-0.5 tracking-[3px] uppercase flex-shrink-0">
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="text-cream/45 text-sm font-body">{job.company}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-amber-outdoor font-body font-bold text-sm md:text-base">
                        {job.salary}
                      </div>
                      <div className="text-cream/35 text-xs font-body">{job.type}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap mb-3">
                    <div className="flex items-center gap-1.5 text-cream/45 text-xs font-body">
                      <MapPin size={12} />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-cream/45 text-xs font-body">
                      <Briefcase size={12} />
                      {job.type}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-body text-sage-400 bg-sage-400/10 border border-sage-400/20 px-2.5 py-1 tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply CTA */}
                <div className="flex-shrink-0 self-start sm:self-center">
                  <button
                    className="bg-amber-outdoor text-forest-900 px-5 md:px-7 py-3 text-xs font-body font-bold
                                tracking-[3px] uppercase hover:bg-amber-light transition-all duration-300 btn-shine
                                group-hover:shadow-xl group-hover:shadow-amber-outdoor/15 whitespace-nowrap"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 border border-white/10 text-cream/50 hover:text-cream
                       hover:border-cream/25 px-8 py-3.5 text-xs font-body font-medium tracking-[3px] uppercase
                       transition-all duration-300"
          >
            Load More Positions <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================
// WHY OUTDOOR SECTION
// ============================================================
function WhyOutdoorSection() {
  const parallaxRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={parallaxRef} id="about" className="section-padding relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80&auto=format&fit=crop"
          alt="Mountain vista"
          className="w-full h-full object-cover opacity-12"
          loading="lazy"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-transparent to-forest-900" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-900/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <SectionHeader
            badge="The TERRA Advantage"
            title={
              <>
                WHY CHOOSE{' '}
                <span className="text-gradient-amber">OUTDOOR</span>
              </>
            }
            subtitle="Breaking the myth that meaningful work and a great salary are mutually exclusive — outdoors."
            align="center"
          />
        </div>

        {/* Benefit Cards */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-16 md:mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-7 md:p-8 group hover:border-amber-outdoor/20 transition-all duration-400"
            >
              <div className="text-amber-outdoor mb-6 group-hover:scale-110 transition-transform duration-400 origin-left">
                {benefit.icon}
              </div>
              <span className="text-sage-400 text-[10px] font-body font-bold tracking-[4px] uppercase mb-3 block">
                {benefit.subtitle}
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-cream tracking-wide mb-4 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-cream/50 font-body text-sm leading-relaxed">{benefit.description}</p>
              <div className="mt-6 line-amber group-hover:w-20 transition-all duration-500" style={{ width: '3rem' }} />
            </motion.div>
          ))}
        </div>

        {/* Feature Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card p-7 md:p-10"
        >
          <p className="text-amber-outdoor text-[10px] font-body font-bold tracking-[5px] uppercase mb-6">
            Everything You Need to Succeed
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featureChecklist.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2.5"
              >
                <CheckCircle size={14} className="text-sage-400 flex-shrink-0" />
                <span className="text-cream/60 text-xs md:text-sm font-body">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================
// TESTIMONIALS SECTION
// ============================================================
function TestimonialsSection() {
  return (
    <section id="stories" className="section-padding bg-forest-800">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <SectionHeader
            badge="Success Stories"
            badgeColor="#7DC67E"
            title={
              <>
                REAL STORIES,
                <br />
                <span className="text-gradient-sage">REAL IMPACT</span>
              </>
            }
            align="center"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-7 md:p-8 relative group hover:border-sage-400/20 transition-all duration-400 flex flex-col"
            >
              {/* Big quote decoration */}
              <span className="font-display text-8xl text-amber-outdoor/08 absolute top-2 right-5 leading-none select-none pointer-events-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={13} className="text-amber-outdoor fill-amber-outdoor" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-cream/65 font-dm-serif italic text-sm md:text-base leading-relaxed mb-7 flex-1">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-white/07">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 object-cover border-2 border-amber-outdoor/25"
                  loading="lazy"
                />
                <div>
                  <div className="font-body font-bold text-cream text-sm">{t.name}</div>
                  <div className="text-sage-400 text-[10px] font-body tracking-wide">{t.role}</div>
                  <div className="text-cream/35 text-[10px] font-body flex items-center gap-1 mt-0.5">
                    <MapPin size={9} />
                    {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 glass-card px-8 py-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="text-amber-outdoor fill-amber-outdoor" />
              ))}
            </div>
            <span className="text-cream/60 text-sm font-body">
              <span className="text-cream font-bold">4.9 out of 5</span> — based on 3,200+ reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================
// CTA SECTION
// ============================================================
function CTASection() {
  const [email, setEmail] = useState<string>('')
  const [submitted, setSubmitted] = useState<boolean>(false)
  const ctaRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  const handleSubmit = () => {
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section ref={ctaRef} className="relative py-28 md:py-40 overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-18"
          loading="lazy"
          aria-hidden="true"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-br from-forest-900/92 via-forest-700/30 to-forest-900/92" />

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-amber-outdoor/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-amber-outdoor text-[10px] font-body font-bold tracking-[6px] uppercase mb-6 block">
            Start Your Journey Today
          </span>

          <h2 className="font-display text-[clamp(48px,8vw,96px)] text-cream leading-[0.92] tracking-wide mb-6">
            YOUR NEXT
            <br />
            <span className="text-gradient-amber">ADVENTURE</span>
            <br />
            AWAITS
          </h2>

          <p className="text-cream/55 font-body text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Get curated outdoor job alerts delivered directly to your inbox.
            Join 15,000+ professionals who found their calling through TERRA
            WORK.
          </p>

          {!submitted ? (
            <div>
              <div className="flex flex-col sm:flex-row items-stretch max-w-md mx-auto gap-0 mb-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/18 text-cream placeholder-cream/30
                             px-5 py-4 font-body text-sm focus:outline-none focus:border-amber-outdoor/60
                             backdrop-blur-sm transition-colors duration-300 sm:border-r-0"
                />
                <button
                  onClick={handleSubmit}
                  className="bg-amber-outdoor text-forest-900 px-7 py-4 font-body font-bold
                             tracking-[3px] uppercase text-xs hover:bg-amber-light transition-all
                             duration-300 whitespace-nowrap btn-shine border border-amber-outdoor"
                >
                  Get Alerts
                </button>
              </div>
              <p className="text-cream/30 text-xs font-body">
                No spam, ever. Unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 glass-card px-8 py-5 max-w-sm mx-auto"
            >
              <CheckCircle size={22} className="text-sage-400" />
              <span className="font-body font-semibold text-cream text-sm">
                You're in! Watch your inbox.
              </span>
            </motion.div>
          )}

          <div className="mt-10 flex items-center justify-center gap-8 flex-wrap">
            {[
              { icon: <Users size={16} />, label: '15,000+ Members' },
              { icon: <Globe size={16} />, label: '85 Countries' },
              { icon: <Star size={16} />, label: '4.9/5 Rated' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-cream/40 text-xs font-body">
                {icon}
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================
// FOOTER
// ============================================================
const footerLinks: Record<string, string[]> = {
  'For Job Seekers': ['Browse Jobs', 'Job Alerts', 'Career Resources', 'Resume Tips', 'Interview Guide'],
  'For Employers': ['Post a Job', 'Talent Search', 'Pricing Plans', 'Recruitment API', 'Success Stories'],
  Categories: ['Park Rangers', 'Marine Research', 'Mountain Guides', 'Wildlife Photography', 'Env. Science'],
  Company: ['About TERRA', 'Our Mission', 'Press & Media', 'Careers', 'Contact Us'],
}

const socialLinks = [
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Mail, label: 'Email' },
]

function Footer() {
  return (
    <footer id="contact" className="bg-[#050A07] border-t border-white/05">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-10 pb-12 border-b border-white/05">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-full bg-amber-outdoor flex items-center justify-center">
                <Compass size={15} className="text-forest-900" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl text-cream tracking-[5px]">TERRA WORK</span>
            </div>
            <p className="text-cream/35 text-sm font-body leading-relaxed mb-6 max-w-xs">
              The world's leading platform for outdoor and nature-based careers.
              Find your calling in the wild.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center
                             text-cream/35 hover:text-amber-outdoor hover:border-amber-outdoor/35
                             transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-xs text-cream tracking-[3px] uppercase mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream/35 text-xs font-body hover:text-amber-outdoor transition-colors duration-300 leading-relaxed"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/25 text-xs font-body text-center md:text-left">
            © 2025 TERRA WORK. All rights reserved. Built for those who belong outdoors.
          </p>
          <div className="flex gap-5 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-cream/25 text-xs font-body hover:text-cream/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ============================================================
// APP
// ============================================================
export default function App() {
  return (
    <div className="bg-forest-900 min-h-screen font-body overflow-x-hidden">
      {/* Film grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <JobCategoriesSection />
        <FeaturedJobsSection />
        <WhyOutdoorSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}