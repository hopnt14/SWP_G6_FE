import Sidebar from '../../components/Sidebar'
import AttendanceCard from '../../components/AttendanceCard'
import '../../styles/Dashboard.css'
import './HRDashboard.css'

function HRDashboard() {
    const menuItems = [
        { path: '/hr/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/hr/employees', label: 'Quản lý nhân viên', materialIcon: 'groups' },
        { path: '/hr/departments', label: 'Phòng ban', materialIcon: 'corporate_fare' },
        { path: '/hr/recruitment', label: 'Tuyển dụng', materialIcon: 'work' },
        { path: '/hr/leaves', label: 'Đơn nghỉ phép', materialIcon: 'event_note' },
        { path: '/hr/payroll', label: 'Bảng lương', materialIcon: 'payments' },
        { path: '/hr/reports', label: 'Báo cáo', materialIcon: 'description' },
        { path: '/hr/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    const today = new Date().toLocaleDateString('vi-VN', {
        weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    })

    return (
        <div className="dashboard-layout">
            <Sidebar role="HR" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <h1>Tổng quan</h1>
                        <p>Chào mừng đến trang quản lý HR</p>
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

export default HRDashboard
