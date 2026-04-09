import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isAuthenticated, isAdmin, logout } = useAuth();

    const navItems = [
        { path: '/', label: 'TRANG CHỦ' },
        { path: '/courses', label: 'KHÓA HỌC' },
        { path: '/groups', label: 'NHÓM' },
        { path: '/experts', label: 'KẾT NỐI' },
        { path: '/tools', label: 'CÔNG CỤ' },
        { path: '/ai-chat', label: 'WINDY AI' },
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo (Scalable SVG) */}
                    <Link to="/" className="flex-shrink-0 flex items-center transition-transform hover:scale-105">
                        <img 
                            src="/storage/logo.svg" 
                            alt="WIND Logo" 
                            className="h-16 md:h-28 w-auto py-1"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm font-semibold transition-colors ${
                                    location.pathname === item.path
                                        ? 'text-blue-600 border-b-2 border-blue-600'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        {isAdmin && (
                            <Link
                                to="/admin"
                                className={`text-sm font-semibold transition-colors ${
                                    location.pathname.startsWith('/admin')
                                        ? 'text-red-600 border-b-2 border-red-600'
                                        : 'text-red-500 hover:text-red-600'
                                }`}
                            >
                                QUẢN TRỊ
                            </Link>
                        )}
                    </nav>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                        <User size={16} className="text-blue-600" />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-medium text-gray-500 hover:text-red-600"
                                >
                                    Đăng xuất
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                                    Đăng nhập
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-blue-900 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-colors"
                                >
                                    Đăng ký
                                </Link>
                            </>
                        )}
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
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col gap-2 px-3">
                            {isAuthenticated ? (
                                <>
                                    <div className="text-sm text-gray-600 py-2">Xin chào, {user.name}</div>
                                    <button
                                        onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                                        className="w-full text-center border border-red-300 text-red-600 px-4 py-2 rounded-md"
                                    >
                                        Đăng xuất
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center border border-gray-300 px-4 py-2 rounded-md">
                                        Đăng nhập
                                    </Link>
                                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center bg-blue-900 text-white px-4 py-2 rounded-md">
                                        Đăng ký
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
