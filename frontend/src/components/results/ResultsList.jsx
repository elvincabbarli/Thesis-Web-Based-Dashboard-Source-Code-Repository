import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import DownloadIcon from "@mui/icons-material/Download";
import ResultCard from "./ResultCard";

export default function ResultsList({ results, onExport }) {
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{marginBottom: "20px"}}
      >
        <Typography variant="overline" color="text.secondary">
          Results · {results.length} site{results.length !== 1 ? "s" : ""}
        </Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={onExport}
          sx={{marginLeft: "5px"}}
        >
          Export JSON
        </Button>
      </Stack>

      {results.map((r, i) => (
        <ResultCard key={i} siteData={r} />
      ))}
    </Box>
  );
}
