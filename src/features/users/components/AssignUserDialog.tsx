import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Box,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useUserStore } from "../store/user.store";
import type { AdminUser } from "../types/user.types";
import { useRoleStore } from "../../rbac/store/role.store";

const AssignUserDialog = ({
  open,
  onClose,
  user,
  orgs,
}: {
  open: boolean;
  onClose: () => void;
  user: AdminUser | null;
  orgs: { orgId: string; name: string }[];
}) => {
  const assignUser = useUserStore((s) => s.assignUser);
  const { roles, setOrg, fetchRoles } = useRoleStore();

  const [orgId, setOrgId] = useState<string>("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);

  // ✅ RESET STATE WHEN DIALOG OPENS
  useEffect(() => {
    if (open) {
      setOrgId("");
      setSelectedRoles([]);
      setOrg(null);
    }
  }, [open]);

  // ✅ FETCH ROLES WHEN ORG CHANGES
  useEffect(() => {
    if (orgId) {
      setOrg(orgId);
      fetchRoles();
      setSelectedRoles([]); // VERY IMPORTANT
    }
  }, [orgId]);

  const toggleRole = (id: string) => {
    setSelectedRoles((prev) =>
      prev.includes(id)
        ? prev.filter((r) => r !== id)
        : [...prev, id]
    );
  };

  const handleAssign = async () => {
    if (!user || !orgId || selectedRoles.length === 0) return;

    await assignUser({
      firebaseUid: user.firebaseUid!,
      orgId,
      roleIds: selectedRoles,
    });


    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Assign User to Organization</DialogTitle>

      <DialogContent>
        <Typography fontWeight={600}>
          {user?.email}
        </Typography>

        <Select
          fullWidth
          value={orgId}
          onChange={(e) => setOrgId(e.target.value)}
          sx={{ mt: 2 }}
          displayEmpty
        >
          <MenuItem value="" disabled>
            Select Organization
          </MenuItem>

          {orgs.map((o) => (
            <MenuItem key={o.orgId} value={o.orgId}>
              {o.name}
            </MenuItem>
          ))}
        </Select>

        {orgId && (
          <>
            <Typography mt={3} mb={1} fontWeight={600}>
              Assign Roles
            </Typography>

            <Box
              display="grid"
              gridTemplateColumns="repeat(auto-fill,minmax(250px,1fr))"
              gap={1}
            >
              {roles.map((r) => (
                <FormControlLabel
                  key={r.roleId}
                  control={
                    <Checkbox
                      checked={selectedRoles.includes(r.roleId)}
                      onChange={() => toggleRole(r.roleId)}
                    />
                  }
                  label={r.name}
                />
              ))}
            </Box>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          disabled={!orgId || selectedRoles.length === 0}
          onClick={handleAssign}
        >
          Assign
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignUserDialog;
