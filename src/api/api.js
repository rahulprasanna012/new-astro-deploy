import axios from "axios";

const api = axios.create({
  // e.g. http://localhost:5000/api  (include /api if you mount that on the server)
  baseURL: import.meta.env.VITE_API_URL,
  // withCredentials: true, // only if you use cookie auth
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // make sure your login stores under 'token'
  config.headers = config.headers ?? {};
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    // optional compatibility header in case middleware uses it
    config.headers["x-auth-token"] = token;
  }
  return config;
});

export default api;
