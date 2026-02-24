import { useState, useEffect } from 'react'
import Sidebar from '../../components/Sidebar'
import { payrollService } from '../../services/payrollService'
import { authService } from '../../services/authService'
import '../../styles/Dashboard.css'
import './EmployeeSalary.css'

function EmployeeSalary() {
    const [currentPayroll, setCurrentPayroll] = useState(null)
    const [payrollHistory, setPayrollHistory] = useState([])
    const [periods, setPeriods] = useState([])
    const [selectedPeriod, setSelectedPeriod] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [user, setUser] = useState(null)
    const [activeTab, setActiveTab] = useState('overview') // overview, payroll, benefits

    const menuItems = [
        { path: '/employee/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/employee/profile', label: 'Hồ sơ cá nhân', materialIcon: 'account_circle' },
        { path: '/employee/tasks', label: 'Công việc', materialIcon: 'assignment' },
        { path: '/employee/attendance', label: 'Chấm công', materialIcon: 'fingerprint' },
        { path: '/employee/leaves', label: 'Nghỉ phép', materialIcon: 'event_note' },
        { path: '/employee/salary', label: 'Phiếu lương', materialIcon: 'payments' },
        { path: '/employee/notifications', label: 'Thông báo', materialIcon: 'notifications' },
        { path: '/employee/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    useEffect(() => {
        const userData = authService.getUser()
        setUser(userData)
        loadPayrollData()
    }, [])

    const loadPayrollData = async () => {
        try {
            // Load periods
            const periodsData = await payrollService.getPayrollPeriods()
            setPeriods(periodsData)
            
            // Load latest payroll for overview
            if (periodsData.length > 0) {
                setSelectedPeriod(periodsData[0].periodId)
                const latestPayroll = await payrollService.getPayrollDetail(periodsData[0].periodId)
                setCurrentPayroll(latestPayroll)
                
                // Load payroll history from all periods
                const historyPromises = periodsData.map(async (period) => {
                    try {
                        const payroll = await payrollService.getPayrollDetail(period.periodId)
                        return {
                            periodId: period.periodId,
                            periodName: period.periodName,
                            netSalary: payroll.netSalary,
                            startDate: period.startDate,
                            endDate: period.endDate
                        }
                    } catch (err) {
                        return null
                    }
                })
                const history = await Promise.all(historyPromises)
                setPayrollHistory(history.filter(h => h !== null))
            }
            
            setLoading(false)
        } catch (err) {
            console.error('Lỗi khi tải dữ liệu lương:', err)
            setError(err.message)
            setLoading(false)
        }
    }

    const loadPayrollDetail = async (periodId) => {
        try {
            setLoading(true)
            const data = await payrollService.getPayrollDetail(periodId)
            setCurrentPayroll(data)
            setError(null)
            setLoading(false)
        } catch (err) {
            setError(err.message)
            setLoading(false)
        }
    }

    const handlePeriodChange = (e) => {
        const periodId = parseInt(e.target.value)
        setSelectedPeriod(periodId)
        loadPayrollDetail(periodId)
    }

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount) + 'đ'
    }

    const formatPeriodName = (periodName) => {
        if (periodName && periodName.includes('-')) {
            const [year, month] = periodName.split('-')
            return `Tháng ${month}/${year}`
        }
        return periodName
    }

    if (loading) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="Employee" menuItems={menuItems} />
                <main className="dashboard-main">
                    <div className="salary-loading">
                        <span className="material-icons-round rotating">sync</span>
                        <p>Đang tải dữ liệu...</p>
                    </div>
                </main>
            </div>
        )
    }

    if (error) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="Employee" menuItems={menuItems} />
                <main className="dashboard-main">
                    <div className="salary-error">
                        <span className="material-icons-round">error_outline</span>
                        <p>{error}</p>
                    </div>
                </main>
            </div>
        )
    }

    if (!currentPayroll) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="Employee" menuItems={menuItems} />
                <main className="dashboard-main">
                    <div className="salary-empty">
                        <span className="material-icons-round">receipt_long</span>
                        <p>Chưa có phiếu lương nào</p>
                    </div>
                </main>
            </div>
        )
    }

    return (
        <div className="dashboard-layout">
            <Sidebar role="Employee" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="salary-page-header">
                    <h1>Phiếu lương</h1>
                </header>

                {/* Tab Navigation */}
                <div className="salary-tabs">
                    <button 
                        className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        <span className="material-icons-round">grid_view</span>
                        Tổng quan
                    </button>
                    <button 
                        className={`tab-button ${activeTab === 'payroll' ? 'active' : ''}`}
                        onClick={() => setActiveTab('payroll')}
                    >
                        <span className="material-icons-round">description</span>
                        Phiếu lương
                    </button>
                    <button 
                        className={`tab-button ${activeTab === 'benefits' ? 'active' : ''}`}
                        onClick={() => setActiveTab('benefits')}
                    >
                        <span className="material-icons-round">card_giftcard</span>
                        Phúc lợi
                    </button>
                </div>

                {/* Tab Content - Overview */}
                {activeTab === 'overview' && (
                    <div className="tab-content">
                        {/* Overview Statistics Cards */}
                        <div className="salary-overview-grid">
                            <div className="overview-card">
                                <div className="overview-card-content">
                                    <div className="overview-info">
                                        <div className="overview-label">Lương tháng này</div>
                                        <div className="overview-value">{formatCurrency(currentPayroll.baseSalary)}</div>
                                    </div>
                                    <div className="overview-icon green">
                                        <span className="material-icons-round">description</span>
                                    </div>
                                </div>
                            </div>

                            <div className="overview-card">
                                <div className="overview-card-content">
                                    <div className="overview-info">
                                        <div className="overview-label">Thưởng KPI</div>
                                        <div className="overview-value">{formatCurrency(currentPayroll.kpiBonus)}</div>
                                    </div>
                                    <div className="overview-icon blue">
                                        <span className="material-icons-round">card_giftcard</span>
                                    </div>
                                </div>
                            </div>

                            <div className="overview-card">
                                <div className="overview-card-content">
                                    <div className="overview-info">
                                        <div className="overview-label">Phụ cấp</div>
                                        <div className="overview-value">{formatCurrency(currentPayroll.allowance)}</div>
                                    </div>
                                    <div className="overview-icon purple">
                                        <span className="material-icons-round">download</span>
                                    </div>
                                </div>
                            </div>

                            <div className="overview-card">
                                <div className="overview-card-content">
                                    <div className="overview-info">
                                        <div className="overview-label">Thực nhận</div>
                                        <div className="overview-value highlight">{formatCurrency(currentPayroll.netSalary)}</div>
                                    </div>
                                    <div className="overview-icon yellow">
                                        <span className="material-icons-round">attach_money</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content Grid */}
                        <div className="salary-content-grid">
                            {/* Personal Information */}
                            <div className="info-section">
                                <h2 className="section-title">Thông tin cá nhân</h2>
                                <div className="info-card">
                                    <div className="info-row">
                                        <span className="info-label">Họ tên:</span>
                                        <span className="info-value">{currentPayroll.fullName}</span>
                                    </div>
                                    <div className="info-row">
                                        <span className="info-label">Phòng ban:</span>
                                        <span className="info-value">{currentPayroll.departmentName}</span>
                                    </div>
                                    <div className="info-row">
                                        <span className="info-label">Chức vụ:</span>
                                        <span className="info-value">{currentPayroll.role}</span>
                                    </div>
                                    <div className="info-row">
                                        <span className="info-label">Email:</span>
                                        <span className="info-value">{user?.email || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Salary History */}
                            <div className="history-section">
                                <h2 className="section-title">Lịch sử lương</h2>
                                <div className="history-list">
                                    {payrollHistory.map((history) => (
                                        <div key={history.periodId} className="history-item">
                                            <span className="history-period">{formatPeriodName(history.periodName)}</span>
                                            <span className="history-amount">{formatCurrency(history.netSalary)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Content - Payroll */}
                {activeTab === 'payroll' && (
                    <div className="tab-content">
                        {/* Period Selector */}
                        {periods.length > 0 && (
                            <div className="period-selector">
                                <label>
                                    <span className="material-icons-round">calendar_month</span>
                                    Chọn kỳ lương
                                </label>
                                <select value={selectedPeriod || ''} onChange={handlePeriodChange}>
                                    {periods.map(period => (
                                        <option key={period.periodId} value={period.periodId}>
                                            {formatPeriodName(period.periodName)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Payslip Card */}
                        <div className="payslip-card">
                            <div className="payslip-header">
                                <div className="payslip-title">
                                    <span className="material-icons-round">receipt_long</span>
                                    <div>
                                        <h2>Phiếu lương {formatPeriodName(currentPayroll.periodName)}</h2>
                                        <p>{currentPayroll.fullName} - {currentPayroll.departmentName}</p>
                                    </div>
                                </div>
                                <button className="btn-download">
                                    <span className="material-icons-round">download</span>
                                    Tải PDF
                                </button>
                            </div>

                            {/* Employee Info */}
                            <div className="payslip-info-section">
                                <div className="payslip-info-item">
                                    <span className="label">Chức vụ</span>
                                    <span className="value">{currentPayroll.role}</span>
                                </div>
                                <div className="payslip-info-item">
                                    <span className="label">Số ngày công</span>
                                    <span className="value">{currentPayroll.workingDays}/{currentPayroll.totalDays} ngày</span>
                                </div>
                                <div className="payslip-info-item">
                                    <span className="label">Kỳ lương</span>
                                    <span className="value">{formatPeriodName(currentPayroll.periodName)}</span>
                                </div>
                            </div>

                            {/* Income and Deduction */}
                            <div className="payslip-details">
                                {/* Income Section */}
                                <div className="detail-section">
                                    <h3>Thu nhập</h3>
                                    <div className="detail-items">
                                        <div className="detail-item">
                                            <span>Lương cơ bản</span>
                                            <span className="amount">{formatCurrency(currentPayroll.baseSalary)}</span>
                                        </div>
                                        {currentPayroll.kpiBonus > 0 && (
                                            <div className="detail-item">
                                                <span>Thưởng KPI</span>
                                                <span className="amount positive">+{formatCurrency(currentPayroll.kpiBonus)}</span>
                                            </div>
                                        )}
                                        {currentPayroll.allowance > 0 && (
                                            <div className="detail-item">
                                                <span>Phụ cấp</span>
                                                <span className="amount positive">+{formatCurrency(currentPayroll.allowance)}</span>
                                            </div>
                                        )}
                                        {currentPayroll.overtimeAmount > 0 && (
                                            <div className="detail-item">
                                                <span>Lương OT</span>
                                                <span className="amount positive">+{formatCurrency(currentPayroll.overtimeAmount)}</span>
                                            </div>
                                        )}
                                        <div className="detail-item total">
                                            <span>Tổng thu nhập</span>
                                            <span className="amount">{formatCurrency(currentPayroll.totalIncome)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Deduction Section */}
                                <div className="detail-section">
                                    <h3>Khấu trừ</h3>
                                    <div className="detail-items">
                                        <div className="detail-item">
                                            <span>Bảo hiểm xã hội (9%)</span>
                                            <span className="amount negative">-{formatCurrency(currentPayroll.socialInsurance)}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span>Bảo hiểm y tế (1.5%)</span>
                                            <span className="amount negative">-{formatCurrency(currentPayroll.healthInsurance)}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span>Thuế TNCN</span>
                                            <span className="amount negative">-{formatCurrency(currentPayroll.personalIncomeTax)}</span>
                                        </div>
                                        <div className="detail-item total">
                                            <span>Tổng khấu trừ</span>
                                            <span className="amount negative">-{formatCurrency(currentPayroll.totalDeduction)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Net Salary */}
                            <div className="payslip-footer">
                                <span className="footer-label">Thực nhận</span>
                                <span className="footer-amount">{formatCurrency(currentPayroll.netSalary)}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Content - Benefits */}
                {activeTab === 'benefits' && (
                    <div className="tab-content">
                        <div className="benefits-overview">
                            <div className="benefits-stats">
                                <div className="benefit-stat-card">
                                    <div className="stat-icon blue">
                                        <span className="material-icons-round">shield</span>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-label">Bảo hiểm</span>
                                        <span className="stat-value">3</span>
                                        <span className="stat-desc">Gói đang áp dụng</span>
                                    </div>
                                </div>
                                <div className="benefit-stat-card">
                                    <div className="stat-icon green">
                                        <span className="material-icons-round">card_giftcard</span>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-label">Phụ cấp</span>
                                        <span className="stat-value">2</span>
                                        <span className="stat-desc">Loại phụ cấp</span>
                                    </div>
                                </div>
                                <div className="benefit-stat-card">
                                    <div className="stat-icon purple">
                                        <span className="material-icons-round">payments</span>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-label">Phụ cấp/tháng</span>
                                        <span className="stat-value">{formatCurrency(currentPayroll.allowance)}</span>
                                        <span className="stat-desc">Tổng phụ cấp</span>
                                    </div>
                                </div>
                                <div className="benefit-stat-card">
                                    <div className="stat-icon orange">
                                        <span className="material-icons-round">favorite</span>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-label">Tổng phúc lợi</span>
                                        <span className="stat-value">8</span>
                                        <span className="stat-desc">Đang áp dụng</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h2 className="section-title">Chi tiết phúc lợi</h2>

                        <div className="benefits-grid">
                            {/* Bảo hiểm xã hội */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon blue">
                                        <span className="material-icons-round">shield</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Bảo hiểm xã hội</h3>
                                        <p>Đóng đầy đủ theo quy định 9% lương cơ bản</p>
                                        <div className="benefit-amount">{formatCurrency(currentPayroll.socialInsurance)}/tháng</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Bảo hiểm y tế */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon blue">
                                        <span className="material-icons-round">favorite</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Bảo hiểm y tế</h3>
                                        <p>Đóng đầy đủ theo quy định 1.5% lương cơ bản</p>
                                        <div className="benefit-amount">{formatCurrency(currentPayroll.healthInsurance)}/tháng</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Bảo hiểm tai nạn */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon blue">
                                        <span className="material-icons-round">health_and_safety</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Bảo hiểm tai nạn</h3>
                                        <p>Gói bảo hiểm tai nạn 24/7</p>
                                        <div className="benefit-amount">200.000đ/năm</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Phụ cấp ăn trưa */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon green">
                                        <span className="material-icons-round">restaurant</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Phụ cấp ăn trưa</h3>
                                        <p>Hỗ trợ chi phí ăn trưa</p>
                                        <div className="benefit-amount">1.000.000đ/tháng</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Phụ cấp xăng xe */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon green">
                                        <span className="material-icons-round">local_gas_station</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Phụ cấp xăng xe</h3>
                                        <p>Hỗ trợ di chuyển</p>
                                        <div className="benefit-amount">500.000đ/tháng</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Thưởng KPI */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon purple">
                                        <span className="material-icons-round">trending_up</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Thưởng KPI</h3>
                                        <p>Thưởng theo hiệu suất công việc hàng tháng</p>
                                        <div className="benefit-amount">Lên đến 20% lương</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Đào tạo & Phát triển */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon orange">
                                        <span className="material-icons-round">school</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Đào tạo & Phát triển</h3>
                                        <p>Ngân sách đào tạo hàng năm</p>
                                        <div className="benefit-amount">10.000.000đ/năm</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>

                            {/* Thưởng lễ, tết */}
                            <div className="benefit-card">
                                <div className="benefit-card-header">
                                    <div className="benefit-icon purple">
                                        <span className="material-icons-round">celebration</span>
                                    </div>
                                    <div className="benefit-info">
                                        <h3>Thưởng lễ, tết</h3>
                                        <p>Thưởng các dịp lễ tết trong năm</p>
                                        <div className="benefit-amount">Theo quy định</div>
                                    </div>
                                    <span className="benefit-badge active">Đang áp dụng</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default EmployeeSalary
