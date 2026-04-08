import React, { useState, useEffect } from 'react';
import { Search, Settings, Download, User } from 'lucide-react';
import { customerApi } from './services/customerApi';
import { useAuth } from '../../contexts/AuthContext';

const DashboardPage = () => {
    const { user } = useAuth();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await customerApi.getAll({ per_page: 15 });
                setCustomers(res.data.data || []);
            } catch (err) {
                console.error("Lỗi khi tải dữ liệu khách hàng:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCustomers();
    }, []);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);
    };

    return (
        <div className="animate-fadeIn flex h-[calc(100vh-64px)] bg-gray-100">
            <div className="w-64 bg-white border-r border-gray-200 hidden md:block">
                <div className="p-4 border-b">
                    <h2 className="font-bold text-blue-900 truncate">{user?.business_name || 'Doanh nghiệp'}</h2>
                </div>
                <ul className="py-4">
                    <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium whitespace-nowrap">HÓA ĐƠN ĐIỆN TỬ</li>
                    <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium whitespace-nowrap">CHỮ KÝ SỐ</li>
                    <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium whitespace-nowrap">KẾ TOÁN SỐ</li>
                    <li className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium whitespace-nowrap">QUẢN LÝ BÁN HÀNG</li>
                    <li className="px-6 py-4 bg-blue-100 text-blue-700 font-bold cursor-pointer rounded-r-full mr-4 shadow-sm border-l-4 border-blue-600 whitespace-nowrap overflow-hidden">QUẢN TRỊ KHÁCH HÀNG</li>
                </ul>
            </div>

            <div className="flex-1 p-8 overflow-auto bg-gray-50">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 min-h-full">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                        <div className="relative w-full md:w-1/2">
                            <input type="text" placeholder="Tìm theo mã, tên, số điện thoại" className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-blue-50/30" />
                            <Search size={18} className="absolute left-3 top-2.5 text-blue-500" />
                            <Settings size={18} className="absolute right-3 top-2.5 text-blue-500 cursor-pointer" />
                        </div>
                        <div className="flex gap-2">
                            <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded flex items-center text-sm font-medium hover:bg-blue-50">+ Khách hàng</button>
                            <button className="border border-gray-300 bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200">Import file</button>
                            <button className="border border-gray-300 p-2 rounded text-gray-500 hover:bg-gray-100"><Download size={18} /></button>
                        </div>
                    </div>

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
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="6" className="text-center p-4">Đang tải...</td></tr>
                                ) : customers.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center p-4">Chưa có khách hàng.</td></tr>
                                ) : (
                                    customers.map((cus, idx) => (
                                        <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="px-4 py-3"><input type="checkbox" className="rounded text-blue-600" /></td>
                                            <td className="px-4 py-3 font-medium text-gray-800">{cus.code}</td>
                                            <td className="px-4 py-3 text-gray-700">{cus.name}</td>
                                            <td className="px-4 py-3 text-gray-600">{cus.phone}</td>
                                            <td className="px-4 py-3 text-right text-gray-600">{formatCurrency(cus.current_debt)}</td>
                                            <td className="px-4 py-3 text-right text-gray-600">{formatCurrency(cus.total_sales)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
