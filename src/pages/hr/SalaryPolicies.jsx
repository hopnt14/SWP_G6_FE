import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import HRAttendanceGate from '../../components/HRAttendanceGate';
import '../../styles/Dashboard.css';
import './SalaryPolicies.css';
import {
  getAllSalaryPolicies,
  createSalaryPolicy,
  updateSalaryPolicy,
  deleteSalaryPolicy
} from '../../services/hrService';

const SalaryPolicies = () => {
  const [policies, setPolicies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [formData, setFormData] = useState({
    roleId: '',
    level: 'Middle',
    baseSalary: '',
    otRate: '',
    penaltyRate: ''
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

  const loadData = async () => {
    try {
      const policiesData = await getAllSalaryPolicies();
      setPolicies(policiesData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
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
      if (editingPolicy) {
        await updateSalaryPolicy({
          policyId: editingPolicy.policyId,
          baseSalary: parseFloat(formData.baseSalary),
          otRate: parseFloat(formData.otRate),
          penaltyRate: parseFloat(formData.penaltyRate)
        });
      } else {
        await createSalaryPolicy({
          roleId: formData.roleId,
          level: formData.level,
          baseSalary: parseFloat(formData.baseSalary),
          otRate: parseFloat(formData.otRate),
          penaltyRate: parseFloat(formData.penaltyRate)
        });
      }
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving policy:', error);
    }
  };

  const handleEdit = (policy) => {
    setEditingPolicy(policy);
    setFormData({
      roleId: policy.roleId,
      level: policy.level || 'Middle',
      baseSalary: policy.baseSalary || '',
      otRate: policy.otRate || '',
      penaltyRate: policy.penaltyRate || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa chính sách này?')) {
      try {
        await deleteSalaryPolicy(id);
        loadData();
      } catch (error) {
        console.error('Error deleting policy:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      roleId: '',
      level: 'Middle',
      baseSalary: '',
      otRate: '',
      penaltyRate: ''
    });
    setEditingPolicy(null);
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
        <div className="salary-policies-page">
          <div className="page-header">
            <h1>Cấu trúc lương</h1>
            <button className="btn-primary" onClick={() => {
              resetForm();
              setShowModal(true);
            }}>
              + Thêm chính sách
            </button>
          </div>

          <div className="policies-table-container">
            <table className="policies-table">
              <thead>
                <tr>
                  <th>VAI TRÒ / PHÒNG BAN</th>
                  <th>CẤP ĐỘ</th>
                  <th>LƯƠNG CƠ BẢN</th>
                  <th>HỆ SỐ OT</th>
                  <th>HỆ SỐ PHẠT</th>
                  <th>THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {policies.map(policy => (
                  <tr key={policy.policyId}>
                    <td className="role-cell">{policy.roleId || 'Developer'}</td>
                    <td>
                      <span className="level-badge">
                        {policy.level || 'Middle'}
                      </span>
                    </td>
                    <td className="salary-cell">{formatCurrency(policy.baseSalary)}</td>
                    <td className="rate-cell">{policy.otRate ? `${policy.otRate}x` : '---'}</td>
                    <td className="rate-cell">{policy.penaltyRate ? `${policy.penaltyRate}%` : '---'}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon"
                          onClick={() => handleEdit(policy)}
                        >
                          ✏️
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => handleDelete(policy.policyId)}
                        >
                          🗑️
                        </button>
                      </div>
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
                <h2>{editingPolicy ? 'Chỉnh sửa cấu trúc lương' : 'Thêm cấu trúc lương'}</h2>
                <button className="btn-close" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vai trò / Phòng ban *</label>
                    <input
                      type="text"
                      name="roleId"
                      value={formData.roleId}
                      onChange={handleInputChange}
                      required
                      disabled={!!editingPolicy}
                      placeholder="Ví dụ: Developer, Sales"
                    />
                  </div>
                  <div className="form-group">
                    <label>Cấp độ *</label>
                    <select
                      name="level"
                      value={formData.level}
                      onChange={handleInputChange}
                      required
                      disabled={!!editingPolicy}
                    >
                      <option value="Junior">Junior</option>
                      <option value="Middle">Middle</option>
                      <option value="Senior">Senior</option>
                      <option value="Lead">Lead</option>
                    </select>
                  </div>
                </div>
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
                    <label>Hệ số OT *</label>
                    <input
                      type="number"
                      step="0.1"
                      name="otRate"
                      value={formData.otRate}
                      onChange={handleInputChange}
                      required
                      placeholder="Ví dụ: 1.5"
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Hệ số phạt (%) *</label>
                    <input
                      type="number"
                      step="0.1"
                      name="penaltyRate"
                      value={formData.penaltyRate}
                      onChange={handleInputChange}
                      required
                      placeholder="Ví dụ: 5"
                      min="0"
                    />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                    Hủy
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingPolicy ? 'Cập nhật' : 'Thêm mới'}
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

export default SalaryPolicies;
