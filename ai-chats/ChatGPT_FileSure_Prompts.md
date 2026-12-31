> From: https://chatgpt.com/c/6b36259e-cd08-83ec-a950-62ec21318428

# you asked

message time: 2026-12-31 15:24:47

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long



## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.





## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?







so this is a project i have to make so i am thinking of making the frontend from google stitch and rest from claude



so give proper promts to give to each fast

---

# chatgpt response

Pushkar, this is a good opportunity to build something that looks like an actual SaaS product rather than a college dashboard.

My recommendation: **Google Stitch for UI/UX → Claude Code for implementation → GitHub for version control → Vercel for deployment.**

We'll build it as if Filesure is launching this product tomorrow. The goal isn't just to display financial figures; it's to tell the company's story, identify inconsistencies, and explain what the data actually means.

# 1. Our tech stack

**Google Stitch**

Frontend design, layout, visual direction

(Step 1)

---

**Claude Code**

React implementation, data processing, validation, charts

(Step 2)

---

**GitHub**

Public source-code repository and AI chat exports

(Step 3)

---

**Vercel**

Free public deployment

(Step 4)

**Suggested implementation stack\:**

- React + TypeScript + Vite
- Tailwind CSS
- Recharts for financial visualizations
- Lucide React for icons
- Zod for input validation
- JSON as the initial filing data source
- Vercel for deployment

No backend or database is necessary for this particular assignment. Build a clean data-processing layer so the application can later support real filing APIs.

# 2. Google Stitch — master design prompt

First, open Google Stitch and create a new project.

Paste this entire prompt\:

> **Standard**
> 
> Design a premium, production-ready SaaS web application for **Filesure**, an Indian corporate intelligence and financial filing analysis platform used by Chartered Accountants, lawyers, consultants, investors and business owners.
> 
> PRODUCT NAME: Filesure — Company Story
> 
> CORE PURPOSE:
> Transform complicated corporate filing records into a clear, interactive company story that a business owner can understand in under 60 seconds.
> 
> DESIGN DIRECTION:
> Create an exceptionally polished B2B SaaS dashboard inspired by Linear, Stripe, Ramp and modern financial intelligence products.
> 
> Visual identity:
> - Professional, trustworthy, sophisticated and minimal.
> - Light theme with warm off-white background.
> - Deep navy typography.
> - Rich emerald green for positive financial indicators.
> - Muted red for losses and warnings.
> - Subtle blue accents for interactive elements.
> - Thin neutral borders, restrained shadows and rounded cards.
> - Excellent typography and whitespace.
> - Avoid excessive gradients, excessive glassmorphism and unnecessary decoration.
> 
> APPLICATION LAYOUT:
> 
> 1. SIDEBAR
> - Filesure logo and wordmark.
> - Overview
> - Company Story
> - Financial Performance
> - Filing Timeline
> - Data Quality
> - Settings
> - User profile at bottom.
> 
> 2. TOP NAVIGATION
> - Breadcrumb: Workspace / Companies / Tarangini Packaging
> - Search button.
> - Notification icon.
> - Profile avatar.
> - Primary action: Export Report.
> 
> 3. COMPANY HEADER
> Display:
> - Tarangini Packaging Private Limited
> - Company status: Active (illustrative, not verified from source data)
> - Industry: Packaging (illustrative classification)
> - Company ID: Demo Company
> - First filing: 2016
> - Last financial year available: 2024–25
> 
> Show a small badge indicating that this is demonstration data.
> 
> 4. EXECUTIVE SUMMARY
> Create a prominent narrative card with the heading "The company's story".
> 
> Show a short, readable business narrative covering:
> - Company incorporation in 2016.
> - Initial operating loss.
> - Transition into profitability.
> - Revenue growth.
> - A loss-making financial year.
> - Subsequent recovery.
> - Recent financial performance.
> - Important gaps and data-quality concerns.
> 
> Include a small "Generated from 18 filing records" label.
> 
> 5. FINANCIAL KPI CARDS
> Four responsive KPI cards:
> - Latest reported revenue.
> - Latest reported profit.
> - Profit margin.
> - Revenue growth compared with the previous available financial year.
> 
> Use clearly formatted INR amounts and appropriate positive/negative indicators.
> 
> 6. FINANCIAL PERFORMANCE
> Create a beautiful interactive chart:
> - Revenue represented by bars.
> - Profit represented by a line.
> - Financial years on the X-axis.
> - Toggle between INR lakhs and INR crores.
> - Tooltips containing revenue, profit and profit margin.
> - Legend and accessible labels.
> 
> 7. COMPANY TIMELINE
> Create a vertical timeline of significant events:
> - Incorporation.
> - Annual financial filings.
> - Share allotment.
> - Loan registration and repayment.
> - Director departure and appointment.
> - Annual returns.
> - Revised accounts.
> 
> Each event should show its date, category and a short plain-English explanation.
> 
> 8. DATA QUALITY & ANOMALIES
> Create a visually distinct section titled "What needs attention?"
> 
> Display issues with severity labels:
> - Duplicate filing record.
> - Inconsistent financial reporting units.
> - Revised financial statements.
> - Missing financial-year data.
> - Chronological inconsistency in loan records.
> - Unusually large year-over-year financial changes.
> 
> Every issue must include:
> - What was detected.
> - Why it matters.
> - How the application handled it.
> - Whether it affects the financial story.
> 
> 9. DATA TRANSPARENCY
> Include a section titled "How we handled the filings".
> 
> Explain:
> - Monetary unit normalization.
> - Duplicate detection.
> - Revised filing precedence.
> - Missing-data treatment.
> - Date normalization.
> - No silent correction of suspicious figures.
> 
> 10. FILING REGISTER
> Create a searchable, filterable table with:
> - Filing ID
> - Filing type
> - Filing date
> - Financial year
> - Status
> - Details
> 
> Allow sorting by date and filtering by filing category.
> 
> 11. FOOTER
> "Illustrative company data. Not financial, legal or investment advice."
> 
> RESPONSIVE REQUIREMENTS:
> - Desktop: sidebar + spacious dashboard.
> - Tablet: collapsible sidebar.
> - Mobile: compact top navigation, stacked KPI cards, horizontally scrollable data table, readable charts and timeline.
> - No horizontal page overflow.
> - Minimum comfortable touch target sizes.
> 
> IMPORTANT:
> Create a complete multi-section dashboard, not just a landing page.
> Make the first screen understandable without instructions.
> Use realistic sample data and meaningful chart labels.
> Prioritize clarity, information hierarchy, consistency and accessibility.
> 
> Deliver a cohesive, high-fidelity design with reusable visual components.

