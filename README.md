# Trimstack

Trimstack helps a team review its software subscriptions before the next renewal. It brings costs, licensed seats and renewal dates into one workspace, then uses Gemini to suggest where overlapping tools or plans deserve a closer look.

## Walk through a spend review

1. **Open the dashboard** using the prefilled demo sign-in. Explore the sample company's spending by category and review its upcoming renewals.
2. **Review the inventory.** The Subscriptions, Licenses and Duplicates views show which products the company pays for and where two tools may serve similar needs.
3. **Refresh AI Insights.** The Next.js server sends the bundled subscription inventory to Gemini. It validates the returned recommendations before displaying a rationale, estimated monthly savings, priority and confidence for each suggestion.
4. **Act on a recommendation.** Generate a vendor email draft to review and copy, or select **Create Action** and open the Actions page to follow up. The Savings Ledger demo illustrates how a team can record the outcome separately from an AI estimate.

## Run locally

Use Node.js 24.11 or later in the 24.x line and npm. From the folder containing `package.json`, run these commands in PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1
```

Open [the local app](http://127.0.0.1:3000). The sample dashboard and example recommendations work immediately.

### Enable live Gemini analysis

Copy `.env.example` to `.env.local` beside `package.json`. Enter your own key and a model your Gemini project can access:

```dotenv
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.5-flash
```

Restart the server and select **AI Insights → Refresh analysis**. The key stays on the server. A successful refresh may return an empty list when Gemini finds no supported opportunities.

## Implementation and data

| Area | Implementation |
| --- | --- |
| Interface | Next.js App Router, React, TypeScript, Tailwind CSS and Recharts |
| Demo inventory | Sample subscriptions and dashboard series in `src/lib/data.ts`. Subscription edits use page state. AI refresh uses the bundled inventory. |
| Analysis | `src/app/api/ai/analyze/route.ts` validates incoming records and Gemini output with Zod. The request has a 60-second timeout. |
| Follow-up | Created actions persist in the current browser's local storage. Email sending and document extraction are simulated. |
| Database design | `prisma/schema.prisma` describes a PostgreSQL data model for future integration. The demo runs without a database and uses demo sign-in screens. |

For a production build, run `npm run build` followed by `npm start`.
