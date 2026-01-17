export interface Role {
  roleId: string;
  name: string;
  scope: "GLOBAL" | "ORG";
  orgId: string | null;
  permissionIds: string[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}