**Important\:** Ask Stitch to generate the main dashboard first. Then generate any missing sections using the same project so the visual language stays consistent.

# 3. Claude Code — main development prompt

Once Stitch generates the design, export the design/code into your project and open the project folder in VS Code.

Open Claude Code and give it this prompt.

**Before running\:** Attach the supplied `filings.json` file to Claude or put it inside the project's `public/data/` folder.

> **Standard**
> 
> You are acting as a senior full-stack engineer, product designer and data-engineering architect.
> 
> I am building a production-quality SaaS application called **Filesure — Company Story**.
> 
> The objective is to transform raw corporate filing records into an understandable company narrative, financial dashboard, company timeline and data-quality report.
> 
> I have already created the UI design using Google Stitch. I will provide its exported code/design. Treat that design as the primary visual reference. Do not replace it with a generic dashboard template.
> 
> ## 1. TECHNOLOGY STACK
> 
> Use:
> - React
> - TypeScript
> - Vite
> - Tailwind CSS
> - Recharts
> - Lucide React
> - Zod
> - date-fns
> 
> Use clean, reusable and modular components.
> 
> ## 2. PROJECT ARCHITECTURE
> 
> Organize the application approximately as follows:
> 
> src/
>   components/
>     layout/
>     dashboard/
>     financial/
>     timeline/
>     anomalies/
>     filings/
>     common/
> 
>   pages/
>     Dashboard.tsx
> 
>   services/
>     filingParser.ts
>     financialNormalizer.ts
>     anomalyDetector.ts
>     storyGenerator.ts
> 
>   types/
>     filing.ts
>     company.ts
> 
>   utils/
>     currency.ts
>     date.ts
>     calculations.ts
> 
>   hooks/
>     useCompanyData.ts
> 
>   data/
>     filings.json
> 
>   App.tsx
>   main.tsx
>   index.css
> 
> Keep business logic outside UI components.
> 
> ## 3. DATA INPUT
> 
> Use the provided filings.json as the actual source of truth.
> 
> The company is:
> Tarangini Packaging Private Limited.
> 
> The dataset contains 18 filing records, including:
> - Incorporation
> - Accounts
> - Annual returns
> - Share allotment
> - Loan registration
> - Loan repayment
> - Director changes
> 
> Do not invent financial figures or missing filing information.
> 
> ## 4. DATA PROCESSING ENGINE
> 
> Implement a robust processing pipeline.
> 
> A. DATE NORMALIZATION
> Support:
> - YYYY-MM-DD
> - DD/MM/YYYY
> 
> Convert dates to a consistent internal format.
> 
> B. FINANCIAL UNIT NORMALIZATION
> 
> Convert all financial amounts to INR lakhs.
> 
> Conversion rules:
> - Rupees / 100000 = INR lakhs
> - Lakhs = unchanged
> - Crores × 100 = INR lakhs
> 
> Preserve original values and units for auditability.
> 
> C. DUPLICATE DETECTION
> 
> Detect duplicate filing records using filing ID and content comparison.
> 
> Do not count identical duplicate records twice.
> 
> Preserve the original record in the filing register, but mark duplicates appropriately.
> 
> D. REVISED FILINGS
> 
> When multiple account filings exist for the same financial year and a later record is explicitly marked Revised, use the revised filing as the primary financial record.
> 
> Retain the earlier filing for comparison and transparency.
> 
> E. MISSING DATA
> 
> Never convert missing financial figures into zero.
> 
> Show unavailable values as "Not reported".
> 
> Do not fabricate financial years or filing events.
> 
> ## 5. ANOMALY DETECTION
> 
> Build an actual rule-based anomaly detection engine.
> 
> Detect at least:
> 
> 1. Duplicate filing IDs.
> 2. Inconsistent monetary units.
> 3. Revised financial statements.
> 4. Missing financial-year records.
> 5. Chronological inconsistencies between related events.
> 6. Extreme year-over-year revenue changes.
> 7. Extreme profit changes.
> 8. Missing or malformed fields.
> 
> Each anomaly should have:
> 
> - Unique ID.
> - Category.
> - Severity.
> - Title.
> - Description.
> - Why it matters.
> - Detection logic.
> - Resolution or handling decision.
> - Affected filing IDs.
> 
> IMPORTANT:
> Do not silently correct suspicious financial information.
> 
> For extreme financial movements, flag them for review instead of changing the values.
> 
> ## 6. FINANCIAL CALCULATIONS
> 
> Calculate:
> - Annual revenue.
> - Annual profit.
> - Profit margin.
> - Revenue growth.
> - Profit change.
> 
> Use normalized INR lakhs internally.
> 
> Handle division by zero and missing previous-year data safely.
> 
> Revenue growth must not be calculated if the previous value is zero or unavailable.
> 
> For negative previous-year profits, avoid presenting misleading percentage growth.
> 
> Clearly distinguish:
> - Calculated metrics.
> - Source-reported values.
> - Missing metrics.
> 
> ## 7. COMPANY STORY GENERATOR
> 
> Create a narrative generation module that converts processed data into plain English.
> 
> It should explain:
> 
> - How the company started.
> - Its early financial performance.
> - When it became profitable.
> - Periods of financial difficulty.
> - Financial recovery.
> - Growth trends.
> - Changes in directors and shareholders.
> - Loans and capital-related events.
> - Important data limitations.
> 
> Generate a concise executive summary and a year-by-year narrative.
> 
> The narrative must be deterministic and grounded in the dataset.
> 
> Do not invent business causes for financial changes.
> 
> Use phrases such as "reported revenue declined" rather than claiming why it declined.
> 
> ## 8. USER INTERFACE
> 
> Implement the Google Stitch design as closely as possible.
> 
> Build these sections:
> 
> - Company overview.
> - Executive narrative.
> - Financial KPI cards.
> - Revenue and profit chart.
> - Company timeline.
> - Data-quality alerts.
> - Filing register.
> - Data methodology.
> 
> Add:
> - Search.
> - Filtering.
> - Sorting.
> - Financial unit toggle.
> - Responsive navigation.
> - Loading states.
> - Empty states.
> - Error states.
> - Tooltips.
> - Export functionality for the report.
> 
> ## 9. EDGE CASES
> 
> The application must handle:
> 
> - Empty JSON.
> - Invalid JSON.
> - Missing fields.
> - Invalid dates.
> - Duplicate records.
> - Very long filing lists.
> - Unknown filing categories.
> - Missing financial years.
> - Negative profits.
> - Zero revenue.
> - Unusual financial changes.
> 
> Display helpful messages instead of crashing.
> 
> ## 10. ENGINEERING QUALITY
> 
> Requirements:
> - Type-safe TypeScript.
> - No unnecessary any types.
> - No hardcoded financial calculations inside UI components.
> - No duplicated business logic.
> - No console errors.
> - Accessible labels.
> - Responsive mobile-first design.
> - Proper component separation.
> - Sensible error handling.
> 
> ## 11. DELIVERABLES
> 
> Build the complete working application.
> 
> Also provide:
> - README.md
> - Architecture explanation.
> - Data-processing documentation.
> - Anomaly detection methodology.
> - Setup instructions.
> - Deployment instructions.
> - A list of limitations.
> 
> ## 12. DEVELOPMENT WORKFLOW
> 
> Do not generate the entire application blindly.
> 
> First:
> 1. Inspect the existing project.
> 2. Inspect the Stitch-generated design.
> 3. Inspect the supplied JSON.
> 4. Propose the architecture.
> 5. Identify data-quality issues.
> 6. Then implement the application.
> 
> Work in logical phases and test each phase.
> 
> Do not stop after producing a plan. Continue implementing the working application.
> 
> The final result must look like a real financial intelligence SaaS product suitable for a public Filesure launch.

