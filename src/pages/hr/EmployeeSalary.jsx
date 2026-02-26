import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import HRAttendanceGate from '../../components/HRAttendanceGate';
import '../../styles/Dashboard.css';
import './EmployeeSalary.css';
import {
  getAllEmployeesWithSalary,
  getSalaryAssignmentSummary,
  assignSalaryToEmployee,
  updateEmployeeSalary
} from '../../services/hrService';

const EmployeeSalary = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [summary, setSummary] = useState({
    assignedEmployees: 0,
    unassignedEmployees: 0,
    totalMonthlySalary: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Tất cả');
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({
    userId: '',
    baseSalary: '',
    salaryType: 'Monthly',
    contractType: 'Full-time',
    startDate: new Date().toISOString().split('T')[0],
    endDate: ''
  });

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
  ];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterEmployees();
  }, [searchTerm, filterStatus, employees]);

  const loadData = async () => {
    try {
      const [employeesData, summaryData] = await Promise.all([
        getAllEmployeesWithSalary(),
        getSalaryAssignmentSummary()
      ]);
      setEmployees(employeesData);
      setFilteredEmployees(employeesData);
      setSummary(summaryData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const filterEmployees = () => {
    let filtered = employees;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(emp =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (emp.phone && emp.phone.includes(searchTerm))
      );
    }

    // Filter by status
    if (filterStatus !== 'Tất cả') {
      filtered = filtered.filter(emp => emp.status === filterStatus);
    }

    setFilteredEmployees(filtered);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedEmployee && selectedEmployee.contractId) {
        await updateEmployeeSalary({
          contractId: selectedEmployee.contractId,
          baseSalary: parseFloat(formData.baseSalary),
          salaryType: formData.salaryType,
          contractType: formData.contractType
        });
      } else {
        await assignSalaryToEmployee({
          userId: formData.userId,
          baseSalary: parseFloat(formData.baseSalary),
          salaryType: formData.salaryType,
          contractType: formData.contractType,
          startDate: formData.startDate,
          endDate: formData.endDate || null
        });
      }
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving salary:', error);
      alert('Có lỗi xảy ra khi lưu thông tin lương');
    }
  };

  const handleAssignSalary = (employee) => {
    setSelectedEmployee(employee);
    setFormData({
      userId: employee.userId,
      baseSalary: employee.baseSalary || '',
      salaryType: employee.salaryType || 'Monthly',
      contractType: employee.contractType || 'Full-time',
      startDate: new Date().toISOString().split('T')[0],
      endDate: ''
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      userId: '',
      baseSalary: '',
      salaryType: 'Monthly',
      contractType: 'Full-time',
      startDate: new Date().toISOString().split('T')[0],
      endDate: ''
    });
    setSelectedEmployee(null);
  };

  const getLevelBadgeClass = (level) => {
    const classes = {
      'Junior': 'level-junior',
      'Middle': 'level-middle',
      'Senior': 'level-senior',
      'Lead': 'level-lead'
    };
    return classes[level] || 'level-default';
  };

  const formatCurrency = (amount) => {
    if (!amount) return '---';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  return (
    <HRAttendanceGate>
      <div className="dashboard-layout">
      <Sidebar role="HR" menuItems={menuItems} />
      <main className="dashboard-main">
        <div className="employee-salary-page">
          <div className="page-header">
            <h1>Gán lương nhân viên</h1>
          </div>

          <div className="summary-cards">
            <div className="summary-card" style={{ backgroundColor: '#E8F5E9' }}>
              <div className="card-content">
                <h3>Đã gán lương</h3>
                <p className="card-number">{summary.assignedEmployees} NV</p>
              </div>
            </div>
            <div className="summary-card" style={{ backgroundColor: '#FFEBEE' }}>
              <div className="card-content">
                <h3>Chờ gán lương</h3>
                <p className="card-number">{summary.unassignedEmployees} NV</p>
              </div>
            </div>
            <div className="summary-card" style={{ backgroundColor: '#E3F2FD' }}>
              <div className="card-content">
                <h3>Tổng quỹ lương/tháng</h3>
                <p className="card-number">{formatCurrency(summary.totalMonthlySalary)}</p>
              </div>
            </div>
          </div>

          <div className="filters-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Tìm kiếm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-dropdown">
              <label>Trạng thái</label>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="Tất cả">Tất cả</option>
                <option value="Đã gán">Đã gán</option>
                <option value="Chờ gán lương">Chờ gán lương</option>
              </select>
            </div>
          </div>

          <div className="employees-table-container">
            <table className="employees-table">
              <thead>
                <tr>
                  <th>NHÂN VIÊN</th>
                  <th>PHÒNG BAN</th>
                  <th>CHỨC VỤ</th>
                  <th>CẤP ĐỘ</th>
                  <th>LƯƠNG CƠ BẢN</th>
                  <th>TRẠNG THÁI</th>
                  <th>THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(employee => (
                  <tr key={employee.userId}>
                    <td>
                      <div className="employee-info">
                        <div className="employee-avatar">
                          {employee.fullName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="employee-name">{employee.fullName}</div>
                          <div className="employee-email">{employee.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{employee.departmentName}</td>
                    <td>{employee.role}</td>
                    <td>
                      <span className={`level-badge ${getLevelBadgeClass(employee.level)}`}>
                        {employee.level}
                      </span>
                    </td>
                    <td className="salary-cell">{formatCurrency(employee.baseSalary)}</td>
                    <td>
                      <span className={`status-badge ${employee.status === 'Đã gán' ? 'status-assigned' : 'status-pending'}`}>
                        {employee.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn-edit"
                        onClick={() => handleAssignSalary(employee)}
                      >
                        ✏️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{selectedEmployee?.contractId ? 'Cập nhật lương nhân viên' : 'Gán lương nhân viên'}</h2>
                <button className="btn-close" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                {selectedEmployee && (
                  <div className="employee-preview">
                    <div className="employee-avatar-large">
                      {selectedEmployee.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3>{selectedEmployee.fullName}</h3>
                      <p>{selectedEmployee.email}</p>
                      <p>{selectedEmployee.departmentName} - {selectedEmployee.role}</p>
                    </div>
                  </div>
                )}
                <div className="form-group">
                  <label>Lương cơ bản (VND) *</label>
                  <input
                    type="number"
                    name="baseSalary"
                    value={formData.baseSalary}
                    onChange={handleInputChange}
                    required
                    placeholder="Ví dụ: 20000000"
                    min="0"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Loại hợp đồng *</label>
                    <select
                      name="contractType"
                      value={formData.contractType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Loại lương *</label>
                    <select
                      name="salaryType"
                      value={formData.salaryType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Monthly">Monthly (Tháng)</option>
                      <option value="Hourly">Hourly (Giờ)</option>
                    </select>
                  </div>
                </div>
                {!selectedEmployee?.contractId && (
                  <div className="form-row">
                    <div className="form-group">
                      <label>Ngày bắt đầu *</label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Ngày kết thúc</label>
                      <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                )}
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                    Hủy
                  </button>
                  <button type="submit" className="btn-primary">
                    {selectedEmployee?.contractId ? 'Cập nhật' : 'Gán lương'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
    </HRAttendanceGate>
  );
};

export default EmployeeSalary;
