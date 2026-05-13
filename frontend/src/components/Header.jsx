import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export default function Header({ onReset }) {
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 1.5 }}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            bgcolor: "#60a5fa",
            flexShrink: 0,
          }}
        />
        <Typography variant="subtitle1" fontWeight={600} color="#f1f5f9">
          WCAG Accessibility Analyser
        </Typography>
        <Typography variant="caption" color="#64748b" sx={{ ml: "auto" }}>
          v1.0 · multi-perspective framework
        </Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<RestartAltIcon />}
          onClick={onReset}
          sx={{
            ml: 2,
            color: "#94a3b8",
            borderColor: "#334155",
            fontSize: 12,
            "&:hover": {
              borderColor: "#60a5fa",
              color: "#60a5fa",
              bgcolor: "transparent",
            },
          }}
        >
          Reset
        </Button>
      </Toolbar>
    </AppBar>
  );
}
