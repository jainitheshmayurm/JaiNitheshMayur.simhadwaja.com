import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { navLinks } from '../data/portfolioData';
import { sound } from '../utils/audioSystem';

export default function Navbar({
  onToggleTerminal,
  soundMuted,
  onToggleSound,
  onOpenCommandPalette,
  onOpenContact,
  motionEnabled,
  onToggleMotion,
  theme = 'dark',
  onToggleTheme,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver scroll-spy
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(`#${id}`);
        },
        { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    sound.playClick();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMobileOpen(false);
  };

  const isLight = theme === 'light';
  const themeToggleLabel = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <nav
      aria-label="Primary Navigation"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-2xl bg-white/90 dark:bg-obsidian/90 border-b border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-black/20'
          : 'backdrop-blur-xl bg-white/75 dark:bg-obsidian/60 border-b border-slate-200/70 dark:border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left: Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            onMouseEnter={() => sound.playHover()}
            className="font-mono text-sm font-bold text-slate-900 dark:text-white tracking-tight hover:text-slate-600 dark:hover:text-zinc-200 transition-colors shrink-0"
          >
            JNM.
          </a>

          {/* Center: Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 relative">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={() => sound.playHover()}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative font-mono text-xs tracking-widest px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'text-slate-950 dark:text-white font-semibold'
                      : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-slate-900/[0.08] dark:bg-white/[0.08] rounded-lg"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls — Desktop */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* ⌘K Command Palette */}
            <button
              onClick={() => { sound.playClick(); if (onOpenCommandPalette) onOpenCommandPalette(); }}
              onMouseEnter={() => sound.playHover()}
              className="glass-pill px-3 py-1.5 font-mono text-[11px] tracking-wider text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white transition-all flex items-center gap-1.5"
              title="Open Command Palette (Ctrl+K)"
              aria-label="Open Command Palette"
            >
              <span className="text-slate-500 dark:text-zinc-400">⌘</span>
              <span>K</span>
            </button>

            {/* Contact */}
            <button
              onClick={() => { sound.playClick(); if (onOpenContact) onOpenContact(); }}
              onMouseEnter={() => sound.playHover()}
              className="glass-pill px-3 py-1.5 font-mono text-[11px] tracking-wider text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white transition-all"
              aria-label="Open Contact & Resume Drawer"
            >
              CONTACT
            </button>

            {/* CLI Terminal */}
            <button
              onClick={() => { sound.playClick(); if (onToggleTerminal) onToggleTerminal(); }}
              onMouseEnter={() => sound.playHover()}
              className="glass-pill px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-slate-800 dark:text-zinc-200 hover:border-emerald-600/50 dark:hover:border-emerald-400/50 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all flex items-center gap-1.5"
              title="Launch Retro CLI Terminal Mode"
            >
              <span>{'>_'}</span>
              <span>TERMINAL</span>
              <span className="text-emerald-600 dark:text-emerald-400 cursor-blink ml-0.5">_</span>
            </button>

            {/* Theme Toggle */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => { sound.playClick(); if (onToggleTheme) onToggleTheme(); }}
                onMouseEnter={() => sound.playHover()}
                className="p-2 rounded-lg border border-slate-200 bg-slate-100/80 text-slate-700 hover:text-slate-950 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white dark:hover:border-white/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={themeToggleLabel}
                aria-pressed={isLight}
                title={themeToggleLabel}
              >
                {isLight ? (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-slate-900 text-white dark:bg-black/95 dark:text-zinc-200 border border-slate-700 dark:border-white/10 px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                {isLight ? 'Theme: Light' : 'Theme: Dark'}
              </span>
            </div>

            {/* Sound Toggle */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => { if (onToggleSound) onToggleSound(); }}
                onMouseEnter={() => sound.playHover()}
                className={`p-2 rounded-lg border transition-all ${
                  !soundMuted
                    ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/50 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'border-slate-200 bg-slate-100/80 text-slate-500 hover:text-slate-950 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white dark:hover:border-white/20'
                }`}
                aria-label="Toggle UI Sound"
                aria-pressed={!soundMuted}
                title={soundMuted ? 'Sound: Muted' : 'Sound: Active'}
              >
                {!soundMuted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M11 5L6 9H2v6h4l5 4V5z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                )}
              </button>
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-slate-900 text-white dark:bg-black/95 dark:text-zinc-200 border border-slate-700 dark:border-white/10 px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                {soundMuted ? 'Sound: Muted' : 'Sound: Active'}
              </span>
            </div>

            {/* Motion Toggle */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => { if (onToggleMotion) onToggleMotion(); }}
                onMouseEnter={() => sound.playHover()}
                className={`p-2 rounded-lg border transition-all ${
                  motionEnabled
                    ? 'border-cyan-600/40 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-400'
                    : 'border-slate-200 bg-slate-100/80 text-slate-500 hover:text-slate-950 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white dark:hover:border-white/20'
                }`}
                aria-label="Toggle Background Motion"
                aria-pressed={motionEnabled}
                title={motionEnabled ? 'Motion: On' : 'Motion: Off'}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </button>
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-slate-900 text-white dark:bg-black/95 dark:text-zinc-200 border border-slate-700 dark:border-white/10 px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                {motionEnabled ? 'Motion: On' : 'Motion: Off'}
              </span>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
              <span className="font-mono text-[10px] tracking-wider text-slate-600 dark:text-zinc-400">
                ONLINE
              </span>
            </div>
          </div>

          {/* Mobile Controls — ultra-clean, all >= 40px tap targets */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => { sound.playClick(); if (onToggleTheme) onToggleTheme(); }}
              className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label={themeToggleLabel}
              aria-pressed={isLight}
              title={themeToggleLabel}
            >
              {isLight ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              onClick={() => { sound.playClick(); if (onOpenCommandPalette) onOpenCommandPalette(); }}
              className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-white font-mono text-xs font-semibold"
              aria-label="Open Command Palette"
              title="⌘K Search"
            >
              ⌘K
            </button>
            <button
              onClick={() => { sound.playClick(); if (onToggleTerminal) onToggleTerminal(); }}
              className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-emerald-300 font-mono text-xs font-bold"
              aria-label="Launch Terminal Mode"
              title="Terminal Mode"
            >
              {'>_'}
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden backdrop-blur-2xl bg-white/95 dark:bg-obsidian/95 border-b border-slate-200 dark:border-white/10 px-4 pt-2 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center w-full min-h-[44px] px-3 font-mono text-xs tracking-widest rounded-lg border-b border-slate-100 dark:border-white/5 last:border-b-0 transition-colors ${
                    activeSection === link.href
                      ? 'text-slate-950 bg-slate-100 dark:text-white dark:bg-white/[0.08] font-bold'
                      : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { sound.playClick(); if (onOpenContact) onOpenContact(); setIsMobileOpen(false); }}
                  className="glass-pill flex items-center justify-center min-h-[44px] px-3 py-2 font-mono text-xs text-slate-800 hover:text-slate-950 dark:text-zinc-200 dark:hover:text-white"
                >
                  CONTACT & RESUME
                </button>
                <button
                  onClick={() => { sound.playClick(); if (onToggleTerminal) onToggleTerminal(); setIsMobileOpen(false); }}
                  className="glass-pill flex items-center justify-center min-h-[44px] px-3 py-2 font-mono text-xs text-slate-800 hover:text-emerald-700 dark:text-zinc-200 dark:hover:text-emerald-300"
                >
                  {'>_'} TERMINAL
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Theme Toggle */}
                  <button
                    type="button"
                    onClick={() => { sound.playClick(); if (onToggleTheme) onToggleTheme(); }}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[40px] rounded-lg border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 text-xs font-mono transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    aria-label={themeToggleLabel}
                    aria-pressed={isLight}
                  >
                    {isLight ? (
                      <>
                        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>THEME: LIGHT</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>THEME: DARK</span>
                      </>
                    )}
                  </button>

                  {/* Sound Toggle */}
                  <button
                    type="button"
                    onClick={() => { if (onToggleSound) onToggleSound(); }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 min-h-[40px] rounded-lg border text-xs font-mono transition-all ${
                      !soundMuted
                        ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/50 dark:bg-indigo-500/15 dark:text-indigo-300'
                        : 'border-slate-200 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400'
                    }`}
                    aria-label="Toggle sound"
                    aria-pressed={!soundMuted}
                  >
                    {!soundMuted ? (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M11 5L6 9H2v6h4l5 4V5z" />
                        </svg>
                        <span>SFX: ON</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                        </svg>
                        <span>SFX: OFF</span>
                      </>
                    )}
                  </button>

                  {/* Motion Toggle */}
                  <button
                    type="button"
                    onClick={() => { if (onToggleMotion) onToggleMotion(); }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 min-h-[40px] rounded-lg border text-xs font-mono transition-all ${
                      motionEnabled
                        ? 'border-cyan-600/40 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-400'
                        : 'border-slate-200 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400'
                    }`}
                    aria-label="Toggle motion"
                    aria-pressed={motionEnabled}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>{motionEnabled ? 'MOTION: ON' : 'MOTION: OFF'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 pl-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
                  <span className="font-mono text-[10px] tracking-wider text-slate-600 dark:text-zinc-400">ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom dissolve fade */}
      <div className="pointer-events-none absolute left-0 right-0 top-full h-6 bg-gradient-to-b from-white/80 dark:from-obsidian/80 to-transparent" />
    </nav>
  );
}
