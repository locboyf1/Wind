import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Minimize2, Loader2 } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

const WindyChat = () => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'model', content: 'Xin chào! Tôi là Windy AI. Tôi có thể giúp gì cho doanh nghiệp của bạn hôm nay?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput('');
        
        // Add user message to history
        const updatedMessages = [...messages, { role: 'user', content: userMsg }];
        setMessages(updatedMessages);
        setIsLoading(true);

        try {
            // Get bearer token
            const token = localStorage.getItem('wind_auth_token');

            // Add placeholder for model response
            setMessages(prev => [...prev, { role: 'model', content: '' }]);

            // Use fetch for SSE Stream reading
            const response = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'text/event-stream',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    message: userMsg,
                    history: updatedMessages.slice(0, -1) // Send history excluding current request
                })
            });

            if (!response.ok) {
                throw new Error("API Connection Error");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder('utf-8');
            let modelResponse = "";

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                
                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n');

                for (let line of lines) {
                    if (line.startsWith('data: ')) {
                        const dataStr = line.replace('data: ', '');
                        if (dataStr.trim() === '[DONE]') continue;
                        
                        try {
                            const data = JSON.parse(dataStr);
                            if (data.candidates && data.candidates[0].content.parts[0].text) {
                                modelResponse += data.candidates[0].content.parts[0].text;
                                // Update last message
                                setMessages(prev => {
                                    const newMsgs = [...prev];
                                    newMsgs[newMsgs.length - 1].content = modelResponse;
                                    return newMsgs;
                                });
                            }
                        } catch (e) {
                            // If it's pure text stream (fallback)
                            modelResponse += dataStr;
                            setMessages(prev => {
                                const newMsgs = [...prev];
                                newMsgs[newMsgs.length - 1].content = modelResponse.replace(/\\n/g, '\n').replace(/\\"/g, '"');
                                return newMsgs;
                            });
                        }
                    } else if (line.trim() !== '') {
                        try {
                            const data = JSON.parse(line.trim());
                            if (data.error) {
                                modelResponse += "Xin lỗi, API Key của bạn đang gặp lỗi từ Google (Thường do giới hạn 429). Chi tiết: " + data.error.message;
                                setMessages(prev => {
                                    const newMsgs = [...prev];
                                    newMsgs[newMsgs.length - 1].content = modelResponse;
                                    return newMsgs;
                                });
                                break;
                            }
                        } catch(e) {}

                        if (!line.includes(': ')) {
                            modelResponse += line + '\n';
                            setMessages(prev => {
                                const newMsgs = [...prev];
                                newMsgs[newMsgs.length - 1].content = modelResponse.replace(/\\n/g, '\n').replace(/\\"/g, '"');
                                return newMsgs;
                            });
                        }
                    }
                }
            }

        } catch (error) {
            console.error(error);
            setMessages(prev => [
                ...prev.slice(0, -1),
                { role: 'model', content: 'Xin lỗi, tôi đang gặp trục trặc kỹ thuật. Vui lòng hỏi lại sau nhé!' }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:bg-blue-800 transition-all hover:scale-105 z-50 flex items-center justify-center animate-bounce"
            >
                <Bot size={28} />
            </button>
        );
    }

    return (
        <div className={`fixed right-6 bottom-6 flex flex-col bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200 z-50 transition-all duration-300 ${isMinimized ? 'h-14 w-80' : 'h-[500px] w-96 max-w-[calc(100vw-2rem)]'}`}>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-4 flex justify-between items-center text-white cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
                <div className="flex items-center gap-2">
                    <div className="bg-white/20 p-1.5 rounded-lg">
                        <Bot size={20} className="text-blue-50" />
                    </div>
                    <div className="font-bold">Windy AI</div>
                </div>
                <div className="flex gap-2 items-center">
                    <button className="text-blue-100 hover:text-white p-1" onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}>
                        <Minimize2 size={18} />
                    </button>
                    <button className="text-blue-100 hover:text-white p-1" onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}>
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/* Chat Body */}
            {!isMinimized && (
                <>
                    <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100 text-blue-700' : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm'}`}>
                                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>
                                <div className={`p-3 rounded-2xl whitespace-pre-wrap text-[15px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'}`}>
                                    {msg.content || <span className="animate-pulse flex items-center gap-1"><span className="w-2 h-2 bg-gray-400 rounded-full"></span><span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-gray-400 rounded-full"></span></span>}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Footer */}
                    <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Nhập câu hỏi tại đây..."
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                            disabled={isLoading}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="bg-blue-600 text-white p-2 rounded-full w-10 h-10 flex flex-shrink-0 items-center justify-center hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                        >
                            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="ml-0.5" />}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default WindyChat;
