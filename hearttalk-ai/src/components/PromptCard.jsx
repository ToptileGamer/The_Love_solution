import { motion } from 'framer-motion';
import styles from './PromptCard.module.css';

export default function PromptCard({ text, onClick, index = 0 }) {
  return (
    <motion.button
      className={styles.card}
      onClick={() => onClick(text)}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      aria-label={`Try: ${text}`}
    >
      <span className={styles.text}>{text}</span>
    </motion.button>
  );
}
