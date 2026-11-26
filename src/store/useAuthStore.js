import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: {
        name: "Super Admin",
        email: "admin@wegostores.com",
        role: "super_admin",
      },
      token: localStorage.getItem("token") || null,

      setAuth: (user, token) => {
        if (token) localStorage.setItem("token", token);
        set({ user, token });
      },

      setLogout: () => {
        localStorage.removeItem("token");
        set({ user: null, token: null });
      },
    }),
    { name: "wego-auth-storage" }
  )
);

export default useAuthStore;
