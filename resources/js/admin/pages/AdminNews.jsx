import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import { adminNewsApi } from '../../modules/news/services/newsApi';

const AdminNews = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const emptyForm = { title: '', excerpt: '', content: '', thumbnail: '', status: 'draft' };
    const [formData, setFormData] = useState(emptyForm);

    const fetchNews = async () => {
        setLoading(true);
        try {
            const res = await adminNewsApi.getAll({ per_page: 50 });
            setNews(res.data.data || []);
        } catch (error) {
            alert('Lỗi khi tải danh sách tin tức');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                title: item.title,
                excerpt: item.excerpt || '',
                content: item.content || '',
                thumbnail: item.thumbnail || '',
                status: item.status || 'draft'
            });
        } else {
            setEditingItem(null);
            setFormData(emptyForm);
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (item) => {
        if (window.confirm(`Bạn có chắc muốn xóa bài viết "${item.title}"?`)) {
            try {
                await adminNewsApi.delete(item.id);
                fetchNews();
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
                await adminNewsApi.update(editingItem.id, formData);
            } else {
                await adminNewsApi.create(formData);
            }
            setIsModalOpen(false);
            fetchNews();
        } catch (error) {
            alert('Lỗi lưu bài viết. Vui lòng kiểm tra lại dữ liệu.');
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
        { key: 'title', label: 'Tiêu đề' },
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
                <h1 className="text-2xl font-bold text-gray-800">Quản lý Tin tức</h1>
                <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-700">
                    <Plus size={18} className="mr-2" /> Thêm bài viết
                </button>
            </div>

            <DataTable columns={columns} data={news} onEdit={handleOpenModal} onDelete={handleDelete} loading={loading} />

            <FormModal 
                isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
                title={editingItem ? 'Sửa bài viết' : 'Thêm bài viết mới'} 
                onSubmit={handleSubmit} isSubmitting={isSubmitting}
            >
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề <span className="text-red-500">*</span></label>
                    <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link ảnh Thumbnail</label>
                    <input type="text" value={formData.thumbnail} onChange={e => setFormData({...formData, thumbnail: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg placeholder-gray-400" placeholder="https://..." />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tóm tắt (Excerpt)</label>
                    <textarea rows="2" value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nội dung</label>
                    <textarea rows="4" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-gray-300 p-2 rounded-lg bg-white">
                        <option value="draft">Bản nháp</option>
                        <option value="published">Xuất bản</option>
                        <option value="archived">Lưu trữ</option>
                    </select>
                </div>
            </FormModal>
        </div>
    );
};

export default AdminNews;
