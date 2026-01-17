import axios from "axios";
import type { Org } from "../types/org";

const BASE = import.meta.env.VITE_API_BASE;

export const orgApi = {
  list: async (): Promise<Org[]> => {
    const res = await axios.get(`${BASE}/orgs`);
    return res.data;
  },

  create: async (name: string): Promise<Org> => {
    const res = await axios.post(`${BASE}/orgs`, { name });
    return res.data;
  },

  getById: async (orgId: string): Promise<Org> => {
    const res = await axios.get(`${BASE}/orgs/${orgId}`);
    return res.data;
  },
};
