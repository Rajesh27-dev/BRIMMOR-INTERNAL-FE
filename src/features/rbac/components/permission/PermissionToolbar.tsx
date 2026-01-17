import {
  Box,
  Button,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

interface Props {
  orgs: { orgId: string; name: string }[];
  value: string | null;
  onChange: (v: string | null) => void;
  onCreate: () => void;
}

const PermissionToolbar = ({
  orgs,
  value,
  onChange,
  onCreate,
}: Props) => {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mb={3}
      flexWrap="wrap"
      gap={2}
    >
      <Box>
        <Typography variant="h4" fontWeight={700}>
          Permissions
        </Typography>

        <Select
          size="small"
          value={value ?? "GLOBAL"}
          onChange={(e) =>
            onChange(
              e.target.value === "GLOBAL"
                ? null
                : e.target.value
            )
          }
          sx={{ mt: 1, minWidth: 220 }}
        >
          <MenuItem value="GLOBAL">🌍 Global</MenuItem>
          {orgs.map((o) => (
            <MenuItem key={o.orgId} value={o.orgId}>
              🏢 {o.name}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <Button variant="contained" onClick={onCreate}>
        + Create Permission
      </Button>
    </Box>
  );
};

export default PermissionToolbar;
