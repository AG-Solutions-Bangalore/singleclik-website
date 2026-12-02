import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Home,
  LayoutGrid,
  Menu,
  Newspaper,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { StoreBadge } from '@/components/ui/store-badge'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { ASSETS } from '@/features/home/constant'

// SPA animated link — keeps framer-motion entrance while using clean URLs (no #).
const MotionLink = motion(Link)

/**
 * Site header with agency-grade responsive mobile sidebar
 */
export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { pathname } = useLocation()

  const isResourcesActive =
    pathname === '/faq' ||
    pathname === '/help-center' ||
    pathname === '/privacy-trust' ||
    pathname === '/join-as-business' ||
    pathname.startsWith('/blogs')

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll and close on Escape when mobile sidebar is open
  useEffect(() => {
    if (!mobileMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileMenuOpen])

  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(true)

  const desktopNavItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/about-platform', label: 'About Platform' },
    { to: '/categories', label: 'Categories' },
  ]

  const mobileNavItems = [
    {
      to: '/',
      label: 'Home',
      desc: 'Discover verified services',
      icon: Home,
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
      to: '/how-it-works',
      label: 'How It Works',
      desc: '5-step seamless flow',
      icon: Workflow,
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
      to: '/about-platform',
      label: 'About Platform',
      desc: 'Zero phone sharing & trust',
      icon: Sparkles,
      color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
    },
    {
      to: '/categories',
      label: 'Categories',
      desc: '30+ verified service domains',
      icon: LayoutGrid,
      color: 'bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400',
    },
  ]

  const mobileResourceItems = [
    {
      to: '/join-as-business',
      label: 'Join as Business',
      desc: 'Register & grow your business',
      icon: Building2,
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
      to: '/faq',
      label: 'Help Center & FAQs',
      desc: '24/7 answers & support',
      icon: HelpCircle,
      color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
    },
    {
      to: '/blogs',
      label: 'Blog',
      desc: 'Guides, tips & updates',
      icon: Newspaper,
      color: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400',
    },
    {
      to: '/privacy-trust',
      label: 'Privacy & Trust',
      desc: 'Bank-grade encrypted chat',
      icon: ShieldCheck,
      color: 'bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400',
    },
  ]

  return (
    <>
      <header
        role="banner"
        className="sticky top-2 sm:top-3 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300"
      >
        <div
          className={`pointer-events-auto mx-auto flex h-14 sm:h-16 md:h-[66px] w-full items-center justify-between px-4 sm:px-6 rounded-full border transition-all duration-300 ${
            isScrolled
              ? 'max-w-6xl border-slate-300/80 bg-white/95 shadow-xl shadow-slate-900/10 backdrop-blur-md dark:border-blue-500/30 dark:bg-[#0B1528]/95 dark:shadow-black/50'
              : 'max-w-7xl border-transparent bg-white/90 shadow-none backdrop-blur-md dark:bg-[#0B1528]/90'
          }`}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            title="Single Clik - Homepage"
            aria-label="Single Clik Homepage"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 transition-transform hover:scale-[1.02]"
          >
            <img
              src={ASSETS.logo}
              alt="Single Clik Official Logo"
              title="Single Clik"
              width="40"
              height="40"
              loading="eager"
              decoding="async"
              className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 object-contain drop-shadow-sm shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback')
                if (fallback) (fallback as HTMLElement).style.display = 'flex'
              }}
            />
            <span className="logo-fallback hidden text-base font-bold text-fg">S</span>
            <span className="font-brand-logo text-base sm:text-lg md:text-xl font-bold tracking-tight text-fg whitespace-nowrap">
              Single <span className="text-brand">Clik</span>
            </span>
          </Link>

          {/* Desktop Navigation — clean URLs, no # fragments */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex lg:gap-1.5">
            {desktopNavItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                title={item.label}
                aria-label={item.label}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white shadow-sm shadow-blue-500/30'
                      : 'text-slate-600 hover:text-brand hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setResourcesOpen(!resourcesOpen)}
                onBlur={() => setTimeout(() => setResourcesOpen(false), 200)}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
                  isResourcesActive
                    ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white shadow-sm shadow-blue-500/30'
                    : 'text-slate-600 hover:text-brand hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
                }`}
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
                aria-current={isResourcesActive ? 'page' : undefined}
                title="View resources"
              >
                <span>Resources</span>
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200" aria-hidden="true" />
              </button>
              {resourcesOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-bg p-2 shadow-xl animate-in fade-in zoom-in-95 z-50">
                  <NavLink
                    to="/join-as-business"
                    title="Register Your Business"
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${isActive ? 'bg-surface-2 text-brand font-semibold' : 'text-fg/80 hover:bg-surface-2 hover:text-brand'}`
                    }
                  >
                    Join as Business
                  </NavLink>
                  <NavLink
                    to="/faq"
                    title="Help Center and FAQs"
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${isActive ? 'bg-surface-2 text-brand font-semibold' : 'text-fg/80 hover:bg-surface-2 hover:text-brand'}`
                    }
                  >
                    Help Center & FAQs
                  </NavLink>
                  <NavLink
                    to="/blogs"
                    title="SingleClik Blog"
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${isActive ? 'bg-surface-2 text-brand font-semibold' : 'text-fg/80 hover:bg-surface-2 hover:text-brand'}`
                    }
                  >
                    Blog
                  </NavLink>
                  <NavLink
                    to="/privacy-trust"
                    title="Privacy and Trust"
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${isActive ? 'bg-surface-2 text-brand font-semibold' : 'text-fg/80 hover:bg-surface-2 hover:text-brand'}`
                    }
                  >
                    Privacy & Trust
                  </NavLink>
                </div>
              )}
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2.5 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-fg transition-colors hover:bg-surface-2"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-sidebar"
            >
              <motion.span
                animate={mobileMenuOpen ? 'open' : 'closed'}
                variants={{
                  closed: { rotate: 0 },
                  open: { rotate: 180 },
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="flex h-5 w-5 items-center justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="x"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.18 }}
                      className="absolute flex h-5 w-5 items-center justify-center"
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      transition={{ duration: 0.18 }}
                      className="absolute flex h-5 w-5 items-center justify-center"
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      {/* Agency-Level Mobile Drawer rendered into document.body */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div className="fixed inset-0 z-[99999] md:hidden">
                {/* Backdrop with frosted dark glass */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
                  aria-hidden="true"
                />

                {/* Sidebar Drawer Panel (Slide from Right) */}
                <motion.aside
                  id="mobile-sidebar"
                  initial={{ x: '100%', opacity: 0.8 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0.8 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                  className="fixed inset-y-0 right-0 flex w-[88vw] max-w-[360px] flex-col border-l border-slate-200/80 bg-white/95 text-fg shadow-[-25px_0_60px_rgba(0,0,0,0.3)] backdrop-blur-2xl dark:border-slate-800/90 dark:bg-[#0B1120]/95"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation"
                >
                  {/* Subtle Top Ambient Glow */}
                  <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-brand/10 to-transparent pointer-events-none" />

                  {/* Sidebar Header */}
                  <div className="relative flex h-20 items-center justify-between border-b border-border/80 px-6">
                    <Link
                      to="/"
                      onClick={() => setMobileMenuOpen(false)}
                      title="Single Clik - Homepage"
                      aria-label="Single Clik Homepage"
                      className="flex items-center gap-2.5 shrink-0"
                    >
                      <img
                        src={ASSETS.logo}
                        alt="Single Clik Official Logo"
                        title="Single Clik"
                        width="48"
                        height="48"
                        className="h-10 w-10 sm:h-12 sm:w-12 object-contain shrink-0"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      <div className="flex flex-col">
                        <span className="font-brand-logo text-lg sm:text-xl font-bold tracking-tight text-fg leading-none whitespace-nowrap">
                          Single <span className="text-brand">Clik</span>
                        </span>
                        <span className="mt-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          ● Verified Platform
                        </span>
                      </div>
                    </Link>

                    {/* Close Button */}
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-surface/80 text-fg transition-all hover:bg-surface-2 active:scale-95"
                      aria-label="Close menu"
                      title="Close menu"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Navigation List */}
                  <nav className="relative flex-1 overflow-y-auto px-4 py-5 scrollbar-thin">
                    <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-muted">
                      Menu
                    </div>

                    {/* Primary Desktop-Aligned Navigation */}
                    <div className="flex flex-col gap-1.5">
                      {mobileNavItems.map((item, idx) => {
                        const Icon = item.icon
                        const isActive = pathname === item.to
                        return (
                          <MotionLink
                            key={item.label}
                            to={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            aria-current={isActive ? 'page' : undefined}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.04 + idx * 0.035, duration: 0.25, ease: 'easeOut' }}
                            whileTap={{ scale: 0.98 }}
                            className={`group flex items-center justify-between rounded-2xl border p-2.5 transition-all ${isActive
                              ? 'border-brand/30 bg-brand-softer/60 dark:bg-brand-soft/15'
                              : 'border-transparent hover:border-brand/20 hover:bg-brand-softer/50 dark:hover:bg-brand-soft/10'
                              }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-semibold shadow-xs transition-transform duration-300 group-hover:scale-105 ${item.color}`}
                              >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </div>
                              <div className="flex flex-col text-left">
                                <span className={`text-sm font-bold transition-colors ${isActive ? 'text-brand' : 'text-fg group-hover:text-brand'}`}>
                                  {item.label}
                                </span>
                                <span className="text-[11px] text-muted line-clamp-1">
                                  {item.desc}
                                </span>
                              </div>
                            </div>

                            <ChevronRight
                              className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand ${isActive ? 'text-brand' : 'text-muted/60'}`}
                              aria-hidden="true"
                            />
                          </MotionLink>
                        )
                      })}

                      {/* Resources Section / Dropdown matching Desktop */}
                      <div className="mt-1 rounded-2xl border border-border/60 bg-surface/40 p-1.5 transition-colors">
                        <button
                          type="button"
                          onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                          className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-2/60"
                          aria-expanded={mobileResourcesOpen}
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 font-semibold shadow-xs dark:bg-purple-950/60 dark:text-purple-400">
                              <HelpCircle className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-fg">Resources</span>
                              <span className="text-[11px] text-muted">Support & privacy guidelines</span>
                            </div>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 text-muted transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180 text-brand' : ''
                              }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {mobileResourcesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-1 pt-1.5 pl-2">
                                {mobileResourceItems.map((item) => {
                                  const Icon = item.icon
                                  const isActive =
                                    pathname === item.to ||
                                    (item.to === '/faq' && pathname === '/help-center') ||
                                    (item.to === '/blogs' && pathname.startsWith('/blogs'))
                                  return (
                                    <Link
                                      key={item.label}
                                      to={item.to}
                                      onClick={() => setMobileMenuOpen(false)}
                                      aria-current={isActive ? 'page' : undefined}
                                      className={`group flex items-center justify-between rounded-xl p-2 transition-all hover:bg-surface-2 hover:text-brand ${isActive ? 'bg-surface-2 text-brand' : ''}`}
                                    >
                                      <div className="flex items-center gap-2.5">
                                        <div
                                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.color}`}
                                        >
                                          <Icon className="h-4 w-4" aria-hidden="true" />
                                        </div>
                                        <div className="flex flex-col text-left">
                                          <span className={`text-xs font-semibold group-hover:text-brand ${isActive ? 'text-brand' : 'text-fg'}`}>
                                            {item.label}
                                          </span>
                                          <span className="text-[10px] text-muted">{item.desc}</span>
                                        </div>
                                      </div>
                                      <ChevronRight
                                        className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-brand ${isActive ? 'text-brand' : 'text-muted/60'}`}
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* App Download Mini-Card in Sidebar */}
                    <div className="mt-5 rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/10 via-brand-softer/40 to-transparent p-4 dark:from-brand-soft/20 dark:via-surface-2 dark:to-transparent">
                      <div className="flex items-center gap-2 text-xs font-bold text-brand">
                        <Smartphone className="h-4 w-4" />
                        <span>Get Single Clik App</span>
                      </div>
                      <p className="mt-1 text-[11px] text-muted">
                        Zero spam, privacy-safe quotes on iOS & Android.
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <StoreBadge
                          store="play"
                          iconSize="sm"
                          imgAlt="Download SingleClik app on Google Play"
                          imgTitle="Download SingleClik on Google Play"
                        />
                        <StoreBadge
                          store="app"
                          iconSize="sm"
                          imgAlt="Download SingleClik app on Apple App Store"
                          imgTitle="Download SingleClik on App Store"
                        />
                      </div>
                    </div>
                  </nav>

                  {/* Clean Drawer Footer */}
                  <div className="relative border-t border-border/80 bg-surface/50 px-6 py-4 backdrop-blur-md">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>© {new Date().getFullYear()} Single Clik</span>
                      <span className="text-brand font-medium">100% Private</span>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
