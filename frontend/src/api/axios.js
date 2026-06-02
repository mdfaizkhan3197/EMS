import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://ems-backend-nxnw.onrender.com/api",
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosInstance;