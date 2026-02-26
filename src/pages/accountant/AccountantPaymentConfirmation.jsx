import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Toast from '../../components/Toast';
import { getPaymentSummary, confirmPayment, confirmAllPayments, exportBankFile } from '../../services/accountantService';
import { payrollService } from '../../services/payrollService';
import './AccountantPaymentConfirmation.css';

const AccountantPaymentConfirmation = () => {
  const [periodId, setPeriodId] = useState(null);
  const [periods, setPeriods] = useState([]);
  const [summary, setSummary] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const menuItems = [
    { icon: 'dashboard', label: 'Tổng quan', path: '/accountant/dashboard' },
    { icon: 'calculate', label: 'Tính lương', path: '/accountant/salary-calculation' },
    { icon: 'receipt_long', label: 'Bảng lương', path: '/accountant/payroll' },
    { icon: 'payments', label: 'Xác nhận chi trả', path: '/accountant/payment-confirmation', active: true }
  ];

  useEffect(() => {
    loadPeriods();
  }, []);

  useEffect(() => {
    if (periodId) {
      loadData();
    }
  }, [periodId, statusFilter]);

  const loadPeriods = async () => {
    try {
      const data = await payrollService.getPayrollPeriods();
      setPeriods(data);
      if (data.length > 0) {
        setPeriodId(data[0].periodId);
      }
    } catch (error) {
      console.error('Error loading periods:', error);
      showToast('Không thể tải danh sách kỳ lương', 'error');
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getPaymentSummary(periodId, statusFilter || null);
      setSummary(data);
    } catch (error) {
      console.error('Error loading payment summary:', error);
      showToast('Không thể tải danh sách chi trả', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async (payrollId) => {
    try {
      await confirmPayment(payrollId);
      showToast('Đã xác nhận chi trả thành công', 'success');
      loadData();
    } catch (error) {
      console.error('Error confirming payment:', error);
      showToast('Không thể xác nhận chi trả: ' + error.message, 'error');
    }
  };

  const handleConfirmAll = async () => {
    if (!window.confirm('Bạn có chắc chắn muốn xác nhận tất cả?')) return;
    
    try {
      setLoading(true);
      await confirmAllPayments(periodId);
      showToast('Đã xác nhận chi trả tất cả', 'success');
      loadData();
    } catch (error) {
      console.error('Error confirming all payments:', error);
      showToast('Không thể xác nhận: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportBankFile = async () => {
    try {
      const blob = await exportBankFile(periodId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ChiTraLuong_${periodId}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      showToast('Đã xuất file ngân hàng thành công', 'success');
    } catch (error) {
      console.error('Error exporting bank file:', error);
      showToast('Không thể xuất file: ' + error.message, 'error');
    }
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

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
        <div className="payment-page">
          <div className="page-header">
            <div>
              <h1>Xác nhận chi trả lương</h1>
              <div className="period-selector">
                <label>Kỳ lương:</label>
                <select 
                  value={periodId || ''} 
                  onChange={(e) => setPeriodId(parseInt(e.target.value))}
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
              <button className="btn-export-bank" onClick={handleExportBankFile}>
                <span className="material-icons-round">send</span>
                Xuất file ngân hàng
              </button>
              <button className="btn-confirm-all" onClick={handleConfirmAll}>
                <span className="material-icons-round">check_circle</span>
                Xác nhận tất cả
              </button>
            </div>
          </div>

          <div className="summary-cards">
            <div className="summary-card orange">
              <div className="summary-icon">
                <span className="material-icons-round">schedule</span>
              </div>
              <div className="summary-content">
                <p className="summary-label">Chờ chi trả</p>
                <h2 className="summary-value">{summary.pendingCount}</h2>
              </div>
            </div>

            <div className="summary-card green">
              <div className="summary-icon">
                <span className="material-icons-round">check_circle</span>
              </div>
              <div className="summary-content">
                <p className="summary-label">Đã chi trả</p>
                <h2 className="summary-value">{summary.paidCount}</h2>
              </div>
            </div>

            <div className="summary-card orange-amount">
              <div className="summary-content">
                <p className="summary-label">Số tiền chờ chi</p>
                <h2 className="summary-value">
                  {(summary.pendingAmount / 1_000_000).toFixed(1)}M
                </h2>
              </div>
            </div>

            <div className="summary-card green-amount">
              <div className="summary-content">
                <p className="summary-label">Đã chi trả</p>
                <h2 className="summary-value">
                  {(summary.paidAmount / 1_000_000).toFixed(1)}M
                </h2>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <label htmlFor="statusFilter">Lọc theo trạng thái</label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Tất cả</option>
              <option value="Chờ chi trả">Chờ chi trả</option>
              <option value="Đã chi trả">Đã chi trả</option>
            </select>
          </div>

          <div className="payments-table-container">
            <div className="table-wrapper">
              <table className="payments-table">
                <thead>
                  <tr>
                    <th>MÃ NV</th>
                    <th>NHÂN VIÊN</th>
                    <th>PHÒNG BAN</th>
                    <th>NGÂN HÀNG</th>
                    <th>SỐ TK</th>
                    <th>SỐ TIỀN</th>
                    <th>TRẠNG THÁI</th>
                    <th>THAO TÁC</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.payments.map((payment) => (
                    <tr key={payment.payrollId}>
                      <td>{payment.employeeCode}</td>
                      <td className="employee-name">{payment.fullName}</td>
                      <td>{payment.departmentName}</td>
                      <td>{payment.bankName}</td>
                      <td className="account-number">{payment.bankAccountNumber}</td>
                      <td className="amount">{payment.netSalary.toLocaleString('vi-VN')}đ</td>
                      <td>
                        {payment.paymentStatus === 'Đã chi trả' ? (
                          <span className="status-badge paid">
                            <span className="material-icons-round">check_circle</span>
                            Đã chi trả
                            <span className="paid-date">
                              {new Date(payment.paidAt).toLocaleDateString('vi-VN')}
                            </span>
                          </span>
                        ) : (
                          <span className="status-badge pending">
                            <span className="material-icons-round">schedule</span>
                            Chờ chi trả
                          </span>
                        )}
                      </td>
                      <td>
                        {payment.paymentStatus === 'Chờ chi trả' && (
                          <button
                            className="btn-confirm"
                            onClick={() => handleConfirmPayment(payment.payrollId)}
                          >
                            <span className="material-icons-round">check</span>
                            Xác nhận
                          </button>
                        )}
                      </td>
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

export default AccountantPaymentConfirmation;
