import { create } from "zustand";

const useStatusStore = create((set) => ({
  status: "online",
  setStatus: (status) => set({ status }),
}));

export default useStatusStore;
