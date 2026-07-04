import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_NAME, NAV_LINKS } from '@/constants/app';
import { useScrolled } from '@/hooks/useScrolled';
import NavSearch from './NavSearch';
import ProfileMenu from './ProfileMenu';

export default function Navbar() {
  const scrolled = useScrolled(32);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-cinematic ${
        scrolled
          ? 'border-b border-ink-800 bg-ink-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-ink-950/80 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-8"
      >
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            className="font-display text-2xl font-extrabold tracking-wider text-marquee"
          >
            {BRAND_NAME}
          </NavLink>

          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive ? 'text-bone' : 'text-bone-muted hover:text-bone'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          <NavSearch />
          <div className="hidden sm:block">
            <ProfileMenu />
          </div>
          <button
            type="button"
            className="text-bone md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink-800 bg-ink-950/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col px-4 py-2">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block border-b border-ink-800 py-3 text-sm font-medium ${
                        isActive ? 'text-marquee' : 'text-bone-muted'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="flex items-center justify-between py-3 sm:hidden">
                <span className="text-sm font-medium text-bone-muted">Profile</span>
                <ProfileMenu />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
