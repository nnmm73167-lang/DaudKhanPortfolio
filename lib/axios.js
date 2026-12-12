import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true, // Cookies / session bhejne ke liye
});

// Request Interceptor: Har request ke saath Auth Token (agar localStorage mein ho) attach karega
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Agar FormData (image upload) bhej rahe hain toh Content-Type browser ko khud set karne dein
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Seedha response.data return karega (jaisa aapke Home.jsx mein use hua hai)
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    return Promise.reject(new Error(message));
  },
);

export default api;
