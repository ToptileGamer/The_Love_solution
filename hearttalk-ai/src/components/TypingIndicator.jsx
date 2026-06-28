import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import styles from './TypingIndicator.module.css';

export default function TypingIndicator() {
  return (
    <motion.div
      className={styles.indicator}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      role="status"
      aria-label="AI is typing"
    >
      <div className={styles.avatar}>
        <Heart size={12} fill="currentColor" />
      </div>
      <div className={styles.dots}>
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            className={styles.dot}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
