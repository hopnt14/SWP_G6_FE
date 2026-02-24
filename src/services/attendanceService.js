// Attendance Service - Gọi API Backend
const API_URL = 'https://localhost:5001'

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
            let errorMessage = 'Chấm công thất bại'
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

    // Lấy trạng thái chấm công hôm nay
    async getTodayAttendance() {
        const response = await fetch(`${API_URL}/api/attendance/today`, {
            method: 'GET',
            headers: this.getAuthHeader()
        })

        if (!response.ok) {
            let errorMessage = 'Không thể lấy thông tin chấm công'
            try {
                const error = await response.json()
                errorMessage = error.message || errorMessage
            } catch (e) {
                errorMessage = `${errorMessage} (HTTP ${response.status})`
            }
            throw new Error(errorMessage)
        }

        return await response.json()
    }
}
