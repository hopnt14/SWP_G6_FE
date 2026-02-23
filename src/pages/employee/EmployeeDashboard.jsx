import Sidebar from '../../components/Sidebar'
import AttendanceCard from '../../components/AttendanceCard'
import '../../styles/Dashboard.css'
import './EmployeeDashboard.css'

function EmployeeDashboard() {
    const menuItems = [
        { path: '/employee/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/employee/profile', label: 'Hồ sơ cá nhân', materialIcon: 'account_circle' },
        { path: '/employee/tasks', label: 'Công việc', materialIcon: 'assignment' },
        { path: '/employee/attendance', label: 'Chấm công', materialIcon: 'fingerprint' },
        { path: '/employee/leaves', label: 'Nghỉ phép', materialIcon: 'event_note' },
        { path: '/employee/salary', label: 'Bảng lương', materialIcon: 'payments' },
        { path: '/employee/notifications', label: 'Thông báo', materialIcon: 'notifications' },
        { path: '/employee/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    const today = new Date().toLocaleDateString('vi-VN', {
        weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    })

    return (
        <div className="dashboard-layout">
            <Sidebar role="Employee" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <h1>Tổng quan</h1>
                        <p>Chào mừng đến trang cá nhân của bạn</p>
                    </div>
                    <div className="dashboard-date-chip">
                        <span className="material-icons-round">event</span>
                        <span>{today}</span>
                    </div>
                </header>

                <AttendanceCard />

                <div className="info-cards">
                    <div className="info-card">
                        <div className="info-card-icon blue">
                            <span className="material-icons-round">schedule</span>
                        </div>
                        <div>
                            <p className="info-card-label">Giờ làm việc</p>
                            <p className="info-card-value">08:00 - 17:30</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <div className="info-card-icon purple">
                            <span className="material-icons-round">history</span>
                        </div>
                        <div>
                            <p className="info-card-label">Tổng giờ tháng</p>
                            <p className="info-card-value">156.5 giờ</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <div className="info-card-icon green">
                            <span className="material-icons-round">task_alt</span>
                        </div>
                        <div>
                            <p className="info-card-label">Ngày công</p>
                            <p className="info-card-value">18 / 22</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default EmployeeDashboard
