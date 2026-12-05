import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import WhisperCard from '../components/WhisperCard.jsx';
import WhisperForm from '../components/WhisperForm.jsx';
import { OWNER_NAME } from '../config.js';
import { fadeUp, stagger } from '../motion.js';
import { IS_CHRISTMAS } from '../season.js';

// Form menyusul setelah teks hero selesai muncul.
const fadeUpLate = {
  ...fadeUp,
  show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay: 0.24 } },
};

// Papan terakhir disimpan di browser, jadi kunjungan berikutnya langsung tampil
// sementara versi terbaru diambil di belakang layar.
const CACHE_KEY = 'wfy:board';

function readCache() {
  try {
    const messages = JSON.parse(localStorage.getItem(CACHE_KEY));
    return Array.isArray(messages) ? messages : null;
  } catch {
    return null;
  }
}

// Request dimulai saat file ini dimuat, tidak menunggu React selesai menggambar.
let boardRequest = api.board();
boardRequest.catch(() => {}); // cegah peringatan "unhandled rejection"; error ditangani di useEffect

function initialBoard() {
  const cached = readCache();
  return cached ? { status: 'ready', messages: cached } : { status: 'loading', messages: [] };
}

function BoardSkeleton() {
  return (
    <div className="stack" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="card skeleton">
          <span className="sk-line sk-short" />
          <span className="sk-line" />
          <span className="sk-line sk-mid" />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [board, setBoard] = useState(initialBoard);

  useEffect(() => {
    // Request awal hanya dipakai sekali; kunjungan berikutnya ke beranda ambil yang baru.
    const request = boardRequest ?? api.board();
    boardRequest = null;
    let active = true;

    request
      .then(({ messages }) => {
        if (!active) return;
        setBoard({ status: 'ready', messages });
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(messages));
        } catch {
          // Penyimpanan penuh atau diblokir: tidak masalah, cache hanya bonus.
        }
      })
      .catch(() => {
        if (active) setBoard((b) => (b.status === 'ready' ? b : { status: 'error', messages: [] }));
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <motion.section className="hero" variants={stagger(0.08)} initial="hidden" animate="show">
        <motion.p className="eyebrow" variants={fadeUp}>
          {IS_CHRISTMAS ? 'psst… selamat natal & tahun baru' : 'psst…'}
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

        {board.status === 'loading' && <BoardSkeleton />}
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
