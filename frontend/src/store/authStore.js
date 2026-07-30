import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null, 
  token: null,
  isAuthenticated: false,
  isLoading: true,

  checkAuth: async () => {
    try {
      const token = localStorage.getItem("green-csjmu-token");
      const userRaw = localStorage.getItem("green-csjmu-user");

      if (!token || !userRaw) {
        set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        return;
      }

      set({ user: JSON.parse(userRaw), token, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  setUser: (userData) => set({ user: userData, isAuthenticated: true, isLoading: false }),

  login: (userData, token) => {
    if (token) {
      localStorage.setItem("green-csjmu-token", token);
    }
    localStorage.setItem("green-csjmu-user", JSON.stringify(userData));
    set({ user: userData, token: token || null, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    localStorage.removeItem("green-csjmu-token");
    localStorage.removeItem("green-csjmu-user");
    set({ user: null, token: null, isAuthenticated: false, isLoading: false });
  }
}));

export default useAuthStore;
