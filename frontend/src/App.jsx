import { useState, useCallback } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";

import { WCAG_CRITERIA, API_URL, FALLBACK_DATA } from "./constants";
import { parseXlsx, buildPrompt, safeParseJSON, exportJSON } from "./utils";

import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import SiteSelector from "./components/SiteSelector";
import CriteriaSelector from "./components/CriteriaSelector";
import ModelParams from "./components/ModelParams";
import GenerateButton from "./components/GenerateButton";
import ResultsList from "./components/results/ResultsList";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563eb",
      light: "#60a5fa",
      dark: "#1d4ed8",
      contrastText: "#fff",
    },
    background: {
      default: "#cbd5e1",
      paper: "#e2e8f0",
    },
    text: {
      primary: "#0f172a",
      secondary: "#334155",
      disabled: "#64748b",
    },
    divider: "#94a3b8",
    error: { main: "#b91c1c" },
    warning: { main: "#b45309" },
    success: { main: "#15803d" },
    grey: {
      50: "#e2e8f0",
      100: "#cbd5e1",
      200: "#94a3b8",
      300: "#64748b",
      400: "#475569",
      500: "#334155",
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
    overline: { letterSpacing: "0.1em", fontWeight: 700, fontSize: "0.7rem" },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiCard: { defaultProps: { elevation: 0 } },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: "#1e293b", borderBottom: "1px solid #334155" },
      },
    },
    MuiChip: { styleOverrides: { root: { fontFamily: "monospace" } } },
    MuiButton: {
      styleOverrides: {
        contained: { boxShadow: "none", "&:hover": { boxShadow: "none" } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: "#e2e8f0" } },
    },
  },
});

