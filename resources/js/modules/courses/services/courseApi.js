import axios from '../../../bootstrap';

const API_BASE = '/api/courses';

export const courseApi = {
    getAll: (params) => axios.get(API_BASE, { params }),
    getBySlug: (slug) => axios.get(`${API_BASE}/${slug}`),
};

export const adminCourseApi = {
    getAll: (params) => axios.get('/api/admin/courses', { params }),
    create: (data) => axios.post('/api/admin/courses', data),
    update: (id, data) => axios.put(`/api/admin/courses/${id}`, data),
    delete: (id) => axios.delete(`/api/admin/courses/${id}`),
};
