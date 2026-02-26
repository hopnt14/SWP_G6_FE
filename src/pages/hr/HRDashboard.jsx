import { useState, useEffect } from 'react'
import Sidebar from '../../components/Sidebar'
import HRAttendanceGate from '../../components/HRAttendanceGate'
import AttendanceCard from '../../components/AttendanceCard'
import { getDashboardSummary } from '../../services/hrService'
import '../../styles/Dashboard.css'
import './HRDashboard.css'

function HRDashboard() {
    const [dashboardData, setDashboardData] = useState(null)
    const [loading, setLoading] = useState(true)

    const menuItems = [
        { path: '/hr/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/hr/employees', label: 'Quản lý nhân viên', materialIcon: 'groups' },
        { path: '/hr/departments', label: 'Phòng ban', materialIcon: 'corporate_fare' },
        { path: '/hr/salary-policies', label: 'Cấu trúc lương', materialIcon: 'account_balance_wallet' },
        { path: '/hr/benefit-policies', label: 'Chính sách phúc lợi', materialIcon: 'card_giftcard' },
        { path: '/hr/employee-salary', label: 'Gán lương', materialIcon: 'person_add' },
        { path: '/hr/recruitment', label: 'Tuyển dụng', materialIcon: 'work' },
        { path: '/hr/leaves', label: 'Đơn nghỉ phép', materialIcon: 'event_note' },
        { path: '/hr/payroll', label: 'Bảng lương', materialIcon: 'payments' },
        { path: '/hr/reports', label: 'Báo cáo', materialIcon: 'description' },
        { path: '/hr/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    useEffect(() => {
        loadDashboardData()
    }, [])

    const loadDashboardData = async () => {
        try {
            setLoading(true)
            const data = await getDashboardSummary()
            setDashboardData(data)
        } catch (error) {
            console.error('Error loading dashboard data:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatCurrency = (amount) => {
        if (amount >= 1_000_000_000) {
            return `${(amount / 1_000_000_000).toFixed(1)} tỷ`
        } else if (amount >= 1_000_000) {
            return `${(amount / 1_000_000).toFixed(0)}M`
        }
        return amount.toLocaleString('vi-VN')
    }

    const getTimeAgo = (dateTime) => {
        const now = new Date()
        const activityDate = new Date(dateTime)
        const diffHours = Math.floor((now - activityDate) / (1000 * 60 * 60))
        
        if (diffHours < 1) return 'Vừa xong'
        if (diffHours < 24) return `${diffHours} giờ trước`
        const diffDays = Math.floor(diffHours / 24)
        return `${diffDays} ngày trước`
    }

    const getActivityColor = (activityType) => {
        switch(activityType) {
            case 'salary': return 'blue'
            case 'benefit': return 'green'
            case 'assignment': return 'purple'
            default: return 'blue'
        }
    }

    if (loading || !dashboardData) {
        return (
            <HRAttendanceGate>
                <div className="dashboard-layout">
                    <Sidebar role="HR" menuItems={menuItems} />
                    <main className="dashboard-main">
                        <div className="loading">Đang tải dữ liệu...</div>
                    </main>
                </div>
            </HRAttendanceGate>
        )
    }

    const summaryCards = [
        { 
            label: 'Tổng nhân viên', 
            value: dashboardData.totalEmployees.toString(), 
            icon: 'groups', 
            color: 'blue' 
        },
        { 
            label: 'Tổng quỹ lương/tháng', 
            value: formatCurrency(dashboardData.totalMonthlySalary), 
            icon: 'payments', 
            color: 'green' 
        },
        { 
            label: 'Chính sách phúc lợi', 
            value: dashboardData.totalBenefitPolicies.toString(), 
            icon: 'card_giftcard', 
            color: 'purple' 
        },
        { 
            label: 'Cấp bậc lương', 
            value: dashboardData.totalSalaryLevels.toString(), 
            icon: 'view_module', 
            color: 'orange' 
        },
    ]

    return (
        <HRAttendanceGate>
            <div className="dashboard-layout">
                <Sidebar role="HR" menuItems={menuItems} />

                <main className="dashboard-main">
                    <div className="hr-dashboard">
                        <div className="page-header">
                            <h1>Tổng quan HR</h1>
                        </div>
                        {/* Attendance Tracking */}
                        <div className="attendance-section">
                            <AttendanceCard />
                        </div>
                        {/* Summary Cards */}
                        <div className="summary-cards">
                            {summaryCards.map((card, index) => (
                                <div key={index} className="summary-card">
                                    <div className="summary-card-content">
                                        <p className="summary-label">{card.label}</p>
                                        <h2 className="summary-value">{card.value}</h2>
                                    </div>
                                    <div className={`summary-icon ${card.color}`}>
                                        <span className="material-icons-round">{card.icon}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="dashboard-grid">
                            {/* Department Salary Distribution */}
                            <div className="dashboard-card">
                                <h3 className="card-title">Phân bổ lương theo phòng ban</h3>
                                <div className="department-list">
                                    {dashboardData.departmentSalaries.map((dept, index) => (
                                        <div key={index} className="department-item">
                                            <div className="department-header">
                                                <span className="department-name">{dept.departmentName}</span>
                                                <div className="department-meta">
                                                    <span className="employee-count">{dept.employeeCount} người</span>
                                                    <span className="salary-amount">{formatCurrency(dept.totalSalary)}</span>
                                                </div>
                                            </div>
                                            <div className="progress-bar">
                                                <div 
                                                    className="progress-fill" 
                                                    style={{ width: `${dept.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Activities */}
                            <div className="dashboard-card">
                                <h3 className="card-title">Hoạt động gần đây</h3>
                                <div className="activities-list">
                                    {dashboardData.recentActivities.map((activity, index) => (
                                        <div key={index} className="activity-item">
                                            <div className={`activity-dot ${getActivityColor(activity.activityType)}`}></div>
                                            <div className="activity-content">
                                                <p className="activity-text">{activity.activityText}</p>
                                                <span className="activity-time">{getTimeAgo(activity.activityTime)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </HRAttendanceGate>
    )
}

export default HRDashboard
