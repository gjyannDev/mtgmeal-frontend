import { create } from "zustand";
import type { AdminHeaderState } from "../types/dashboard.types";

export const useAdminHeaderStore = create<AdminHeaderState>((set) => ({
  title: "Admin Dashboard",
  titleDescription: "",

  setTitle: (title) => set({ title }),
  setTitleDes: (titleDescription) => set({ titleDescription }),
}));
