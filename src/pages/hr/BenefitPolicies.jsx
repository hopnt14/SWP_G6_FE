import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import HRAttendanceGate from '../../components/HRAttendanceGate';
import '../../styles/Dashboard.css';
import './BenefitPolicies.css';
import {
  getAllBenefitPolicies,
  getBenefitPolicySummary,
  createBenefitPolicy,
  updateBenefitPolicy,
  deleteBenefitPolicy
} from '../../services/hrService';

const BenefitPolicies = () => {
  const [policies, setPolicies] = useState([]);
  const [summary, setSummary] = useState({
    totalInsurance: 0,
    totalAllowance: 0,
    totalBonus: 0,
    totalBenefits: 0
  });
  const [showModal, setShowModal] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [formData, setFormData] = useState({
    benefitName: '',
    benefitType: 'Bảo hiểm',
    amount: '',
    percentage: '',
    formula: '',
    applicableTo: '',
    description: ''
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
      const [policiesData, summaryData] = await Promise.all([
        getAllBenefitPolicies(),
        getBenefitPolicySummary()
      ]);
      setPolicies(policiesData);
      setSummary(summaryData);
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
        await updateBenefitPolicy({
          benefitAssignmentId: editingPolicy.benefitAssignmentId,
          ...formData
        });
      } else {
        await createBenefitPolicy(formData);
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
      benefitName: policy.benefitName,
      benefitType: policy.benefitType,
      amount: policy.amount || '',
      percentage: policy.percentage || '',
      formula: policy.formula || '',
      applicableTo: policy.applicableTo || '',
      description: policy.description || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa chính sách này?')) {
      try {
        await deleteBenefitPolicy(id);
        loadData();
      } catch (error) {
        console.error('Error deleting policy:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      benefitName: '',
      benefitType: 'Bảo hiểm',
      amount: '',
      percentage: '',
      formula: '',
      applicableTo: '',
      description: ''
    });
    setEditingPolicy(null);
  };

  const getBenefitTypeIcon = (type) => {
    const icons = {
      'Bảo hiểm': 'shield',
      'Phụ cấp': 'local_cafe',
      'Thưởng': 'card_giftcard',
      'Phúc lợi': 'favorite'
    };
    return icons[type] || 'article';
  };

  const getBenefitTypeColor = (type) => {
    const colors = {
      'Bảo hiểm': '#E3F2FD',
      'Phụ cấp': '#E8F5E9',
      'Thưởng': '#F3E5F5',
      'Phúc lợi': '#FFF3E0'
    };
    return colors[type] || '#F5F5F5';
  };

  const getBenefitIconColor = (type) => {
    const colors = {
      'Bảo hiểm': '#1976D2',
      'Phụ cấp': '#388E3C',
      'Thưởng': '#7B1FA2',
      'Phúc lợi': '#F57C00'
    };
    return colors[type] || '#666';
  };

  const getBadgeClass = (type) => {
    const classes = {
      'Bảo hiểm': 'badge-insurance',
      'Phụ cấp': 'badge-allowance',
      'Thưởng': 'badge-bonus',
      'Phúc lợi': 'badge-benefit'
    };
    return classes[type] || 'badge-default';
  };

  const togglePolicyStatus = async (policy) => {
    // Toggle between active and paused
    const newStatus = policy.status === 'Đang áp dụng' ? 'Tạm dừng' : 'Đang áp dụng';
    try {
      await updateBenefitPolicy({
        benefitAssignmentId: policy.benefitAssignmentId,
        status: newStatus
      });
      loadData();
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  return (
    <HRAttendanceGate>
      <div className="dashboard-layout">
      <Sidebar role="HR" menuItems={menuItems} />
      <main className="dashboard-main">
        <div className="benefit-policies-page">
          <div className="page-header">
            <h1>Chính sách phúc lợi</h1>
            <button className="btn-primary" onClick={() => {
              resetForm();
              setShowModal(true);
            }}>
              + Thêm chính sách
            </button>
          </div>

          <div className="summary-cards">
            <div className="summary-card">
              <div className="summary-icon blue">
                <span className="material-icons-round">shield</span>
              </div>
              <div className="summary-card-content">
                <p className="summary-label">Bảo hiểm</p>
                <h2 className="summary-value">{summary.totalInsurance}</h2>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon green">
                <span className="material-icons-round">local_cafe</span>
              </div>
              <div className="summary-card-content">
                <p className="summary-label">Phụ cấp</p>
                <h2 className="summary-value">{summary.totalAllowance}</h2>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon purple">
                <span className="material-icons-round">card_giftcard</span>
              </div>
              <div className="summary-card-content">
                <p className="summary-label">Thưởng</p>
                <h2 className="summary-value">{summary.totalBonus}</h2>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon orange">
                <span className="material-icons-round">favorite</span>
              </div>
              <div className="summary-card-content">
                <p className="summary-label">Phúc lợi</p>
                <h2 className="summary-value">{summary.totalBenefits}</h2>
              </div>
            </div>
          </div>

          <div className="policies-section">
            <h2>Danh sách chính sách</h2>
            <div className="policies-list">
              {policies.map(policy => (
                <div key={policy.benefitAssignmentId} className="policy-card">
                  <div 
                    className="policy-icon-wrapper"
                    style={{ backgroundColor: getBenefitTypeColor(policy.benefitType) }}
                  >
                    <span 
                      className="material-icons-round"
                      style={{ color: getBenefitIconColor(policy.benefitType) }}
                    >
                      {getBenefitTypeIcon(policy.benefitType)}
                    </span>
                  </div>
                  
                  <div className="policy-content">
                    <div className="policy-header">
                      <div className="policy-title-row">
                        <h3 className="policy-name">{policy.benefitName}</h3>
                        <div className="policy-badges">
                          <span className={`badge ${getBadgeClass(policy.benefitType)}`}>
                            {policy.benefitType}
                          </span>
                          <span className="badge badge-active">
                            {policy.status || 'Đang áp dụng'}
                          </span>
                        </div>
                      </div>
                      <p className="policy-description">{policy.description}</p>
                    </div>
                    
                    <div className="policy-meta">
                      <div className="meta-item">
                        <span className="meta-label">Giá trị:</span>
                        <span className="meta-value">
                          {policy.percentage ? `${policy.percentage}%` : policy.amount ? `${policy.amount.toLocaleString()}đ` : 'N/A'}
                        </span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Công thức:</span>
                        <span className="meta-value">
                          {policy.formula || (policy.percentage ? `Lương cơ bản x ${policy.percentage}%` : policy.amount ? `Số tiền cố định: ${policy.amount.toLocaleString()}đ` : 'Chưa xác định')}
                        </span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Áp dụng:</span>
                        <span className="meta-value">
                          {policy.applicableTo || 'Tất cả nhân viên chính thức'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="policy-actions">
                    <button 
                      className="btn-toggle"
                      onClick={() => togglePolicyStatus(policy)}
                    >
                      Tạm dừng
                    </button>
                    <button 
                      className="btn-icon-action"
                      onClick={() => handleEdit(policy)}
                    >
                      <span className="material-icons-round">edit</span>
                    </button>
                    <button 
                      className="btn-icon-action"
                      onClick={() => handleDelete(policy.benefitAssignmentId)}
                    >
                      <span className="material-icons-round">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingPolicy ? 'Chỉnh sửa chính sách' : 'Thêm chính sách mới'}</h2>
                <button className="btn-close" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Tên chính sách *</label>
                  <input
                    type="text"
                    name="benefitName"
                    value={formData.benefitName}
                    onChange={handleInputChange}
                    required
                    placeholder="Ví dụ: Bảo hiểm xã hội"
                  />
                </div>
                <div className="form-group">
                  <label>Loại chính sách *</label>
                  <select
                    name="benefitType"
                    value={formData.benefitType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Bảo hiểm">Bảo hiểm</option>
                    <option value="Phụ cấp">Phụ cấp</option>
                    <option value="Thưởng">Thưởng</option>
                    <option value="Phúc lợi">Phúc lợi</option>
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phần trăm (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      name="percentage"
                      value={formData.percentage}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: 9"
                    />
                  </div>
                  <div className="form-group">
                    <label>Số tiền cố định (đ)</label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: 1000000"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Công thức tính</label>
                  <input
                    type="text"
                    name="formula"
                    value={formData.formula}
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Lương cơ bản x 9%"
                  />
                </div>
                <div className="form-group">
                  <label>Áp dụng cho</label>
                  <input
                    type="text"
                    name="applicableTo"
                    value={formData.applicableTo}
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Tất cả nhân viên chính thức"
                  />
                </div>
                <div className="form-group">
                  <label>Mô tả</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Mô tả chi tiết về chính sách"
                  ></textarea>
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

export default BenefitPolicies;
