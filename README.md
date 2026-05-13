# WCAG Accessibility Analyser — Web-Based Dashboard

A multi-perspective web accessibility evaluation dashboard developed as part of the master's thesis **"Research on Website Accessibility Compliance"** at Vilnius Gediminas Technical University (VGTU).

The system synthesises evaluation data from three independent sources — automated tools, expert assessments, and user testing — using AI-powered analysis (Google Gemini LLM) to generate structured, developer-oriented accessibility reports aligned with WCAG 2.1 AA guidelines.

## Features

- **Multi-source data upload** — Upload User, Expert, and Automated Tool evaluation datasets in Excel format
- **Configurable analysis** — Select target websites, WCAG criteria, and AI model parameters (temperature, top-p, max tokens)
- **AI-powered synthesis** — Generates per-criterion severity assessments, issue descriptions, and developer recommendations using Google Gemini
- **Interactive results** — Colour-coded severity badges, expandable criterion cards, and developer checklists
- **JSON export** — Export complete analysis results for downstream processing

## Tech Stack

| Layer    | Technology                    |
| -------- | ----------------------------- |
| Frontend | React, Material UI            |
| Backend  | Node.js, Express              |
| AI       | Google Gemini 2.0 Flash API   |
| Data     | Excel (.xlsx) via file upload |

## Prerequisites

- Node.js (v18 or later)
- npm
- Google Gemini API key ([Get one here](https://aistudio.google.com/apikey))

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/elvincabbarli/Thesis-Web-Based-Dashboard-Source-Code-Repository.git
cd Thesis-Web-Based-Dashboard-Source-Code-Repository
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Start the backend server:

```bash
npm start
```

The backend will run on `http://localhost:5000`.

### 3. Frontend setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`.

## Usage

1. **Upload data** — Upload three Excel files (User Data, Expert Data, Automated Tools) using the data source cards
2. **Select websites** — Choose which websites to analyse from the detected site list
3. **Select criteria** — Choose WCAG 2.1 AA criteria to include (all 15 selected by default)
4. **Configure model** — Adjust AI parameters:
   - **Temperature** (0.0–1.0): Lower = more deterministic, higher = more creative. Default: 0.2
   - **Top-P** (0.0–1.0): Nucleus sampling threshold. Default: 0.8
   - **Max Tokens**: Maximum response length. Default: 4000
   - **Model**: Gemini model version. Default: Gemini 2.0 Flash
5. **Start analysis** — Click "Start Analysis" to begin AI-powered evaluation
6. **Explore results** — Browse per-site findings with severity classifications, issue descriptions, and developer recommendations
7. **Export** — Click "Export JSON" to download the complete report

## Sample Data

Sample evaluation datasets are provided in the `/data` directory:

| File                   | Description                                   |
| ---------------------- | --------------------------------------------- |
| `User_Data.xlsx`       | User testing evaluations (10 users × 5 sites) |
| `Expert_Data.xlsx`     | Expert evaluations (10 experts × 5 sites)     |
| `Automated_Tools.xlsx` | Automated tool results (4 tools × 5 sites)    |

## WCAG 2.1 AA Criteria

The system evaluates 15 WCAG 2.1 AA success criteria:

1. Alt text for images
2. Contrast ratio (text vs background)
3. Keyboard accessibility
4. Form labels
5. Focus visible
6. ARIA usage
7. Headings structure
8. Language attribute
9. Link purpose clarity
10. Resize text behaviour
11. Captions/subtitles for video content
12. Skip navigation link
13. Error identification
14. Semantic HTML
15. Dynamic content accessibility

## AI Model Configuration

| Parameter   | Default          | Description                |
| ----------- | ---------------- | -------------------------- |
| Temperature | 0.2              | Controls output randomness |
| Top-P       | 0.8              | Nucleus sampling threshold |
| Max Tokens  | 4000             | Maximum response length    |
| Model       | gemini-2.0-flash | LLM model for synthesis    |

## Output Structure

The AI generates a JSON report for each website with the following schema:

```json
{
  "site": "example.com",
  "summary": "High-level synthesis...",
  "criteria_analysis": [
    {
      "criterion": "Keyboard accessibility",
      "severity": "High",
      "frequency": "Widespread",
      "issue_description": "...",
      "developer_recommendation": {
        "action_steps": ["..."],
        "related_guideline": "WCAG 2.1.1 Keyboard"
      }
    }
  ],
  "developer_checklist": ["..."]
}
```

## Project Structure

```
├── backend/
│   ├── server.js          # Express API server
│   ├── routes/            # API route handlers
│   ├── services/          # Gemini API integration
│   ├── .env               # Environment variables (not committed)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React UI components
│   │   ├── pages/         # Main dashboard pages
│   │   ├── services/      # API client
│   │   └── App.js         # Root component
│   └── package.json
├── data/                  # Sample evaluation datasets
└── README.md
```

## Related Resources

- **Thesis**: "Research on Website Accessibility Compliance" — Vilnius Gediminas Technical University, 2026
- **Author**: Elvin Jabbarli
- **Supervisor**: Dr. Urtė Radvilaitė
- **Google Colab Prototype**: The original command-line prototype is documented in Appendix 1 of the thesis

## License

This project was developed for academic research purposes as part of a master's thesis at VGTU.
