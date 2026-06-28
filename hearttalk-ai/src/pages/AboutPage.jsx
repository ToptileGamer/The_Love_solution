import { motion } from 'framer-motion';
import { Heart, Shield, AlertTriangle, MessageCircle } from 'lucide-react';
import styles from './AboutPage.module.css';

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.blobBg}>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <div className={styles.inner}>
        {/* Mission Section */}
        <motion.section
          className={styles.section}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.missionCard}>
            <div className={styles.missionIcon}>
              <Heart size={32} fill="currentColor" />
            </div>
            <h1 className={styles.missionTitle}>We believe everyone deserves someone who listens.</h1>
            <p className={styles.missionText}>
              HeartTalk AI was created to help people navigate the complex moments in their relationships.
              We provide a safe, judgment-free space where you can express your feelings and gain clarity
              before having important conversations.
            </p>
          </div>
        </motion.section>

        {/* How We Help */}
        <motion.section
          className={styles.section}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className={styles.sectionTitle}>How we help</h2>
          <div className={styles.cardGrid}>
            <div className={styles.infoCard}>
              <MessageCircle size={24} className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>Neutral Perspective</h3>
              <p className={styles.cardText}>
                We help you see situations from multiple angles without taking sides or passing judgment.
              </p>
            </div>
            <div className={styles.infoCard}>
              <Heart size={24} className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>Emotional Clarity</h3>
              <p className={styles.cardText}>
                We help you understand your own feelings and express them in healthy, constructive ways.
              </p>
            </div>
            <div className={styles.infoCard}>
              <Shield size={24} className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>Safe Space</h3>
              <p className={styles.cardText}>
                Everything you share is private. We don't store or share your conversations.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Limitations */}
        <motion.section
          className={styles.section}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className={styles.sectionTitle}>Important to know</h2>
          <div className={styles.limitationCard}>
            <div className={styles.limitationHeader}>
              <AlertTriangle size={20} className={styles.limitationIcon} />
              <h3 className={styles.limitationTitle}>AI Limitations</h3>
            </div>
            <ul className={styles.limitationList}>
              <li>HeartTalk AI is not a licensed therapist or counselor.</li>
              <li>We don't provide professional medical, psychological, or legal advice.</li>
              <li>If you're in crisis or experiencing abuse, please reach out to professional support services.</li>
              <li>Our AI can't fully understand human emotions — always trust your own feelings.</li>
              <li>Use HeartTalk as a tool for reflection, not as a substitute for real human connection.</li>
            </ul>
          </div>
        </motion.section>

        {/* Privacy */}
        <motion.section
          className={styles.section}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className={styles.sectionTitle}>Your privacy matters</h2>
          <div className={styles.privacyCard}>
            <Shield size={28} className={styles.privacyIcon} />
            <div className={styles.privacyContent}>
              <p>We take your privacy seriously. Conversations are processed in real-time and are not stored on our servers. We never sell or share your data. Our goal is to provide a safe space where you can be completely honest without worry.</p>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
