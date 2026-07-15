import { ArrowUp, MessageCircle, X, Send, Bot, Sparkles, Sun, CloudRain } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const CHAT_OPTIONS = [
  { id: 'deadlines', text: '📅 Admissions Deadline', reply: 'For Fall 2026 entry, Early Action closes Nov 1st. Regular Decision closes Feb 15th. Apply today!' },
  { id: 'funding', text: '🎓 Scholarship Info', reply: 'Aurora offers merit, sports, and need-based scholarships covering 50% to 100% of tuition. Try the Calculator in the Scholarships section!' },
  { id: 'tour', text: '🏫 Campus Tour Video', reply: 'Scroll to our Campus Tour section to play the cinematic video and experience our virtual quad first-hand!', scrollTarget: '#tour' },
  { id: 'contact', text: '📧 Contact Email & Phone', reply: 'Reach Admissions at admissions@aurora.edu or call +1 (800) 555-AHU1, Mon-Sat 9AM-6PM.' }
];

export default function FloatingWidgets() {
  const [time, setTime] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to Aurora Heights! 🌟 How can I assist you with your academic path today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      );
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleOptionClick = (option) => {
    // Add user message
    setMessages((prev) => [...prev, { sender: 'user', text: option.text }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: 'bot', text: option.reply }]);
      
      if (option.scrollTarget) {
        const target = document.querySelector(option.scrollTarget);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth' });
          }, 400);
        }
      }
    }, 850);
  };

  return (
    <>
      <div className="live-widget" aria-label="Live campus status">
        <Sun className="weather-icon" size={16} />
        <strong>{time}</strong>
        <span>24°C | Clear</span>
      </div>

      {/* Chatbot Panel */}
      <div className={`chat-panel ${chatOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-title">
            <Bot size={20} />
            <div>
              <h4>Aurora Assistant</h4>
              <span>Online • Ready to help</span>
            </div>
          </div>
          <button className="chat-close" onClick={() => setChatOpen(false)} aria-label="Close Chat">
            <X size={18} />
          </button>
        </div>

        <div className="chat-body">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message ${msg.sender}`}>
              <div className="message-text">{msg.text}</div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message bot typing">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-footer">
          <div className="chat-options-label">Select a question:</div>
          <div className="chat-options-grid">
            {CHAT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleOptionClick(opt)}
                disabled={isTyping}
                className="chat-option-btn"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="chat-button" onClick={() => setChatOpen(!chatOpen)} aria-label="Open chat">
        {chatOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
      
      <a className="top-button" href="#home" aria-label="Back to top">
        <ArrowUp size={20} />
      </a>
    </>
  );
}
