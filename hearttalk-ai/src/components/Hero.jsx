import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className={styles.inner}>
        <div className={styles.content}>
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <MessageCircle size={14} />
            <span>AI-Powered Communication</span>
          </motion.div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Every relationship has{' '}
            <span className="gradient-text">difficult moments.</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Talk with AI that helps you think clearly, understand both perspectives, and communicate better.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/chat" className="btn btn-primary">
              Start Talking
              <ArrowRight size={18} />
            </Link>
            <a href="#features" className="btn btn-secondary">
              Learn More
            </a>
          </motion.div>

          <motion.p
            className={styles.trust}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <span>🔒</span> 100% private · No judgment · Always neutral
          </motion.p>
        </div>

        {/* Illustration */}
        <motion.div
          className={styles.illustration}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.illustrationInner}>
            {/* Abstract illustration representing two people communicating */}
            <div className={styles.personLeft}>
              <div className={styles.head} />
              <div className={styles.body} />
            </div>
            <div className={styles.waveContainer}>
              <motion.div
                className={styles.wave}
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={styles.wave2}
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
              <Heart size={24} className={styles.heartIcon} />
            </div>
            <div className={styles.personRight}>
              <div className={styles.head} />
              <div className={styles.body} />
            </div>
          </div>
          <p className={styles.illustrationLabel}>Two people, one conversation</p>
        </motion.div>
      </div>
    </section>
  );
}

function Heart({ size, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="url(#heart-gradient)"
      />
      <defs>
        <linearGradient id="heart-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E76F91" />
          <stop offset="100%" stopColor="#CDB4DB" />
        </linearGradient>
      </defs>
    </svg>
  );
}
