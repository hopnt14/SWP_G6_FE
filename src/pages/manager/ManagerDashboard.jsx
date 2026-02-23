import Sidebar from '../../components/Sidebar'
import AttendanceCard from '../../components/AttendanceCard'
import '../../styles/Dashboard.css'
import './ManagerDashboard.css'

function ManagerDashboard() {
    const menuItems = [
        { path: '/manager/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/manager/team', label: 'Quản lý nhóm', materialIcon: 'groups' },
        { path: '/manager/tasks', label: 'Công việc', materialIcon: 'assignment' },
        { path: '/manager/schedule', label: 'Lịch làm việc', materialIcon: 'calendar_today' },
        { path: '/manager/approvals', label: 'Phê duyệt', materialIcon: 'verified_user' },
        { path: '/manager/performance', label: 'Đánh giá hiệu suất', materialIcon: 'bar_chart' },
        { path: '/manager/reports', label: 'Báo cáo', materialIcon: 'description' },
        { path: '/manager/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    const today = new Date().toLocaleDateString('vi-VN', {
        weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    })

    return (
        <div className="dashboard-layout">
            <Sidebar role="Manager" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <h1>Tổng quan</h1>
                        <p>Chào mừng đến trang quản lý phòng ban</p>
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

export default ManagerDashboard
