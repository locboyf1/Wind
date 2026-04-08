import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import { adminCourseApi } from '../../modules/courses/services/courseApi';

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        title: '', description: '', price: 0, instructor_name: '', status: 'draft', thumbnail: ''
    });

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const res = await adminCourseApi.getAll({ per_page: 50 });
            setCourses(res.data.data || []);
        } catch (error) {
            alert('Lỗi khi tải danh sách khóa học');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                title: item.title, description: item.description || '', price: item.price,
                instructor_name: item.instructor_name || '', status: item.status, thumbnail: item.thumbnail || ''
            });
        } else {
            setEditingItem(null);
            setFormData({ title: '', description: '', price: 0, instructor_name: '', status: 'draft', thumbnail: '' });
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (item) => {
        if (window.confirm(`Bạn có chắc muốn xóa khóa học "${item.title}"?`)) {
            try {
                await adminCourseApi.delete(item.id);
                fetchCourses();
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
                await adminCourseApi.update(editingItem.id, formData);
            } else {
                await adminCourseApi.create(formData);
            }
            setIsModalOpen(false);
            fetchCourses();
        } catch (error) {
            alert('Lỗi lưu khóa học. Vui lòng kiểm tra lại data.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { 
            key: 'thumbnail', label: 'Ảnh', 
            render: (row) => <img src={row.thumbnail || 'https://via.placeholder.com/50'} className="w-12 h-12 object-cover rounded" alt="thumb" /> 
        },
        { key: 'title', label: 'Tên khóa học' },
        { 
            key: 'price', label: 'Giá (VNĐ)', 
            render: (row) => Number(row.price) === 0 ? 'Miễn phí' : new Intl.NumberFormat('vi-VN').format(row.price) 
        },
        { key: 'instructor_name', label: 'Giảng viên' },
        { 
            key: 'status', label: 'Trạng thái',
            render: (row) => (
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    row.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                    {row.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                </span>
            )
        }
    ];

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Quản lý Khóa học</h1>
                <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-700">
                    <Plus size={18} className="mr-2" /> Thêm khóa học
                </button>
            </div>

            <DataTable columns={columns} data={courses} onEdit={handleOpenModal} onDelete={handleDelete} loading={loading} />

            <FormModal 
                isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
                title={editingItem ? 'Sửa khóa học' : 'Thêm khóa học mới'} 
                onSubmit={handleSubmit} isSubmitting={isSubmitting}
            >
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tên khóa học <span className="text-red-500">*</span></label>
                    <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả ngăn</label>
                    <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg"></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Giá (VNĐ)</label>
                        <input type="number" min="0" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tên giảng viên</label>
                        <input type="text" value={formData.instructor_name} onChange={e => setFormData({...formData, instructor_name: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Link ảnh Thumbnail</label>
                        <input type="text" value={formData.thumbnail} onChange={e => setFormData({...formData, thumbnail: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg placeholder-gray-400" placeholder="https://..." />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                        <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg bg-white">
                            <option value="draft">Bản nháp</option>
                            <option value="published">Xuất bản</option>
                            <option value="archived">Lưu trữ</option>
                        </select>
                    </div>
                </div>
            </FormModal>
        </div>
    );
};

export default AdminCourses;
