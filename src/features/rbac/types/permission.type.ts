export interface Permission {
  permissionId: string;
  code: string;
  name: string;
  description: string;
  scope: "GLOBAL" | "ORG";
  orgId: string | null;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}
