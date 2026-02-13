import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';
import './InputBox.css';

const InputBox = ({ onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');
    const textareaRef = useRef(null);

    const handleSend = () => {
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
            // Reset height
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleChange = (e) => {
        setInput(e.target.value);
        // Auto-resize
        e.target.style.height = 'auto';
        e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
    };

    return (
        <div className="input-container">
            <div className="input-wrapper">
                {/* Optional: Attachment buttons for future features */}
                {/* <button className="icon-btn" aria-label="Attach file">
          <Paperclip size={20} />
        </button> */}

                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    rows={1}
                    disabled={isLoading}
                    className="chat-input"
                />

                <button
                    className={`send-btn ${input.trim() ? 'active' : ''}`}
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    aria-label="Send Message"
                >
                    <Send size={20} />
                </button>
            </div>
            <div className="input-footer">
                <p>AI can make mistakes. Check important info.</p>
            </div>
        </div>
    );
};

export default InputBox;
