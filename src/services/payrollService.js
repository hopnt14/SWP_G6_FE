// Payroll Service - Gọi API Backend
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/payroll';

// Configure axios defaults
axios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const payrollService = {
    // Lấy danh sách các kỳ lương
    async getPayrollPeriods() {
        try {
            const response = await axios.get(`${API_URL}/periods`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể lấy danh sách kỳ lương');
        }
    },

    // Lấy chi tiết phiếu lương theo kỳ
    async getPayrollDetail(periodId) {
        try {
            const response = await axios.get(`${API_URL}/detail`, {
                params: { periodId }
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể lấy chi tiết phiếu lương');
        }
    },

    // Lấy phiếu lương mới nhất
    async getLatestPayroll() {
        try {
            const response = await axios.get(`${API_URL}/latest`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể lấy phiếu lương mới nhất');
        }
    }
};

// Helper functions
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
};

