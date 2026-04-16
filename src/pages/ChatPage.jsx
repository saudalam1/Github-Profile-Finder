import React from 'react';
import ChatWindow from '../components/ChatWindow';
import '../styles/Chat.css';

const ChatPage = () => {
  return (
    <div className="chat-page">
      <h1>Real-Time Chat UI</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
        Frontend-only simulation with typing indicators and online status
      </p>
      <ChatWindow />
    </div>
  );
};

export default ChatPage;