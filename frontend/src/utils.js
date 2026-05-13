import * as XLSX from "xlsx";
import { WCAG_CRITERIA } from "./constants";

export function parseXlsx(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target.result, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws, { defval: "" });
        resolve(data);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

export function toMarkdown(rows) {
  if (!rows || rows.length === 0) return "No data";
  const keys = Object.keys(rows[0]);
  const header = keys.join(" | ");
  const sep = keys.map(() => "---").join(" | ");
  const body = rows
    .slice(0, 15)
    .map((r) => keys.map((k) => String(r[k] ?? "")).join(" | "))
    .join("\n");
  return `${header}\n${sep}\n${body}`;
}

export function safeParseJSON(text) {
  try {
    return JSON.parse(text);
  } catch {
    const s = text.indexOf("{");
    const e = text.lastIndexOf("}") + 1;
    if (s !== -1 && e > s) {
      try {
        return JSON.parse(text.slice(s, e));
      } catch {}
    }
    return { raw_output: text };
  }
}

export function buildPrompt(site, userData, expertData, autoData, criteriaIds) {
  const userForSite   = userData.filter((r) => r.site === site);
  const expertForSite = expertData.filter((r) => r.site === site);
  const autoForSite   = autoData
    ? autoData.filter((r) => r.site === site || !r.site)
    : [];

  const criteriaLabels = WCAG_CRITERIA
    .filter((c) => criteriaIds.includes(c.id))
    .map((c) => c.label);

  return `You are an expert analytical system designed to synthesise multi-source web accessibility
evaluation data in accordance with WCAG 2.1 conformance level AA.

Website under analysis: ${site}

USER EVALUATION DATA (sample):
${toMarkdown(userForSite)}

EXPERT EVALUATION DATA (sample):
${toMarkdown(expertForSite)}

AUTOMATED TOOL DATA (sample):
${toMarkdown(autoForSite.length ? autoForSite : autoData?.slice(0, 5) || [])}

WCAG 2.1 AA SUCCESS CRITERIA CONSIDERED:
${criteriaLabels.join(", ")}

IMPORTANT CONSTRAINTS:
- Do NOT calculate averages, percentages, rankings, or numerical scores.
- User and expert evidence must take precedence when conflicts arise.
- All conclusions must be grounded in the provided data only.
- Do NOT invent issues not supported by the data.

SEVERITY HEURISTICS:
- High: reported by multiple users and/or experts, OR affects fundamental access.
- Medium: reported by either users or experts, OR occurs inconsistently.
- Low: reported only by automated tools, OR isolated/cosmetic issues.

For EACH criterion: identify issues, describe frequency, assign severity (Low/Medium/High),
describe the issue, give developer remediation with step-by-step actions and WCAG reference.

Return ONLY valid JSON, no markdown:
{
  "site": "${site}",
  "summary": "...",
  "criteria_analysis": [
    {
      "criterion": "",
      "severity": "",
      "frequency": "",
      "issue_description": "",
      "developer_recommendation": {
        "action_steps": [],
        "related_guideline": ""
      }
    }
  ],
  "developer_checklist": ["..."]
}`;
}

export function exportJSON(results) {
  const blob = new Blob(
    [JSON.stringify({ sites: results }, null, 2)],
    { type: "application/json" }
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "accessibility_report.json";
  a.click();
}