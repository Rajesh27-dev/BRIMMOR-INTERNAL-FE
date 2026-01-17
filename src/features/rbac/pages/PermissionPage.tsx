import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { usePermissionStore } from "../store/permission.store";
import PermissionCard from "../components/permission/PermissionCard";
import PermissionToolbar from "../components/permission/PermissionToolbar";
import CreatePermissionDialog from "../components/permission/CreatePermissionDialog";
import { useOrgStore } from "../../orgs/store/org.store";

const PermissionsPage = () => {
  const { permissions, selectedOrgId, setOrg, fetchPermissions } =
    usePermissionStore();
  const { orgs } = useOrgStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchPermissions();
  }, [selectedOrgId]);

  return (
    <>
      <PermissionToolbar
        orgs={orgs}
        value={selectedOrgId}
        onChange={setOrg}
        onCreate={() => setOpen(true)}
      />

      <Grid container spacing={3}>
        {permissions.map((p) => (
          <Grid key={p.permissionId}>
            <PermissionCard p={p} />
          </Grid>
        ))}
      </Grid>

      <CreatePermissionDialog
        open={open}
        onClose={() => setOpen(false)}
        orgId={selectedOrgId}
      />
    </>
  );
};

export default PermissionsPage;
