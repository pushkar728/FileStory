# Filesure — Company Story
Turns raw corporate filing records into a plain-English company story, financial dashboard, timeline and data-quality report. The demo company, Tarangini Packaging Private Limited, and every figure are made up.

**Live demo:** https://filestory-liard.vercel.app

## Screenshots
![Dashboard](docs/screenshot.png)

## Features
- Deterministic company narrative and yearly figures
- Revenue and profit chart, KPIs, lakhs/crores toggle
- Timeline, data-quality cards, searchable filing register
- Markdown report export
- Upload your own JSON filings (up to 10 MB, processed in the browser), with Restore Demo Data

## Uploading your own filings
Click **Upload Filings** and choose a `.json` file (up to 10 MB). The file is processed in your browser and is not sent anywhere.

```json
{
  "company": "Example Private Limited",
  "filings": [
    { "id": "E1", "form": "Accounts", "filed": "2024-10-30",
      "financial_year": "2023-24", "unit": "lakhs", "revenue": 120.5, "profit": 8.2 }
  ]
}
```

`company` and `filings` are required, and each filing needs `id` and `form`. `unit` is `rupees`, `lakhs` or `crores`. See `src/data/filings.json` for every filing type. Rows that fail validation are rejected with a reason, and a file that fails as a whole leaves the current data on screen. **Restore Demo Data** brings back the bundled dataset.

## Technology stack
React, TypeScript, Vite, Tailwind CSS, Recharts, Lucide, Zod, date-fns.

## Architecture
Static single-page app with no backend or environment variables. Data is bundled at build time.

    src/services    parsing, normalisation, anomaly rules, story
    src/utils       dates, currency, calculations
    src/hooks       loads and processes the data
    src/pages, src/components    UI

The chart is loaded as a separate file to keep the main bundle small.

## Tests
`npm test` runs 23 tests covering duplicates, revisions, unit conversion, missing values, invalid and empty uploads, and a 10,000-record file.

## Data-processing pipeline
1. Zod validates each row; dates (YYYY-MM-DD, DD/MM/YYYY) are normalised.
2. Exact duplicates are marked and counted once.
3. Amounts convert to INR lakhs; originals are kept.
4. A filing marked Revised takes priority; earlier ones stay in the register.
5. Missing values and years stay "Not reported", never zero.

## Anomaly detection
| Rule | Trigger |
|---|---|
| Duplicate ID | Repeated ID (High if contents differ) |
| Mixed units | More than one unit |
| Revision | Note equals Revised |
| Missing records | Gap in accounts years or annual returns |
| Chronology | Repayment with no earlier matching loan |
| Revenue swing | Movement above 75% |
| Profit swing | Sign change or movement above 100% |
| Malformed | Bad date, year, unit, figure or unknown type |

Suspicious values are flagged, never changed.

## Local installation
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev
    npm test
    npm run build
    npm run preview

On Windows PowerShell, use `npm.cmd` if scripts are blocked.

## Deployment
Import the repository in Vercel. Framework preset: Vite. Build command: `npm run build`. Output: `dist`. Navigation uses `#` anchors, so no rewrite rules are needed.

## Known limitations
- Uploads are not saved; a refresh returns to the demo data. Processing runs on the main thread.
- Export is Markdown only.
- Loan matching uses lender and amount.
- Large files are processed on the main thread, so slower devices may pause briefly.
- Automated browser checks used Chromium only; Safari and Firefox are untested.
