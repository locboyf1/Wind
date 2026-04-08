import axios from '../../../bootstrap';

const API_BASE = '/api/groups';

export const groupApi = {
    getAll: (params) => axios.get(API_BASE, { params }),
    getMyGroups: () => axios.get(`${API_BASE}/my`),
    join: (id) => axios.post(`${API_BASE}/${id}/join`),
    leave: (id) => axios.post(`${API_BASE}/${id}/leave`),
};

export const adminGroupApi = {
    getAll: (params) => axios.get('/api/admin/groups', { params }),
    create: (data) => axios.post('/api/admin/groups', data),
    update: (id, data) => axios.put(`/api/admin/groups/${id}`, data),
    delete: (id) => axios.delete(`/api/admin/groups/${id}`),
};
