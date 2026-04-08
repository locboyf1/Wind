import React, { useState, useRef } from 'react';
import { PenTool, Search, MessageSquare, MessageCircle, ChevronRight, Plus } from 'lucide-react';

const WindyAIPage = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput('');
        
        const updatedMessages = [...messages, { role: 'user', content: userMsg }];
        setMessages(updatedMessages);
        setIsLoading(true);

        try {
            const token = localStorage.getItem('wind_auth_token');
            setMessages(prev => [...prev, { role: 'model', content: '' }]);

            const response = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'text/event-stream',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    message: userMsg,
                    history: updatedMessages.slice(0, -1)
                })
            });

            if (!response.ok) throw new Error("API Connection Error");

            const reader = response.body.getReader();
            const decoder = new TextDecoder('utf-8');
            let modelResponse = "";
            let errorBuffer = "";

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                
                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n');

                for (let line of lines) {
                    if (line.startsWith('data: ')) {
                        const dataStr = line.replace('data: ', '').trim();
                        if (dataStr === '[DONE]') continue;
                        if (!dataStr) continue;
                        
                        try {
                            const data = JSON.parse(dataStr);
                            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
                            
                            if (text) {
                                modelResponse += text;
                                setMessages(prev => {
                                    const newMsgs = [...prev];
                                    newMsgs[newMsgs.length - 1].content = modelResponse;
                                    return newMsgs;
                                });
                            }
                        } catch (e) {
                            console.warn("SSE Parse Error:", e, dataStr);
                            // Không hiện JSON thô ra màn hình nữa
                        }
                    }
                }
            }
            
            if (errorBuffer.trim() !== '') {
                try {
                    const errData = JSON.parse(errorBuffer);
                    if (errData.error) {
                        setMessages(prev => {
                            const newMsgs = [...prev];
                            newMsgs[newMsgs.length - 1].content = "Lỗi hệ thống AI (Google API 429 Limit/Sai Key): " + errData.error.message;
                            return newMsgs;
                        });
                    }
                } catch(e) {}
            }
        } catch (error) {
            console.error(error);
            setMessages(prev => [
                ...prev.slice(0, -1),
                { role: 'model', content: 'Xin lỗi, tôi đang gặp trục trặc kỹ thuật.' }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
    <div className="animate-fadeIn flex h-[calc(100vh-64px)] bg-gray-100">
        <div className="w-72 bg-gray-100 border-r border-gray-200 hidden md:flex flex-col p-4">
            <button className="flex items-center gap-2 mb-6 font-medium text-gray-700 hover:text-blue-600">
                <PenTool size={18} /> Đoạn chat mới
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <Search size={16} /> Tìm kiếm đoạn chat
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm mb-6 border border-blue-50">
                <h4 className="font-bold text-blue-900 mb-3 border-b pb-2">Tính năng của AI</h4>
                <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer hover:text-blue-600">
                        <MessageCircle size={16} className="mt-0.5 text-blue-500" /> Đánh giá mức độ chuyển đổi số
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer hover:text-blue-600">
                        <MessageCircle size={16} className="mt-0.5 text-blue-500" /> Gợi ý công cụ và giải pháp
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer hover:text-blue-600">
                        <MessageCircle size={16} className="mt-0.5 text-blue-500" /> Hỏi đáp với AI
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer hover:text-blue-600">
                        <MessageCircle size={16} className="mt-0.5 text-blue-500" /> Lịch sử chat
                    </li>
                </ul>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm flex-grow overflow-y-auto border border-gray-100">
                <h4 className="font-bold text-gray-700 mb-3 flex justify-between items-center">
                    Các đoạn chat của bạn <ChevronRight size={14} className="rotate-90" />
                </h4>
                <ul className="space-y-3">
                    <li className="text-sm text-gray-600 truncate cursor-pointer hover:text-blue-600">Bán hàng trên Shopee</li>
                    <li className="text-sm text-gray-600 truncate cursor-pointer hover:text-blue-600">Cách đăng sản phẩm trên Shopee</li>
                    <li className="text-sm text-gray-600 truncate cursor-pointer hover:text-blue-600">Tạo gian hàng trên Lazada</li>
                    <li className="text-sm text-gray-600 truncate cursor-pointer hover:text-blue-600">Cách bán hàng trên TikTok Shop</li>
                </ul>
            </div>
        </div>

            <div className="flex-1 flex flex-col bg-gray-50 relative">
                {messages.length === 0 ? (
                    <div className="flex-grow flex items-center justify-center p-8">
                        <div className="text-center opacity-50">
                            <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MessageSquare size={40} className="text-blue-600" />
                            </div>
                            <h2 className="text-xl font-bold text-gray-500">Xin chào, tôi là Windy AI</h2>
                            <p className="text-sm mt-2">Hãy nhập câu hỏi để tôi hỗ trợ bạn đánh giá năng lực chuyển đổi số nhé!</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex-grow overflow-y-auto p-6 md:p-10 flex flex-col gap-6">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100 text-blue-700' : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm'}`}>
                                    {msg.role === 'user' ? <MessageCircle size={20} /> : <MessageSquare size={20} />}
                                </div>
                                <div className={`p-4 rounded-2xl text-[15px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'}`}>
                                    {msg.content ? (
                                        <div className="whitespace-pre-wrap">
                                            {msg.content.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
                                                const match = part.match(/\[(.*?)\]\((.*?)\)/);
                                                if (match) {
                                                    const [_, label, url] = match;
                                                    return (
                                                        <a 
                                                            key={i} 
                                                            href={url} 
                                                            className="text-blue-600 font-bold underline hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded mx-1 inline-flex items-center gap-1"
                                                            onClick={(e) => {
                                                                if (url.startsWith('/')) {
                                                                    e.preventDefault();
                                                                    window.location.href = url; // or use navigate from react-router if available
                                                                }
                                                            }}
                                                        >
                                                            {label}
                                                        </a>
                                                    );
                                                }
                                                return part;
                                            })}
                                        </div>
                                    ) : (
                                        <span className="animate-pulse flex items-center gap-1">
                                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="p-6 bg-white border-t border-gray-100">
                    <div className="max-w-3xl mx-auto relative shadow-md rounded-full bg-white flex items-center p-2 border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
                        <button className="p-2 text-gray-400 hover:text-blue-600 rounded-full"><Plus size={20} /></button>
                        <input 
                            type="text" 
                            placeholder="Hỏi bất kỳ điều gì..." 
                            className="flex-1 px-4 py-2 focus:outline-none text-gray-700 bg-transparent"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            disabled={isLoading}
                        />
                        <button 
                            className="p-2 bg-blue-900 text-white hover:bg-blue-800 rounded-full transition-colors ml-2 flex items-center justify-center w-10 h-10 disabled:bg-gray-300"
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
    </div>
    );
};

export default WindyAIPage;
