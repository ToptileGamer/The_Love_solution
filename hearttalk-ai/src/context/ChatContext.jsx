import { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext(undefined);

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'ai',
  content: "Hi, I'm HeartTalk. I'm here to help you communicate better — without taking sides. Tell me what's on your mind, and we'll work through it together.",
  timestamp: Date.now(),
};

const EXAMPLE_PROMPTS = [
  "My boyfriend hasn't replied in 8 hours.",
  "My girlfriend says I don't listen.",
  "We keep arguing about money.",
  "What should I say after a fight?",
  "I feel like we're drifting apart.",
  "How do I apologize sincerely?",
];

const CONVERSATION_CARDS = [
  { id: 'breakup', label: '💔 Breakup' },
  { id: 'misunderstanding', label: '😔 Misunderstanding' },
  { id: 'communication', label: '💬 Communication' },
  { id: 'trust', label: '❤️ Trust Issues' },
  { id: 'ignored', label: '😢 Feeling Ignored' },
  { id: 'marriage', label: '💍 Marriage' },
  { id: 'family', label: '👨‍👩‍👧 Family' },
  { id: 'money', label: '💰 Money' },
  { id: 'long-distance', label: '📍 Long Distance' },
  { id: 'jealousy', label: '👀 Jealousy' },
];

function generateAIResponse(userMessage) {
  const lower = userMessage.toLowerCase();

  if (lower.includes('abuse') || lower.includes('threat') || lower.includes('unsafe') || lower.includes('scared') || lower.includes('danger')) {
    return "I'm really glad you reached out. What you're describing sounds very serious, and I want to make sure you're safe. While I can offer support, situations involving safety concerns are best handled by trusted people or professional resources. Please consider reaching out to a trusted friend, family member, or a professional support service like the National Domestic Violence Hotline (1-800-799-7233). You deserve to be safe.";
  }

  return `Thank you for sharing that with me. I can hear this is important to you.

Let me reflect back what I'm understanding: ${userMessage}

Here are a few gentle perspectives to consider:

**From your perspective:** Your feelings here are completely valid. It sounds like this matters deeply to you, and that's important.

**From their perspective:** Without hearing their side, it's possible they may be experiencing things differently. Often in relationships, we react to the impact of actions rather than the intention behind them.

**A suggestion:** Try using "I feel" statements when you talk about this. For example: "I feel ___ when ___ because ___. What I need is ___." This opens the door for understanding rather than defensiveness.

Remember, the goal isn't to win — it's to understand each other better. Would you like me to help you phrase what you'd like to say?`;
}

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversations, setConversations] = useState([
    { id: '1', title: 'Discussion about communication', preview: 'How do I express...', timestamp: Date.now() - 3600000 }
  ]);
  const [currentConversationId, setCurrentConversationId] = useState('1');

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response with delay
    const delay = 1500 + Math.random() * 2000;
    setTimeout(() => {
      const aiResponse = {
        id: `msg-${Date.now() + 1}`,
        role: 'ai',
        content: generateAIResponse(text.trim()),
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, delay);
  }, []);

  const startNewConversation = useCallback(() => {
    const newId = `conv-${Date.now()}`;
    setConversations(prev => [
      { id: newId, title: 'New Conversation', preview: '', timestamp: Date.now() },
      ...prev
    ]);
    setCurrentConversationId(newId);
    setMessages([WELCOME_MESSAGE]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
  }, []);

  return (
    <ChatContext.Provider value={{
      messages,
      isTyping,
      conversations,
      currentConversationId,
      examplePrompts: EXAMPLE_PROMPTS,
      conversationCards: CONVERSATION_CARDS,
      sendMessage,
      startNewConversation,
      clearMessages,
      setCurrentConversationId,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
