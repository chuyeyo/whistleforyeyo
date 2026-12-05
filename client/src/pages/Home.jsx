import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import WhisperCard from '../components/WhisperCard.jsx';
import WhisperForm from '../components/WhisperForm.jsx';
import { OWNER_NAME } from '../config.js';
import { fadeUp, stagger } from '../motion.js';

// Form menyusul setelah teks hero selesai muncul.
const fadeUpLate = {
  ...fadeUp,
  show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay: 0.24 } },
};

export default function Home() {
  const [board, setBoard] = useState({ status: 'loading', messages: [] });

  useEffect(() => {
    api
      .board()
      .then(({ messages }) => setBoard({ status: 'ready', messages }))
      .catch(() => setBoard({ status: 'error', messages: [] }));
  }, []);

  return (
    <>
      <motion.section className="hero" variants={stagger(0.08)} initial="hidden" animate="show">
        <motion.p className="eyebrow" variants={fadeUp}>
          psst…
        </motion.p>
        <motion.h1 variants={fadeUp}>
          Ada rahasia yang mau kamu bisikkan ke <em>{OWNER_NAME}</em>?
        </motion.h1>
        <motion.p className="lede" variants={fadeUp}>
          Pengakuan, pertanyaan, kritik, atau sekadar sapaan. Namamu tidak perlu ikut. Kalau mau,
          selipkan satu lagu yang mewakili isi hatimu.
        </motion.p>
      </motion.section>

      <motion.div variants={fadeUpLate} initial="hidden" animate="show">
        <WhisperForm />
      </motion.div>

      <section className="board" aria-labelledby="board-title">
        <div className="section-head">
          <h2 id="board-title">Bisikan yang sudah dijawab</h2>
          <p className="muted">Dipilih dan dibalas langsung oleh {OWNER_NAME}.</p>
        </div>

        {board.status === 'loading' && <p className="muted">Memuat…</p>}
        {board.status === 'error' && <p className="error">Papan bisikan gagal dimuat.</p>}
        {board.status === 'ready' && board.messages.length === 0 && (
          <div className="empty">
            <p>Belum ada bisikan yang dijawab.</p>
            <p className="muted">Jadilah yang pertama berbisik.</p>
          </div>
        )}

        {board.status === 'ready' && board.messages.length > 0 && (
          // Kartu muncul bergantian saat papan masuk ke layar.
          <motion.div
            className="stack"
            variants={stagger()}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            {board.messages.map((m) => (
              <WhisperCard key={m.id} message={m} />
            ))}
          </motion.div>
        )}
      </section>
    </>
  );
}
