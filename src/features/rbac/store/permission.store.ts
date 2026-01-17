import { create } from "zustand";
import { permissionApi } from "../api/permission.api";
import type { Permission } from "../types/permission.type";

interface PermissionState {
  permissions: Permission[];
  selectedOrgId: string | null; // null = GLOBAL
  loading: boolean;

  setOrg: (orgId: string | null) => void;
  fetchPermissions: () => Promise<void>;
  createPermission: (data: Partial<Permission>) => Promise<void>;
}

export const usePermissionStore = create<PermissionState>((set, get) => ({
  permissions: [],
  selectedOrgId: null,
  loading: false,

  setOrg: (orgId) => set({ selectedOrgId: orgId }),

  fetchPermissions: async () => {
    set({ loading: true });
    const data = await permissionApi.list(get().selectedOrgId);
    set({ permissions: data, loading: false });
  },

  createPermission: async (data) => {
    await permissionApi.create(data);
    await get().fetchPermissions();
  },
}));
