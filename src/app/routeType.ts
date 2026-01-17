// import { ReactNode } from "react";

import type { ReactNode } from "react";

export interface AppRoute {
  path: string;
  label: string;
  element: ReactNode;
  icon?: ReactNode;

  // 🔐 RBAC (future-ready)
  permissions?: string[];
  roles?: string[];
  hideInMenu?: boolean;
}