# 4. Claude Code — give it the actual data findings

This second prompt is important. It directs Claude to handle the tricky data instead of simply making attractive charts.

> **Standard**
> 
> Now inspect the actual filings.json carefully and perform a data-quality audit before finalizing the financial dashboard.
> 
> The following issues need explicit investigation:
> 
> 1. Filing ID S1081 occurs twice with identical financial information and different date formats.
> 
> 2. Financial statements use three different units:
>    - Rupees
>    - Lakhs
>    - Crores
> 
> 3. FY 2021-22 contains two account filings:
>    - S1166: Revenue 402.9 lakhs, profit 31.5 lakhs.
>    - S1171: Revenue 412.9 lakhs, profit 29.8 lakhs.
>    - The second is explicitly marked Revised.
> 
> 4. FY 2020-21 has no account filing in the supplied dataset.
> 
> 5. The loan repayment record S1190 is dated 2019-06-30, while loan registration S1102 is dated 2020-01-20. This creates a chronological inconsistency.
> 
> 6. FY 2022-23 reports revenue in crores, while FY 2023-24 reports revenue in lakhs. The resulting change is unusually large and requires a warning.
> 
> 7. FY 2024-25 also shows an unusually large increase compared with FY 2023-24.
> 
> For each issue:
> - Explain the problem.
> - Show the affected filing IDs.
> - Explain its impact on the company story.
> - State exactly how the system handles it.
> - Do not assume the source data is wrong.
> - Do not automatically change suspicious financial figures.
> 
> Use the revised FY 2021-22 account as the primary financial record, while retaining the original for audit history.
> 
> Normalize all financial values to INR lakhs for internal calculations.
> 
> IMPORTANT:
> Distinguish between an actual data inconsistency, a missing record, a suspicious trend and an ordinary change in reporting format.
> 
> After completing the audit, verify that the charts, KPIs, company narrative and anomaly cards all use the same normalized financial dataset.
> 
> Show me the audit results and implement the corrections in the application.

