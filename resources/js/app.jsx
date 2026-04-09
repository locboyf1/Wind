import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './modules/home/HomePage';
import CoursesPage from './modules/courses/CoursesPage';
import CourseDetailPage from './modules/courses/CourseDetailPage';
import GroupsPage from './modules/groups/GroupsPage';
import ExpertsPage from './modules/experts/ExpertsPage';
import ToolsPage from './modules/tools/ToolsPage';
import DashboardPage from './modules/dashboard/DashboardPage';
import WindyAIPage from './modules/windyai/WindyAIPage';
import LoginPage from './modules/auth/LoginPage';
import RegisterPage from './modules/auth/RegisterPage';
import WindyChat from './modules/ai/components/WindyChat';
import NewsDetailPage from './modules/news/NewsDetailPage';

// Admin (placeholder cho Phase 2)
import AdminLayout from './admin/AdminLayout';

/**
 * Route bảo vệ - yêu cầu đăng nhập.
 * Nếu chưa login → redirect về /login
 */
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-64px)]">
                <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

/**
 * Route chỉ dành cho Admin.
 */
const AdminRoute = ({ children }) => {
    const { isAdmin, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-64px)]">
                <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
};

/**
 * Layout chính: Navbar + Content + Footer (ẩn footer ở dashboard/ai-chat)
 */
const AppLayout = () => {
    const location = useLocation();
    const hideFooter = ['/dashboard', '/ai-chat'].includes(location.pathname)
        || location.pathname.startsWith('/admin');

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50 relative">
            <Navbar />
            <main className="flex-grow flex flex-col">
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/courses" element={<CoursesPage />} />
                    <Route path="/courses/:id/:slug?" element={<CourseDetailPage />} />
                    <Route path="/news/:id/:slug?" element={<NewsDetailPage />} />
                    <Route path="/groups" element={<GroupsPage />} />
                    <Route path="/experts" element={<ExpertsPage />} />
                    <Route path="/tools" element={<ToolsPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Protected routes (cần đăng nhập) */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute><DashboardPage /></ProtectedRoute>
                    } />
                    <Route path="/ai-chat" element={<WindyAIPage />} />

                    {/* Admin routes */}
                    <Route path="/admin/*" element={
                        <AdminRoute><AdminLayout /></AdminRoute>
                    } />

                    {/* 404 */}
                    <Route path="*" element={
                        <div className="flex-grow flex items-center justify-center">
                            <div className="text-center">
                                <h1 className="text-6xl font-bold text-blue-900 mb-4">404</h1>
                                <p className="text-gray-600 mb-6">Trang bạn tìm không tồn tại</p>
                                <a href="/" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800">
                                    Về trang chủ
                                </a>
                            </div>
                        </div>
                    } />
                </Routes>
            </main>
            {!hideFooter && <Footer />}
        </div>
    );
};

import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';

export default function App() {
    return (
        <AuthProvider>
            <AppLayout />
        </AuthProvider>
    );
}

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
}
