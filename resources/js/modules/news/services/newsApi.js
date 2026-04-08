import axios from '../../../bootstrap';

const API_BASE = '/api/news';

export const newsApi = {
    getAll: (params) => axios.get(API_BASE, { params }),
    getLatest: () => axios.get(`${API_BASE}/latest`),
    getBySlug: (slug) => axios.get(`${API_BASE}/${slug}`),
};

export const adminNewsApi = {
    getAll: (params) => axios.get('/api/admin/news', { params }),
    create: (data) => axios.post('/api/admin/news', data),
    update: (id, data) => axios.put(`/api/admin/news/${id}`, data),
    delete: (id) => axios.delete(`/api/admin/news/${id}`),
};
