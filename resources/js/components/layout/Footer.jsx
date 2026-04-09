import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-gray-100 pt-12 pb-8 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1">
                    <Link to="/" className="inline-block mb-3 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
                        <img 
                            src="/storage/logo.svg" 
                            alt="WIND Logo" 
                            className="h-28 w-auto"
                        />
                    </Link>
                    <p className="mt-2 text-sm text-gray-500">2026 © WIND.</p>
                </div>
                <div>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><Link to="/" className="hover:text-blue-600">Trang chủ</Link></li>
                        <li><Link to="/courses" className="hover:text-blue-600">Khóa học</Link></li>
                        <li><Link to="/groups" className="hover:text-blue-600">Nhóm</Link></li>
                    </ul>
                </div>
                <div>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><Link to="/experts" className="hover:text-blue-600">Kết nối</Link></li>
                        <li><Link to="/tools" className="hover:text-blue-600">Công cụ</Link></li>
                        <li><Link to="/ai-chat" className="hover:text-blue-600">Windy AI</Link></li>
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

export default Footer;
