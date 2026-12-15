import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { spring } from '../motion.js';
import { getTheme, setTheme } from '../theme.js';

const icon = {
  initial: { rotate: -90, scale: 0.4, opacity: 0 },
  animate: { rotate: 0, scale: 1, opacity: 1, transition: spring },
  exit: { rotate: 90, scale: 0.4, opacity: 0, transition: { duration: 0.15 } },
};

export default function ThemeToggle() {
  const [theme, setState] = useState(getTheme);

  useEffect(() => {
    const sync = () => setState(getTheme());
    window.addEventListener('wfy:theme', sync);
    return () => window.removeEventListener('wfy:theme', sync);
  }, []);

  const next = theme === 'dark' ? 'light' : 'dark';

  function toggle(e) {
    const change = () => {
      setTheme(next);
      setState(next);
    };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || still) {
      change();
      return;
    }

    // Tema baru melebar dari tombol, seperti lingkaran yang membesar.
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => flushSync(change));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }

  return (
    <motion.button
      type="button"
      className="snow-toggle theme-toggle"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-label={next === 'dark' ? 'Ganti ke mode gelap' : 'Ganti ke mode terang'}
      title={next === 'dark' ? 'Mode gelap' : 'Mode terang'}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={theme} className="theme-icon" variants={icon} initial="initial" animate="animate" exit="exit">
          {theme === 'dark' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
