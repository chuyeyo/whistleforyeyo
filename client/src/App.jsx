import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Link, Route, Routes, useLocation, useOutlet } from 'react-router';
import Backdrop from './components/Backdrop.jsx';
import { page } from './motion.js';
import Admin from './pages/Admin.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Home from './pages/Home.jsx';
import { scrollToTop, useSmoothScroll } from './useSmoothScroll.js';

function Layout() {
  useSmoothScroll();
  const { pathname } = useLocation();
  const outlet = useOutlet();

  return (
    <div className="shell">
      <Backdrop />
      <header className="topbar">
        <Link to="/" className="brand">
          <img src="/favicon-burung.svg" alt="" width="28" height="28" />
          <span>
            whistle<em>for</em>yeyo
          </span>
        </Link>
      </header>
      <main>
        <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTop}>
          <motion.div key={pathname} variants={page} initial="initial" animate="animate" exit="exit">
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="footer">
        <p>Dibuat dengan rasa penasaran. Semua bisikan bersifat anonim.</p>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <section className="hero">
      <p className="eyebrow">404</p>
      <h1>Bisikan ini nyasar.</h1>
      <p className="lede">
        Halaman yang kamu cari tidak ada. <Link to="/">Kembali ke beranda</Link>.
      </p>
    </section>
  );
}

export default function App() {
  return (
    // reducedMotion="user": animasi gerak otomatis dimatikan kalau OS minta reduced motion.
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="admin" element={<Admin />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
