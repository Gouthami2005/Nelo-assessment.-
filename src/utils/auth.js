// src/utils/auth.js

export const login = () => {
  sessionStorage.setItem("isAuthenticated", "true");
};

export const logout = () => {
  sessionStorage.removeItem("isAuthenticated");
};

export const isAuthenticated = () => {
  return sessionStorage.getItem("isAuthenticated") === "true";
};
