import { useEffect, useState } from "react";
import { Grid, Button } from "@mui/material";
import { useOrgStore } from "../store/org.store";
import OrgCard from "../components/OrgCard";
import CreateOrgDialog from "../components/CreateOrgDialog";
import PageHeader from "../../../shared/components/PageHeader";

const OrgsListPage = () => {
  const { orgs, fetchOrgs } = useOrgStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchOrgs();
  }, []);

  return (
    <>
      <PageHeader
        title="Organizations"
        action={
          <Button variant="contained" onClick={() => setOpen(true)}>
            + Create Organization
          </Button>
        }
      />

      <Grid container spacing={3}>
        {orgs.map((org) => (
          <Grid key={org.orgId}>
            <OrgCard org={org} />
          </Grid>
        ))}
      </Grid>

      <CreateOrgDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default OrgsListPage;
