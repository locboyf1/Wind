import React, { useState } from 'react';
import {
    Menu, X, Search, Bell, User, Star, ChevronRight, MessageSquare,
    BookOpen, Users, Briefcase, Wrench, Settings, Plus, Download,
    FileText, PenTool, Calculator, ShoppingCart, Headset, MessageCircle
} from 'lucide-react';

// ==========================================
// MOCK DATA (Dành cho việc tích hợp Laravel API sau này)
// ==========================================

const NEWS_DATA = [
    {
        id: 1,
        date: '05',
        monthYear: '03/2026',
        title: 'Thúc đẩy chuyển đổi số trong doanh nghiệp do phụ nữ làm chủ',
        excerpt: 'Từ các khóa đào tạo trực tiếp nâng cao nhận thức đến hỗ trợ tư vấn, nhiều giải pháp đang được triển khai nhằm hỗ trợ các doanh nghiệp...',
        img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        date: '06',
        monthYear: '03/2026',
        title: 'Chuyển đổi số và AI: Chìa khóa đưa phụ nữ vào sâu tâm điểm ra quyết định',
        excerpt: 'Tỷ lệ nữ đại biểu Quốc hội và các cơ quan dân cử ở Việt Nam vài năm gần đây tăng đáng kể. Tuy nhiên để các Quyết sách của Đảng...',
        img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        date: '10',
        monthYear: '03/2026',
        title: 'Chuyển đổi số khẳng định vị thế của phụ nữ trong kỷ nguyên mới',
        excerpt: 'Với sự phát triển của công nghệ 4.0, giờ đây, nhiều phụ nữ đã chủ động tham gia vào không gian số với vai trò người sáng tạo nội dung...',
        img: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
];

const COURSES_DATA = [
    { id: 1, title: 'KHÓA HỌC KINH DOANH CƠ BẢN', instructor: 'Phan Thị A', rating: 5, views: 120, type: 'FREE', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Khóa học Marketing cơ bản', instructor: 'Bùi Thúy B', rating: 5, views: 95, type: 'FREE', img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Nâng cao kỹ năng quản lý nhân sự', instructor: 'Nguyễn Thị D', rating: 5, views: 155, type: '800K', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const GROUPS_DATA = [
    { id: 1, title: 'Bán hàng trên Shopee', members: '1.2k', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Nữ chủ SME tuyển dụng', members: '1k', img: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Marketing SME chị em', members: '2.3k', img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Quản trị nhân sự cho nữ CEO', members: '997', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const EXPERTS_DATA = [
    { id: 1, name: 'Nguyễn Ngọc Bảo Hân', field: 'Chuyên gia tư vấn pháp lý', rating: 4.9, img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 2, name: 'Nguyễn Hồng Phương', field: 'Chuyên gia Kế toán', rating: 4.7, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 3, name: 'Nguyễn Hà Linh', field: 'Chuyên gia marketing số', rating: 4.6, img: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 4, name: 'Lê Cao Minh', field: 'Chuyên gia tư vấn pháp lý', rating: 4.4, img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
];

const CUSTOMERS_DATA = [
    { id: 'KH000003', name: 'Anh Linh - Nghệ An', phone: '098xxxxxxx', debt: '0', total: '-' },
    { id: 'KH000004', name: 'Chị Nghi - Đà Nẵng', phone: '097xxxxxxx', debt: '0', total: '-' },
    { id: 'KH000005', name: 'Chị Hậu - Huế', phone: '091xxxxxxx', debt: '0', total: '-' },
    { id: 'KH000002', name: 'Chị Hương - Thanh Hóa', phone: '090xxxxxxx', debt: '0', total: '-' },
    { id: 'KH000001', name: 'Anh Nam - Phú Yên', phone: '093xxxxxxx', debt: '0', total: '-' },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Navbar = ({ currentPage, setCurrentPage }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navItems = [
        { id: 'home', label: 'TRANG CHỦ' },
        { id: 'courses', label: 'KHÓA HỌC' },
        { id: 'groups', label: 'NHÓM' },
        { id: 'experts', label: 'KẾT NỐI' },
        { id: 'tools', label: 'CÔNG CỤ' },
        { id: 'windyai', label: 'WINDY AI' },
    ];

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
                        <span className="text-2xl font-bold text-blue-900 flex items-center">
                            <span className="text-3xl mr-1">W</span>IND
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setCurrentPage(item.id)}
                                className={`text-sm font-semibold transition-colors ${currentPage === item.id ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button className="text-sm font-medium text-gray-700 hover:text-blue-600">Đăng nhập</button>
                        <button className="bg-blue-900 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-colors">
                            Đăng ký
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700">
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setCurrentPage(item.id);
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                            >
                                {item.label}
                            </button>
                        ))}
                        <div className="pt-4 flex flex-col gap-2 px-3">
                            <button className="w-full text-center border border-gray-300 px-4 py-2 rounded-md">Đăng nhập</button>
                            <button className="w-full text-center bg-blue-900 text-white px-4 py-2 rounded-md">Đăng ký</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

const Footer = () => (
    <footer className="bg-gray-100 pt-12 pb-8 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1">
                    <span className="text-2xl font-bold text-blue-900">WIND</span>
                    <p className="mt-2 text-sm text-gray-500">2026 © WIND.</p>
                </div>
                <div>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><a href="#" className="hover:text-blue-600">Trang chủ</a></li>
                        <li><a href="#" className="hover:text-blue-600">Khóa học</a></li>
                        <li><a href="#" className="hover:text-blue-600">Nhóm</a></li>
                    </ul>
                </div>
                <div>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><a href="#" className="hover:text-blue-600">Kết nối</a></li>
                        <li><a href="#" className="hover:text-blue-600">Công cụ</a></li>
                        <li><a href="#" className="hover:text-blue-600">Windy AI</a></li>
                    </ul>
                </div>
                <div>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><a href="#" className="hover:text-blue-600">Về chúng tôi</a></li>
                        <li><a href="#" className="hover:text-blue-600">Liên hệ</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </footer>
);

// ==========================================
// PAGE COMPONENTS
// ==========================================

// 1. TRANG CHỦ
const HomePage = () => (
    <div className="animate-fadeIn">
        {/* Hero Section */}
        <section className="relative bg-blue-900 text-white py-24">
            {/* Background overlay simulation */}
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
                    {/* Silhouette profile simulating the image in design */}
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
                    {NEWS_DATA.map((news) => (
                        <div key={news.id} className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col">
                            <div className="h-48 overflow-hidden relative">
                                <img src={news.img} alt={news.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                            </div>
                            <div className="p-6 flex-grow flex flex-col relative">
                                {/* Date Badge */}
                                <div className="absolute -top-10 left-6 bg-white p-2 flex flex-col items-center shadow-md">
                                    <span className="text-2xl font-bold text-yellow-500">{news.date}</span>
                                    <span className="text-xs text-gray-500 font-semibold">{news.monthYear}</span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-4 line-clamp-2 hover:text-blue-600 cursor-pointer">{news.title}</h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-3">{news.excerpt}</p>
                                <div className="mt-auto">
                                    <a href="#" className="text-blue-900 font-semibold text-sm hover:underline inline-flex items-center">
                                        Xem chi tiết <ChevronRight size={16} className="ml-1" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

// 2. KHÓA HỌC
const CoursesPage = () => (
    <div className="animate-fadeIn">
        {/* Hero Courses */}
        <section className="bg-gray-100 py-16 relative overflow-hidden">
            <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover opacity-20" alt="Workspace" />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all uppercase tracking-wide">
                    BẮT ĐẦU KHÓA HỌC CỦA BẠN
                </button>
            </div>
        </section>

        {/* Highlight Course */}
        <section className="py-12 max-w-7xl mx-auto px-4">
            <h3 className="text-blue-600 font-semibold mb-2">Dành cho bạn</h3>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                {/* Course Schedule/Icon */}
                <div className="bg-slate-900 text-white p-6 md:w-1/4 flex flex-col justify-center">
                    <h4 className="font-bold mb-4">Lịch học Tháng 1</h4>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs">
                        <div className="text-gray-400">T2</div><div className="text-gray-400">T3</div><div className="text-gray-400">T4</div><div className="text-gray-400">T5</div><div className="text-gray-400">T6</div><div className="text-gray-400">T7</div><div className="text-gray-400">CN</div>
                        {/* Dummy calendar dates */}
                        {[...Array(30)].map((_, i) => (
                            <div key={i} className={`p-1 ${i === 15 ? 'bg-blue-500 rounded-full text-white' : 'text-gray-300'}`}>{i + 1}</div>
                        ))}
                    </div>
                </div>

                <div className="p-8 md:w-2/4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase">KHÓA HỌC KỸ NĂNG SỐ CƠ BẢN</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        Khóa học kỹ năng chuyển đổi số cơ bản cung cấp cho người học những kiến thức nền tảng về chuyển đổi số trong thời đại công nghệ. Nội dung khóa học giúp học viên hiểu được khái niệm, vai trò và xu hướng của chuyển đổi số, đồng thời trang bị các kỹ năng sử dụng công cụ số...
                    </p>
                </div>

                <div className="md:w-1/4 relative min-h-[200px]">
                    <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Students" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-4 rounded-lg shadow-lg text-center">
                        <div className="text-2xl font-bold text-blue-900">11k</div>
                        <div className="text-xs text-gray-500">Người đã tham gia</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Popular Courses */}
        <section className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-blue-900 mb-12 uppercase">KHÓA HỌC PHỔ BIẾN</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {COURSES_DATA.map((course) => (
                        <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
                            <div className="h-48 relative">
                                <img src={course.img} alt={course.title} className="w-full h-full object-cover" />
                                <div className="absolute bottom-4 left-4 flex gap-2">
                                    <span className="bg-white text-blue-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">{course.type}</span>
                                    <span className="bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-sm">
                                        {course.views} <User size={12} className="ml-1" />
                                    </span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex text-yellow-400 mb-3">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <h3 className="font-bold text-lg mb-4 flex-grow text-gray-800">{course.title}</h3>
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2 overflow-hidden">
                                            <User size={16} className="text-blue-600" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] text-gray-400">Giảng viên</div>
                                            <div className="text-xs font-bold">{course.instructor}</div>
                                        </div>
                                    </div>
                                    <button className="bg-blue-900 text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-blue-800">
                                        ĐĂNG KÝ
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

// 3. NHÓM
const GroupsPage = () => (
    <div className="animate-fadeIn">
        {/* Hero */}
        <section className="bg-blue-900 text-white py-16 relative overflow-hidden">
            <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Network" />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <h1 className="text-4xl font-bold mb-4">Nhóm trao đổi<br />dành cho<br />doanh nghiệp</h1>
                <p className="text-blue-100">Tham gia các nhóm để kết nối, chia sẻ kinh nghiệm và học hỏi về chuyển đổi số</p>
            </div>
        </section>

        {/* Main Layout */}
        <section className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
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
                        <li className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                            <MessageSquare size={16} className="text-gray-500" /> <span className="text-sm text-gray-600">Quản trị nhân sự nữ CEO</span>
                        </li>
                    </ul>
                    <button className="w-full bg-blue-900 text-white rounded-full py-2 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-blue-800">
                        <Plus size={16} /> Tạo nhóm mới
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-full md:w-3/4">
                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-end">
                    <button className="bg-white border border-blue-900 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm">
                        <div className="w-4 h-4 bg-blue-900 rounded-full"></div> Gợi ý cho bạn
                    </button>
                    <button className="bg-blue-50 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100">Nhóm nổi bật</button>
                    <button className="bg-blue-50 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100">Nhóm mới</button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {GROUPS_DATA.map((group) => (
                        <div key={group.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col">
                            <div className="h-40 overflow-hidden">
                                <img src={group.img} alt={group.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-5 flex flex-col items-center text-center flex-grow">
                                <h3 className="font-bold text-gray-800 mb-2">{group.title}</h3>
                                <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                                    <Users size={14} /> {group.members} thành viên
                                </div>
                                <button className="mt-auto bg-blue-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors w-full">
                                    Tham gia nhóm
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

// 4. KẾT NỐI CHUYÊN GIA
const ExpertsPage = () => (
    <div className="animate-fadeIn bg-gray-50 pb-16">
        {/* Hero */}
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
            {/* Categories */}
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

            {/* Experts Grid */}
            <div className="mb-16">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Chuyên gia nổi bật</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {EXPERTS_DATA.map((expert) => (
                        <div key={expert.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-6 hover:shadow-md transition-shadow">
                            <img src={expert.img} alt={expert.name} className="w-24 h-24 rounded-full object-cover shadow-sm" />
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg text-gray-900">{expert.name}</h3>
                                <p className="text-gray-500 text-sm mb-2">{expert.field}</p>
                                <div className="flex items-center gap-1 text-yellow-500 font-bold">
                                    <Star size={16} fill="currentColor" /> {expert.rating}
                                </div>
                            </div>
                            <div>
                                <button className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-sm">
                                    Đặt lịch tư vấn
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Testimonials */}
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

// 5. CÔNG CỤ
const ToolsPage = ({ setCurrentPage }) => (
    <div className="animate-fadeIn">
        <section className="bg-[#1e3a8a] py-20 text-center relative overflow-hidden">
            {/* High-tech background dots simulation */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="max-w-3xl mx-auto px-4 relative z-10">
                <h1 className="text-4xl font-bold text-white mb-4">Công cụ chuyển đổi số</h1>
                <p className="text-blue-100 text-lg">Gợi ý các công cụ công nghệ giúp doanh nghiệp nâng cao hiệu quả quản lý và thúc đẩy quá trình chuyển đổi số</p>
            </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-16 -mt-10 relative z-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Hóa đơn điện tử */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                    <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                        <FileText size={48} className="text-blue-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Hóa đơn điện tử</h3>
                    <p className="text-sm text-gray-500 mb-6 flex-grow">Tạo và gửi hóa đơn điện tử nhanh chóng, tuân thủ quy định.</p>
                    <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        Mở ngay
                    </button>
                </div>

                {/* Chữ ký số */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                    <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                        <PenTool size={48} className="text-blue-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Chữ ký số</h3>
                    <p className="text-sm text-gray-500 mb-6 flex-grow">Ký phần mềm, tài liệu hợp đồng online, có giá trị pháp lý.</p>
                    <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        Mở ngay
                    </button>
                </div>

                {/* Kế toán số */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col">
                    <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6">
                        <Calculator size={48} className="text-blue-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Kế toán số</h3>
                    <p className="text-sm text-gray-500 mb-6 flex-grow">Hỗ trợ quản lý sổ sách kế toán, thay đổi thủ tục, công nợ...</p>
                    <button className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        Mở ngay
                    </button>
                </div>

                {/* Quản trị khách hàng - CLICK TO DASHBOARD */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col border-b-4 border-b-blue-500 transform hover:-translate-y-1 transition-transform">
                    <div className="bg-blue-50 w-full h-32 rounded-lg flex items-center justify-center mb-6 relative overflow-hidden">
                        <Users size={48} className="text-blue-500 relative z-10" />
                        <div className="absolute inset-0 bg-blue-100 opacity-50"></div>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Quản trị khách hàng</h3>
                    <p className="text-sm text-gray-500 mb-6 flex-grow">Quản lý thông tin khách hàng, hỗ trợ chăm sóc khách hàng.</p>
                    <button
                        onClick={() => setCurrentPage('dashboard')}
                        className="bg-blue-600 text-white w-full py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md flex justify-center items-center gap-2"
                    >
                        Mở ngay <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    </div>
);

// 6. DASHBOARD (QUẢN TRỊ KHÁCH HÀNG) - Suy luận từ việc bấm vào Tools
const DashboardPage = () => (
    <div className="animate-fadeIn flex h-[calc(100vh-64px)] bg-gray-100">
        {/* Sidebar Menu */}
        <div className="w-64 bg-white border-r border-gray-200 hidden md:block">
            <ul className="py-4">
                <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium">HÓA ĐƠN ĐIỆN TỬ</li>
                <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium">CHỮ KÝ SỐ</li>
                <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium">KẾ TOÁN SỐ</li>
                <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium">QUẢN LÝ BÁN HÀNG</li>
                <li className="px-6 py-4 bg-blue-100 text-blue-700 font-bold cursor-pointer rounded-r-full mr-4 shadow-sm border-l-4 border-blue-600">QUẢN TRỊ KHÁCH HÀNG</li>
            </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-auto bg-gray-50">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 min-h-full">
                {/* Top Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <div className="relative w-full md:w-1/2">
                        <input type="text" placeholder="Tìm theo mã, tên, số điện thoại" className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-blue-50/30" />
                        <Search size={18} className="absolute left-3 top-2.5 text-blue-500" />
                        <Settings size={18} className="absolute right-3 top-2.5 text-blue-500 cursor-pointer" />
                    </div>
                    <div className="flex gap-2">
                        <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded flex items-center text-sm font-medium hover:bg-blue-50">
                            + Khách hàng
                        </button>
                        <button className="border border-gray-300 bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200">
                            Import file
                        </button>
                        <button className="border border-gray-300 p-2 rounded text-gray-500 hover:bg-gray-100"><Download size={18} /></button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-blue-50 text-blue-900 font-bold border-y border-blue-100">
                            <tr>
                                <th className="px-4 py-3 w-10"><input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" /></th>
                                <th className="px-4 py-3">Mã khách hàng</th>
                                <th className="px-4 py-3">Tên khách hàng</th>
                                <th className="px-4 py-3">Điện thoại</th>
                                <th className="px-4 py-3 text-right">Nợ hiện tại</th>
                                <th className="px-4 py-3 text-right">Tổng bán</th>
                                <th className="px-4 py-3 text-right">Tổng bán trừ trả hàng</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="px-4 py-3"><input type="checkbox" className="rounded" /></td>
                                <td className="px-4 py-3 text-gray-400 italic">Ví dụ...</td>
                                <td className="px-4 py-3"></td>
                                <td className="px-4 py-3"></td>
                                <td className="px-4 py-3 text-right text-gray-600">0</td>
                                <td className="px-4 py-3 text-right text-gray-600">-</td>
                                <td className="px-4 py-3 text-right text-gray-600">-</td>
                            </tr>
                            {CUSTOMERS_DATA.map((cus, idx) => (
                                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-3"><input type="checkbox" className="rounded text-blue-600" /></td>
                                    <td className="px-4 py-3 font-medium text-gray-800">{cus.id}</td>
                                    <td className="px-4 py-3 text-gray-700">{cus.name}</td>
                                    <td className="px-4 py-3 text-gray-600">{cus.phone}</td>
                                    <td className="px-4 py-3 text-right text-gray-600">{cus.debt}</td>
                                    <td className="px-4 py-3 text-right text-gray-600">{cus.total}</td>
                                    <td className="px-4 py-3 text-right text-gray-600">{cus.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);

// 7. WINDY AI
const WindyAIPage = () => (
    <div className="animate-fadeIn flex h-[calc(100vh-64px)] bg-gray-100">
        {/* AI Sidebar */}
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

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-gray-50 relative">
            <div className="flex-grow flex items-center justify-center p-8">
                {/* Welcome / Chat placeholder */}
                <div className="text-center opacity-50">
                    <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageSquare size={40} className="text-blue-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-500">Xin chào, tôi là Windy AI</h2>
                    <p className="text-sm mt-2">Hãy nhập câu hỏi để tôi hỗ trợ bạn đánh giá năng lực chuyển đổi số nhé!</p>
                </div>
            </div>

            {/* Input Box */}
            <div className="p-6">
                <div className="max-w-3xl mx-auto relative shadow-md rounded-full bg-white flex items-center p-2 border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
                    <button className="p-2 text-gray-400 hover:text-blue-600 rounded-full"><Plus size={20} /></button>
                    <input type="text" placeholder="Hỏi bất kỳ điều gì..." className="flex-1 px-4 py-2 focus:outline-none text-gray-700 bg-transparent" />
                    <button className="p-2 bg-blue-900 text-white hover:bg-blue-800 rounded-full transition-colors ml-2">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    </div>
);

// ==========================================
// MAIN APP ROUTER
// ==========================================

export default function App() {
    // Trạng thái quản lý điều hướng trang (Router đơn giản)
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home': return <HomePage />;
            case 'courses': return <CoursesPage />;
            case 'groups': return <GroupsPage />;
            case 'experts': return <ExpertsPage />;
            case 'tools': return <ToolsPage setCurrentPage={setCurrentPage} />;
            case 'dashboard': return <DashboardPage />; // Suy luận từ file doc & mockup
            case 'windyai': return <WindyAIPage />;
            default: return <HomePage />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            <main className="flex-grow flex flex-col">
                {renderPage()}
            </main>

            {/* Ẩn footer khi ở màn hình Dashboard hoặc AI Chat để tối ưu không gian làm việc */}
            {currentPage !== 'dashboard' && currentPage !== 'windyai' && <Footer />}
        </div>
    );
}