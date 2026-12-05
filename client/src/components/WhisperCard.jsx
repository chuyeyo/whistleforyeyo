import { motion } from 'motion/react';
import { forwardRef } from 'react';
import { OWNER_NAME } from '../config.js';
import { card } from '../motion.js';
import { fullDate, timeAgo } from '../time.js';
import SongCard from './SongCard.jsx';

// forwardRef supaya AnimatePresence mode="popLayout" bisa mengukur kartu yang keluar.
// Variants diwarisi dari induk (hidden → show), jadi kartu ikut efek bergantian.
const WhisperCard = forwardRef(function WhisperCard({ message, children, highlight = false }, ref) {
  return (
    <motion.article
      ref={ref}
      layout="position"
      variants={card}
      exit="exit"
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
