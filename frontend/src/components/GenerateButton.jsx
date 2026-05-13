import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

export default function GenerateButton({
  onClick,
  disabled,
  generating,
  progress,
}) {
  const pct = progress.total
    ? Math.round((progress.current / progress.total) * 100)
    : 0;

  return (
    <Box>
      <Button
        variant="contained"
        size="large"
        fullWidth
        disabled={disabled}
        onClick={onClick}
        startIcon={generating ? <HourglassEmptyIcon /> : <PlayArrowIcon />}
        sx={{ py: 1.5, fontSize: 14, fontWeight: 600, borderRadius: 2 }}
      >
        {generating
          ? `Analysing site ${progress.current} of ${progress.total} — ${progress.log}`
          : "Start Analysis"}
      </Button>

      {generating && (
        <Box mt={1}>
          <LinearProgress
            variant="determinate"
            value={pct}
            sx={{ borderRadius: 1, height: 6 }}
          />
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ mt: 0.5, display: "block", textAlign: "right" }}
          >
            {pct}%
          </Typography>
        </Box>
      )}
    </Box>
  );
}
