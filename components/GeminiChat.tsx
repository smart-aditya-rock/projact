import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, X, Sparkles, Loader2, Bot, User } from 'lucide-react';
import { SERVICES, AI_AGENTS, COURSES } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hi! I am the R A B II T Agency Assistant. Ask me about App Development, AI Agents, or our Free Student Courses!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      
      if (!apiKey) {
        throw new Error("API Key not configured.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemContext = `
        You are an intelligent sales and support assistant for "R A B II T Agency Innovation", a tech agency.
        
        Services & Pricing (INR):
        ${SERVICES.map(s => `- ${s.title}: ${s.price} (${s.shortDescription})`).join('\n')}
        
        AI Agents:
        ${AI_AGENTS.map(a => `- ${a.title}: ${a.price}`).join('\n')}
        
        Free Courses (Learning Page):
        ${COURSES.map(c => `- ${c.title}`).join(', ')}
        
        Company Tone: Innovative, Professional, Encouraging (especially to students).
        Goal: Answer questions about pricing, services, and direct students to the Learning page for free courses.
        Keep answers short (under 50 words).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            {
                role: 'user',
                parts: [{ text: `System: ${systemContext}\n\nUser: ${userMessage}` }]
            }
        ],
      });

      const text = response.text || "I'm having trouble connecting right now.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm in demo mode (no API key). Please use the contact page!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-gradient-to-r from-brand-600 to-accent-600 text-white p-4 rounded-full shadow-2xl hover:shadow-brand-500/50 transition-all hover:scale-110 active:scale-95 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="Open AI Chat"
      >
        <MessageSquare size={26} fill="white" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 w-96 max-w-[calc(100vw-2rem)] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col z-50 border border-slate-100 overflow-hidden animate-slide-up origin-bottom-right">
          
          {/* Header */}
          <div className="bg-slate-900 p-5 flex justify-between items-center text-white relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-brand-600/20 to-accent-600/20"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md border border-white/10">
                <Sparkles size={20} className="text-brand-300" />
              </div>
              <div>
                <h3 className="font-bold text-sm font-display">R A B II T AI</h3>
                <p className="text-[10px] text-brand-200 uppercase tracking-wider font-semibold">Online</p>
              </div>
            </div>
            <button 
                onClick={() => setIsOpen(false)} 
                className="text-white/60 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors relative z-10"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 flex-shrink-0 mt-1">
                    <Bot size={16} />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-brand-600 text-white rounded-br-sm'
                      : 'bg-white border border-slate-100 text-slate-700 rounded-bl-sm'
                  }`}
                >
                    {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 flex-shrink-0 mt-1">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start">
                 <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 flex-shrink-0 mt-1">
                    <Bot size={16} />
                  </div>
                <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2 items-center bg-slate-50 border border-slate-200 rounded-full px-2 py-2 focus-within:ring-2 focus-within:ring-brand-100 focus-within:border-brand-300 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about pricing or courses..."
                className="flex-1 px-4 py-2 bg-transparent text-sm focus:outline-none text-slate-800 placeholder:text-slate-400"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-brand-600 text-white p-2.5 rounded-full hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 shadow-md"
              >
                <Send size={16} fill="white" />
              </button>
            </div>
            <div className="text-center mt-2">
                <span className="text-[10px] text-slate-400">Powered by Gemini AI</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiChat;