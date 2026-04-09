import React, { useState, useEffect } from 'react';
import { User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { newsApi } from '../news/services/newsApi';

const HomePage = () => {
    const [newsData, setNewsData] = useState([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await newsApi.getLatest();
                setNewsData(res.data.news || []);
            } catch (err) {
                console.error("Lỗi khi lấy tin tức", err);
            }
        };
        fetchNews();
    }, []);

    const formatDate = (dateStr) => {
        if (!dateStr) return { day: '00', monthYear: '00/0000' };
        const date = new Date(dateStr);
        return {
            day: String(date.getDate()).padStart(2, '0'),
            monthYear: `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`
        };
    };

    return (
        <div className="animate-fadeIn">
            {/* Hero Section */}
            <section className="relative bg-blue-900 text-white py-24">
                <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                    <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[140%] rounded-full border-[1px] border-blue-300 border-dashed animate-spin-slow"></div>
                    <div className="absolute top-[10%] right-[5%] w-[40%] h-[80%] rounded-full border-[2px] border-blue-400"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                            Nền tảng hỗ trợ chuyển đổi số dành cho doanh nghiệp nhỏ và vừa do phụ nữ làm chủ
                        </h1>
                        <p className="text-blue-100 text-lg mb-8">
                            WIND cung cấp không gian học tập, kết nối cộng đồng, chuyên gia và công cụ hỗ trợ để bạn vững bước trên hành trình kinh tế số.
                        </p>
                        <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-all">
                            Khám phá ngay
                        </button>
                    </div>
                    <div className="hidden md:flex justify-center items-center">
                        <div className="w-64 h-64 border-4 border-blue-400 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(59,130,246,0.5)] bg-blue-800">
                            <User size={120} className="text-blue-300 opacity-80" />
                        </div>
                    </div>
                </div>
            </section>

            {/* News Section */}
            <section className="py-16 bg-[#1a233a]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center mb-12">
                        <div className="h-px bg-yellow-500 w-16 md:w-32"></div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white px-4 tracking-wider uppercase">TIN TỨC HOẠT ĐỘNG</h2>
                        <div className="h-px bg-yellow-500 w-16 md:w-32"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {newsData.length === 0 && <p className="col-span-3 text-center text-white">Chưa có bài viết nào.</p>}
                        {newsData.map((news) => {
                            const dateInfo = formatDate(news.published_at);
                            return (
                                <div key={news.id} className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col">
                                    <div className="h-48 overflow-hidden relative">
                                        <img src={news.thumbnail || 'https://via.placeholder.com/800x600?text=No+Image'} alt={news.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                                    </div>
                                    <div className="p-6 flex-grow flex flex-col relative">
                                        <div className="absolute -top-10 left-6 bg-white p-2 flex flex-col items-center shadow-md">
                                            <span className="text-2xl font-bold text-yellow-500">{dateInfo.day}</span>
                                            <span className="text-xs text-gray-500 font-semibold">{dateInfo.monthYear}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 mt-4 line-clamp-2 hover:text-blue-600 cursor-pointer">{news.title}</h3>
                                        <p className="text-gray-600 text-sm mb-6 line-clamp-3">{news.excerpt}</p>
                                        <div className="mt-auto">
                                            <Link to={`/news/${news.id}/${news.slug}`} className="text-blue-900 font-semibold text-sm hover:underline inline-flex items-center">
                                                Xem chi tiết <ChevronRight size={16} className="ml-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
