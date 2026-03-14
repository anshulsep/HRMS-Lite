import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
});

export const employeeApi = {
  list: () => api.get("/employees"),
  create: (data) => api.post("/employees", data),
  remove: (id) => api.delete(`/employees/${id}`),
};

export const attendanceApi = {
  mark: (data) => api.post("/attendance", data),
  get: (employeeId, params) =>
    api.get(`/attendance/${employeeId}`, { params }),
};

export const dashboardApi = {
  get: () => api.get("/dashboard"),
};

export default api;
