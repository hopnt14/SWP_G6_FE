// Sử dụng proxy nên không cần full URL
const API_URL = 'https://localhost:5001'

export const authService = {
    async login(email, password) {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
            const errorText = await response.text()
            let errorMessage = 'Đăng nhập thất bại'
            try {
                const errorJson = JSON.parse(errorText)
                errorMessage = errorJson.message || errorMessage
            } catch {
                errorMessage = errorText || errorMessage
            }
            throw new Error(errorMessage)
        }

        const data = await response.json()
        // Lưu token và user info vào localStorage
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify({
            userId: data.userId,
            fullName: data.fullName,
            email: data.email,
            role: data.role,
        }))

        return data
    },

    logout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
    },

    getToken() {
        return localStorage.getItem('token')
    },

    getUser() {
        const user = localStorage.getItem('user')
        return user ? JSON.parse(user) : null
    },

    isAuthenticated() {
        return !!this.getToken()
    },

    // Lấy đường dẫn dashboard theo role
    getDashboardPath() {
        const user = this.getUser()
        if (!user) return '/login'

        switch (user.role) {
            case 'HR':
                return '/hr/dashboard'
            case 'Manager':
            case 'DepartmentManager':
                return '/manager/dashboard'
            case 'Employee':
                return '/employee/dashboard'
            case 'Accountant':
                return '/accountant/dashboard'
            default:
                return '/login'
        }
    },
}
