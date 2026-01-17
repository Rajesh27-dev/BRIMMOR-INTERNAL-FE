export interface Org {
  orgId: string;
  name: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}
