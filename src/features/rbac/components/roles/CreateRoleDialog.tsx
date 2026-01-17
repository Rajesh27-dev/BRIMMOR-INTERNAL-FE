import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useRoleStore } from "../../store/role.store";
import { usePermissionStore } from "../../store/permission.store";

const CreateRoleDialog = ({
  open,
  onClose,
  orgId,
}: {
  open: boolean;
  onClose: () => void;
  orgId: string | null;
}) => {
  const createRole = useRoleStore((s) => s.createRole);
  const { permissions, setOrg, fetchPermissions } =
    usePermissionStore();

  const [name, setName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    setOrg(orgId);
    fetchPermissions();
  }, [orgId]);

  const toggle = (id: string) => {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );
  };

  const handleCreate = async () => {
    await createRole({
      name,
      scope: orgId ? "ORG" : "GLOBAL",
      orgId,
      permissionIds: selected,
    });
    setName("");
    setSelected([]);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Create Role</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Role Name"
          margin="dense"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Typography mt={3} mb={1} fontWeight={600}>
          Assign Permissions
        </Typography>

        <Box
          display="grid"
          gridTemplateColumns="repeat(auto-fill,minmax(250px,1fr))"
          gap={1}
        >
          {permissions.map((p) => (
            <FormControlLabel
              key={p.permissionId}
              control={
                <Checkbox
                  checked={selected.includes(p.permissionId)}
                  onChange={() => toggle(p.permissionId)}
                />
              }
              label={p.name}
            />
          ))}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          disabled={!name || selected.length === 0}
          onClick={handleCreate}
        >
          Create Role
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateRoleDialog;
