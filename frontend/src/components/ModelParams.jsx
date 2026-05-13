import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Slider from "@mui/material/Slider";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import { MODELS } from "../constants";

function SliderCard({
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
  hintLeft,
  hintRight,
}) {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ pb: "16px !important" }}>
        <Stack
          direction="row"
          mb={2}
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography
            variant="caption"
            fontWeight={700}
            textTransform="uppercase"
            letterSpacing="0.09em"
            color="text.secondary"
          >
            {label}
          </Typography>
          <Chip
            label={display}
            size="small"
            color="primary"
            variant="outlined"
            sx={{
              fontFamily: "monospace",
              fontWeight: 700,
              fontSize: 12,
              height: 24,
            }}
          />
        </Stack>

        <Slider
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(_, v) => onChange(v)}
          size="small"
          sx={{ mb: 0.5 }}
        />

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
          mt={0.75}
        >
          <Typography variant="caption" color="text.disabled">
            {hintLeft}
          </Typography>
          <Typography variant="caption" color="text.disabled">
            {hintRight}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function ModelParams({
  temperature,
  onTemperature,
  topP,
  onTopP,
  model,
  onModel,
  maxTokens,
  onMaxTokens,
}) {
  return (
    <Box>
      <Typography
        variant="overline"
        color="text.secondary"
        display="block"
        mb={1.5}
      >
        04 · Model Parameters
      </Typography>

      <Grid container spacing={2} alignItems="stretch">
        <Grid size={3}>
          <SliderCard
            label="Temperature"
            display={temperature.toFixed(1)}
            min={0}
            max={1}
            step={0.1}
            value={temperature}
            onChange={onTemperature}
            hintLeft="Deterministic"
            hintRight="Creative"
          />
        </Grid>

        <Grid size={3}>
          <SliderCard
            label="Top-P"
            display={topP.toFixed(1)}
            min={0.1}
            max={1}
            step={0.1}
            value={topP}
            onChange={onTopP}
            hintLeft="Focused"
            hintRight="Diverse"
          />
        </Grid>

        <Grid size={3}>
          <Card variant="outlined" sx={{ height: "100%" }}>
            <CardContent sx={{ pb: "16px !important" }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="caption"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="0.09em"
                  color="text.secondary"
                >
                  Model
                </Typography>
              </Stack>
              <FormControl fullWidth size="small">
                <Select value={model} onChange={(e) => onModel(e.target.value)}>
                  {MODELS.map((m) => (
                    <MenuItem key={m.value} value={m.value}>
                      {m.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={3}>
          <SliderCard
            label="Max Tokens"
            display={maxTokens}
            min={500}
            max={4000}
            step={500}
            value={maxTokens}
            onChange={onMaxTokens}
            hintLeft="500"
            hintRight="4000"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
