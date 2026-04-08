import axios from '../../../bootstrap';

const API_BASE = '/api/experts';

export const expertApi = {
    getAll: (params) => axios.get(API_BASE, { params }),
};

export const adminExpertApi = {
    getAll: (params) => axios.get('/api/admin/experts', { params }),
    create: (data) => axios.post('/api/admin/experts', data),
    update: (id, data) => axios.put(`/api/admin/experts/${id}`, data),
    delete: (id) => axios.delete(`/api/admin/experts/${id}`),
};
