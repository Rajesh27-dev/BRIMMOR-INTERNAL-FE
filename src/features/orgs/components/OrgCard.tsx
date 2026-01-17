import { Typography, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import GlassCard from "../../../shared/components/GlassCard";
import type { Org } from "../types/org";

const OrgCard = ({ org }: { org: Org }) => {
  const navigate = useNavigate();

  return (
    <GlassCard
      onClick={() => navigate(`/orgs/${org.orgId}`)}
    //   sx={{ cursor: "pointer" }}
    >
      <Typography fontWeight={600}>{org.name}</Typography>

      <Typography color="text.secondary" fontSize={14}>
        Created: {new Date(org.createdAt).toLocaleDateString()}
      </Typography>

      <Chip
        size="small"
        label={org.status}
        color={org.status === "ACTIVE" ? "success" : "default"}
        sx={{ mt: 2 }}
      />
    </GlassCard>
  );
};

export default OrgCard;
