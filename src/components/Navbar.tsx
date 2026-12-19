import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { List, X, ArrowUpRight } from '@phosphor-icons/react';
import { EduverseLogo } from './BrandLogos';
import { MagneticButton } from './FloatingElements';

const NAV_LINKS = [
  { label: 'Eduverse', href: '#eduverse' },
  { label: 'Method', href: '#method' },
  { label: 'Phoniverse', href: '#phoniverse' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto h-[66px] sm:h-[70px] rounded-full px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'glass-nav-scrolled' : 'glass-pill'
        }`}
      >
        <a
          href="#top"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B3B8C] rounded-full pr-2"
          aria-label="Eduverse Tuitions and Phoniverse Home"
        >
          <EduverseLogo compact />
        </a>

        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-full text-sm font-semibold text-[#1E2656]/85 hover:text-[#1E2656] hover:bg-white/75 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <MagneticButton strength={0.18}>
            <a
              href="#book-demo"
              className="glass-shine inline-flex items-center gap-1.5 rounded-full bg-[#1E2656] hover:bg-[#2C3778] text-white text-sm font-semibold px-5 py-2.5 whitespace-nowrap shadow-[0_10px_22px_-8px_rgba(30,38,86,0.5)] transition-all active:scale-[0.98]"
            >
              Book Free Demo
              <ArrowUpRight size={15} weight="bold" />
            </a>
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#1E2656] hover:bg-white/80 transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="pointer-events-auto md:hidden mt-2.5 max-w-7xl mx-auto glass-panel rounded-3xl p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl text-base font-semibold text-[#1E2656] hover:bg-white/75 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book-demo"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#F4C430] text-[#1E2656] font-bold px-5 py-3.5 shadow-[0_10px_24px_-10px_rgba(244,196,48,0.8)] active:scale-[0.98]"
            >
              Book Free Demo
              <ArrowUpRight size={17} weight="bold" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
