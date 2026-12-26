// src/pages/Chat.jsx
// Concepts: Real-time chat UI, API calls, session management, useRef for scroll

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { chatAPI } from '../utils/api';
import { Moon, ArrowLeft, Send, Sparkles } from 'lucide-react';

const SUGGESTIONS = [
  "I've been feeling anxious lately",
  "I'm in my luteal phase and feel emotional",
  "Can you help me with a breathing exercise?",
  "I need to vent about my day",
  "What's a good journaling prompt for today?",
  "I'm feeling really tired and overwhelmed",
];

const TypingIndicator = () => (
  <div className="flex items-end gap-3 mb-4">
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-luna-400 to-blush-400 flex items-center justify-center flex-shrink-0">
      <Moon className="w-4 h-4 text-white" />
    </div>
    <div className="bg-white border border-luna-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
      <div className="flex gap-1 items-center">
        <div className="typing-dot w-2 h-2 bg-luna-400 rounded-full" />
        <div className="typing-dot w-2 h-2 bg-luna-400 rounded-full" />
        <div className="typing-dot w-2 h-2 bg-luna-400 rounded-full" />
      </div>
    </div>
  </div>
);

const Chat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput]       = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom whenever messages change
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping]);

  // Load chat history on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await chatAPI.getHistory({ limit: 30 });
        if (res.data.messages.length > 0) {
          setMessages(res.data.messages);
          setSessionId(res.data.messages[0]?.sessionId);
        } else {
          // Welcome message for new users
          setMessages([{
            id: 'welcome',
            role: 'assistant',
            content: `Hello ${user?.name?.split(' ')[0]}! 🌙 I'm Luna, your personal wellness companion. I'm here to listen, support, and gently guide you through whatever you're feeling. How are you doing today?`,
          }]);
        }
      } catch (err) {
        console.error('Failed to load history');
        setMessages([{
          id: 'welcome',
          role: 'assistant',
          content: `Hi ${user?.name?.split(' ')[0]} 🌙 I'm here whenever you need support. How are you feeling today?`,        }]);
      } finally {
        setLoadingHistory(false);
      }
    };
    loadHistory();
  }, [user]);

  const sendMessage = async (text) => {
    const messageText = text || input.trim();
    if (!messageText || isTyping) return;

    setInput('');

    // Optimistically add user message to UI
    const userMsg = { id: Date.now().toString(), role: 'user', content: messageText };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const res = await chatAPI.sendMessage({ message: messageText, sessionId });
      const { reply, sessionId: newSessionId, helplines, kind } = res.data;

      if (!sessionId) setSessionId(newSessionId);

      setMessages(prev => [...prev, {
        id: Date.now().toString() + '_ai',
        role: 'assistant',
        content: reply,
        helplines,
        kind,
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: Date.now().toString() + '_err',
        role: 'assistant',
        content: err.response?.data?.message || "I couldn't connect just now. Please try again. If you need help right away, call 112 or Tele-MANAS on 14416.",
      }]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-luna-200 bg-white bg-opacity-70 backdrop-blur sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-luna-100 rounded-xl transition">
            <ArrowLeft className="w-5 h-5 text-luna-600" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luna-400 to-blush-400 flex items-center justify-center">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-luna-900">Luna AI</h1>
              <p className="text-xs text-luna-500">An AI companion, not a person</p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-1 text-xs text-luna-500 bg-luna-50 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3 h-3" />
            Uses Google Gemini
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 max-w-3xl w-full mx-auto">
        {loadingHistory ? (
          <div className="text-center py-20 text-luna-400">Loading your conversation...</div>
        ) : (
          <>
            {/* Suggestion chips (shown when only welcome message) */}
            {messages.length <= 1 && (
              <div className="mb-6">
                <p className="text-center text-luna-500 text-sm mb-4">Here are some ways to start:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => sendMessage(s)}
                      className="px-4 py-2 bg-white border-2 border-luna-200 text-luna-700 text-sm rounded-full hover:border-luna-400 hover:bg-luna-50 transition font-medium">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg._id || msg.id}
                className={`flex items-end gap-3 mb-4 animate-fade-in-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {/* Avatar */}
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-luna-400 to-blush-400 flex items-center justify-center flex-shrink-0 mb-0.5">
                    <Moon className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Bubble */}
                <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-luna-500 to-blush-400 text-white rounded-br-sm'
                    : 'bg-white border border-luna-200 text-luna-900 rounded-bl-sm'
                }`}>
                  {msg.content}
                  {msg.helplines && (
                    <div className="mt-3 space-y-2">
                      {msg.helplines.map((line) => (
                        <a key={line.phone} href={`tel:${line.phone}`}
                          className="block px-4 py-3 bg-luna-50 border-2 border-luna-500 rounded-xl text-luna-900 hover:bg-luna-100 transition">
                          <span className="font-bold">Call {line.name}: {line.phone}</span>
                          <span className="block text-xs text-luna-700">{line.note}</span>
                        </a>
                      ))}
                    </div>
                  )}
                  {msg.kind === 'fallback' && (
                    <p className="mt-2 text-xs text-luna-500">Built-in reply. The AI is not connected right now.</p>
                  )}
                </div>
              </div>
            ))}

            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-luna-200 bg-white px-4 md:px-8 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Share what's on your mind..."
            rows={1}
            disabled={isTyping}
            className="flex-1 px-4 py-3 border-2 border-luna-200 rounded-2xl focus:border-luna-500 focus:outline-none transition resize-none text-sm disabled:opacity-50"
            style={{ minHeight: '48px', maxHeight: '120px' }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isTyping}
            className="p-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white rounded-2xl hover:shadow-lg transition disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-center text-xs text-luna-400 mt-2">
          Luna is not medical advice. Messages may be sent to Google Gemini. In crisis? Call 112 or Tele-MANAS 14416
        </p>
      </div>
    </div>
  );
};

export default Chat;
