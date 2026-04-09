import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Eye, Loader2 } from 'lucide-react';
import { newsApi } from './services/newsApi';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const NewsDetailPage = () => {
    const { id, slug } = useParams();
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await newsApi.getById(id);
                setNews(response.data.news); // <-- note nested 'news' from controller
            } catch (error) {
                console.error("Lỗi khi tải tin tức:", error);
                setNews({
                    title: "Bài viết chưa được tìm thấy",
                    excerpt: "Không thể tải nội dung. Vui lòng thử lại sau.",
                    content: "Nội dung bài viết đang được cập nhật."
                });
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchNews();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 size={48} className="animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium mb-8 transition-colors">
                    <ArrowLeft size={18} className="mr-2" /> Về trang chủ
                </Link>

                <article className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -ml-32 -mb-32 opacity-50"></div>
                    
                    <div className="relative z-10">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-medium">
                                Tin Tức WIND
                            </span>
                            <div className="flex items-center gap-1.5"><Calendar size={16} /> Hôm nay</div>
                            <div className="flex items-center gap-1.5"><User size={16} /> Admin</div>
                            <div className="flex items-center gap-1.5"><Eye size={16} /> 1.2k lượt xem</div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tight">
                            {news?.title || 'Đang cập nhật tiêu đề...'}
                        </h1>

                        {news?.excerpt && (
                            <div className="text-xl text-indigo-900 font-medium italic border-l-4 border-indigo-500 pl-6 mb-10 bg-indigo-50 p-6 rounded-r-xl">
                                {news.excerpt}
                            </div>
                        )}

                        {news?.thumbnail && (
                            <img 
                                src={news.thumbnail} 
                                alt={news?.title} 
                                className="w-full h-80 object-cover rounded-2xl mb-10 shadow-md"
                            />
                        )}

                        <div className="prose prose-lg prose-indigo max-w-none text-gray-700 leading-loose">
                            {news?.content ? (
                                <div dangerouslySetInnerHTML={{ __html: news.content }} />
                            ) : (
                                <p>Cảm ơn bạn đã quan tâm đến tin tức của chúng tôi. Nội dung chi tiết của bài viết này đang trong quá trình biên tập và sẽ sớm được công bố. Vui lòng quay lại trong thời gian tới để nhận được thông tin đầy đủ nhất từ hệ sinh thái chuyển đổi số của chúng tôi.</p>
                            )}
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
                            <span className="text-gray-500 font-medium">Chia sẻ bài viết này:</span>
                            <div className="flex gap-4">
                                <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                    F
                                </button>
                                <button className="w-10 h-10 rounded-full bg-sky-100 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                                    T
                                </button>
                                <button className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors">
                                    In
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default NewsDetailPage;
