import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("yeet-chat-theme") || "light",
  setTheme: (theme) => {
    localStorage.setItem("yeet-chat-theme", theme);
    set({ theme });
  },
}));
