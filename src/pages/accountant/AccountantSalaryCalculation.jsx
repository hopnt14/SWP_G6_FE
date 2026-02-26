import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Toast from '../../components/Toast';
import { getSalaryInputs, calculateSalary, calculateAllSalaries } from '../../services/accountantService';
import { payrollService } from '../../services/payrollService';
import './AccountantSalaryCalculation.css';

const AccountantSalaryCalculation = () => {
  const [periodId, setPeriodId] = useState(null);
  const [periods, setPeriods] = useState([]);
  const [periodName, setPeriodName] = useState('');
  const [employees, setEmployees] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const menuItems = [
    { icon: 'dashboard', label: 'Tổng quan', path: '/accountant/dashboard' },
    { icon: 'calculate', label: 'Tính lương', path: '/accountant/salary-calculation', active: true },
    { icon: 'receipt_long', label: 'Bảng lương', path: '/accountant/payroll' },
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
      const data = await getSalaryInputs(periodId, departmentFilter || null);
      setEmployees(data);
    } catch (error) {
      console.error('Error loading salary inputs:', error);
      showToast('Không thể tải dữ liệu nhân viên', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCalculateSalary = async (userId) => {
    try {
      await calculateSalary(userId, periodId);
      showToast('Đã tính lương thành công', 'success');
      loadData(); // Reload to update status
    } catch (error) {
      console.error('Error calculating salary:', error);
      showToast('Không thể tính lương: ' + error.message, 'error');
    }
  };

  const handleCalculateAll = async () => {
    if (!window.confirm('Bạn có chắc chắn muốn tính lương tất cả?')) return;
    
    try {
      setLoading(true);
      await calculateAllSalaries(periodId);
      showToast('Đã tính lương cho tất cả nhân viên', 'success');
      loadData();
    } catch (error) {
      console.error('Error calculating all salaries:', error);
      showToast('Không thể tính lương: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  const summary = {
    calculated: employees.filter(e => e.isCalculated).length,
    total: employees.length,
    totalPayroll: employees.reduce((sum, e) => {
      // Estimate based on base salary - actual will be calculated
      return sum + e.baseSalary * (e.workingDays / e.totalDays);
    }, 0)
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="Accountant" menuItems={menuItems} />
      <main className="dashboard-main">
        <div className="salary-calculation-page">
          <div className="page-header">
            <div>
              <h1>Tính lương</h1>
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
              <button className="btn-refresh" onClick={loadData}>
                <span className="material-icons-round">refresh</span>
                Làm mới
              </button>
              <button className="btn-save" onClick={handleCalculateAll}>
                <span className="material-icons-round">calculate</span>
                Tính tất cả
              </button>
            </div>
          </div>

          <div className="summary-cards">
            <div className="summary-card">
              <div className="summary-content">
                <p className="summary-label">Đã tính lương</p>
                <h2 className="summary-value">{summary.calculated}/{summary.total}</h2>
              </div>
              <div className="summary-icon green">
                <span className="material-icons-round">calculate</span>
              </div>
            </div>

            <div className="summary-card">
              <div className="summary-content">
                <p className="summary-label">Tổng quỹ lương</p>
                <h2 className="summary-value">{(summary.totalPayroll / 1_000_000).toFixed(1)}M</h2>
              </div>
              <div className="summary-icon blue">
                <span className="material-icons-round">groups</span>
              </div>
            </div>

            <div className="summary-card filter-card">
              <div className="filter-content">
                <label htmlFor="departmentFilter">Lọc theo phòng ban</label>
                <select
                  id="departmentFilter"
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Tất cả phòng ban</option>
                  <option value="Kỹ thuật">Kỹ thuật</option>
                  <option value="Kinh doanh">Kinh doanh</option>
                  <option value="Hành chính">Hành chính</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="loading">Đang tải...</div>
          ) : (
            <div className="employees-list">
              {employees.map((emp) => (
                <div key={emp.userId} className="employee-card">
                  <div className="employee-header">
                    <div className="employee-info">
                      <h3>{emp.fullName}</h3>
                      <p>{emp.position} - {emp.departmentName}</p>
                    </div>
                    <div className="employee-actions">
                      {emp.isCalculated ? (
                        <button className="btn-status calculated">
                          <span className="material-icons-round">done</span>
                          Đã tính
                        </button>
                      ) : (
                        <>
                          <button className="btn-status pending">Chờ tính</button>
                          <button 
                            className="btn-calculate"
                            onClick={() => handleCalculateSalary(emp.userId)}
                          >
                            <span className="material-icons-round">calculate</span>
                            Tính lương
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="input-data">
                    <h4>Dữ liệu đầu vào</h4>
                    <div className="input-grid">
                      <div className="input-item">
                        <span className="input-label">Lương cơ bản</span>
                        <span className="input-value">
                          {emp.baseSalary.toLocaleString('vi-VN')}đ
                        </span>
                      </div>
                      <div className="input-item">
                        <span className="input-label">Công</span>
                        <span className="input-value">
                          {emp.workingDays}/{emp.totalDays}
                        </span>
        {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
                      </div>
                      <div className="input-item">
                        <span className="input-label">OT (giờ x hệ số)</span>
                        <span className="input-value">
                          {emp.overtimeHours}h x {emp.overtimeMultiplier}
                        </span>
                      </div>
                      <div className="input-item">
                        <span className="input-label">KPI Score</span>
                        <span className="input-value kpi">
                          {emp.kpiScore}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AccountantSalaryCalculation;
