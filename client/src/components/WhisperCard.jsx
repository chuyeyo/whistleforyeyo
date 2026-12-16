import { motion, useInView } from 'motion/react';
import { forwardRef, useRef } from 'react';
import { OWNER_NAME } from '../config.js';
import { card, reveal } from '../motion.js';
import { fullDate, timeAgo } from '../time.js';
import SongCard from './SongCard.jsx';

// reveal: kartu muncul saat masuk layar dan hilang lagi saat keluar (papan publik).
// Tanpa reveal, animasinya ikut induk (daftar admin).
// Yang dipantau pembungkusnya (diam), bukan kartunya (bergerak). Kalau kartunya sendiri
// yang dipantau, geseran animasinya bikin dia keluar-masuk batas layar terus dan bergetar.
function ScrollReveal({ children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25, margin: '0px 0px -8% 0px' });
  return (
    <div ref={ref}>
      <motion.div variants={reveal} initial="hidden" animate={inView ? 'show' : 'hidden'}>
        {children}
      </motion.div>
    </div>
  );
}

// forwardRef supaya AnimatePresence mode="popLayout" bisa mengukur kartu yang keluar.
const WhisperCard = forwardRef(function WhisperCard(
  { message, children, highlight = false, reveal: onScroll = false },
  ref,
) {
  const Card = onScroll ? 'article' : motion.article;
  const motionProps = onScroll ? {} : { ref, layout: 'position', variants: card, exit: 'exit' };
  const body = (
    <Card {...motionProps} className={`card whisper ${highlight ? 'is-unread' : ''}`}>
      <header className="whisper-head">
        <span className="whisper-from">{message.name || 'Anonim'}</span>
        <time dateTime={message.createdAt} title={fullDate(message.createdAt)}>
          {timeAgo(message.createdAt)}
        </time>
      </header>

      <p className="whisper-body">{message.body}</p>

      {message.song && <SongCard song={message.song} />}

      {message.reply && (
        <div className="reply">
          <span className="reply-label">Balasan {OWNER_NAME}</span>
          <p>{message.reply}</p>
        </div>
      )}

      {children}
    </Card>
  );

  return onScroll ? <ScrollReveal>{body}</ScrollReveal> : body;
});

export default WhisperCard;