export default function App() {
  const [files, setFiles] = useState({ user: null, expert: null, auto: null });
  const [parsedData, setParsedData] = useState({
    user: null,
    expert: null,
    auto: null,
  });
  const [detectedSites, setDetectedSites] = useState([]);
  const [selectedSites, setSelectedSites] = useState([]);
  const [selectedCriteria, setSelectedCriteria] = useState(
    WCAG_CRITERIA.map((c) => c.id),
  );

  const [temperature, setTemperature] = useState(0.2);
  const [topP, setTopP] = useState(0.8);
  const [model, setModel] = useState("gemini-2.0-flash");
  const [maxTokens, setMaxTokens] = useState(2000);

  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, log: "" });
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleFile = useCallback(async (key, file) => {
    try {
      const data = await parseXlsx(file);
      setFiles((f) => ({ ...f, [key]: file }));
      setParsedData((p) => ({ ...p, [key]: data }));
      if (key === "user") {
        const sites = [
          ...new Set(data.map((r) => r.site).filter((s) => s && s !== "nan")),
        ];
        setDetectedSites(sites);
        setSelectedSites(sites);
      }
    } catch (e) {
      setError(`Error reading ${file.name}: ${e.message}`);
    }
  }, []);

  const toggleSite = (site) =>
    setSelectedSites((prev) =>
      prev.includes(site) ? prev.filter((s) => s !== site) : [...prev, site],
    );

  const toggleCriterion = (id) =>
    setSelectedCriteria((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );

  const generate = async () => {
    if (!parsedData.user || !parsedData.expert || !parsedData.auto) {
      setError("Please upload all three data files.");
      return;
    }
    if (selectedSites.length === 0) {
      setError("Select at least one site.");
      return;
    }
    if (selectedCriteria.length === 0) {
      setError("Select at least one criterion.");
      return;
    }

    setError("");
    setGenerating(true);
    setResults([]);

    const allResults = [];
    let apiFailed = false;

    for (let i = 0; i < selectedSites.length; i++) {
      const site = selectedSites[i];
      setProgress({ current: i + 1, total: selectedSites.length, log: site });

      if (apiFailed && FALLBACK_DATA) {
        const fb = FALLBACK_DATA.sites?.find((s) => s.site === site);
        if (fb) {
          allResults.push(fb);
          setResults([...allResults]);
          continue;
        }
      }

      try {
        const prompt = buildPrompt(
          site,
          parsedData.user,
          parsedData.expert,
          parsedData.auto,
          selectedCriteria,
        );
        const res = await fetch(`${API_URL}/analyze`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model,
            max_tokens: maxTokens,
            temperature,
            site,
            messages: [{ role: "user", content: prompt }],
          }),
        });

        const data = await res.json();
        if (data.error) throw new Error(data.error);

        const text = data.content?.map((b) => b.text || "").join("") || "";
        const parsed = safeParseJSON(text);
        allResults.push(parsed);
        setResults([...allResults]);
      } catch (e) {
        apiFailed = true;
        if (FALLBACK_DATA) {
          const fb = FALLBACK_DATA.sites?.find((s) => s.site === site);
          if (fb) {
            allResults.push(fb);
            setResults([...allResults]);
            continue;
          }
        }
        allResults.push({ site, error: e.message });
        setResults([...allResults]);
      }
    }

    setProgress((p) => ({ ...p, log: "Complete" }));
    setGenerating(false);
  };

  const handleReset = () => {
    setFiles({ user: null, expert: null, auto: null });
    setParsedData({ user: null, expert: null, auto: null });
    setDetectedSites([]);
    setSelectedSites([]);
    setSelectedCriteria(WCAG_CRITERIA.map((c) => c.id));
    setTemperature(0.2);
    setTopP(0.8);
    setModel("gemini-2.0-flash");
    setMaxTokens(2000);
    setGenerating(false);
    setProgress({ current: 0, total: 0, log: "" });
    setResults([]);
    setError("");
  };

  const allFilesLoaded =
    parsedData.user && parsedData.expert && parsedData.auto;
  const canGenerate =
    allFilesLoaded &&
    selectedSites.length > 0 &&
    selectedCriteria.length > 0 &&
    !generating;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header onReset={handleReset} />

      <Box sx={{ mx: "auto", px: 4, py: 4 }}>
        <Stack spacing={4}>
          <Box>
            <Typography
              variant="overline"
              color="text.secondary"
              display="block"
              mb={1.5}
            >
              01 · Data Sources
            </Typography>
            <Grid container spacing={2}>
              <Grid size={4}>
                <UploadZone
                  label="User Data"
                  subLabel="user_data.xlsx"
                  file={files.user}
                  onFile={(f) => handleFile("user", f)}
                />
              </Grid>
              <Grid size={4}>
                <UploadZone
                  label="Expert Data"
                  subLabel="expert_data.xlsx"
                  file={files.expert}
                  onFile={(f) => handleFile("expert", f)}
                />
              </Grid>
              <Grid size={4}>
                <UploadZone
                  label="Automated Tools"
                  subLabel="automated_tools.xlsx"
                  file={files.auto}
                  onFile={(f) => handleFile("auto", f)}
                />
              </Grid>
            </Grid>
          </Box>

          <Divider />

          {detectedSites.length > 0 && (
            <>
              <SiteSelector
                sites={detectedSites}
                selected={selectedSites}
                onToggle={toggleSite}
                onSelectAll={() => setSelectedSites(detectedSites)}
                onClear={() => setSelectedSites([])}
              />
              <Divider />
            </>
          )}

          <CriteriaSelector
            selected={selectedCriteria}
            onToggle={toggleCriterion}
            onSelectAll={() =>
              setSelectedCriteria(WCAG_CRITERIA.map((c) => c.id))
            }
            onClear={() => setSelectedCriteria([])}
          />

          <Divider />

          <ModelParams
            temperature={temperature}
            onTemperature={setTemperature}
            topP={topP}
            onTopP={setTopP}
            model={model}
            onModel={setModel}
            maxTokens={maxTokens}
            onMaxTokens={setMaxTokens}
          />

          {error && (
            <Alert severity="error" onClose={() => setError("")}>
              {error}
            </Alert>
          )}

          <GenerateButton
            onClick={generate}
            disabled={!canGenerate}
            generating={generating}
            progress={progress}
          />

          {results.length > 0 && (
            <ResultsList
              results={results}
              onExport={() => exportJSON(results)}
            />
          )}
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