# 5. Claude Code — quality assurance prompt

After Claude finishes implementation, give it this prompt. This is where we catch bugs that automated evaluators might find.

> **Standard**
> 
> Act as an independent senior QA engineer reviewing Filesure — Company Story.
> 
> Do not assume the application is correct just because it runs.
> 
> Perform a complete functional, data-integrity, UI and responsive audit.
> 
> TEST THESE AREAS:
> 
> 1. DATA INTEGRITY
> - Verify all 18 source filing records are accounted for.
> - Verify duplicate handling.
> - Verify revised filing precedence.
> - Verify every financial unit conversion.
> - Verify the original source data remains traceable.
> - Verify no missing value is treated as zero.
> 
> 2. FINANCIAL ACCURACY
> - Verify revenue and profit calculations.
> - Verify profit margins.
> - Verify year-over-year calculations.
> - Verify negative-profit handling.
> - Verify chart values match KPI values.
> - Verify all values use consistent units.
> 
> 3. ANOMALY ENGINE
> - Verify every expected anomaly is detected.
> - Verify severity levels.
> - Verify affected filing IDs.
> - Verify explanations are accurate.
> - Verify anomalies do not silently modify source data.
> 
> 4. USER EXPERIENCE
> Test:
> - Desktop at 1440px.
> - Laptop at 1280px.
> - Tablet at 768px.
> - Mobile at 390px.
> - Mobile at 360px.
> 
> Check navigation, scrolling, charts, tables, cards, typography and touch interactions.
> 
> 5. EDGE CASES
> Test:
> - Empty dataset.
> - Invalid JSON.
> - Missing revenue.
> - Missing profit.
> - Negative profit.
> - Duplicate records.
> - Invalid dates.
> - Large filing datasets.
> - Unknown filing types.
> 
> 6. CODE QUALITY
> - Check TypeScript errors.
> - Check console errors.
> - Check build errors.
> - Check broken imports.
> - Check accessibility.
> - Check unnecessary dependencies.
> 
> 7. FINAL DELIVERY
> Run the production build.
> 
> Fix every issue you discover.
> 
> Provide a report containing:
> - Tests performed.
> - Bugs discovered.
> - Bugs fixed.
> - Remaining limitations.
> - Final build status.
> 
> Do not claim a test passed unless you actually executed it.

