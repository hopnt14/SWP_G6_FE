import Sidebar from '../../components/Sidebar'
import AttendanceCard from '../../components/AttendanceCard'
import '../../styles/Dashboard.css'
import './AccountantDashboard.css'

function AccountantDashboard() {
    const menuItems = [
        { path: '/accountant/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/accountant/payroll', label: 'Quản lý lương', materialIcon: 'payments' },
        { path: '/accountant/invoices', label: 'Hóa đơn & Thuế', materialIcon: 'receipt_long' },
        { path: '/accountant/expenses', label: 'Chi phí doanh nghiệp', materialIcon: 'account_balance_wallet' },
        { path: '/accountant/financials', label: 'Báo cáo tài chính', materialIcon: 'analytics' },
        { path: '/accountant/budget', label: 'Ngân sách', materialIcon: 'savings' },
        { path: '/accountant/audit', label: 'Kiểm toán', materialIcon: 'fact_check' },
        { path: '/accountant/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    const today = new Date().toLocaleDateString('vi-VN', {
        weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'
    })

    return (
        <div className="dashboard-layout">
            <Sidebar role="Accountant" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <h1>Bảng điều khiển Kế toán</h1>
                        <p>Chào mừng bạn quay lại, đây là tóm tắt tài chính hôm nay</p>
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
                            <span className="material-icons-round">account_balance</span>
                        </div>
                        <div>
                            <p className="info-card-label">Quỹ tiền mặt</p>
                            <p className="info-card-value">2,540,000,000đ</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <div className="info-card-icon purple">
                            <span className="material-icons-round">pending_actions</span>
                        </div>
                        <div>
                            <p className="info-card-label">Hóa đơn chờ duyệt</p>
                            <p className="info-card-value">12 hóa đơn</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <div className="info-card-icon green">
                            <span className="material-icons-round">trending_up</span>
                        </div>
                        <div>
                            <p className="info-card-label">Doanh thu tháng</p>
                            <p className="info-card-value">+15.2%</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default AccountantDashboard
