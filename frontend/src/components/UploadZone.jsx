import { useRef } from "react";
import Paper from "@mui/material/Paper";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TaskAlt from "@mui/icons-material/TaskAlt";
import UploadFileIcon from "@mui/icons-material/UploadFile";

export default function UploadZone({ label, subLabel, file, onFile }) {
  const ref = useRef();
  const loaded = !!file;

  return (
    <Paper
      variant="outlined"
      sx={{
        borderStyle: "dashed",
        borderColor: loaded ? "primary.main" : "divider",
        borderWidth: loaded ? 2 : 1,
        bgcolor: loaded ? "primary.50" : "background.paper",
        transition: "all 0.2s",
        overflow: "hidden",
      }}
    >
      <ButtonBase
        onClick={() => ref.current.click()}
        sx={{ width: "100%", py: 3, px: 2, flexDirection: "column", gap: 1 }}
      >
        <input
          ref={ref}
          type="file"
          accept=".xlsx,.xls"
          style={{ display: "none" }}
          onChange={(e) => e.target.files[0] && onFile(e.target.files[0])}
        />
        <Box sx={{ color: loaded ? "primary.main" : "text.disabled" }}>
          {loaded ? (
            <TaskAlt sx={{ fontSize: 32 }} />
          ) : (
            <UploadFileIcon sx={{ fontSize: 32 }} />
          )}
        </Box>
        <Typography
          variant="body2"
          fontWeight={600}
          color={loaded ? "primary.dark" : "text.secondary"}
        >
          {label}
        </Typography>
        <Typography
          variant="caption"
          color={loaded ? "primary.main" : "text.disabled"}
          sx={{ fontFamily: "monospace" }}
        >
          {loaded ? `✓ ${file.name}` : subLabel}
        </Typography>
      </ButtonBase>
    </Paper>
  );
}
