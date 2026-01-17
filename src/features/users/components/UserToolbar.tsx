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

const UserToolbar = ({
  orgs,
  value,
  onChange,
  onCreate,
}: Props) => (
  <Box
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    mb={3}
    gap={2}
    flexWrap="wrap"
  >
    <Box>
      <Typography variant="h4" fontWeight={700}>
        Users
      </Typography>

      <Select
        size="small"
        value={value ?? "ALL"}
        onChange={(e) =>
          onChange(
            e.target.value === "ALL"
              ? null
              : e.target.value
          )
        }
        sx={{ mt: 1, minWidth: 220 }}
      >
        <MenuItem value="ALL">All Users</MenuItem>
        {orgs.map((o) => (
          <MenuItem key={o.orgId} value={o.orgId}>
            🏢 {o.name}
          </MenuItem>
        ))}
      </Select>
    </Box>

    <Button variant="contained" onClick={onCreate}>
      + Create User
    </Button>
  </Box>
);

export default UserToolbar;
