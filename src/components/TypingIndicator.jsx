import React from 'react';
import '../styles/Chat.css';

const TypingIndicator = () => {
  return (
    <div className="typing-indicator">
      <div className="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span>Someone is typing...</span>
    </div>
  );
};

export default TypingIndicator;