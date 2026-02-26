import { useState, useEffect } from 'react'
import Sidebar from '../../components/Sidebar'
import Toast from '../../components/Toast'
import { managerService } from '../../services/managerService'
import '../../styles/Dashboard.css'
import './ManagerKPIEvaluation.css'

function ManagerKPIEvaluation() {
    const [summary, setSummary] = useState({
        totalEmployees: 0,
        evaluatedCount: 0,
        pendingCount: 0,
        averageKpi: 0
    })
    const [employees, setEmployees] = useState([])
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [evaluationDetail, setEvaluationDetail] = useState(null)
    const [originalEvaluationDetail, setOriginalEvaluationDetail] = useState(null)
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(true)
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

    const menuItems = [
        { path: '/manager/dashboard', label: 'Tổng quan', materialIcon: 'grid_view' },
        { path: '/manager/team', label: 'Quản lý nhóm', materialIcon: 'groups' },
        { path: '/manager/tasks', label: 'Công việc', materialIcon: 'assignment' },
        { path: '/manager/schedule', label: 'Lịch làm việc', materialIcon: 'calendar_today' },
        { path: '/manager/approvals', label: 'Phê duyệt', materialIcon: 'verified_user' },
        { path: '/manager/kpi', label: 'Đánh giá KPI', materialIcon: 'bar_chart' },
        { path: '/manager/reports', label: 'Báo cáo', materialIcon: 'description' },
        { path: '/manager/settings', label: 'Cài đặt', materialIcon: 'settings' },
    ]

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            setLoading(true)
            const [summaryData, employeesData] = await Promise.all([
                managerService.getEvaluationSummary(),
                managerService.getEmployeesToEvaluate()
            ])
            setSummary(summaryData)
            setEmployees(employeesData)
        } catch (error) {
            showToast(error.message, 'error')
        } finally {
            setLoading(false)
        }
    }

    const handleEmployeeClick = async (employee) => {
        try {
            setSelectedEmployee(employee)
            setIsEditing(false)
            const detail = await managerService.getEmployeeEvaluationDetail(employee.assignmentId)
            setEvaluationDetail(detail)
            setOriginalEvaluationDetail(JSON.parse(JSON.stringify(detail))) // Deep copy
        } catch (error) {
            showToast(error.message, 'error')
        }
    }

    const handleScoreChange = (criteriaId, value) => {
        setEvaluationDetail(prev => ({
            ...prev,
            criteria: prev.criteria.map(c =>
                c.criteriaId === criteriaId ? { ...c, score: parseFloat(value) } : c
            )
        }))
    }

    const handleCommentChange = (criteriaId, value) => {
        setEvaluationDetail(prev => ({
            ...prev,
            criteria: prev.criteria.map(c =>
                c.criteriaId === criteriaId ? { ...c, comment: value } : c
            )
        }))
    }

    const handleSubmitEvaluation = async () => {
        if (!evaluationDetail) return

        // Validate all criteria have scores
        const missingScores = evaluationDetail.criteria.filter(c => c.score === null || c.score === undefined)
        if (missingScores.length > 0) {
            showToast('Vui lòng điền điểm cho tất cả các tiêu chí', 'error')
            return
        }

        try {
            const submissionData = {
                assignmentId: evaluationDetail.assignmentId,
                scores: evaluationDetail.criteria.map(c => ({
                    criteriaId: c.criteriaId,
                    score: c.score,
                    comment: c.comment || ''
                })),
                managerFeedback: evaluationDetail.managerFeedback || '',
                conclusion: evaluationDetail.conclusion || ''
            }
const message = isEditing ? 'Đánh giá đã được cập nhật thành công' : 'Đánh giá đã được gửi thành công'
            showToast(message, 'success')
            
            // Reload data
            setSelectedEmployee(null)
            setEvaluationDetail(null)
            setOriginalEvaluationDetail(null)
            setIsEditing(false)
            await loadData()
        } catch (error) {
            showToast(error.message, 'error')
        }
    }

    const handleEditEvaluation = () => {
        setIsEditing(true)
    }

    const handleCancelEdit = () => {
        if (originalEvaluationDetail) {
            setEvaluationDetail(JSON.parse(JSON.stringify(originalEvaluationDetail)))
        }
        setIsEditing(false)
    }

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type })
    }

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .substring(0, 2)
            .toUpperCase()
    }

    const calculateAchievedPercentage = (achieved, target) => {
        if (!target || target === 0) return 0
        return Math.round((achieved / target) * 100)
    }

    if (loading) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="Manager" menuItems={menuItems} />
                <main className="dashboard-main">
                    <div className="loading-spinner">Đang tải...</div>
                </main>
            </div>
        )
    }

    return (
        <div className="dashboard-layout">
            <Sidebar role="Manager" menuItems={menuItems} />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <h1>Đánh giá KPI nhân viên</h1>
                        <p>Quản lý và đánh giá hiệu suất làm việc của nhân viên</p>
                    </div>
                </header>

                {/* Summary Cards */}
                <div className="kpi-summary-cards">
                    <div className="kpi-summary-card">
                        <div className="kpi-summary-content">
                            <p className="kpi-summary-label">Đã đánh giá</p>
                            <p className="kpi-summary-value green">{summary.evaluatedCount}/{summary.totalEmployees}</p>
                        </div>
                        <div className="kpi-summary-icon green">
                            <span className="material-icons-round">trending_up</span>
                        </div>
                    </div>
                    
                    <div className="kpi-summary-card">
                        <div className="kpi-summary-content">
                            <p className="kpi-summary-label">Chờ đánh giá</p>
                            <p className="kpi-summary-value orange">{summary.pendingCount}</p>
                        </div>
                        <div className="kpi-summary-icon orange">
                            <span className="material-icons-round">schedule</span>
                        </div>
                    </div>
                    
                    <div className="kpi-summary-card">
                        <div className="kpi-summary-content">
                            <p className="kpi-summary-label">KPI trung bình</p>
                            <p className="kpi-summary-value blue">{summary.averageKpi}%</p>
                        </div>
                        <div className="kpi-summary-icon blue">
                            <span className="material-icons-round">emoji_events</span>
                        </div>
                    </div>
                </div>

                {/* Employees List */}
                {!selectedEmployee && (
                    <div className="kpi-employees-section">
                        <h2>Danh sách nhân viên</h2>
                        <div className="kpi-employees-grid">
                            {employees.map(employee => (
                                <div 
                                    key={employee.assignmentId} 
                                    className="kpi-employee-card"
                                    onClick={() => handleEmployeeClick(employee)}
                                >
                                    <div className="kpi-employee-header">
                                        <div className="kpi-employee-avatar">
                                            {employee.avatar ? (
                                                <img src={employee.avatar} alt={employee.fullName} />
                                            ) : (
                                                <span>{getInitials(employee.fullName)}</span>
                                            )}
                                        </div>
                                        <div className="kpi-employee-info">
                                            <h3>{employee.fullName}</h3>
                                            <p>{employee.position} - {employee.department}</p>
                                        </div>
                                        <span className={`kpi-status-badge ${employee.status === 'Evaluated' ? 'evaluated' : 'pending'}`}>
                                            {employee.status === 'Evaluated' ? 'Đã đánh giá' : 'Chờ đánh giá'}
                                        </span>
                                    </div>
                                    
                                    <div className="kpi-employee-stats">
                                        <div className="kpi-stat">
                                            <span className="kpi-stat-label">Mục tiêu:</span>
                                            <span className="kpi-stat-value blue">{employee.targetScore}%</span>
                                        </div>
                                        {employee.achievedScore !== null && (
                                            <div className="kpi-stat">
                                                <span className="kpi-stat-label">Đạt được:</span>
                                                <span className="kpi-stat-value green">{employee.achievedScore}%</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Evaluation Detail */}
                {selectedEmployee && evaluationDetail && (
                    <div className="kpi-evaluation-detail">
                        <div className="kpi-detail-header">
                            <button 
                                className="kpi-back-button"
                                onClick={() => {
                                    setSelectedEmployee(null)
                                    setEvaluationDetail(null)
                                }}
                            >
                                <span className="material-icons-round">arrow_back</span>
                                Quay lại
                            </button>
                        </div>

                        <div className="kpi-employee-detail-card">
                            <div className="kpi-employee-header">
                                <div className="kpi-employee-avatar large">
                                    {selectedEmployee.avatar ? (
                                        <img src={selectedEmployee.avatar} alt={selectedEmployee.fullName} />
                                    ) : (
                                        <span>{getInitials(selectedEmployee.fullName)}</span>
                                    )}
                                </div>
                                <div className="kpi-employee-info">
                                    <h2>{evaluationDetail.fullName}</h2>
                                    <p>{evaluationDetail.position} - {evaluationDetail.department}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <span className={`kpi-status-badge ${evaluationDetail.status === 'Evaluated' ? 'evaluated' : 'pending'}`}>
                                        {evaluationDetail.status === 'Evaluated' ? 'Đã đánh giá' : 'Chờ đánh giá'}
                                    </span>
                                    {evaluationDetail.status === 'Evaluated' && !isEditing && (
                                        <button 
                                            className="kpi-edit-button"
                                            onClick={handleEditEvaluation}
                                        >
                                            <span className="material-icons-round">edit</span>
                                            Chỉnh sửa
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            <div className="kpi-employee-stats">
                                <div className="kpi-stat">
                                    <span className="kpi-stat-label">Mục tiêu:</span>
                                    <span className="kpi-stat-value blue">{evaluationDetail.targetScore}%</span>
                                </div>
                                {evaluationDetail.achievedScore !== null && (
                                    <div className="kpi-stat">
                                        <span className="kpi-stat-label">Đạt được:</span>
                                        <span className="kpi-stat-value green">{evaluationDetail.achievedScore}%</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="kpi-criteria-section">
                            <h2>Tiêu chí đánh giá</h2>
                            {evaluationDetail.criteria.map(criteria => {
                                const scoreValue = criteria.score ?? 0
                                const percentage = (scoreValue / criteria.maxScore) * 100
                                
                                return (
                                    <div key={criteria.criteriaId} className="kpi-criteria-item">
                                        <div className="kpi-criteria-header">
                                            <h3>{criteria.criteriaName}</h3>
                                            <span className="kpi-criteria-weight">
                                                (Trọng số: {criteria.weight}%)
                                            </span>
                                        </div>
                                        {criteria.description && (
                                            <p className="kpi-criteria-description">{criteria.description}</p>
                                        )}
                                        
                                        <div className="kpi-criteria-score">
                                            <div className="kpi-score-header">
                                                <span className="kpi-score-label">
                                                    {scoreValue}/{criteria.maxScore} điểm
                                                </span>
                                                <input 
                                                    type="number"
                                                    className="kpi-score-input"
                                                    min="0"
                                                    max={criteria.maxScore}
                                                    step="0.5"
                                                    value={scoreValue}
                                                    onChange={(e) => handleScoreChange(criteria.criteriaId, e.target.value)}
                                                    disabled={evaluationDetail.status === 'Evaluated' && !isEditing}
                                                />
                                            </div>
                                            
                                            <div className="kpi-score-slider-container">
                                                <div className="kpi-score-slider-bg">
                                                    <div 
                                                        className="kpi-score-slider-fill"
                                                        style={{ width: `${percentage}%` }}
                                                    ></div>
                                                </div>
                                                <input 
                                                    type="range"
                                                    className="kpi-score-slider"
                                                    min="0"
                                                    max={criteria.maxScore}
                                                    step="0.5"
                                                    value={scoreValue}
                                                    onChange={(e) => handleScoreChange(criteria.criteriaId, e.target.value)}
                                                    disabled={evaluationDetail.status === 'Evaluated' && !isEditing}
                                                />
                                            </div>
                                        </div>

                                        <div className="kpi-criteria-comment">
                                            <label>Nhận xét:</label>
                                            <textarea
                                                value={criteria.comment || ''}
                                                onChange={(e) => handleCommentChange(criteria.criteriaId, e.target.value)}
                                                placeholder="Nhập nhận xét cho tiêu chí này..."
                                                disabled={evaluationDetail.status === 'Evaluated' && !isEditing}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="kpi-feedback-section">
                            <div className="kpi-feedback-item">
                                <label>Nhận xét chung:</label>
                                <textarea
                                    value={evaluationDetail.managerFeedback || ''}
                                    onChange={(e) => setEvaluationDetail(prev => ({ ...prev, managerFeedback: e.target.value }))}
                                    placeholder="Nhập nhận xét chung về hiệu suất làm việc..."
                                    disabled={evaluationDetail.status === 'Evaluated' && !isEditing}
                                />
                            </div>
                            
                            <div className="kpi-feedback-item">
                                <label>Kết luận:</label>
                                <textarea
                                    value={evaluationDetail.conclusion || ''}
                                    onChange={(e) => setEvaluationDetail(prev => ({ ...prev, conclusion: e.target.value }))}
                                    placeholder="Nhập kết luận đánh giá..."
                                    disabled={evaluationDetail.status === 'Evaluated' && !isEditing}
                                />
                            </div>
                        </div>

                        {(evaluationDetail.status !== 'Evaluated' || isEditing) && (
                            <div className="kpi-actions">
                                {isEditing && (
                                    <button 
                                        className="kpi-cancel-button"
                                        onClick={handleCancelEdit}
                                    >
                                        <span className="material-icons-round">close</span>
                                        Hủy
                                    </button>
                                )}
                                <button 
                                    className="kpi-submit-button"
                                    onClick={handleSubmitEvaluation}
                                >
                                    <span className="material-icons-round">check_circle</span>
                                    {isEditing ? 'Lưu thay đổi' : 'Gửi đánh giá'}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </main>

            {toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}
        </div>
    )
}

export default ManagerKPIEvaluation
