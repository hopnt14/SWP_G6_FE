import axios from 'axios';

const API_URL = 'http://localhost:5000/api/accountant';

// Add axios interceptor for auth token
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const getSalaryInputs = async (periodId, department = null) => {
  const params = { periodId };
  if (department) params.department = department;
  const response = await axios.get(`${API_URL}/salary-inputs`, { params });
  return response.data;
};

export const calculateSalary = async (userId, periodId) => {
  const response = await axios.post(`${API_URL}/calculate-salary`, { 
    UserId: userId, 
    PeriodId: periodId 
  });
  return response.data;
};

export const calculateAllSalaries = async (periodId) => {
  const response = await axios.post(`${API_URL}/calculate-all`, null, { params: { periodId } });
  return response.data;
};

export const getPayrollSummary = async (periodId, department = null) => {
  const params = { periodId };
  if (department) params.department = department;
  const response = await axios.get(`${API_URL}/payroll-summary`, { params });
  return response.data;
};

export const exportPayroll = async (periodId, format = 'excel') => {
  const response = await axios.get(`${API_URL}/export-payroll`, {
    params: { periodId, format },
    responseType: 'blob'
  });
  return response.data;
};

export const getPaymentSummary = async (periodId, status = null) => {
  const params = { periodId };
  if (status) params.status = status;
  const response = await axios.get(`${API_URL}/payment-summary`, { params });
  return response.data;
};

export const confirmPayment = async (payrollId) => {
  const response = await axios.post(`${API_URL}/confirm-payment/${payrollId}`);
  return response.data;
};

export const confirmAllPayments = async (periodId) => {
  const response = await axios.post(`${API_URL}/confirm-all`, null, { params: { periodId } });
  return response.data;
};

export const exportBankFile = async (periodId) => {
  const response = await axios.get(`${API_URL}/export-bank-file`, {
    params: { periodId },
    responseType: 'blob'
  });
  return response.data;
};
