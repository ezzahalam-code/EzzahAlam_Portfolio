import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_LINKS = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Skills', href: 'skills' },
  { label: 'Education', href: 'education' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
];

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map(l => l.href));

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
    >
      {/* Floating pill navbar */}
      <div
        className={`w-full max-w-4xl transition-all duration-500 ease-apple ${
          scrolled
            ? 'glass-nav rounded-[22px] shadow-glass-md'
            : 'rounded-[22px]'
        }`}
      >
        <nav className="flex items-center justify-between h-14 px-5">
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="font-display text-base font-bold text-espresso-600 dark:text-parchment-100 tracking-tight hover:text-sage-500 dark:hover:text-sage-400 transition-colors duration-200"
          >
            Ezzah Alam
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className={`nav-link px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active === link.href
                      ? 'bg-espresso-600/8 text-espresso-600 dark:text-parchment-100 dark:bg-white/8'
                      : ''
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-full flex items-center justify-center text-espresso-500 dark:text-parchment-300 hover:bg-espresso-600/8 dark:hover:bg-white/8 transition-all duration-200"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </motion.button>

            <button
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle menu"
              className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-espresso-500 dark:text-parchment-300 hover:bg-espresso-600/8 dark:hover:bg-white/8 transition-all duration-200"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:hidden overflow-hidden border-t border-white/40 dark:border-white/5"
            >
              <ul className="flex flex-col py-3 px-2 gap-0.5">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={`w-full text-left py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                        active === link.href
                          ? 'bg-espresso-600/8 dark:bg-white/8 text-espresso-600 dark:text-parchment-100'
                          : 'text-espresso-400 dark:text-parchment-300 hover:bg-espresso-600/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
