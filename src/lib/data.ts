export type Subscription = {
  id: number;
  vendor: string;
  product: string;
  category: string;
  billingCycle: "Monthly" | "Annual";
  cost: number;
  seats: number;
  renewalDate: string;
  autoRenew: boolean;
  noticePeriod: number;
  status: "Active" | "Trial" | "Cancelled";
};

export const subscriptions: Subscription[] = [
  { id: 1, vendor: "Microsoft", product: "Microsoft 365", category: "Productivity", billingCycle: "Monthly", cost: 82000, seats: 210, renewalDate: "2026-12-08", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 2, vendor: "Slack", product: "Slack Business+", category: "Communication", billingCycle: "Monthly", cost: 18400, seats: 180, renewalDate: "2026-12-02", autoRenew: true, noticePeriod: 15, status: "Active" },
  { id: 3, vendor: "Zoom", product: "Zoom Workplace", category: "Communication", billingCycle: "Annual", cost: 240000, seats: 120, renewalDate: "2027-02-14", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 4, vendor: "Notion", product: "Notion Business", category: "Productivity", billingCycle: "Annual", cost: 96000, seats: 95, renewalDate: "2026-12-22", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 5, vendor: "Figma", product: "Figma Professional", category: "Design", billingCycle: "Monthly", cost: 48000, seats: 40, renewalDate: "2027-01-19", autoRenew: false, noticePeriod: 15, status: "Active" },
  { id: 6, vendor: "Adobe", product: "Creative Cloud", category: "Design", billingCycle: "Monthly", cost: 65500, seats: 48, renewalDate: "2026-11-30", autoRenew: true, noticePeriod: 14, status: "Active" },
  { id: 7, vendor: "GitHub", product: "GitHub Enterprise", category: "Development", billingCycle: "Annual", cost: 280000, seats: 75, renewalDate: "2027-03-10", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 8, vendor: "Atlassian", product: "Jira Software", category: "Development", billingCycle: "Monthly", cost: 42000, seats: 90, renewalDate: "2027-01-04", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 9, vendor: "Canva", product: "Canva Enterprise", category: "Design", billingCycle: "Annual", cost: 145000, seats: 55, renewalDate: "2026-12-18", autoRenew: true, noticePeriod: 15, status: "Active" },
  { id: 10, vendor: "Dropbox", product: "Dropbox Business", category: "Productivity", billingCycle: "Monthly", cost: 22400, seats: 65, renewalDate: "2027-04-12", autoRenew: false, noticePeriod: 30, status: "Active" },
  { id: 11, vendor: "Amazon Web Services", product: "AWS Cloud", category: "Development", billingCycle: "Monthly", cost: 390000, seats: 1, renewalDate: "2027-05-01", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 12, vendor: "Google", product: "Google Workspace", category: "Productivity", billingCycle: "Monthly", cost: 71000, seats: 190, renewalDate: "2026-12-29", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 13, vendor: "HubSpot", product: "HubSpot Marketing", category: "Marketing", billingCycle: "Annual", cost: 420000, seats: 25, renewalDate: "2027-02-08", autoRenew: true, noticePeriod: 45, status: "Active" },
  { id: 14, vendor: "Grammarly", product: "Grammarly Enterprise", category: "Productivity", billingCycle: "Annual", cost: 78000, seats: 70, renewalDate: "2026-12-11", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 15, vendor: "Atlassian", product: "Confluence", category: "Productivity", billingCycle: "Monthly", cost: 31000, seats: 85, renewalDate: "2027-01-28", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 16, vendor: "Trello", product: "Trello Premium", category: "Productivity", billingCycle: "Monthly", cost: 17500, seats: 60, renewalDate: "2027-03-20", autoRenew: false, noticePeriod: 15, status: "Active" },
  { id: 17, vendor: "Snowflake", product: "Snowflake Data Cloud", category: "Development", billingCycle: "Monthly", cost: 76000, seats: 12, renewalDate: "2027-06-08", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 18, vendor: "Datadog", product: "Datadog Monitoring", category: "Security", billingCycle: "Monthly", cost: 54000, seats: 20, renewalDate: "2027-02-24", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 19, vendor: "CrowdStrike", product: "Falcon Endpoint", category: "Security", billingCycle: "Annual", cost: 180000, seats: 210, renewalDate: "2027-07-15", autoRenew: true, noticePeriod: 60, status: "Active" },
  { id: 20, vendor: "Monday", product: "Monday.com Work", category: "Productivity", billingCycle: "Monthly", cost: 29000, seats: 45, renewalDate: "2026-12-27", autoRenew: false, noticePeriod: 30, status: "Active" },
  { id: 21, vendor: "Salesforce", product: "Sales Cloud", category: "Marketing", billingCycle: "Annual", cost: 510000, seats: 35, renewalDate: "2027-04-01", autoRenew: true, noticePeriod: 45, status: "Active" },
  { id: 22, vendor: "Okta", product: "Okta Identity", category: "Security", billingCycle: "Annual", cost: 360000, seats: 210, renewalDate: "2027-03-27", autoRenew: true, noticePeriod: 30, status: "Active" },
  { id: 23, vendor: "Miro", product: "Miro Business", category: "Design", billingCycle: "Monthly", cost: 19500, seats: 75, renewalDate: "2027-01-10", autoRenew: true, noticePeriod: 15, status: "Active" },
  { id: 24, vendor: "Intercom", product: "Intercom Support", category: "Marketing", billingCycle: "Monthly", cost: 68000, seats: 30, renewalDate: "2026-12-05", autoRenew: true, noticePeriod: 30, status: "Active" },
];

export const monthlySpend = [
  { month: "Jun", spend: 218000 }, { month: "Jul", spend: 225000 },
  { month: "Aug", spend: 232000 }, { month: "Sep", spend: 229000 },
  { month: "Oct", spend: 238000 }, { month: "Nov", spend: 245000 },
];

export const categorySpend = [
  { name: "Development", value: 764000, color: "#2563eb" },
  { name: "Productivity", value: 421000, color: "#7c3aed" },
  { name: "Communication", value: 264400, color: "#06b6d4" },
  { name: "Marketing", value: 998000, color: "#f59e0b" },
  { name: "Design", value: 264000, color: "#ec4899" },
  { name: "Security", value: 594000, color: "#10b981" },
];

export const recommendations = [
  { id: 1, title: "Reduce unused Figma licenses", vendor: "Figma", savings: 7500, priority: "High" as const, confidence: 92, type: "Downsize", description: "15 of 40 purchased seats have been inactive during the 90-day observation period." },
  { id: 2, title: "Consolidate Slack and Microsoft Teams", vendor: "Slack", savings: 18400, priority: "High" as const, confidence: 84, type: "Consolidate", description: "Both tools provide overlapping team communication capabilities." },
  { id: 3, title: "Cancel inactive Grammarly seats", vendor: "Grammarly", savings: 6500, priority: "Medium" as const, confidence: 78, type: "Downsize", description: "Inactive usage was detected across 26 seats during the configured review window." },
];
