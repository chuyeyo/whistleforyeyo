import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import WhisperCard from '../components/WhisperCard.jsx';
import WhisperForm from '../components/WhisperForm.jsx';
import { OWNER_NAME } from '../config.js';
import { fadeUp, stagger } from '../motion.js';
import { IS_CHRISTMAS } from '../season.js';

const fadeUpLate = {
  ...fadeUp,
  show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay: 0.24 } },
};

const CACHE_KEY = 'wfy:board';

function readCache() {
  try {
    const messages = JSON.parse(localStorage.getItem(CACHE_KEY));
    return Array.isArray(messages) ? messages : null;
  } catch {
    return null;
  }
}

// Mulai fetch sebelum render pertama.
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
          // cache cuma bonus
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
        <motion.h1 variants={fadeUp}>
          Bisikin sesuatu ke <em>{OWNER_NAME}</em>.
        </motion.h1>
        <motion.p className="lede" variants={fadeUp}>
          Nggak usah pakai nama. Mau curhat, nanya, ngritik, atau cuma nyapa juga boleh. Kalau ada
          lagu yang pas, selipin sekalian.
        </motion.p>
        {IS_CHRISTMAS && (
          <motion.p className="season-note" variants={fadeUp}>
            Selamat natal &amp; tahun baru, btw.
          </motion.p>
        )}
      </motion.section>

      <motion.div variants={fadeUpLate} initial="hidden" animate="show">
        <WhisperForm />
      </motion.div>

      <section className="board" aria-labelledby="board-title">
        <div className="section-head">
          <h2 id="board-title">Yang udah dibalas</h2>
          <p className="muted">Dipilih sendiri sama {OWNER_NAME}.</p>
        </div>

        {board.status === 'loading' && <BoardSkeleton />}
        {board.status === 'error' && <p className="error">Papannya lagi nggak bisa dimuat.</p>}
        {board.status === 'ready' && board.messages.length === 0 && (
          <div className="empty">
            <p>Belum ada yang dibalas.</p>
            <p className="muted">Mungkin kamu yang pertama?</p>
          </div>
        )}

        {board.status === 'ready' && board.messages.length > 0 && (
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
