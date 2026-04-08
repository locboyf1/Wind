import axios from '../../../bootstrap';

const API_BASE = '/api/customers';

export const customerApi = {
    getAll: (params) => axios.get(API_BASE, { params }),
    create: (data) => axios.post(API_BASE, data),
    update: (id, data) => axios.put(`${API_BASE}/${id}`, data),
    delete: (id) => axios.delete(`${API_BASE}/${id}`),
};
