// Preset animasi bersama. Prinsipnya: gerakan kecil (8–12px), cepat (≤0,35 dtk),
// dan satu kurva yang sama di mana-mana supaya terasa tenang dan konsisten.

export const easeOut = [0.22, 1, 0.36, 1]; // easeOutExpo-ish

export const spring = { type: 'spring', stiffness: 380, damping: 32, mass: 0.8 };

export const page = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: easeOut } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.14, ease: easeOut } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};

export const stagger = (each = 0.06, start = 0.04) => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: start } },
});

// Kartu dalam daftar: masuk naik sedikit, keluar menyusut lalu hilang.
export const card = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: easeOut } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.16, ease: easeOut } },
};

export const swap = {
  initial: { opacity: 0, y: 8, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1, transition: spring },
  exit: { opacity: 0, y: -6, transition: { duration: 0.14, ease: easeOut } },
};
