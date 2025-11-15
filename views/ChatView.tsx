
import React from 'react';
import ChatInterface from '../components/chat/ChatInterface';

const ChatView: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <ChatInterface />
    </div>
  );
};

export default ChatView;