# 6. Claude Code — deployment prompt

Once everything works, use this\:

> **Standard**
> 
> Prepare Filesure — Company Story for public production deployment.
> 
> Deployment platform: Vercel (free tier).
> 
> Tasks:
> 
> 1. Inspect the project and verify the production build.
> 2. Remove unnecessary development files and dependencies.
> 3. Verify the application works without a local backend.
> 4. Ensure the supplied demo dataset loads correctly.
> 5. Configure Vite correctly.
> 6. Add appropriate Vercel deployment configuration if necessary.
> 7. Verify routing and page refresh behavior.
> 8. Ensure no secrets or private credentials are committed.
> 9. Create a professional README.md containing:
>    - Project overview.
>    - Screenshots section.
>    - Features.
>    - Technology stack.
>    - Architecture.
>    - Data-processing pipeline.
>    - Anomaly detection methodology.
>    - Local installation instructions.
>    - Deployment instructions.
>    - Known limitations.
> 
> 10. Prepare the Git repository with a clean commit history.
> 
> Give me exact commands for:
> - Initializing Git.
> - Connecting my GitHub repository.
> - Pushing the project.
> - Deploying to Vercel.
> - Verifying the live deployment.
> 
> Do not claim deployment is successful until the live public URL has been tested.
> 
> The final application must be publicly accessible without authentication.

# 7. Important: the actual company story

I inspected your uploaded `filings.json`\. These are the financial figures your application should be working with.

All figures below normalized to INR lakhs. Original source values remain unchanged.

| Financial year | Revenue | Profit |
|--------|--------|--------|
| 2016–17 | 18.40 | \-3.10 |
| 2017–18 | 96.40 | 4.10 |
| 2018–19 | 214.70 | 18.20 |
| 2019–20 | 198.30 | \-22.60 |
| 2020–21 | Not reported | Not reported |
| 2021–22 | 412.90 | 29.80 |
| 2022–23 | 638.00 | 54.00 |
| 2023–24 | 8.91 | 0.77 |
| 2024–25 | 1,124.60 | 102.30 |

The revised 2021–22 filing is used as the primary record.

**The most interesting part of this dataset\:** FY 2023–24 shows an enormous apparent decline from the previous year, followed by an enormous increase in FY 2024–25. These should be highlighted as unusual movements requiring verification, not silently corrected.

Your application should tell this story\:

**Tarangini Packaging — The company story**

- 2016
  
  **The beginning**
  
  Incorporated with initial capital of ₹1 lakh.
- (2017–19)
  
  **Early growth**
  
  Moved from an initial loss to profitability, with revenue increasing.
- (2019–20)
  
  **A difficult year**
  
  Revenue declined and the company reported a loss of ₹22.6 lakh.
- (2021–23)
  
  **Recovery and expansion**
  
  Revenue and profit increased in subsequent reported years.
- (2023–25)
  
  **Numbers needing attention**
  
  Significant reported financial fluctuations need verification before drawing firm conclusions.

