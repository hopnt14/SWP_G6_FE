import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Toast from '../../components/Toast';
import { getPayrollSummary, exportPayroll } from '../../services/accountantService';
import { payrollService } from '../../services/payrollService';
import './AccountantPayroll.css';

const AccountantPayroll = () => {
  const [periodId, setPeriodId] = useState(null);
  const [periods, setPeriods] = useState([]);
  const [periodName, setPeriodName] = useState('');
  const [summary, setSummary] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const menuItems = [
    { icon: 'dashboard', label: 'Tổng quan', path: '/accountant/dashboard' },
    { icon: 'calculate', label: 'Tính lương', path: '/accountant/salary-calculation' },
    { icon: 'receipt_long', label: 'Bảng lương', path: '/accountant/payroll', active: true },
    { icon: 'payments', label: 'Xác nhận chi trả', path: '/accountant/payment-confirmation' }
  ];

  useEffect(() => {
    loadPeriods();
  }, []);

  useEffect(() => {
    if (periodId) {
      loadData();
    }
  }, [periodId, departmentFilter]);

  const loadPeriods = async () => {
    try {
      const data = await payrollService.getPayrollPeriods();
      setPeriods(data);
      if (data.length > 0) {
        setPeriodId(data[0].periodId);
        setPeriodName(data[0].periodName);
      }
    } catch (error) {
      console.error('Error loading periods:', error);
      showToast('Không thể tải danh sách kỳ lương', 'error');
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getPayrollSummary(periodId, departmentFilter || null);
      setSummary(data);
    } catch (error) {
      console.error('Error loading payroll summary:', error);
      showToast('Không thể tải bảng lương', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    try {
      const blob = await exportPayroll(periodId, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BangLuong_${periodName}.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      showToast(`Đã xuất file ${format.toUpperCase()} thành công`, 'success');
    } catch (error) {
      console.error('Error exporting payroll:', error);
      showToast('Không thể xuất file: ' + error.message, 'error');
    }
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  const filteredPayrolls = summary?.payrolls.filter(p => {
    const matchesSearch = p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.userId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  }) || [];

  if (loading || !summary) {
    return (
      <div className="dashboard-layout">
        <Sidebar role="Accountant" menuItems={menuItems} />
        <main className="dashboard-main">
          <div className="loading">Đang tải...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar role="Accountant" menuItems={menuItems} />
      <main className="dashboard-main">
        <div className="payroll-page">
          <div className="page-header">
            <div>
              <h1>Bảng lương</h1>
              <div className="period-selector">
                <label>Kỳ lương:</label>
                <select 
                  value={periodId || ''} 
                  onChange={(e) => {
                    setPeriodId(parseInt(e.target.value));
                    const selected = periods.find(p => p.periodId === parseInt(e.target.value));
                    setPeriodName(selected?.periodName || '');
                  }}
                  className="period-select"
                >
                  {periods.map(period => (
                    <option key={period.periodId} value={period.periodId}>
                      {period.periodName} ({period.startDate} - {period.endDate})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="header-actions">
              <button className="btn-export excel" onClick={() => handleExport('excel')}>
                <span className="material-icons-round">download</span>
                Xuất Excel
              </button>
              <button className="btn-export pdf" onClick={() => handleExport('pdf')}>
                <span className="material-icons-round">picture_as_pdf</span>
                Xuất PDF
              </button>
            </div>
          </div>

          <div className="summary-cards">
            <div className="summary-card blue">
              <div className="summary-content">
                <p className="summary-label">Tổng thu nhập</p>
                <h2 className="summary-value">
                  {(summary.totalIncome / 1_000_000).toFixed(1)}M
                </h2>
                <p className="summary-subtitle">{summary.totalEmployees} nhân viên</p>
              </div>
            </div>

            <div className="summary-card red">
              <div className="summary-content">
                <p className="summary-label">Tổng khấu trừ</p>
                <h2 className="summary-value">
                  {(summary.totalDeduction / 1_000_000).toFixed(1)}M
                </h2>
                <p className="summary-subtitle">BHXH, BHYT, Thuế</p>
              </div>
            </div>

            <div className="summary-card green">
              <div className="summary-content">
                <p className="summary-label">Tổng thực chi</p>
                <h2 className="summary-value">
                  {(summary.totalNetSalary / 1_000_000).toFixed(1)}M
                </h2>
                <p className="summary-subtitle">Tiền về tài khoản</p>
              </div>
            </div>
          </div>

          <div className="filters-section">
            <div className="search-box">
              <span className="material-icons-round">search</span>
              <input
                type="text"
                placeholder="Mã NV hoặc tên nhân viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label>Phòng ban</label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
              >
                <option value="">Tất cả phòng ban</option>
                <option value="Kỹ thuật">Kỹ thuật</option>
                <option value="Kinh doanh">Kinh doanh</option>
                <option value="Hành chính">Hành chính</option>
              </select>
            </div>
          </div>

          <div className="payroll-table-container">
            <h3>
              <span className="material-icons-round">receipt_long</span>
              Chi tiết bảng lương ({filteredPayrolls.length} nhân viên)
            </h3>
            
            <div className="table-wrapper">
              <table className="payroll-table">
                <thead>
                  <tr>
                    <th>MÃ NV</th>
                    <th>HỌ TÊN</th>
                    <th>PHÒNG BAN</th>
                    <th>LƯƠNG CB</th>
                    <th>THƯỞNG</th>
                    <th>PHỤ CẤP</th>
                    <th>THU NHẬP</th>
                    <th>KHẤU TRỪ</th>
                    <th>THỰC NHẬN</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayrolls.map((payroll) => (
                    <tr key={payroll.payrollId}>
                      <td>{payroll.userId}</td>
                      <td>
                        <div className="employee-cell">
                          <strong>{payroll.fullName}</strong>
                          <span className="position">{payroll.role}</span>
                        </div>
                      </td>
                      <td>{payroll.departmentName}</td>
                      <td className="amount">{payroll.baseSalary.toLocaleString('vi-VN')}đ</td>
                      <td className="amount bonus">{payroll.kpiBonus.toLocaleString('vi-VN')}đ</td>
                      <td className="amount">{payroll.allowance.toLocaleString('vi-VN')}đ</td>
                      <td className="amount total">{payroll.totalIncome.toLocaleString('vi-VN')}đ</td>
                      <td className="amount deduction">{payroll.totalDeduction.toLocaleString('vi-VN')}đ</td>
                      <td className="amount net">{payroll.netSalary.toLocaleString('vi-VN')}đ</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      </main>
    </div>
  );
};

export default AccountantPayroll;
