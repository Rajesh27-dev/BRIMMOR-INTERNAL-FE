export interface AdminUser {
  firebaseUid: string;
  userId: string;
  name: string;
  email: string;
  status: "ACTIVE" | "INACTIVE";
  orgId?: string | null;
  roles?: string[];
}
