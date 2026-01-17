import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { useRoleStore } from "../store/role.store";
import { useOrgStore } from "../../orgs/store/org.store";
import RoleToolbar from "../components/roles/RoleToolbar";
import RoleCard from "../components/roles/RoleCard";
import CreateRoleDialog from "../components/roles/CreateRoleDialog";

const RolesPage = () => {
  const { roles, selectedOrgId, setOrg, fetchRoles } =
    useRoleStore();
  const { orgs } = useOrgStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchRoles();
  }, [selectedOrgId]);

  return (
    <>
      <RoleToolbar
        orgs={orgs}
        value={selectedOrgId}
        onChange={setOrg}
        onCreate={() => setOpen(true)}
      />

      <Grid container spacing={3}>
        {roles.map((r) => (
          <Grid key={r.roleId}>
            <RoleCard role={r} />
          </Grid>
        ))}
      </Grid>

      <CreateRoleDialog
        open={open}
        onClose={() => setOpen(false)}
        orgId={selectedOrgId}
      />
    </>
  );
};

export default RolesPage;
