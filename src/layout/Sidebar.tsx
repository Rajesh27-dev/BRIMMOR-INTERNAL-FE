import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { appRoutes } from "../app/routes";
import { useUIStore } from "../app/uiStore";

const SidebarContent = ({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) => (
  <Box
    height="100%"
    p={2}
    sx={{
      background: "linear-gradient(180deg,#4f46e5,#4338ca)",
      color: "#fff",
    }}
  >
    {!collapsed && (
      <Box fontSize={22} fontWeight={700} mb={4}>
        Org Platform
      </Box>
    )}

    <List>
      {appRoutes
        .filter((r) => !r.hideInMenu)
        .map((route) => (
          <Tooltip
            key={route.path}
            title={collapsed ? route.label : ""}
            placement="right"
          >
            <ListItemButton
              component={NavLink}
              to={route.path}
              onClick={onNavigate}
              sx={{
                borderRadius: 2,
                mb: 1,
                justifyContent: collapsed ? "center" : "flex-start",
                "&.active": {
                  background: "rgba(255,255,255,0.2)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#fff",
                  minWidth: collapsed ? "auto" : 40,
                }}
              >
                {route.icon}
              </ListItemIcon>

              {!collapsed && (
                <ListItemText primary={route.label} />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
    </List>
  </Box>
);

const Sidebar = ({ isMobile }: { isMobile: boolean }) => {
  const { sidebarOpen, closeSidebar } = useUIStore();

  if (isMobile) {
    return (
      <Drawer
        open={sidebarOpen}
        onClose={closeSidebar}
        PaperProps={{ sx: { width: 260 } }}
      >
        <SidebarContent collapsed={false} onNavigate={closeSidebar} />
      </Drawer>
    );
  }

  return (
    <Box
      width={sidebarOpen ? 260 : 80}
      sx={{ transition: "width 0.3s ease" }}
    >
      <SidebarContent collapsed={!sidebarOpen} />
    </Box>
  );
};

export default Sidebar;
