import React, { useState, useEffect } from 'react';
import { Star, ChevronRight } from 'lucide-react';
import { expertApi } from '../experts/services/expertApi';

const ExpertsPage = () => {
    const [experts, setExperts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperts = async () => {
            try {
                const res = await expertApi.getAll({ per_page: 12 });
                setExperts(res.data.data || []);
            } catch (err) {
                console.error("Lỗi khi tải danh sách chuyên gia:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchExperts();
    }, []);

    return (
        <div className="animate-fadeIn bg-gray-50 pb-16">
            <section className="bg-white py-16 border-b border-gray-200 relative">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 pr-8 z-10 bg-white/80 p-6 rounded-xl backdrop-blur-sm">
                        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">KẾT NỐI CHUYÊN GIA VÀ ĐƠN VỊ TƯ VẤN CHUYỂN ĐỔI SỐ</h1>
                        <p className="text-gray-600 text-lg">Tiếp cận chuyên gia hàng đầu để phát triển kinh doanh hiệu quả và bền vững.</p>
                    </div>
                    <div className="md:w-1/2 mt-8 md:mt-0 absolute md:relative right-0 top-0 h-full md:h-auto opacity-30 md:opacity-100">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Consultant" className="rounded-l-full shadow-lg object-cover h-full" />
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 mt-12">
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Tìm chuyên gia theo lĩnh vực</h2>
                    <div className="flex flex-wrap gap-4 items-center">
                        {['Kế toán', 'Marketing', 'Nhân sự', 'Bán hàng'].map(cat => (
                            <button key={cat} className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium hover:border-blue-500 hover:text-blue-600 flex items-center shadow-sm">
                                {cat} <ChevronRight size={16} className="ml-2" />
                            </button>
                        ))}
                        <button className="ml-auto bg-blue-900 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-800 flex items-center shadow-md">
                            Tìm chuyên gia <ChevronRight size={16} className="ml-2" />
                        </button>
                    </div>
                </div>

                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Chuyên gia nổi bật</h2>
                    {loading ? (
                        <p className="text-center text-gray-500">Đang tải...</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {experts.length === 0 && <p className="col-span-2 text-center text-gray-500">Chưa có chuyên gia nào.</p>}
                            {experts.map((expert) => (
                                <div key={expert.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-6 hover:shadow-md transition-shadow">
                                    <img src={expert.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(expert.name)}`} alt={expert.name} className="w-24 h-24 rounded-full object-cover shadow-sm bg-gray-100" />
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-lg text-gray-900">{expert.name}</h3>
                                        <p className="text-gray-500 text-sm mb-2">{expert.field}</p>
                                        <div className="flex items-center gap-1 text-yellow-500 font-bold">
                                            <Star size={16} fill="currentColor" /> {expert.rating ? Number(expert.rating).toFixed(1) : '5.0'}
                                        </div>
                                    </div>
                                    <div>
                                        <button className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-sm">
                                            Đặt lịch
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { t: "Chuyên gia trên nền tảng WIND giúp doanh nghiệp của tôi hoàn thiện các thủ tục pháp lý cần thiết.", n: "Trần Thu Hà", r: "Giám đốc doanh nghiệp" },
                        { t: "Nhờ sự hỗ trợ của chuyên gia WIND đã đưa ra những gợi ý hữu ích giúp doanh nghiệp cải thiện marketing.", n: "Đặng Thu Trang", r: "Quản lý vận hành" },
                        { t: "Nhờ hỗ trợ của chuyên gia doanh nghiệp đã lựa chọn công cụ quản lý bán hàng hiệu quả.", n: "Phạm Phương An", r: "Chủ doanh nghiệp" }
                    ].map((testi, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
                            <p className="text-gray-600 text-sm italic mb-4">"{testi.t}"</p>
                            <div className="flex text-blue-500 mb-2">
                                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                            </div>
                            <h4 className="font-bold text-gray-800 text-sm">{testi.n}</h4>
                            <p className="text-xs text-gray-500">{testi.r}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ExpertsPage;
