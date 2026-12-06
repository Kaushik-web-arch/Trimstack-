# TrimStack

Built independently by Kaushik Santhosh.

TrimStack is a software subscription review dashboard. It helps a team answer three questions before renewals: what are we paying for, where might tools or seats overlap, and what should we follow up on? The repository contains an interactive prototype with bundled sample data, not a live spend-management system.

**Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Recharts and Zod. Gemini analysis is optional.

## Try the demo

1. Sign in with the prefilled demo details. Start in **Dashboard** to review spend, then open **Renewals** for upcoming dates.
2. Compare **Subscriptions**, **Licenses** and **Duplicates** for recurring costs, sample seat usage and potential tool overlap.
3. Open **AI Insights** to review the example recommendations. Generate a vendor email draft or create an action, then find it on the **Actions** page. The **Savings Ledger** shows how recorded savings differ from estimates.

This walkthrough uses sample data and does not require an API key or database. Email drafts aren't sent by the demo, and document extraction and integrations are simulated.

## Run locally

Use Node.js 24.11 or later in the 24.x line and npm. In the cloned repository, from the directory containing `package.json`:

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). On Windows, use `npm.cmd` in PowerShell if script execution blocks the `npm` shim.

### Optional: refresh the analysis with Gemini

Copy [`.env.example`](.env.example) to `.env.local` and set `GEMINI_API_KEY` to your own key. The server defaults to `gemini-2.5-flash`; set `GEMINI_MODEL` to override it with a model available to your project. Restart the server and choose **AI Insights → Refresh analysis**.

The refresh sends the bundled subscription inventory to Gemini from the server. It validates the input and returned recommendations before displaying them. A valid response can contain no recommendations. Without the key, you can still use the demo, but refresh returns a configuration message.

## How it works

| Area | Implementation |
| --- | --- |
| Spend and renewal views | App Router pages read the [bundled inventory](src/lib/data.ts). Edits on the Subscriptions page stay in page state and don't replace the inventory sent by AI Insights. |
| Server-side analysis | The [analysis endpoint](src/app/api/ai/analyze/route.ts) validates request and response shapes and limits the provider request to 60 seconds. |
| Follow-up | [Actions](src/lib/actions.ts) use browser-local storage. [Vendor email drafts](src/lib/email.ts) use renewal dates and notice periods, but the app does not send them. |
| Data model | The [Prisma schema](prisma/schema.prisma) sketches a PostgreSQL design. The current demo does not connect to it or implement production authentication. |

For consistency checks, use `npm run lint` and `npm run build`. After a successful build, use `npm start`.
