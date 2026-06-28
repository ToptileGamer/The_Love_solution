import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageSquare } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import ChatBubble from '../components/ChatBubble';
import TypingIndicator from '../components/TypingIndicator';
import Sidebar from '../components/Sidebar';
import PromptCard from '../components/PromptCard';
import MessageInput from '../components/MessageInput';
import { scrollToBottom } from '../utils/helpers';
import styles from './ChatPage.module.css';

export default function ChatPage() {
  const { messages, isTyping, examplePrompts, conversationCards, sendMessage } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom(messagesContainerRef.current);
  }, [messages, isTyping]);

  const handleSend = useCallback((text) => {
    sendMessage(text);
  }, [sendMessage]);

  const handleExamplePrompt = useCallback((text) => {
    sendMessage(text);
  }, [sendMessage]);

  const handleConversationCard = useCallback((label) => {
    sendMessage(`I'm dealing with ${label.toLowerCase()}. Can you help me?`);
  }, [sendMessage]);

  return (
    <div className={styles.page}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className={styles.chatArea}>
        {/* Header */}
        <div className={styles.chatHeader}>
          <button
            className={styles.menuBtn}
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <div className={styles.headerInfo}>
            <div className={styles.headerAvatar}>
              <MessageSquare size={16} />
            </div>
            <div>
              <h1 className={styles.headerTitle}>HeartTalk</h1>
              <span className={styles.headerStatus}>Online · Always neutral</span>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className={styles.messagesContainer} ref={messagesContainerRef}>
          {messages.length === 1 && messages[0].id === 'welcome' && (
            <div className={styles.welcomeArea}>
              {/* Conversation Cards */}
              <div className={styles.conversationCards}>
                {conversationCards.map((card) => (
                  <motion.button
                    key={card.id}
                    className={styles.conversationCard}
                    onClick={() => handleConversationCard(card.label)}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={card.label}
                  >
                    {card.label}
                  </motion.button>
                ))}
              </div>

              {/* Example Prompts */}
              <div className={styles.exampleSection}>
                <h2 className={styles.exampleTitle}>Try asking about:</h2>
                <div className={styles.examplePrompts}>
                  {examplePrompts.map((prompt, i) => (
                    <PromptCard
                      key={prompt}
                      text={prompt}
                      onClick={handleExamplePrompt}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className={styles.messages}>
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
          </div>

          <AnimatePresence>
            {isTyping && <TypingIndicator />}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className={styles.inputArea}>
          <MessageInput onSend={handleSend} disabled={isTyping} />
        </div>
      </div>
    </div>
  );
}
