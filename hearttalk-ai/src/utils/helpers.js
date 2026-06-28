/**
 * Format a timestamp into a readable time string
 */
export function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return date.toLocaleDateString([], { weekday: 'long' });
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
}

/**
 * Combine class names, filtering out falsy values
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Generate a unique ID
 */
export function generateId() {
  return `ht-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Scroll an element to the bottom smoothly
 */
export function scrollToBottom(element) {
  if (element) {
    setTimeout(() => {
      element.scrollTop = element.scrollHeight;
    }, 50);
  }
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
