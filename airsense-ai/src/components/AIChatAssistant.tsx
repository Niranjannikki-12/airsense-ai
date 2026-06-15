import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, Trash2, ShieldCheck, Footprints, MessageSquare, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AIChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'Greetings. I am **AirSense Assistant**, a direct carbon-atmospheric modeling intelligence. Describe your physical surroundings, activities, or symptoms, and I will perform an analysis on optimal breathing actions.',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggested quick prompts
  const suggestions = [
    'What is PM2.5?',
    'Explain Ground Ozone hazards',
    'Which mask filters PM2.5?',
    'Suggested indoor HEPA filters',
    'Is it safe to run in a 125 AQI?'
  ];

  // Auto scroll down
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Markdown parsing helper for safe, custom HTML rendering inside sandbox
  const formatMarkdown = (text: string) => {
    let result = text;
    // Parse bolding
    result = result.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Parse lists starting with * or -
    result = result.replace(/^\*\s(.*)$/gm, '<li class="ml-4 list-disc">$1</li>');
    result = result.replace(/^-\s(.*)$/gm, '<li class="ml-4 list-disc">$1</li>');
    // Parse paragraph breaks
    result = result.split('\n').map(p => {
      if (p.trim().startsWith('<li')) return p;
      if (!p.trim()) return '';
      return `<p class="mb-2 leading-relaxed">${p}</p>`;
    }).join('\n');

    return { __html: result };
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      // Send chat history payload to express full-stack API endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Server returned unsafe status code while matching token context.');
      }

      const botReply = await response.json();
      setMessages(prev => [...prev, {
        id: botReply.id || Math.random().toString(),
        role: 'assistant',
        text: botReply.text,
        timestamp: botReply.timestamp || new Date().toISOString()
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: Math.random().toString(),
        role: 'assistant',
        text: '*Communication Error:* The Express server did not respond correctly. Make sure your server is active on Port 3000.',
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChatHistory = () => {
    setMessages([
      {
        id: 'welcome-msg',
        role: 'assistant',
        text: 'System memory flushed. Ask me anything about PM2.5, Ozone hazards, N95 respiratory protection, or physical workout thresholds.',
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6" id="ai-chat-deck">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-extrabold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">COGNITIVE COMPASS</span>
          <h2 className="font-sans text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            AirSense AI Environmental Assistant
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            Interactive cognitive assistant explaining specific gas hazards, pulmonary protections, and outdoor athletic standards.
          </p>
        </div>

        {/* Clear History */}
        <button
          onClick={clearChatHistory}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-500 font-sans font-bold text-xs rounded-xl hover:bg-red-500/20 transition-all duration-300 transform"
          id="clear-chat-btn"
        >
          <Trash2 className="h-4 w-4" />
          Clear Chat History
        </button>
      </div>

      {/* Main interface card */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
        
        {/* Capability Guidance Sub-panel */}
        <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-5 border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between h-full">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[9px] tracking-widest text-slate-400 uppercase mb-1">SYSTEM ASSISTANCE PROFILE</p>
            
            <div className="flex items-start gap-3">
              <Bot className="h-5 w-5 text-cyan-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-[11px] font-extrabold text-slate-900 dark:text-white uppercase leading-none">Chemical Context</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                  I can calculate hazards regarding PM2.5, Coarse Dust PM10, Ground level Ozone, and NOx gases dynamically.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-[11px] font-extrabold text-slate-900 dark:text-white uppercase leading-none">Safety & Filtering</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                  Analyze mask thresholds (N95 ratings), ventilation techniques, and room-level HEPA purification specs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Footprints className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-[11px] font-extrabold text-slate-900 dark:text-white uppercase leading-none">Athletics Planning</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal mt-1.5">
                  Get personalized cardiac workout advice, cycling route safeguards, or hiking air clearances.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200/40 dark:border-slate-800/40 pt-4 mt-8 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-500" />
            <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase">Running Gemini-3.5-Flash</span>
          </div>
        </div>

        {/* Chat window viewport */}
        <div className="lg:col-span-3 flex flex-col h-[520px] rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/10 shadow-2xl overflow-hidden relative">
          
          {/* Conversation history thread */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-4" id="chat-messages-viewport">
            {messages.map((m) => {
              const bot = m.role === 'assistant';
              return (
                <div
                  key={m.id}
                  className={`flex ${bot ? 'justify-start' : 'justify-end'} gap-3 items-start`}
                >
                  {bot && (
                    <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-xl text-white shadow-md flex-shrink-0">
                      <Bot className="h-4.5 w-4.5" />
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs font-sans tracking-wide leading-relaxed shadow-sm border ${
                    bot
                      ? 'bg-white dark:bg-slate-950 border-slate-200/50 dark:border-slate-850 text-slate-850 dark:text-slate-100'
                      : 'bg-slate-900 dark:bg-white border-transparent text-white dark:text-slate-900'
                  }`}
                  >
                    <div dangerouslySetInnerHTML={formatMarkdown(m.text)} />
                    <span className={`block text-[8px] mt-1.5 uppercase tracking-wide text-right font-mono ${
                      bot ? 'text-slate-400' : 'text-slate-300 dark:text-slate-500'
                    }`}>
                      {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Waiting loader placeholder bubble */}
            {loading && (
              <div className="flex justify-start gap-3 items-center">
                <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-xl text-white shadow-md">
                  <Bot className="h-4.5 w-4.5 animate-spin-slow" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-850 text-slate-450 dark:text-slate-400 text-xs flex items-center gap-2 shadow-inner">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-100 dark:bg-cyan-800 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-350 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span>AirSense model modeling atmospheric chemistry...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Suggested topics wrapper row */}
          <div className="px-4 sm:px-6 py-2 border-t border-slate-200/20 dark:border-slate-800/20 overflow-x-auto flex gap-2 items-center flex-shrink-0" id="suggested-queries-line">
            <span className="text-[9px] font-mono tracking-wider text-slate-400 mr-2 flex items-center gap-1">
              <MessageSquare className="h-3 w-3" /> SUGGESTED:
            </span>
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="px-2.5 py-1 text-[10px] bg-slate-100 dark:bg-slate-950/60 border border-slate-200/40 dark:border-slate-800 rounded-md font-sans text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/20 whitespace-nowrap scroll-smooth cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Search input line */}
          <div className="p-4 border-t border-slate-200/30 dark:border-slate-800/30 bg-slate-50/50 dark:bg-slate-950/20 flex-shrink-0">
            <div className="relative flex items-center">
              <input
                id="assistant-chat-input"
                type="text"
                placeholder="Ask AirSense Assistant about gases, air filters, exercise safety..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputVal)}
                className="w-full pl-4 pr-12 py-3 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-slate-850 dark:text-slate-100 font-sans font-medium text-xs focus:outline-none focus:border-cyan-500 shadow-inner"
              />
              <button
                onClick={() => handleSendMessage(inputVal)}
                disabled={loading || !inputVal.trim()}
                className="absolute right-2 px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white hover:opacity-90 disabled:opacity-50 transition-all shadow-md z-10"
                id="send-message-btn"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
