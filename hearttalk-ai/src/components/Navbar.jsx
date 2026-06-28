import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/chat', label: 'Chat' },
  { path: '/about', label: 'About' },
  { path: '/settings', label: 'Settings' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''} glass`} role="navigation" aria-label="Main navigation">
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label="HeartTalk AI Home">
          <div className={styles.logoIcon}>
            <Heart size={22} fill="currentColor" />
          </div>
          <span className={styles.logoText}>HeartTalk AI</span>
        </Link>

        <div className={styles.desktopNav}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  className={styles.activeIndicator}
                  layoutId="navIndicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`${styles.mobileLink} ${location.pathname === link.path ? styles.mobileActive : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <div className={styles.mobileTheme}>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
