import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';
import './MessageBubble.css';

const MessageBubble = ({ message }) => {
    const isAi = message.role === 'ai';

    return (
        <div className={`message-container ${isAi ? 'ai-alignment' : 'user-alignment'}`}>
            <div className={`avatar ${isAi ? 'ai-avatar' : 'user-avatar'}`}>
                {isAi ? <Bot size={20} /> : <User size={20} />}
            </div>

            <div className={`message-bubble ${isAi ? 'ai-bubble' : 'user-bubble'}`}>
                <div className="message-content">
                    {isAi ? (
                        <ReactMarkdown>{message.text}</ReactMarkdown>
                    ) : (
                        <p>{message.text}</p>
                    )}
                </div>
                <span className="timestamp">
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
            </div>
        </div>
    );
};

export default MessageBubble;
