import { motion } from 'motion/react';
import Logo from './Logo.jsx';

// Potongan komik kecil di atas judul: ada yang manggil "Yeyo!", gelembungnya jawab "huft..".
const strip = {
  hidden: {},
  show: { transition: { staggerChildren: 0.45, delayChildren: 0.15 } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.6, y: 6 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 520, damping: 18 },
  },
};

export default function HeroChat() {
  return (
    <motion.div className="hero-chat" variants={strip} aria-hidden="true">
      <motion.span className="balloon balloon-shout" variants={pop}>
        Yeyo!
      </motion.span>
      <span className="hero-chat-me">
        <motion.span className="balloon balloon-sigh" variants={pop}>
          huft..
          <i className="sigh-dot sigh-dot-1" />
          <i className="sigh-dot sigh-dot-2" />
        </motion.span>
        <Logo size={52} />
      </span>
    </motion.div>
  );
}
