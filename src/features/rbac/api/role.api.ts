import axios from "axios";
import type { Role } from "../types/role.type";

const BASE = "http://localhost:8081";

export const roleApi = {
  list: async (orgId?: string | null): Promise<Role[]> => {
    const res = await axios.get(`${BASE}/roles`, {
      params: orgId ? { scope: "ORG", orgId } : { scope: "GLOBAL" },
    });
    return res.data;
  },

  create: async (data: {
    name: string;
    scope: "GLOBAL" | "ORG";
    orgId?: string | null;
    permissionIds: string[];
  }) => {
    const res = await axios.post(`${BASE}/roles`, data);
    return res.data;
  },

  update: async (id: string, data: any) => {
    const res = await axios.put(`${BASE}/roles/${id}`, data);
    return res.data;
  },
};
