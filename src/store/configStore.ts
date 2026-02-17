import { create } from "zustand";

/**
 * Client-side UI preferences. Theme is stored only in the "theme" cookie and
 * hydrated into this store on load (see ThemeProvider). Full app config
 * (language, currency, timezone, notifications) is loaded from the API
 * (GET /profile/config) and edited on the Profile → Config page.
 */
interface ConfigState {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
}

export const useConfigStore = create<ConfigState>()((set) => ({
  theme: "system",
  setTheme: (theme) => set({ theme }),
}));
