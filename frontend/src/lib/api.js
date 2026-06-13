import axios from "axios";

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("userInfo"));
  } catch {
    localStorage.removeItem("userInfo");
    return null;
  }
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = getStoredUser()?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("userInfo");
    }
    return Promise.reject(error);
  },
);

export const errorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

export default api;
