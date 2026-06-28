import { motion } from 'framer-motion';
import { Moon, Sun, Trash2, Download, Shield, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useChat } from '../context/ChatContext';
import ThemeToggle from '../components/ThemeToggle';
import styles from './SettingsPage.module.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function SettingsPage() {
  const { theme } = useTheme();
  const { clearMessages } = useChat();

  return (
    <main className={styles.page}>
      <div className={styles.blobBg}>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <div className={styles.inner}>
        <motion.h1
          className={styles.pageTitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Settings
        </motion.h1>

        {/* Appearance */}
        <motion.section
          className={styles.section}
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <h2 className={styles.sectionTitle}>Appearance</h2>
          <div className={styles.card}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <div className={styles.settingIconWrap}>
                  {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                </div>
                <div>
                  <span className={styles.settingLabel}>Dark Mode</span>
                  <span className={styles.settingDesc}>Toggle between light and dark theme</span>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </motion.section>

        {/* Conversations */}
        <motion.section
          className={styles.section}
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className={styles.sectionTitle}>Conversations</h2>
          <div className={styles.card}>
            <motion.button
              className={styles.settingRow}
              onClick={clearMessages}
              whileTap={{ scale: 0.99 }}
            >
              <div className={styles.settingInfo}>
                <div className={`${styles.settingIconWrap} ${styles.dangerIcon}`}>
                  <Trash2 size={18} />
                </div>
                <div>
                  <span className={styles.settingLabel}>Clear Chat</span>
                  <span className={styles.settingDesc}>Remove all messages in the current conversation</span>
                </div>
              </div>
              <ChevronRight size={18} className={styles.chevron} />
            </motion.button>

            <div className={styles.divider} />

            <button className={styles.settingRow} disabled>
              <div className={styles.settingInfo}>
                <div className={styles.settingIconWrap}>
                  <Download size={18} />
                </div>
                <div>
                  <span className={styles.settingLabel}>Export Conversation</span>
                  <span className={styles.settingDesc}>Download your chat history (coming soon)</span>
                </div>
              </div>
              <ChevronRight size={18} className={styles.chevronMuted} />
            </button>
          </div>
        </motion.section>

        {/* Privacy */}
        <motion.section
          className={styles.section}
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <h2 className={styles.sectionTitle}>Privacy</h2>
          <div className={styles.card}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <div className={styles.settingIconWrap}>
                  <Shield size={18} />
                </div>
                <div>
                  <span className={styles.settingLabel}>Privacy First</span>
                  <span className={styles.settingDesc}>Your conversations are private and never stored</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Future Features */}
        <motion.section
          className={styles.section}
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h2 className={styles.sectionTitle}>Coming Soon</h2>
          <div className={styles.card}>
            <div className={styles.comingSoonList}>
              {['Voice Chat', 'Image Upload', 'PDF Export', 'Multilingual Support', 'Chat History Database', 'Authentication'].map((feature) => (
                <div key={feature} className={styles.comingSoonItem}>
                  <span className={styles.comingSoonDot} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
