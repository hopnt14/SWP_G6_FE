import axios from 'axios';

const API_URL = 'http://localhost:5000/api/hr';

// Get authorization token
const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Benefit Policy Services
export const getAllBenefitPolicies = async () => {
  const response = await axios.get(`${API_URL}/benefit-policies`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const getBenefitPolicyById = async (id) => {
  const response = await axios.get(`${API_URL}/benefit-policies/${id}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const createBenefitPolicy = async (policyData) => {
  const response = await axios.post(`${API_URL}/benefit-policies`, policyData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const updateBenefitPolicy = async (policyData) => {
  const response = await axios.put(`${API_URL}/benefit-policies`, policyData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const deleteBenefitPolicy = async (id) => {
  const response = await axios.delete(`${API_URL}/benefit-policies/${id}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const getBenefitPolicySummary = async () => {
  const response = await axios.get(`${API_URL}/benefit-policies/summary`, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Salary Policy Services
export const getAllSalaryPolicies = async () => {
  const response = await axios.get(`${API_URL}/salary-policies`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const getSalaryPolicyById = async (id) => {
  const response = await axios.get(`${API_URL}/salary-policies/${id}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const createSalaryPolicy = async (policyData) => {
  const response = await axios.post(`${API_URL}/salary-policies`, policyData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const updateSalaryPolicy = async (policyData) => {
  const response = await axios.put(`${API_URL}/salary-policies`, policyData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const deleteSalaryPolicy = async (id) => {
  const response = await axios.delete(`${API_URL}/salary-policies/${id}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Employee Salary Assignment Services
export const getAllEmployeesWithSalary = async () => {
  const response = await axios.get(`${API_URL}/employees/salary`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const getEmployeeSalaryById = async (userId) => {
  const response = await axios.get(`${API_URL}/employees/${userId}/salary`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const assignSalaryToEmployee = async (salaryData) => {
  const response = await axios.post(`${API_URL}/employees/salary`, salaryData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const updateEmployeeSalary = async (salaryData) => {
  const response = await axios.put(`${API_URL}/employees/salary`, salaryData, {
    headers: getAuthHeader()
  });
  return response.data;
};

export const getSalaryAssignmentSummary = async () => {
  const response = await axios.get(`${API_URL}/employees/salary/summary`, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Dashboard Services
export const getDashboardSummary = async () => {
  const response = await axios.get(`${API_URL}/dashboard/summary`, {
    headers: getAuthHeader()
  });
  return response.data;
};
