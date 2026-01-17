import { Typography, Chip, Box } from "@mui/material";
import type { Role } from "../../types/role.type";
import GlassCard from "../../../../shared/components/GlassCard";

const RoleCard = ({ role }: { role: Role }) => (
  <GlassCard>
    <Typography fontWeight={600}>{role.name}</Typography>

    <Typography color="text.secondary" fontSize={14}>
      Permissions: {role.permissionIds.length}
    </Typography>

    <Box mt={2} display="flex" gap={1}>
      <Chip size="small" label={role.scope} />
      <Chip
        size="small"
        label={role.status}
        color={role.status === "ACTIVE" ? "success" : "default"}
      />
    </Box>
  </GlassCard>
);

export default RoleCard;
