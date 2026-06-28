import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ size = 24, text = 'Loading...' }) {
  return (
    <div className={styles.spinner} role="status" aria-label={text}>
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Heart size={size} fill="currentColor" className={styles.icon} />
      </motion.div>
      {text && <span className={styles.text}>{text}</span>}
    </div>
  );
}
