import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

export default function SiteSelector({
  sites,
  selected,
  onToggle,
  onSelectAll,
  onClear,
}) {
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        mb={1.5}
      >
        <Typography variant="overline" color="text.secondary">
          Sites · {selected.length}/{sites.length} selected
        </Typography>
        <Stack direction="row" spacing={0.5}>
          <Button size="small" onClick={onSelectAll}>
            All
          </Button>
          <Button size="small" color="inherit" onClick={onClear}>
            Clear
          </Button>
        </Stack>
      </Stack>

      <Stack direction="row" flexWrap="wrap" gap={1}>
        {sites.map((site) => (
          <Chip
            key={site}
            label={site}
            clickable
            onClick={() => onToggle(site)}
            color={selected.includes(site) ? "primary" : "default"}
            variant={selected.includes(site) ? "filled" : "outlined"}
            sx={{ fontFamily: "monospace", fontSize: 12 }}
          />
        ))}
      </Stack>
    </Box>
  );
}
