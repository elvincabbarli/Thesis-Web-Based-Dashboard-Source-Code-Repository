import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { WCAG_CRITERIA } from "../constants";

export default function CriteriaSelector({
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
          WCAG 2.1 AA Criteria · {selected.length}/{WCAG_CRITERIA.length}{" "}
          selected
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

      <Grid container spacing={0.5}>
        {WCAG_CRITERIA.map((c) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={c.id}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={selected.includes(c.id)}
                  onChange={() => onToggle(c.id)}
                  size="small"
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  {c.label}
                </Typography>
              }
              sx={{
                m: 0,
                px: 1,
                py: 0.5,
                borderRadius: 1,
                width: "100%",
                border: "1px solid",
                borderColor: selected.includes(c.id)
                  ? "primary.light"
                  : "divider",
                bgcolor: selected.includes(c.id)
                  ? "primary.50"
                  : "background.paper",
                transition: "all 0.12s",
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
