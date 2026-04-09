import React, { useState, useEffect } from 'react';
import { Plus, Lock, Unlock } from 'lucide-react';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import { adminUserApi } from '../../modules/users/services/userApi';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const emptyForm = { name: '', email: '', password: '', role: 'user', is_locked: false };
    const [formData, setFormData] = useState(emptyForm);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await adminUserApi.getAll({ per_page: 50 });
            setUsers(res.data.data || []);
        } catch (error) {
            alert('Lỗi khi tải danh sách người dùng');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                name: item.name,
                email: item.email,
                password: '', // blank password when editing
                role: item.role || 'user',
                is_locked: !!item.is_locked
            });
        } else {
            setEditingItem(null);
            setFormData(emptyForm);
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (item) => {
        if (window.confirm(`Bạn có chắc muốn xóa tài khoản "${item.name}"?`)) {
            try {
                await adminUserApi.delete(item.id);
                fetchUsers();
            } catch (error) {
                alert('Có lỗi xảy ra khi xóa');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (editingItem) {
                await adminUserApi.update(editingItem.id, formData);
            } else {
                await adminUserApi.create(formData);
            }
            setIsModalOpen(false);
            fetchUsers();
        } catch (error) {
            alert('Lỗi lưu người dùng. Vui lòng kiểm tra lại email/mật khẩu.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { 
            key: 'avatar', label: 'Avatar', 
            render: (row) => <img src={row.avatar || 'https://ui-avatars.com/api/?name='+row.name} className="w-10 h-10 rounded-full" alt="avatar" /> 
        },
        { key: 'name', label: 'Họ Tên' },
        { key: 'email', label: 'Email' },
        { 
            key: 'role', label: 'Quyền',
            render: (row) => (
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    row.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                }`}>
                    {row.role.toUpperCase()}
                </span>
            )
        },
        { 
            key: 'is_locked', label: 'Trạng thái',
            render: (row) => (
                <span className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 w-max ${
                    row.is_locked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                    {row.is_locked ? <Lock size={12} /> : <Unlock size={12} />}
                    {row.is_locked ? 'Bị Khóa' : 'Hoạt động'}
                </span>
            )
        }
    ];

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Quản lý Người dùng</h1>
                <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-700">
                    <Plus size={18} className="mr-2" /> Thêm người dùng
                </button>
            </div>

            <DataTable columns={columns} data={users} onEdit={handleOpenModal} onDelete={handleDelete} loading={loading} />

            <FormModal 
                isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
                title={editingItem ? 'Sửa người dùng' : 'Thêm người dùng mới'} 
                onSubmit={handleSubmit} isSubmitting={isSubmitting}
            >
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Họ Tên <span className="text-red-500">*</span></label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Quyền <span className="text-red-500">*</span></label>
                        <select required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg bg-white">
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                            <option value="expert">Expert</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu {editingItem && '(Bỏ trống để giữ nguyên)'} <span className="text-red-500">{!editingItem && '*'}</span></label>
                    <input type={editingItem ? 'password' : 'text'} required={!editingItem} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                </div>
                <div className="flex items-center gap-2 mt-2 p-3 bg-red-50 border border-red-100 rounded-lg">
                    <input type="checkbox" id="locked" checked={formData.is_locked} onChange={e => setFormData({...formData, is_locked: e.target.checked})} className="w-4 h-4 text-red-600 rounded" />
                    <label htmlFor="locked" className="text-sm font-bold text-red-800">
                        Khóa tài khoản này
                    </label>
                </div>
            </FormModal>
        </div>
    );
};

export default AdminUsers;
