// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:3001/api"   // ✅ FIXED
// });

// api.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     req.headers.authorization = `Bearer ${token}`;  // ✅ FIXED
//   }

//   return req;
// });

// export default api;



import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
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