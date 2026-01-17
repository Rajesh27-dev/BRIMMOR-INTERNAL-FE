import { Grid, Typography, Button } from "@mui/material";
import GlassCard from "../../../shared/components/GlassCard";

const Orgs = () => (
  <>
    <Typography variant="h4" mb={3}>
      Organizations
    </Typography>

    <Button variant="contained" sx={{ mb: 3 }}>
      + Create Organization
    </Button>

    <Grid container spacing={3}>
      {[1, 2, 3].map((i) => (
        <Grid>
          <GlassCard>
            <Typography fontWeight={600}>
              Org {i}
            </Typography>
            <Typography color="text.secondary">
              Users: 12 • Roles: 4
            </Typography>
          </GlassCard>
        </Grid>
      ))}
    </Grid>
  </>
);

export default Orgs;
