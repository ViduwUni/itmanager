import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const api = axios.create({ baseURL: API_BASE });

// Attach token to all requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ------------------ Assets ------------------
export const getAssets = (params) => api.get("/assets", { params });
export const createAsset = (data) => api.post("/assets", data);
export const updateAsset = (id, data) => api.put(`/assets/${id}`, data);
export const deleteAsset = (id) => api.delete(`/assets/${id}`);

// ------------------ Employees ------------------
export const getEmployees = (params) => api.get("/employees", { params });
export const createEmployee = (data) => api.post("/employees", data);
export const updateEmployee = (id, data) => api.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

// ------------------ Assignments ------------------
export const getAssignments = (params) => api.get("/assignments", { params });
export const createAssignment = (data) => api.post("/assignments", data);
export const returnAssignment = (id) => api.put(`/assignments/${id}/return`);
export const deleteAssignment = (id) => api.delete(`/assignments/${id}`);

export const apiBase = API_BASE;
