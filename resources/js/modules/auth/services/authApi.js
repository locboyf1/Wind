import axios from '../../bootstrap';

const API_BASE = '/api/auth';

export const authApi = {
    login: (email, password) =>
        axios.post(`${API_BASE}/login`, { email, password }),

    register: (data) =>
        axios.post(`${API_BASE}/register`, data),

    logout: () =>
        axios.post(`${API_BASE}/logout`),

    me: () =>
        axios.get(`${API_BASE}/me`),
};
