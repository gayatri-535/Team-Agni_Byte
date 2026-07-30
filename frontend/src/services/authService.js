import api from "../api/axios";

export const registerRequest = (credentials) => {
  return api.post("/api/auth/register", credentials);
}

export const loginRequest = (credentials) => {
  return api.post("/api/auth/login", credentials);
};

export const logoutRequest = () => {
  return Promise.resolve();
};

export const refreshTokenRequest = () => {
  return Promise.reject(new Error("Refresh token flow is not configured in this backend"));
};

export const verifyEmailRequest = (token) => {
  return Promise.reject(new Error("Email verification is not configured in this backend"));
}