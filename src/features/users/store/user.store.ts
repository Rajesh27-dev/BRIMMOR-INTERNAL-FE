import { create } from "zustand";
import { userApi } from "../api/user.api";
import type { AdminUser } from "../types/user.types";

interface UserState {
  users: AdminUser[];
  selectedOrgId: string | null;
  loading: boolean;

  setOrg: (orgId: string | null) => void;
  fetchUsers: () => Promise<void>;
  createUser: (data: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  assignUser: (payload: {
    firebaseUid: string;
    orgId: string;
    roleIds: string[];
  }) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  selectedOrgId: null,
  loading: false,

  setOrg: (orgId) => set({ selectedOrgId: orgId }),

  fetchUsers: async () => {
    set({ loading: true });
    const data = await userApi.list();

    const filtered = get().selectedOrgId
      ? data.filter((u) => u.orgId === get().selectedOrgId)
      : data;

    set({ users: filtered, loading: false });
  },

  createUser: async (data) => {
    await userApi.create(data);
    await get().fetchUsers();
  },

  assignUser: async (payload) => {
    await userApi.assignToOrg(payload);
    await get().fetchUsers();
  },
}));
