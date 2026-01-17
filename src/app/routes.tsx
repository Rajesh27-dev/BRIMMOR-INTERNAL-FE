import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import type { AppRoute } from "./routeType";
import OrgsListPage from "../features/orgs/pages/OrgsListPage";
import OrgDetailPage from "../features/orgs/pages/OrgDetailPage";
import PermissionsPage from "../features/rbac/pages/PermissionPage";
import RolesPage from "../features/rbac/pages/RolesPage";
import UsersPage from "../features/users/pages/UsersPage";
export const appRoutes: AppRoute[] = [
  {
    path: "/orgs",
    label: "Organizations",
    icon: <BusinessIcon />,
    element: <OrgsListPage />,
  },
  {
    path: "/orgs/:orgId",
    label: "Organizations",
    hideInMenu: true,
    element: <OrgDetailPage />,
  },
  {
    path: "/users",
    label: "Users",
    icon: <PeopleIcon />,
    element:<UsersPage/>,
    permissions: ["user.read"],
  },
  {
    path: "/roles",
    label: "Roles",
    icon: <SecurityIcon />,
    element: <RolesPage />,
    permissions: ["role.read"],
  },
  {
    path: "/permissions",
    label: "Permissions",
    icon: <LockIcon />,
    element: <PermissionsPage />,
    roles: ["SUPER_ADMIN"],
  },
];
