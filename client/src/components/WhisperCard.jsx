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
      className={`card whisper ${highlight ? 'is-unread' : ''}`}
    >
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
    </motion.article>
  );
});

export default WhisperCard;
