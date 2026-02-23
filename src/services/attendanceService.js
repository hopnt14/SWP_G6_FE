// Attendance Service - Gọi API Backend
const API_URL = ''

export const attendanceService = {
    // Lấy token từ localStorage
    getAuthHeader() {
        const token = localStorage.getItem('token')
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    },

    // Check-in hoặc Check-out (tự động)
    async check() {
        const response = await fetch(`${API_URL}/api/attendance/check`, {
            method: 'POST',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.message || 'Chấm công thất bại')
        }

        return await response.json()
    },

    // Lấy trạng thái chấm công hôm nay
    async getTodayAttendance() {
        const response = await fetch(`${API_URL}/api/attendance/today`, {
            method: 'GET',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.message || 'Không thể lấy thông tin chấm công')
        }

        return await response.json()
    }
}
