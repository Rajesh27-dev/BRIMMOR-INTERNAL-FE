import {
  Box,
  IconButton,
  Avatar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useUIStore } from "../app/uiStore";

const Topbar = ({ isMobile }: { isMobile: boolean }) => {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  return (
    <Box
      px={3}
      py={2}
      display="flex"
      justifyContent="space-between"
      alignItems="center"
    >
      <Box display="flex" alignItems="center" gap={2}>
        <IconButton onClick={toggleSidebar}>
          <MenuIcon />
        </IconButton>
        {!isMobile && (
          <Typography fontWeight={600}>
            Welcome back 👋
          </Typography>
        )}
      </Box>

      <Avatar sx={{ bgcolor: "primary.main" }}>
        A
      </Avatar>
    </Box>
  );
};

export default Topbar;
