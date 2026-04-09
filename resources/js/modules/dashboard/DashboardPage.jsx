import React, { useState, useEffect } from 'react';
import { Search, Settings, Download, Edit, Trash2, Plus } from 'lucide-react';
import { customerApi } from './services/customerApi';
import { useAuth } from '../../contexts/AuthContext';
import DataTable from '../../admin/components/DataTable';
import FormModal from '../../admin/components/FormModal';

const DashboardPage = () => {
    const { user } = useAuth();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Form and Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const emptyForm = { name: '', phone: '', email: '', address: '', current_debt: 0, total_sales: 0 };
    const [formData, setFormData] = useState(emptyForm);

    const fetchCustomers = async (search = '') => {
        setLoading(true);
        try {
            const res = await customerApi.getAll({ per_page: 50, q: search });
            setCustomers(res.data.data || []);
        } catch (err) {
            console.error("Lỗi khi tải dữ liệu khách hàng:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Debounce search
        const timeoutId = setTimeout(() => {
            fetchCustomers(searchTerm);
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                name: item.name,
                phone: item.phone || '',
                email: item.email || '',
                address: item.address || '',
                current_debt: item.current_debt || 0,
                total_sales: item.total_sales || 0,
            });
        } else {
            setEditingItem(null);
            setFormData(emptyForm);
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (item) => {
        if (window.confirm(`Bạn có chắc muốn xóa khách hàng "${item.name}"?`)) {
            try {
                await customerApi.delete(item.id);
                fetchCustomers();
            } catch (error) {
                alert('Có lỗi xảy ra khi xóa khách hàng.');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (editingItem) {
                await customerApi.update(editingItem.id, formData);
            } else {
                await customerApi.create(formData);
            }
            setIsModalOpen(false);
            fetchCustomers();
        } catch (error) {
            alert('Lỗi lưu khách hàng. Vui lòng kiểm tra lại dữ liệu.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);
    };

    const columns = [
        { key: 'code', label: 'Mã KH' },
        { key: 'name', label: 'Tên khách hàng' },
        { key: 'phone', label: 'Điện thoại' },
        { 
            key: 'current_debt', label: 'Nợ hiện tại',
            render: (row) => <span className="text-red-600 font-medium">{formatCurrency(row.current_debt)}</span>
        },
        { 
            key: 'total_sales', label: 'Tổng bán',
            render: (row) => <span className="text-blue-600 font-medium">{formatCurrency(row.total_sales)}</span>
        }
    ];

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
                            <input 
                                type="text" 
                                placeholder="Tìm theo mã, tên, số điện thoại" 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-blue-50/30" 
                            />
                            <Search size={18} className="absolute left-3 top-2.5 text-blue-500" />
                            <Settings size={18} className="absolute right-3 top-2.5 text-blue-500 cursor-pointer" />
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center text-sm font-medium hover:bg-blue-700">
                                <Plus size={16} className="mr-1" /> Khách hàng
                            </button>
                            <button className="border border-gray-300 bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200">Import file</button>
                            <button className="border border-gray-300 p-2 rounded text-gray-500 hover:bg-gray-100"><Download size={18} /></button>
                        </div>
                    </div>

                    <DataTable 
                        columns={columns} 
                        data={customers} 
                        onEdit={handleOpenModal} 
                        onDelete={handleDelete} 
                        loading={loading} 
                    />

                    <FormModal 
                        isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
                        title={editingItem ? 'Sửa thông tin khách hàng' : 'Thêm khách hàng mới'} 
                        onSubmit={handleSubmit} isSubmitting={isSubmitting}
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tên khách hàng <span className="text-red-500">*</span></label>
                                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                                <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
                                <textarea rows="2" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nợ hiện tại (VNĐ)</label>
                                <input type="number" min="0" value={formData.current_debt} onChange={e => setFormData({...formData, current_debt: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tổng bán (VNĐ)</label>
                                <input type="number" min="0" value={formData.total_sales} onChange={e => setFormData({...formData, total_sales: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                            </div>
                        </div>
                    </FormModal>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
