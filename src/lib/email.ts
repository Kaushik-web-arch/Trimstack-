import { Subscription } from "./data";

export type EmailCategory =
  | "Subscription Cancellation"
  | "Auto-Renewal Prevention"
  | "Contract Price Negotiation"
  | "License Reduction"
  | "Subscription Downgrade"
  | "Contract Renewal Discussion"
  | "Refund Request";

export function cancellationDeadline(subscription: Subscription) {
  const renewal = new Date(subscription.renewalDate);
  const deadline = new Date(renewal);
  deadline.setDate(deadline.getDate() - subscription.noticePeriod);
  return deadline;
}

export function generateEmail(category: EmailCategory, subscription: Subscription, reason: string, savings: number) {
  const deadline = cancellationDeadline(subscription);
  const deadlineLabel = deadline.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const renewalLabel = new Date(subscription.renewalDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  const subjectByCategory: Record<EmailCategory, string> = {
    "Subscription Cancellation": `Request to cancel ${subscription.product}`,
    "Auto-Renewal Prevention": `Request to prevent automatic renewal — ${subscription.vendor}`,
    "Contract Price Negotiation": `Pricing review request — ${subscription.vendor}`,
    "License Reduction": `Request to reduce ${subscription.vendor} licenses`,
    "Subscription Downgrade": `Request to downgrade ${subscription.product}`,
    "Contract Renewal Discussion": `Renewal discussion request — ${subscription.vendor}`,
    "Refund Request": `Review of unused ${subscription.product} charges`,
  };

  const purpose: Record<EmailCategory, string> = {
    "Subscription Cancellation": "We would like to cancel this subscription.",
    "Auto-Renewal Prevention": "Please confirm that the subscription will not auto-renew.",
    "Contract Price Negotiation": "We would like to discuss a revised commercial price based on our current usage and commitment.",
    "License Reduction": `Please review reducing our purchased licenses from ${subscription.seats}.`,
    "Subscription Downgrade": "We would like to discuss moving to a lower-cost plan that better matches our current usage.",
    "Contract Renewal Discussion": "We would appreciate the opportunity to discuss renewal terms before the contract renews.",
    "Refund Request": "Please review whether any refund or account credit is available for unused charges. No entitlement is assumed.",
  };

  const body = `Hello ${subscription.vendor} Team,

TechNova Solutions is reviewing our ${subscription.product} subscription. ${reason}

${purpose[category]}

The next renewal is scheduled for ${renewalLabel}. The contract notice period is ${subscription.noticePeriod} days, placing the indicated cancellation deadline at ${deadlineLabel}.${subscription.autoRenew ? " The subscription is marked as set to auto-renew." : ""}

Please confirm the applicable terms and advise on the next steps. We estimate this review could represent approximately ₹${savings.toLocaleString("en-IN")} in monthly savings.

Regards,
Aarav Rao
TechNova Solutions`;

  return { subject: subjectByCategory[category], body };
}
