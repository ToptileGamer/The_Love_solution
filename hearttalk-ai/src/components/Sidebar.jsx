import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare, Trash2 } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { formatTime, truncate } from '../utils/helpers';
import styles from './Sidebar.module.css';

export default function Sidebar({ isOpen, onClose }) {
  const { conversations, currentConversationId, startNewConversation, setCurrentConversationId, clearMessages } = useChat();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className={styles.sidebar}
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            role="complementary"
            aria-label="Chat history"
          >
            <div className={styles.header}>
              <h2 className={styles.title}>Conversations</h2>
              <button
                className={styles.newBtn}
                onClick={() => { startNewConversation(); onClose(); }}
                aria-label="Start new conversation"
              >
                <Plus size={18} />
                <span>New</span>
              </button>
            </div>

            <div className={styles.list}>
              {conversations.map(conv => (
                <button
                  key={conv.id}
                  className={`${styles.item} ${conv.id === currentConversationId ? styles.active : ''}`}
                  onClick={() => { setCurrentConversationId(conv.id); onClose(); }}
                  aria-current={conv.id === currentConversationId ? 'true' : undefined}
                >
                  <MessageSquare size={16} className={styles.itemIcon} />
                  <div className={styles.itemContent}>
                    <span className={styles.itemTitle}>{conv.title}</span>
                    <span className={styles.itemTime}>{formatTime(conv.timestamp)}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className={styles.footer}>
              <button className={styles.clearBtn} onClick={clearMessages} aria-label="Clear current conversation">
                <Trash2 size={16} />
                <span>Clear chat</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
