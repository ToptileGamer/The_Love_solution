import { motion } from 'framer-motion';
import { Heart, User } from 'lucide-react';
import { formatTime } from '../utils/helpers';
import styles from './ChatBubble.module.css';

export default function ChatBubble({ message, isStreaming = false }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      className={`${styles.bubble} ${isUser ? styles.user : styles.ai}`}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      role="listitem"
    >
      {!isUser && (
        <div className={styles.avatar}>
          <Heart size={14} fill="currentColor" />
        </div>
      )}
      <div className={styles.content}>
        <div className={isStreaming ? styles.streaming : ''}>
          {message.content}
        </div>
        {!isStreaming && (
          <span className={styles.time}>{formatTime(message.timestamp)}</span>
        )}
      </div>
      {isUser && (
        <div className={`${styles.avatar} ${styles.userAvatar}`}>
          <User size={14} />
        </div>
      )}
    </motion.div>
  );
}
