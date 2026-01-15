import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WidgetRegistry } from './GenerativeWidgets';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', type: 'text', content: 'Hello! I am your AG-UI Assistant. I can help you with tasks and generate live UI components. Try asking "Show me a stock chart for Apple" or "Create a login form".' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [activity, setActivity] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, activity]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', type: 'text', content: userMessage }]);
        setIsTyping(true);

        try {
            const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '');
            const response = await fetch(`${API_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    history: messages.map(m => ({
                        role: m.role,
                        content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content)
                    }))
                })
            });

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                buffer += chunk;

                const lines = buffer.split('\n\n');
                buffer = lines.pop(); // Keep the incomplete line in buffer

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const jsonStr = line.slice(6);
                        try {
                            const event = JSON.parse(jsonStr);
                            handleServerEvent(event);
                        } catch (e) {
                            console.error('Error parsing SSE event:', e);
                        }
                    }
                }
            }

        } catch (error) {
            console.error('Error fetching chat:', error);
            setMessages(prev => [...prev, { role: 'assistant', type: 'text', content: 'Error connecting to server. Please check your network and server status.' }]);
        } finally {
            setIsTyping(false);
            setActivity(null);
        }
    };

    const handleServerEvent = (event) => {
        const { type, data } = event;

        if (type === 'activity') {
            setActivity(data);
        } else if (type === 'text') {
            setMessages(prev => {
                const lastMsg = prev[prev.length - 1];
                if (lastMsg && lastMsg.role === 'assistant' && lastMsg.type === 'text') {
                    // Append to last message if it's text
                    return [...prev.slice(0, -1), { ...lastMsg, content: lastMsg.content + data }];
                } else {
                    // New message
                    return [...prev, { role: 'assistant', type: 'text', content: data }];
                }
            });
        } else if (type === 'ui') {
            setMessages(prev => [...prev, {
                role: 'assistant',
                type: 'ui',
                content: { component: data.component, props: data.props }
            }]);
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900">
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50/50 dark:from-slate-950 dark:to-slate-900">
                <header className="flex justify-between items-center p-4 backdrop-blur-sm bg-white/50 dark:bg-slate-900/50 sticky top-0 z-10 border-b border-slate-200/50 dark:border-slate-800/50">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Sparkles className="text-white w-5 h-5" />
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">AG-UI Demo</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-sm font-medium text-slate-500">Connected</span>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-md">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                            )}

                            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${msg.role === 'user'
                                ? 'bg-indigo-600 text-white rounded-tr-none'
                                : 'bg-white dark:bg-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
                                }`}>
                                {msg.type === 'text' ? (
                                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                ) : (
                                    <div className="overflow-hidden">
                                        {/* Dynamic Component Rendering */}
                                        {(() => {
                                            const Component = WidgetRegistry[msg.content.component];
                                            return Component ? <Component props={msg.content.props} /> : <div>Unknown Component</div>
                                        })()}
                                    </div>
                                )}
                            </div>

                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                                    <User className="w-5 h-5 text-slate-500 dark:text-slate-300" />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Thinking Indicator */}
                    {activity && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm ml-12"
                        >
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="italic">{activity.message || 'Thinking...'}</span>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-t border-slate-200 dark:border-slate-800">
                    <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask something or request a UI..."
                            disabled={isTyping}
                            className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 disabled:opacity-50"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            className="absolute right-2 p-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-lg transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:scale-100"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                    <p className="text-center text-xs text-slate-400 mt-3">
                        Powered by OpenAI & AG-UI Protocol • Uses GPT-4o
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
