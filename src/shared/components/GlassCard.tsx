import { Paper } from "@mui/material";

const GlassCard = ({ children,onClick }: { children: React.ReactNode,onClick?:any }) => (
  <Paper
    sx={{
      p: 3,
      background:
        "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(255,255,255,0.6))",
    }}
    onClick={onClick}
  >
    {children}
  </Paper>
);

export default GlassCard;
