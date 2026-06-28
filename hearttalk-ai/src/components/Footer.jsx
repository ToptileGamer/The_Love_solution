import { Link } from 'react-router-dom';
import { Heart, Shield, Lock } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoIcon}>
              <Heart size={18} fill="currentColor" />
            </div>
            <span className={styles.brandName}>HeartTalk AI</span>
          </div>
          <div className={styles.links}>
            <Link to="/about" className={styles.link}>About</Link>
            <Link to="/chat" className={styles.link}>Chat</Link>
            <Link to="/settings" className={styles.link}>Settings</Link>
          </div>
        </div>
        <div className={styles.divider} />
        <div className={styles.bottom}>
          <div className={styles.trust}>
            <span className={styles.trustItem}>
              <Lock size={14} />
              Privacy First
            </span>
            <span className={styles.separator}>·</span>
            <span className={styles.trustItem}>
              <Shield size={14} />
              No data shared
            </span>
          </div>
          <p className={styles.madeWith}>
            Made with <Heart size={14} fill="#E76F91" stroke="#E76F91" /> for better relationships
          </p>
        </div>
      </div>
    </footer>
  );
}
