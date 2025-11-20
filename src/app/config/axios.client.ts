import axios from "axios";
import queryClient from "./query.client";
import { UNAUTHORIZED } from "@/constants/https";
import { navigate } from "@/lib/navigation";

const options = {
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
};

// create a separate client for refreshing the access token
// to avoid infinite loops with the error interceptor
const TokenRefreshClient = axios.create(options);
TokenRefreshClient.interceptors.response.use((response) => response.data);

const API = axios.create(options);

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error || {};
    if (!response) return Promise.reject(error);

    const { status, data } = response || {};

    // try to refresh the access token behind the scenes
    if (status === UNAUTHORIZED && data?.errorCode === "AUTH_INVALID_ACCESS_TOKEN") {
      const originalRequest = config;

      // avoid infinite retry loop
      if (!originalRequest._retry) {
        originalRequest._retry = true;
        try {
          // refresh the access token, then retry the original request using the main API instance
          await TokenRefreshClient.get("/auth/refresh");
          // retry with the main API so any request interceptors (e.g. adding auth header) run
          return API(originalRequest);
        } catch (err: unknown) {
          // handle refresh errors by clearing the query cache & redirecting to login
          queryClient.clear();
          navigate("/signin", {
            state: {
              redirectUrl: window.location.pathname,
            },
          });
        }
      }
    }

    return Promise.reject({ status, ...data });
  }
);

export default API;
