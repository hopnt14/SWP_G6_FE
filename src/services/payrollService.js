// Payroll Service - Gọi API Backend
const API_URL = 'https://localhost:5001'

export const payrollService = {
    // Lấy token từ localStorage
    getAuthHeader() {
        const token = localStorage.getItem('token')
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    },

    // Lấy danh sách các kỳ lương
    async getPayrollPeriods() {
        const response = await fetch(`${API_URL}/api/payroll/periods`, {
            method: 'GET',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            let errorMessage = 'Không thể lấy danh sách kỳ lương'
            try {
                const error = await response.json()
                errorMessage = error.message || errorMessage
            } catch (e) {
                // Response có thể không có body hoặc không phải JSON
                errorMessage = `${errorMessage} (HTTP ${response.status})`
            }
            throw new Error(errorMessage)
        }

        return await response.json()
    },

    // Lấy chi tiết phiếu lương theo kỳ
    async getPayrollDetail(periodId) {
        const response = await fetch(`${API_URL}/api/payroll/detail?periodId=${periodId}`, {
            method: 'GET',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            let errorMessage = 'Không thể lấy chi tiết phiếu lương'
            try {
                const error = await response.json()
                errorMessage = error.message || errorMessage
            } catch (e) {
                errorMessage = `${errorMessage} (HTTP ${response.status})`
            }
            throw new Error(errorMessage)
        }

        return await response.json()
    },

    // Lấy phiếu lương mới nhất
    async getLatestPayroll() {
        const response = await fetch(`${API_URL}/api/payroll/latest`, {
            method: 'GET',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            let errorMessage = 'Không thể lấy phiếu lương'
            try {
                const error = await response.json()
                errorMessage = error.message || errorMessage
            } catch (e) {
                errorMessage = `${errorMessage} (HTTP ${response.status})`
            }
            throw new Error(errorMessage)
        }

        return await response.json()
    },

    // Format số tiền VND
    formatCurrency(amount) {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount)
    },

    // Format ngày tháng
    formatDate(dateString) {
        const date = new Date(dateString)
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        })
    }
}
