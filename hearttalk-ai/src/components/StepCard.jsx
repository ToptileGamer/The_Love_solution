import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import styles from './StepCard.module.css';

export default function StepCard({ number, title, description, isLast = false, index = 0 }) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.2, ease: 'easeOut' }}
    >
      <div className={styles.card}>
        <div className={styles.number}>{number}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      {!isLast && (
        <motion.div
          className={styles.arrow}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.3 }}
        >
          <ArrowDown size={24} />
        </motion.div>
      )}
    </motion.div>
  );
}
