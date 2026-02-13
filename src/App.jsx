import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatContainer from './components/ChatContainer';
import BackgroundVideo from './components/BackgroundVideo';
import './App.css';
import { Menu } from 'lucide-react';

function App() {
  // State
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeChatId, setActiveChatId] = useState(null);
  const [chats, setChats] = useState([]); // List of { id, title, messages: [] }
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    const savedChats = localStorage.getItem('ai-chat-history');
    if (savedChats) {
      try {
        const parsed = JSON.parse(savedChats);
        setChats(parsed);
        if (parsed.length > 0) {
          setActiveChatId(parsed[0].id);
        } else {
          startNewChat();
        }
      } catch (e) {
        console.error("Failed to parse chat history", e);
        startNewChat();
      }
    } else {
      startNewChat();
    }
  }, []);

  // Save to LocalStorage whenever chats change
  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem('ai-chat-history', JSON.stringify(chats));
    }
  }, [chats]);

  const startNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: 'New Conversation',
      messages: [{
        id: 1,
        role: 'ai',
        text: "Hello! I'm your AI assistant. How can I help you today?",
        timestamp: new Date().toISOString()
      }]
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    // On mobile, close sidebar when starting new chat
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to delete all chat history?")) {
      setChats([]);
      localStorage.removeItem('ai-chat-history');
      startNewChat();
    }
  };

  const getCurrentMessages = () => {
    const chat = chats.find(c => c.id === activeChatId);
    return chat ? chat.messages : [];
  };

  const updateChatTitle = (chatId, firstMessage) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId && chat.title === 'New Conversation') {
        return { ...chat, title: firstMessage.slice(0, 30) + (firstMessage.length > 30 ? '...' : '') };
      }
      return chat;
    }));
  };

  const handleSendMessage = async (text) => {
    if (!activeChatId) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: text,
      timestamp: new Date().toISOString()
    };

    // Add User Message
    setChats(prev => prev.map(chat => {
      if (chat.id === activeChatId) {
        return { ...chat, messages: [...chat.messages, userMsg] };
      }
      return chat;
    }));

    // Update title if it's the first user message
    const currentChat = chats.find(c => c.id === activeChatId);
    if (currentChat && currentChat.messages.length === 1) { // Only initial AI greeting
      updateChatTitle(activeChatId, text);
    }

    setIsAiTyping(true);

    // Mock AI Response
    // Simulating network delay and "thinking"
    const delay = Math.random() * 1000 + 1000; // 1-2 seconds

    setTimeout(() => {
      const aiResponseText = mockResponseGenerater(text);
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: aiResponseText,
        timestamp: new Date().toISOString()
      };

      setChats(prev => prev.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, aiMsg] };
        }
        return chat;
      }));
      setIsAiTyping(false);
    }, delay);
  };

  // Simple mock response generator
  const mockResponseGenerater = (input) => {
    const lower = input.toLowerCase();
    if (lower.includes('hello') || lower.includes('hi')) return "Hello there! Ready to build something amazing?";
    if (lower.includes('code')) return "Here is a code snippet:\n```javascript\nconsole.log('Hello World');\n```";
    if (lower.includes('design')) return "**Design** is not just what it looks like and feels like. Design is how it works.";
    return `I received your message: "${input}". \n\nI am a simulated AI for this demo, but I can render **Markdown**, *Lists*, and \`Code\` perfectly!`;
  };

  return (
    <div className="app-container">
      <BackgroundVideo />

      <div className={`mobile-menu-btn-container ${isSidebarOpen ? 'hidden' : ''}`}>
        <button
          className="mobile-menu-btn"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      </div>

      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        chatHistory={chats}
        activeChatId={activeChatId}
        onSelectChat={(id) => {
          setActiveChatId(id);
          if (window.innerWidth < 768) setIsSidebarOpen(false);
        }}
        onNewChat={startNewChat}
        onClearChat={clearHistory}
      />

      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <ChatContainer
          messages={getCurrentMessages()}
          isAiTyping={isAiTyping}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
}

export default App;
