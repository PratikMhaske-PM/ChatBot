import React from 'react';
import { MessageSquare, Plus, Trash2, Menu, X, Bot } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({
  isOpen,
  toggleSidebar,
  chatHistory = [],
  activeChatId,
  onSelectChat,
  onNewChat,
  onClearChat
}) => {
  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <Bot size={32} className="logo-icon" />
            <h1 className="logo-text">AI Chat</h1>
          </div>
          <button className="menu-btn" onClick={toggleSidebar} aria-label="Toggle Sidebar">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="sidebar-actions">
           <button onClick={onNewChat} className="new-chat-btn" aria-label="New Chat">
             <Plus size={20} />
             <span>New Chat</span>
           </button>
        </div>

        <div className="chat-history">
          <p className="history-label">Recent</p>
          {chatHistory.length === 0 && (
             <div className="empty-history">
               <span>No history yet</span>
             </div>
          )}
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`history-item ${activeChatId === chat.id ? 'active' : ''}`}
            >
              <MessageSquare size={18} />
              <span className="truncate">{chat.title || 'New Conversation'}</span>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <button onClick={onClearChat} className="clear-chat-btn" aria-label="Clear History">
            <Trash2 size={18} />
            <span>Clear History</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Overlay */}
      <div 
        className={`mobile-overlay ${isOpen ? 'visible' : ''}`} 
        onClick={toggleSidebar}
      />
    </>
  );
};

export default Sidebar;
