import { useState } from 'react'
import { Link } from 'react-router-dom'
import './HomePage.css'

// Mock data cho tin tuyển dụng
const mockJobs = [
    {
        id: 1,
        title: 'Senior React Developer',
        company: 'TechCorp Vietnam',
        location: 'Hồ Chí Minh',
        salary: '25 - 40 triệu',
        type: 'Full-time',
        deadline: '2026-02-28',
        tags: ['React', 'TypeScript', 'Node.js'],
    },
    {
        id: 2,
        title: 'UI/UX Designer',
        company: 'Creative Studio',
        location: 'Hà Nội',
        salary: '18 - 28 triệu',
        type: 'Full-time',
        deadline: '2026-02-25',
        tags: ['Figma', 'Adobe XD', 'UI Design'],
    },
    {
        id: 3,
        title: 'Backend Developer (.NET)',
        company: 'FPT Software',
        location: 'Đà Nẵng',
        salary: '20 - 35 triệu',
        type: 'Full-time',
        deadline: '2026-03-05',
        tags: ['.NET Core', 'SQL Server', 'Azure'],
    },
    {
        id: 4,
        title: 'DevOps Engineer',
        company: 'VNG Corporation',
        location: 'Hồ Chí Minh',
        salary: '30 - 50 triệu',
        type: 'Full-time',
        deadline: '2026-03-10',
        tags: ['Docker', 'Kubernetes', 'AWS'],
    },
    {
        id: 5,
        title: 'Mobile Developer (React Native)',
        company: 'Momo',
        location: 'Hồ Chí Minh',
        salary: '22 - 38 triệu',
        type: 'Full-time',
        deadline: '2026-02-20',
        tags: ['React Native', 'iOS', 'Android'],
    },
    {
        id: 6,
        title: 'Data Analyst',
        company: 'Shopee Vietnam',
        location: 'Hồ Chí Minh',
        salary: '18 - 30 triệu',
        type: 'Full-time',
        deadline: '2026-03-01',
        tags: ['Python', 'SQL', 'Power BI'],
    },
]

function HomePage() {
    const [searchTerm, setSearchTerm] = useState('')

    const filteredJobs = mockJobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('vi-VN')
    }

    return (
        <div className="home-page">
            {/* Header */}
            <header className="header">
                <div className="header-container">
                    <div className="logo">
                        <span className="logo-icon">💼</span>
                        <span className="logo-text">JobPortal</span>
                    </div>
                    <nav className="nav-links">
                        <a href="#jobs" className="nav-link">Việc làm</a>
                        <a href="#companies" className="nav-link">Công ty</a>
                        <a href="#about" className="nav-link">Về chúng tôi</a>
                    </nav>
                    <Link to="/login" className="btn-login">
                        Đăng nhập
                    </Link>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Tìm kiếm <span className="gradient-text">công việc mơ ước</span> của bạn
                    </h1>
                    <p className="hero-subtitle">
                        Khám phá hàng nghìn cơ hội việc làm từ các công ty hàng đầu Việt Nam
                    </p>

                    {/* Search Bar */}
                    <div className="search-container">
                        <div className="search-box">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Tìm kiếm theo vị trí, công ty, địa điểm..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>
                </div>
                <div className="hero-decoration"></div>
            </section>

            {/* Stats */}
            <section className="stats">
                <div className="stat-item">
                    <span className="stat-number">1,500+</span>
                    <span className="stat-label">Việc làm</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">500+</span>
                    <span className="stat-label">Công ty</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">10,000+</span>
                    <span className="stat-label">Ứng viên</span>
                </div>
            </section>

            {/* Job Listings */}
            <section className="jobs-section" id="jobs">
                <div className="section-header">
                    <h2 className="section-title">Tin tuyển dụng mới nhất</h2>
                    <p className="section-subtitle">Cập nhật liên tục các cơ hội việc làm hấp dẫn</p>
                </div>

                <div className="jobs-grid">
                    {filteredJobs.map(job => (
                        <div key={job.id} className="job-card">
                            <div className="job-card-header">
                                <div className="company-avatar">
                                    {job.company.charAt(0)}
                                </div>
                                <div className="job-type-badge">{job.type}</div>
                            </div>

                            <h3 className="job-title">{job.title}</h3>
                            <p className="company-name">{job.company}</p>

                            <div className="job-details">
                                <div className="job-detail">
                                    <span className="detail-icon">📍</span>
                                    <span>{job.location}</span>
                                </div>
                                <div className="job-detail">
                                    <span className="detail-icon">💰</span>
                                    <span>{job.salary}</span>
                                </div>
                                <div className="job-detail">
                                    <span className="detail-icon">📅</span>
                                    <span>Hạn: {formatDate(job.deadline)}</span>
                                </div>
                            </div>

                            <div className="job-tags">
                                {job.tags.map((tag, index) => (
                                    <span key={index} className="job-tag">{tag}</span>
                                ))}
                            </div>

                            <button className="btn-apply">Xem chi tiết</button>
                        </div>
                    ))}
                </div>

                {filteredJobs.length === 0 && (
                    <div className="no-results">
                        <span className="no-results-icon">🔍</span>
                        <p>Không tìm thấy kết quả phù hợp</p>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="logo-icon">💼</span>
                        <span className="logo-text">JobPortal</span>
                        <p className="footer-desc">Nền tảng tuyển dụng hàng đầu Việt Nam</p>
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Điều khoản sử dụng</a>
                        <a href="#" className="footer-link">Chính sách bảo mật</a>
                        <a href="#" className="footer-link">Liên hệ</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 JobPortal. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default HomePage
