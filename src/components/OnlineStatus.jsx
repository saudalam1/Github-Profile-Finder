import React from 'react';
import '../styles/Chat.css';

const OnlineStatus = ({ isOnline }) => {
  return (
    <div className={`status ${isOnline ? 'online' : 'offline'}`}>
      <span className="status-dot"></span>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
    </div>
  );
};

export default OnlineStatus;