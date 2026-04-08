import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, PenTool, Calculator, Users, ChevronRight } from 'lucide-react';

const ToolsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="animate-fadeIn">
            <section className="bg-[#1e3a8a] py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="max-w-3xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl font-bold text-white mb-4">Công cụ chuyển đổi số</h1>
                    <p className="text-blue-100 text-lg">Gợi ý các công cụ công nghệ giúp doanh nghiệp nâng cao hiệu quả quản lý và thúc đẩy quá trình chuyển đổi số</p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-16 -mt-10 relative z-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                        <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                            <FileText size={48} className="text-blue-400" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Hóa đơn điện tử</h3>
                        <p className="text-sm text-gray-500 mb-6 flex-grow">Tạo và gửi hóa đơn điện tử nhanh chóng, tuân thủ quy định.</p>
                        <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Mở ngay</button>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                        <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                            <PenTool size={48} className="text-blue-400" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Chữ ký số</h3>
                        <p className="text-sm text-gray-500 mb-6 flex-grow">Ký phần mềm, tài liệu hợp đồng online, có giá trị pháp lý.</p>
                        <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Mở ngay</button>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                        <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                            <Calculator size={48} className="text-blue-400" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Kế toán số</h3>
                        <p className="text-sm text-gray-500 mb-6 flex-grow">Hỗ trợ quản lý sổ sách kế toán, thay đổi thủ tục, công nợ...</p>
                        <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Mở ngay</button>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col border-b-4 border-b-blue-500 transform hover:-translate-y-1 transition-transform">
                        <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6 relative overflow-hidden">
                            <Users size={48} className="text-blue-500 relative z-10" />
                            <div className="absolute inset-0 bg-blue-100 opacity-50"></div>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Quản trị khách hàng</h3>
                        <p className="text-sm text-gray-500 mb-6 flex-grow">Quản lý thông tin khách hàng, hỗ trợ chăm sóc khách hàng.</p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md flex justify-center items-center gap-2"
                        >
                            Mở ngay <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ToolsPage;
