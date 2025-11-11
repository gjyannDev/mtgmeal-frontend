import axios from "axios";

const options = {
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5173",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
};

const api = axios.create(options);

export default api;
