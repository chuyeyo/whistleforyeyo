import { motion } from 'motion/react';
import { forwardRef } from 'react';
import { OWNER_NAME } from '../config.js';
import { card, reveal } from '../motion.js';
import { fullDate, timeAgo } from '../time.js';
import SongCard from './SongCard.jsx';

// reveal: kartu muncul saat masuk layar dan hilang lagi saat keluar (papan publik).
// Tanpa reveal, animasinya ikut induk (daftar admin).
const scrollReveal = {
  variants: reveal,
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: false, amount: 0.25, margin: '0px 0px -8% 0px' },
};

// forwardRef supaya AnimatePresence mode="popLayout" bisa mengukur kartu yang keluar.
const WhisperCard = forwardRef(function WhisperCard(
  { message, children, highlight = false, reveal: onScroll = false },
  ref,
) {
  return (
    <motion.article
      ref={ref}
      layout="position"
      {...(onScroll ? scrollReveal : { variants: card, exit: 'exit' })}
      className={`whisper ${highlight ? 'is-unread' : ''}`}
    >
      <header className="whisper-head">
        <span className="whisper-from">{message.name || 'Anonim'}</span>
        <time dateTime={message.createdAt} title={fullDate(message.createdAt)}>
          {timeAgo(message.createdAt)}
        </time>
      </header>

      {/* Garis putus-putus = berbisik, seperti di komik/manga. */}
      <div className="balloon balloon-whisper">
        <p className="whisper-body">{message.body}</p>
        {message.song && <SongCard song={message.song} />}
        <Tail />
      </div>

      {message.reply && (
        <div className="reply">
          <span className="reply-label">Balasan {OWNER_NAME}</span>
          <div className="balloon balloon-reply">
            <p>{message.reply}</p>
            <Tail />
          </div>
        </div>
      )}

      {children}
    </motion.article>
  );
});

// Ekor balon. Isinya menimpa garis balon supaya ekor menyatu dengan badannya.
function Tail() {
  return (
    <svg className="balloon-tail" viewBox="0 0 34 24" aria-hidden="true">
      <path d="M2 1 Q6 14 -6 22 Q14 19 24 1" />
    </svg>
  );
}

export default WhisperCard;
