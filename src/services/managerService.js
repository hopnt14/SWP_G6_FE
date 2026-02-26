import axios from 'axios'

const API_URL = 'https://localhost:5001/api/manager'

const getAuthHeader = () => {
    const token = localStorage.getItem('token')
    return {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
}

export const managerService = {
    /**
     * Get KPI evaluation summary statistics
     */
    async getEvaluationSummary() {
        try {
            const response = await axios.get(`${API_URL}/kpi/summary`, {
                headers: getAuthHeader()
            })
            return response.data
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể tải thống kê đánh giá')
        }
    },

    /**
     * Get all employees to evaluate
     */
    async getEmployeesToEvaluate() {
        try {
            const response = await axios.get(`${API_URL}/kpi/employees`, {
                headers: getAuthHeader()
            })
            return response.data
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể tải danh sách nhân viên')
        }
    },

    /**
     * Get detailed evaluation information for a specific employee
     */
    async getEmployeeEvaluationDetail(assignmentId) {
        try {
            const response = await axios.get(`${API_URL}/kpi/evaluation/${assignmentId}`, {
                headers: getAuthHeader()
            })
            return response.data
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể tải chi tiết đánh giá')
        }
    },

    /**
     * Submit evaluation for an employee
     */
    async submitEvaluation(evaluationData) {
        try {
            const response = await axios.post(`${API_URL}/kpi/evaluation`, evaluationData, {
                headers: getAuthHeader()
            })
            return response.data
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không thể gửi đánh giá')
        }
    },

    /**
     * Get current active evaluation period
     */
    async getCurrentPeriod() {
        try {
            const response = await axios.get(`${API_URL}/kpi/current-period`, {
                headers: getAuthHeader()
            })
            return response.data
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Không có kỳ đánh giá đang hoạt động')
        }
    }
}
