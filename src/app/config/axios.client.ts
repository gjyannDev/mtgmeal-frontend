import { UNAUTHORIZED } from "@/constants/https";
import { navigate } from "@/lib/navigation";
import axios from "axios";
import queryClient from "./query.client";

const options = {
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
};

let authFailureInProgress = false;

const TokenRefreshClient = axios.create(options);
TokenRefreshClient.interceptors.response.use((response) => {
  authFailureInProgress = false;
  return response.data;
});

const API = axios.create(options);

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error || {};
    if (!response) return Promise.reject(error);

    const { status, data } = response;
    const originalRequest = config;

    if (!originalRequest) return Promise.reject(error);

    if (originalRequest.url?.includes("/api/auth/refresh")) {
      handleAuthFailure();
      return Promise.reject(error);
    }

    if (
      status === UNAUTHORIZED &&
      data?.errorCode === "AUTH_INVALID_ACCESS_TOKEN"
    ) {
      if (originalRequest._retry) {
        handleAuthFailure();
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        await TokenRefreshClient.get("/api/auth/refresh");
        return API(originalRequest);
      } catch (err) {
        handleAuthFailure();
        return Promise.reject(err);
      }
    }

    if (
      status === UNAUTHORIZED &&
      data?.errorCode === "MISSING_REFRESH_TOKEN"
    ) {
      handleAuthFailure();
    }

    return Promise.reject({ status, ...data });
  },
);

function handleAuthFailure() {
  if (authFailureInProgress) return;
  authFailureInProgress = true;

  queryClient.clear();

  const currentPath = window.location.pathname;

  const publicPaths = ["/signin", "/password/reset", "/password/forgot"];

  const isPublicPath = publicPaths.some((path) => currentPath.startsWith(path));

  if (!isPublicPath) {
    navigate("/signin", {
      state: {
        redirectUrl: currentPath,
      },
    });
  }
}

export default API;
