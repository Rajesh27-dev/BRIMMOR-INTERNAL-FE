import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
} from "@mui/material";
import { useState } from "react";
import { usePermissionStore } from "../../store/permission.store";

const CreatePermissionDialog = ({
  open,
  onClose,
  orgId,
}: {
  open: boolean;
  onClose: () => void;
  orgId: string | null;
}) => {
  const createPermission = usePermissionStore((s) => s.createPermission);

  const [form, setForm] = useState({
    code: "",
    name: "",
    description: "",
  });

  const handleCreate = async () => {
    await createPermission({
      ...form,
      scope: orgId ? "ORG" : "GLOBAL",
      orgId,
      status: "ACTIVE",
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Create Permission</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Code"
          margin="dense"
          value={form.code}
          onChange={(e) =>
            setForm({ ...form, code: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Name"
          margin="dense"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Description"
          margin="dense"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <Select
          fullWidth
          disabled
          value={orgId ? "ORG" : "GLOBAL"}
          sx={{ mt: 2 }}
        >
          <MenuItem value="GLOBAL">Global</MenuItem>
          <MenuItem value="ORG">Organization</MenuItem>
        </Select>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleCreate}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreatePermissionDialog;
