import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Settings, Users, BookOpen, FileText, MessageSquare, Home } from 'lucide-react';
import AdminCourses from './pages/AdminCourses';
import AdminNews from './pages/AdminNews';
import AdminUsers from './pages/AdminUsers';

const AdminSidebar = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin', label: 'Dashboard', icon: Home },
        { path: '/admin/users', label: 'Người dùng', icon: Users },
        { path: '/admin/courses', label: 'Khóa học (Hoàn thiện)', icon: BookOpen },
        { path: '/admin/news', label: 'Tin tức', icon: FileText },
        { path: '/admin/groups', label: 'Nhóm', icon: MessageSquare },
        { path: '/admin/experts', label: 'Chuyên gia', icon: Users },
    ];

    return (
        <div className="w-64 bg-slate-900 text-white min-h-[calc(100vh-64px)] hidden md:block">
            <div className="p-6 border-b border-slate-700">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <Settings size={20} /> Quản trị hệ thống
                </h2>
            </div>
            <nav className="py-4">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/admin');
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-blue-600 text-white border-l-4 border-blue-400'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border-l-4 border-transparent'
                            }`}
                        >
                            <Icon size={18} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

const AdminDashboard = () => (
    <div className="p-8 animate-fadeIn">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Quản trị</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-blue-500">
                <div className="text-3xl font-bold text-gray-800">Welcome</div>
                <div className="text-sm text-gray-500 mt-1">Admin Dashboard</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-green-500">
                <div className="text-3xl font-bold text-gray-800">Online</div>
                <div className="text-sm text-gray-500 mt-1">Trạng thái API</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-purple-500">
                <div className="text-3xl font-bold text-gray-800">Data</div>
                <div className="text-sm text-gray-500 mt-1">Sẵn sàng</div>
            </div>
        </div>
        <div className="mt-8 bg-blue-50 border border-blue-200 p-6 rounded-lg text-blue-900 shadow-sm flex items-start gap-4">
            <BookOpen className="shrink-0 mt-1" />
            <div>
                <h3 className="font-bold text-lg mb-1">Mẫu CRUD cho khóa học</h3>
                <p>Hãy truy cập mục <strong>Khóa học</strong> ở menu bên trái để trải nghiệm tính năng Admin CRUD hoàn chỉnh với DataTable và Modal.</p>
                <Link to="/admin/courses" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">Đi đến trang Quản lý</Link>
            </div>
        </div>
    </div>
);

const AdminPlaceholder = ({ title }) => (
    <div className="p-8 animate-fadeIn">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Quản lý {title}</h1>
        <div className="bg-gray-50 border border-dashed border-gray-300 p-12 rounded-xl text-center flex flex-col items-center">
            <div className="bg-gray-200 p-4 rounded-full mb-4 text-gray-500">🚧</div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">Đang phát triển</h3>
            <p className="text-gray-500 max-w-md">Tính năng CRUD cho {title} đang được xây dựng dựa trên template Khóa học.</p>
        </div>
    </div>
);

const AdminLayout = () => (
    <div className="flex bg-gray-50 font-sans">
        <AdminSidebar />
        <div className="flex-1 min-h-[calc(100vh-64px)] overflow-auto bg-gray-50/50 relative">
            <Routes>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/users" element={<AdminUsers />} />
                <Route path="/courses" element={<AdminCourses />} />
                <Route path="/news" element={<AdminNews />} />
                <Route path="/groups" element={<AdminPlaceholder title="Nhóm" />} />
                <Route path="/experts" element={<AdminPlaceholder title="Chuyên gia" />} />
            </Routes>
        </div>
    </div>
);

export default AdminLayout;
