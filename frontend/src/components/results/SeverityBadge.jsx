import Chip from "@mui/material/Chip";

const CONFIG = {
  High: { color: "error" },
  Medium: { color: "warning" },
  Low: { color: "default" },
};

export default function SeverityBadge({ level }) {
  const { color } = CONFIG[level] || CONFIG.Low;
  return (
    <Chip
      label={level}
      color={color}
      size="small"
      sx={{ fontSize: 10, height: 20, fontWeight: 600 }}
    />
  );
}
