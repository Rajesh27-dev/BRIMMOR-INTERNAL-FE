import { Typography, Chip, Box } from "@mui/material";
import GlassCard from "../../../shared/components/GlassCard";
import type { AdminUser } from "../types/user.types";

const UserCard = ({
  user,
  onAssign,
}: {
  user: AdminUser;
  onAssign: () => void;
}) => (
  <GlassCard>
    <Typography fontWeight={600}>{user.name}</Typography>
    <Typography color="text.secondary" fontSize={14}>
      {user.email}
    </Typography>

    <Box mt={2} display="flex" gap={1} flexWrap="wrap">
      {user.roles?.map((r) => (
        <Chip key={r} size="small" label={r} />
      ))}
    </Box>

    <Box mt={2}>
      <Chip
        size="small"
        label={user.status}
        color={user.status === "ACTIVE" ? "success" : "default"}
      />
    </Box>

    <Box mt={2}>
      <Chip
        clickable
        size="small"
        color="primary"
        label="Assign to Org"
        onClick={onAssign}
      />
    </Box>
  </GlassCard>
);

export default UserCard;
