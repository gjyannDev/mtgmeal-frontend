import axios from "axios";

const options = {
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
};

const api = axios.create(options);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const { status, data } = error.message;

    return Promise.reject({ status, ...data });
  }
);

export default api;
