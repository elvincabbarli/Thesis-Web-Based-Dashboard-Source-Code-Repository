import { useState } from "react";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Collapse from "@mui/material/Collapse";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import SeverityBadge from "./SeverityBadge";

const LEFT_BORDER = {
  High: "#b91c1c",
  Medium: "#b45309",
  Low: "#94a3b8",
};

export default function ResultCard({ siteData }) {
  const [open, setOpen] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);

  const high =
    siteData.criteria_analysis?.filter((c) => c.severity === "High").length ||
    0;
  const med =
    siteData.criteria_analysis?.filter((c) => c.severity === "Medium").length ||
    0;
  const low =
    siteData.criteria_analysis?.filter((c) => c.severity === "Low").length || 0;

    console.log(siteData.developer_checklist)

  return (
    <Card variant="outlined" sx={{ mb: 1.5, bgcolor: "background.paper" }}>
      <CardActionArea onClick={() => setOpen(!open)}>
        <CardContent sx={{ py: 1.5, px: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Typography
              variant="body2"
              fontWeight={700}
              fontFamily="monospace"
              color="text.primary"
              sx={{ flex: 1, fontSize: 13 }}
            >
              {siteData.site}
            </Typography>

            <Stack direction="row" spacing={0.75}>
              {high > 0 && (
                <Chip
                  label={`${high} High`}
                  size="small"
                  color="error"
                  sx={{ height: 22, fontSize: 11, fontWeight: 700 }}
                />
              )}
              {med > 0 && (
                <Chip
                  label={`${med} Medium`}
                  size="small"
                  color="warning"
                  sx={{ height: 22, fontSize: 11, fontWeight: 700 }}
                />
              )}
              {low > 0 && (
                <Chip
                  label={`${low} Low`}
                  size="small"
                  sx={{ height: 22, fontSize: 11, fontWeight: 700 }}
                />
              )}
            </Stack>

            {open ? (
              <KeyboardArrowUpIcon
                fontSize="small"
                sx={{ color: "text.disabled", flexShrink: 0 }}
              />
            ) : (
              <KeyboardArrowDownIcon
                fontSize="small"
                sx={{ color: "text.disabled", flexShrink: 0 }}
              />
            )}
          </Stack>
        </CardContent>
      </CardActionArea>

      <Collapse in={open}>
        <Divider />
        <CardContent sx={{ px: 2, pt: 2 }}>
          {/* Summary */}
          {siteData.summary && (
            <Box
              sx={{
                mb: 2.5,
                p: 2,
                bgcolor: "#dbeafe",
                borderRadius: 1.5,
                borderLeft: "4px solid #2563eb",
              }}
            >
              <Typography variant="body2" color="#1e3a5f" lineHeight={1.8}>
                {siteData.summary}
              </Typography>
            </Box>
          )}

          <Stack spacing={1}>
            {(siteData.criteria_analysis || []).map((c, i) => (
              <Box
                key={i}
                sx={{
                  p: 1.75,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderLeft: "4px solid",
                  borderLeftColor: LEFT_BORDER[c.severity] || LEFT_BORDER.Low,
                  bgcolor: "#f8fafc",
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  flexWrap="wrap"
                  mb={0.75}
                >
                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.primary"
                  >
                    {c.criterion}
                  </Typography>
                  <SeverityBadge level={c.severity} />
                  {c.frequency && (
                    <Typography
                      variant="caption"
                      color="text.disabled"
                      fontFamily="monospace"
                    >
                      {c.frequency}
                    </Typography>
                  )}
                </Stack>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  lineHeight={1.7}
                  mb={c.developer_recommendation?.action_steps?.length ? 1 : 0}
                >
                  {c.issue_description}
                </Typography>

                {c.developer_recommendation?.action_steps?.length > 0 && (
                  <Box
                    sx={{
                      pl: 1,
                      borderLeft: "2px solid",
                      borderColor: "divider",
                      mt: 1,
                    }}
                  >
                    {c.developer_recommendation.action_steps
                      .slice(0, 2)
                      .map((s, j) => (
                        <Typography
                          key={j}
                          variant="caption"
                          color="text.disabled"
                          fontFamily="monospace"
                          display="block"
                          lineHeight={1.8}
                        >
                          {s}
                        </Typography>
                      ))}
                    {c.developer_recommendation.related_guideline && (
                      <Typography
                        variant="caption"
                        color="primary.main"
                        fontFamily="monospace"
                        display="block"
                        mt={0.5}
                        fontWeight={600}
                      >
                        {c.developer_recommendation.related_guideline}
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            ))}
          </Stack>

          {siteData.developer_checklist?.length > 0 && (
            <Box mt={2}>
              <Divider sx={{ mb: 1.5, mt: 2 }} />
              <Button
                size="small"
                variant="outlined"
                color="inherit"
                onClick={() => setShowChecklist(!showChecklist)}
                endIcon={
                  showChecklist ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )
                }
                sx={{ mb: 1, fontSize: 12 }}
              >
                Developer Checklist ({siteData.developer_checklist.length}{" "}
                items)
              </Button>
              <Collapse in={showChecklist}>
                <Stack spacing={0} divider={<Divider />}>
                  {siteData.developer_checklist.map((item, i) => (
                    <Stack
                      key={i}
                      direction="row"
                      spacing={1.5}
                      py={0.75}
                      alignItems="flex-start"
                    >
                      <Typography
                        variant="caption"
                        color="warning.main"
                        flexShrink={0}
                        fontWeight={700}
                        mt={0.2}
                      >
                        •
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        lineHeight={1.6}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Collapse>
            </Box>
          )}

          {siteData.error && (
            <Alert severity="error" sx={{ mt: 1.5 }}>
              {siteData.error}
            </Alert>
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}
