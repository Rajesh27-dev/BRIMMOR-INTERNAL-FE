import axios from "axios";
import type { AdminUser } from "../types/user.types";

const BASE = "http://localhost:8080";

export const userApi = {
  list: async (): Promise<AdminUser[]> => {
    const res = await axios.get(`${BASE}/admin/users`);
    return res.data;
  },

  create: async (data: {
    name: string;
    email: string;
    password: string;
  }): Promise<AdminUser> => {
    const res = await axios.post(`${BASE}/admin/users`, data);
    return res.data;
  },

  assignToOrg: async (payload: {
    firebaseUid: string;
    orgId: string;
    roleIds: string[];
  }) => {
    await axios.post(
      `${BASE}/admin/user-org-roles`,
      payload
    );
  },

};
