import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import ForgotPasswordPage from './pages/public/ForgotPasswordPage'
import HRDashboard from './pages/hr/HRDashboard'
import ManagerDashboard from './pages/manager/ManagerDashboard'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import EmployeeSalary from './pages/employee/EmployeeSalary'
import AccountantDashboard from './pages/accountant/AccountantDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect / to /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Public Routes */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* HR Routes */}
        <Route path="/hr/dashboard" element={<HRDashboard />} />

        {/* Manager Routes */}
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />

        {/* Employee Routes */}
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/salary" element={<EmployeeSalary />} />

        {/* Accountant Routes */}
        <Route path="/accountant/dashboard" element={<AccountantDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
