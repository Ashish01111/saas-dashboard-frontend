
import axios from "axios";

const api = axios.create({
  baseURL: "https://saas-dashboard-backend-uzm3.onrender.com/api",
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.authorization = `Bearer ${token}`;
  return req;
});

// Central 401 handler (optional but recommended)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Don't hard reload from random pages — do one consistent behavior
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // But better: handle via UI routing in components.
    }
    return Promise.reject(err);
  }
);

export default api;