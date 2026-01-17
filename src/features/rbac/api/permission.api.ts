import axios from "axios";
import type { Permission } from "../types/permission.type";

const BASE = "http://localhost:8081";

export const permissionApi = {
  list: async (orgId: string | null): Promise<Permission[]> => {
    const res = await axios.get(`${BASE}/permissions`, {
      params: { orgId },
    });
    return res.data;
  },

  create: async (data: Partial<Permission>): Promise<Permission> => {
    const res = await axios.post(`${BASE}/permissions`, data);
    return res.data;
  },
};
