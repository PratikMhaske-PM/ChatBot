import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import InputBox from './InputBox';
import './ChatContainer.css';

const ChatContainer = ({
    messages,
    isAiTyping,
    onSendMessage
}) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isAiTyping]);

    return (
        <div className="chat-layout">
            <div className="messages-area">
                <div className="messages-spacer"></div>
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}

                {isAiTyping && (
                    <div className="typing-indicator-container">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="input-area-wrapper">
                <InputBox
                    onSendMessage={onSendMessage}
                    isLoading={isAiTyping}
                />
            </div>
        </div>
    );
};

export default ChatContainer;
