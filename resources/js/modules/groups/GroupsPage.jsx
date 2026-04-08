import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, Plus } from 'lucide-react';
import { groupApi } from '../groups/services/groupApi';

const GroupsPage = () => {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const res = await groupApi.getAll({ per_page: 12 });
                setGroups(res.data.data || []);
            } catch (err) {
                console.error("Lỗi khi tải danh sách nhóm:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchGroups();
    }, []);

    return (
        <div className="animate-fadeIn">
            <section className="bg-blue-900 text-white py-16 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Network" />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl font-bold mb-4">Nhóm trao đổi<br />dành cho<br />doanh nghiệp</h1>
                    <p className="text-blue-100">Tham gia các nhóm để kết nối, chia sẻ kinh nghiệm và học hỏi về chuyển đổi số</p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/4">
                    <div className="bg-blue-50 rounded-xl p-4 sticky top-20 border border-blue-100">
                        <h3 className="font-bold text-blue-900 mb-4 px-2">Nhóm của bạn</h3>
                        <ul className="space-y-2 mb-6">
                            <li className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm cursor-pointer border border-blue-100">
                                <MessageSquare size={16} className="text-blue-600" /> <span className="text-sm font-medium">Bán hàng trên Shopee</span>
                            </li>
                            <li className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                <MessageSquare size={16} className="text-gray-500" /> <span className="text-sm text-gray-600">Nữ chủ SME tổng hợp</span>
                            </li>
                            <li className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                <MessageSquare size={16} className="text-gray-500" /> <span className="text-sm text-gray-600">Marketing SME chị em</span>
                            </li>
                        </ul>
                        <button className="w-full bg-blue-900 text-white rounded-full py-2 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-blue-800">
                            <Plus size={16} /> Tạo nhóm mới
                        </button>
                    </div>
                </div>

                <div className="w-full md:w-3/4">
                    <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-end">
                        <button className="bg-white border border-blue-900 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm">
                            <div className="w-4 h-4 bg-blue-900 rounded-full"></div> Gợi ý cho bạn
                        </button>
                        <button className="bg-blue-50 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100">Nhóm nổi bật</button>
                        <button className="bg-blue-50 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100">Nhóm mới</button>
                    </div>

                    {loading ? (
                        <p className="text-center text-gray-500">Đang tải...</p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {groups.length === 0 && <p className="col-span-2 text-center text-gray-500">Không có nhóm nào.</p>}
                            {groups.map((group) => (
                                <div key={group.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col">
                                    <div className="h-40 overflow-hidden relative">
                                        <img src={group.thumbnail || 'https://via.placeholder.com/800x600?text=No+Image'} alt={group.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="p-5 flex flex-col items-center text-center flex-grow">
                                        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{group.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                                            <Users size={14} /> {(group.members_count || 0)} thành viên
                                        </div>
                                        <button className="mt-auto bg-blue-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors w-full">
                                            Tham gia nhóm
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default GroupsPage;
