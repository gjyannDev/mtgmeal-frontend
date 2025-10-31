import axios from "axios";

//TODO: Need to do something on the timeout and axios configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5173",
  withCredentials: true,
  timeout: 10000,
});

export default api;
