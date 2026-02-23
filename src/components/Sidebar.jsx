import { NavLink, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import './Sidebar.css'

function Sidebar({ role, menuItems }) {
    const navigate = useNavigate()
    const user = authService.getUser()

    const handleLogout = () => {
        authService.logout()
        navigate('/home')
    }

    const getRoleInfo = () => {
        switch (role) {
            case 'HR': return { title: 'HR Portal', icon: 'corporate_fare', color: '#8b5cf6' }
            case 'Manager': return { title: 'Manager Portal', icon: 'dashboard', color: '#6366f1' }
            case 'Employee': return { title: 'Employee Portal', icon: 'work', color: '#0ea5e9' }
            case 'Accountant': return { title: 'Accountant Portal', icon: 'account_balance', color: '#10b981' }
            default: return { title: 'Dashboard', icon: 'grid_view', color: '#6366f1' }
        }
    }

    const roleInfo = getRoleInfo()
    const initials = user?.fullName
        ? user.fullName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
        : role?.slice(0, 2).toUpperCase() || 'U'

    return (
        <aside className="sidebar">
            {/* Logo */}
            <div className="sidebar-header">
                <div className="sidebar-logo-icon" style={{ background: roleInfo.color }}>
                    <span className="material-icons-round">{roleInfo.icon}</span>
                </div>
                <h1 className="sidebar-title">{roleInfo.title}</h1>
            </div>

            {/* User Profile */}
            <div className="sidebar-profile">
                <div className="profile-avatar" style={{ background: roleInfo.color }}>
                    {initials}
                </div>
                <div className="profile-info">
                    <p className="profile-name">{user?.fullName || role}</p>
                    <p className="profile-role">{role}</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        <span className="material-icons-round nav-icon">{item.materialIcon}</span>
                        <span className="nav-text">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="sidebar-footer">
                <button onClick={handleLogout} className="btn-logout">
                    <span className="material-icons-round">logout</span>
                    <span>Đăng xuất</span>
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
