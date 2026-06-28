import { useState, useRef, useCallback } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './MessageInput.module.css';

export default function MessageInput({ onSend, disabled = false }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const handleSend = useCallback(() => {
    if (text.trim() && !disabled) {
      onSend(text);
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  }, [text, disabled, onSend]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setText(e.target.value);
    // Auto-resize textarea
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 150) + 'px';
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputRow}>
        <button
          className={styles.attachBtn}
          disabled
          title="Attach screenshot (coming soon)"
          aria-label="Attach file"
        >
          <Paperclip size={18} />
        </button>
        <div className={styles.textareaWrap}>
          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Tell me what happened..."
            rows={1}
            disabled={disabled}
            aria-label="Type your message"
          />
        </div>
        <motion.button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!text.trim() || disabled}
          whileTap={{ scale: 0.9 }}
          aria-label="Send message"
        >
          <Send size={18} />
        </motion.button>
      </div>
      <p className={styles.hint}>
        Enter to send · Shift + Enter for new line
      </p>
    </div>
  );
}
