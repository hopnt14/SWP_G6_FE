import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import ForgotPasswordPage from './pages/public/ForgotPasswordPage'
import HRDashboard from './pages/hr/HRDashboard'
import BenefitPolicies from './pages/hr/BenefitPolicies'
import SalaryPolicies from './pages/hr/SalaryPolicies'
import HREmployeeSalary from './pages/hr/EmployeeSalary'
import ManagerDashboard from './pages/manager/ManagerDashboard'
import ManagerKPIEvaluation from './pages/manager/ManagerKPIEvaluation'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import EmployeeSalary from './pages/employee/EmployeeSalary'
import AccountantDashboard from './pages/accountant/AccountantDashboard'
import AccountantSalaryCalculation from './pages/accountant/AccountantSalaryCalculation'
import AccountantPayroll from './pages/accountant/AccountantPayroll'
import AccountantPaymentConfirmation from './pages/accountant/AccountantPaymentConfirmation'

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
        <Route path="/hr/salary-policies" element={<SalaryPolicies />} />
        <Route path="/hr/benefit-policies" element={<BenefitPolicies />} />
        <Route path="/hr/employee-salary" element={<HREmployeeSalary />} />

        {/* Manager Routes */}
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        <Route path="/manager/kpi" element={<ManagerKPIEvaluation />} />

        {/* Employee Routes */}
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/salary" element={<EmployeeSalary />} />

        {/* Accountant Routes */}
        <Route path="/accountant/dashboard" element={<AccountantDashboard />} />
        <Route path="/accountant/salary-calculation" element={<AccountantSalaryCalculation />} />
        <Route path="/accountant/payroll" element={<AccountantPayroll />} />
        <Route path="/accountant/payment-confirmation" element={<AccountantPaymentConfirmation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
