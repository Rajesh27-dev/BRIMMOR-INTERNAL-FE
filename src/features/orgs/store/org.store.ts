import { create } from "zustand";
import { orgApi } from "../api/org.api";
import type { Org } from "../types/org";

interface OrgState {
  orgs: Org[];
  selectedOrg?: Org;
  loading: boolean;

  fetchOrgs: () => Promise<void>;
  createOrg: (name: string) => Promise<void>;
  fetchOrgById: (orgId: string) => Promise<void>;
}

export const useOrgStore = create<OrgState>((set) => ({
  orgs: [],
  loading: false,

  fetchOrgs: async () => {
    set({ loading: true });
    const orgs = await orgApi.list();
    set({ orgs, loading: false });
  },

  createOrg: async (name) => {
    const org = await orgApi.create(name);
    set((s) => ({ orgs: [org, ...s.orgs] }));
  },

  fetchOrgById: async (orgId) => {
    set({ loading: true });
    const org = await orgApi.getById(orgId);
    set({ selectedOrg: org, loading: false });
  },
}));
