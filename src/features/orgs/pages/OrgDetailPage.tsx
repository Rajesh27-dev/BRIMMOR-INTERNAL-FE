import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Typography, Tabs, Tab, Box } from "@mui/material";
import { useOrgStore } from "../store/org.store";

const OrgDetailPage = () => {
  const { orgId } = useParams();
  const { selectedOrg, fetchOrgById } = useOrgStore();

  useEffect(() => {
    if (orgId) fetchOrgById(orgId);
  }, [orgId]);

  if (!selectedOrg) return null;

  return (
    <>
      <Typography variant="h4" mb={1}>
        {selectedOrg.name}
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Org ID: {selectedOrg.orgId}
      </Typography>

      <Tabs value={0}>
        <Tab label="Overview" />
        <Tab label="Configuration" />
        <Tab label="Users" />
        <Tab label="Roles" />
      </Tabs>

      <Box mt={3}>
        <Typography>
          Editable org details will live here.
        </Typography>
      </Box>
    </>
  );
};

export default OrgDetailPage;
