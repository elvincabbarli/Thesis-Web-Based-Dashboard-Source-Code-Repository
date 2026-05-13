export const API_URL = "http://localhost:3001";

export const WCAG_CRITERIA = [
  { id: "alt_text", label: "Alt text for images" },
  { id: "contrast", label: "Contrast ratio" },
  { id: "keyboard_access", label: "Keyboard accessibility" },
  { id: "form_labels", label: "Form labels" },
  { id: "focus_visible", label: "Focus visible" },
  { id: "aria_usage", label: "ARIA usage" },
  { id: "headings_structure", label: "Headings structure" },
  { id: "lang_attr", label: "Language attribute" },
  { id: "link_purpose", label: "Link purpose clarity" },
  { id: "resize_text", label: "Resize text behaviour" },
  { id: "captions", label: "Captions / subtitles" },
  { id: "skip_navigation", label: "Skip navigation link" },
  { id: "error_identification", label: "Error identification" },
  { id: "semantic_html", label: "Semantic HTML" },
  { id: "dynamic_content", label: "Dynamic content accessibility" },
];

export const MODELS = [
  { value: "gemini-2.0-flash", label: "Gemini 2.5 Flash" },
  { value: "gemini-1.5-pro", label: "Gemini 1.5 Pro" },
  { value: "gemini-1.5-flash", label: "Gemini 1.5 Flash" },
];

export const FALLBACK_DATA = null;
