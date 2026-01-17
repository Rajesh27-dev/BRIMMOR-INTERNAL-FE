import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const MainLayout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box display="flex" height="100vh" bgcolor="background.default">
      <Sidebar isMobile={isMobile} />
      <Box flex={1} display="flex" flexDirection="column">
        <Topbar isMobile={isMobile} />
        <Box p={3} flex={1} overflow="auto">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
