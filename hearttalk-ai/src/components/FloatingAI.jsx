import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './FloatingAI.module.css';

export default function FloatingAI() {
  return (
    <Link to="/chat" className={styles.floating} aria-label="Start chatting with HeartTalk AI">
      <motion.div
        className={styles.iconWrap}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Heart size={22} fill="currentColor" />
      </motion.div>
      <motion.span
        className={styles.tooltip}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        Chat with AI
      </motion.span>
    </Link>
  );
}
