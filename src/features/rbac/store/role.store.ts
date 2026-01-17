import { create } from "zustand";
import { roleApi } from "../api/role.api";
import type { Role } from "../types/role.type";

interface RoleState {
  roles: Role[];
  selectedOrgId: string | null;
  loading: boolean;

  setOrg: (orgId: string | null) => void;
  fetchRoles: () => Promise<void>;
  createRole: (data: {
    name: string;
    scope: "GLOBAL" | "ORG";
    orgId?: string | null;
    permissionIds: string[];
  }) => Promise<void>;
}

export const useRoleStore = create<RoleState>((set, get) => ({
  roles: [],
  selectedOrgId: null,
  loading: false,

  setOrg: (orgId) => set({ selectedOrgId: orgId }),

  fetchRoles: async () => {
    set({ loading: true });
    const roles = await roleApi.list(get().selectedOrgId);
    set({ roles, loading: false });
  },

  createRole: async (data) => {
    await roleApi.create(data);
    await get().fetchRoles();
  },
}));