# 8. Recommended GitHub project structure

Use this structure\:

```text
filesure-company-story/
│
├── ai-chats/
│   ├── chatgpt-planning.md
│   ├── claude-development.md
│   └── claude-debugging.md
│
├── public/
│   └── data/
│       └── filings.json
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   └── data/
│
├── screenshots/
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

**AI chat warning\:** The evaluators explicitly require your actual, unedited conversations. Export your real ChatGPT and Claude conversations using a chat-export extension, verify the Markdown files contain your complete messages, and put them in `ai-chats`\. Don't use AI to recreate or summarize those conversations.

# 9. Final submission checklist

**Project completion**

# %

of  completed

## My biggest recommendation

Don't spend all your time making the dashboard beautiful and leave the data engine basic.

The evaluation gives **35 points to AI steering and 20 to architecture**\. Demonstrate that you understand the AI's decisions, challenge incorrect outputs, validate financial calculations and document how you corrected problems.

For the five-minute video, show one real example of Claude making a mistake, how you caught it, and how you fixed it. That is much more convincing than simply showing a polished dashboard.

**Start with Google Stitch using Prompt 1.** Get the design right, then move to Claude Code.

![Stitch - Design with AI](https://images.openai.com/static-rsc-4/xsdhFWVzTmAsIuSKTCuqlxLt91dW7VN8kLR_huU8sS6RBRAbYbnYvJlcAQx759gCjAvg36uNGaGvhFnT67avIueVcvn8QiHxnp9WjAlTB1DBi7q1VNhgYueyskabZRHBIkq-6OVaBphPgRSbrvEqa1fyRfDSiOjePPslAOmY7PdQuImmDc-j_NX57knphoSG?purpose=fullsize)

![Claude Hackathon x UVicHacks: Build with Claude. Compete for $1,500 in Anthropic API credits. One day to make something that matters. - Devpost](https://images.openai.com/static-rsc-4/6-tkFmw54DAh46b3kwzCvThnHqCbkATUhCHr3JtAE5d0AY_d8SeYmQaonMC7UMGeGOYwql9RywsgKw6p43tlr4TT0AHv9I3F7RBl2mZb5zqZYyp5Ehguuuz9fB71Jbtuzb0zz1k-767-WLhySXA_tajunjyBDWB9EVdkK7Q6wOYrqs58NYRWpCGz1Kuxoeqk?purpose=fullsize)

![githubassets (Github Assets) · GitHub](https://images.openai.com/static-rsc-4/_w49QwnCVsdeNClAOVtTqABx4hyjeCRo7NtbAbCrhgxX5NgVjNuhWNgYjTpNG1KfgM4SfMFX2hV_Ey7L-jhJ1T1Qzqqo_P7Et8_pDAOah0DMMAm8rqZgSx2Lndnv_sn2mr26AOUHb59ILeUGMUsH1pJn-jongmOqzU3hmR22JtKDPqH3168PB__GKnMaS250?purpose=fullsize)

![Vercel Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/LEj1ZGdFD05-zks2kxt6p7s8B1biu5giG86Z-C9TeAnzf9Cj0bK2B3u7gibTsE-JMO0RD_XlI9Msn1tZQZyofx1pmt1lRVXlxjAq0fBpEJOb28E3wpQUCyZozripJRHrULewINGjcACa7Tmu9PNaywyJ3c84EDh6Gn5DWWkPSu7xsIX8BqdKHJQJhzssc4Fm?purpose=fullsize)

---

# you asked

message time: 2026-12-31 15:39:59

give a name for the project

---

# chatgpt response

My top recommendation\:

# **FileStory**

by Filesure

**Tagline\:** *Every filing has a story. We make it clear.*

Other strong options\:

| Name | Brand positioning |
|--------|--------|
| **FileStory** | Simple, memorable, storytelling-focused |
| CorpLens | Corporate intelligence and insights |
| FinNarrative | Financial data into business stories |
| FilingIQ | Intelligent filing analysis |
| CorpChronicle | Company history and financial evolution |
| LedgerLens | Financial transparency and insights |
| CompanyScope | Complete company overview |

**My vote: FileStory by Filesure.**

It sounds like a real SaaS product, is easy to remember, and directly communicates the assignment's purpose.

Repository name: `filestory-company-intelligence`

---
Powered by [AI Exporter](https://saveai.net)