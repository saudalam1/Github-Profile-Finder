import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';
import OnlineStatus from './OnlineStatus';
import '../styles/Chat.css';

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! How are you today?', timestamp: Date.now() - 60000, isOwn: false },
    { id: 2, text: "I'm doing great, thanks for asking!", timestamp: Date.now() - 45000, isOwn: true },
    { id: 3, text: 'What have you been working on lately?', timestamp: Date.now() - 30000, isOwn: false },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (input.trim()) {
      const newMessage = {
        id: Date.now(),
        text: input,
        timestamp: Date.now(),
        isOwn: true
      };
      setMessages(prev => [...prev, newMessage]);
      setInput('');
      
      // Simulate typing indicator
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Simulate response
        setTimeout(() => {
          const response = {
            id: Date.now() + 1,
            text: 'Thanks for your message! This is a simulated response.',
            timestamp: Date.now() + 1000,
            isOwn: false
          };
          setMessages(prev => [...prev, response]);
        }, 1000);
      }, 1500);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>Portfolio Chat</h2>
        <OnlineStatus isOnline={isOnline} />
      </div>
      
      <div className="chat-messages">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} isOwn={message.isOwn} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-footer">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="message-input"
        />
        <button onClick={sendMessage} className="send-button">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;