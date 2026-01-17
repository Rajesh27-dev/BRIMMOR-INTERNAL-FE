import { Typography, Chip, Box } from "@mui/material";
import GlassCard from "../../../../shared/components/GlassCard";
import type { Permission } from "../../types/permission.type";

const PermissionCard = ({ p }: { p: Permission }) => (
  <GlassCard>
    <Typography fontWeight={600}>{p.name}</Typography>

    <Typography color="text.secondary" fontSize={14}>
      {p.description}
    </Typography>

    <Box mt={2} display="flex" gap={1}>
      <Chip size="small" label={p.scope} />
      <Chip
        size="small"
        label={p.status}
        color={p.status === "ACTIVE" ? "success" : "default"}
      />
    </Box>
  </GlassCard>
);

export default PermissionCard;
