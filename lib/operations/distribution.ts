export type DeliveryChannel = "web" | "email" | "linkedin" | "rss";

export function deliveryIdempotencyKey(input: { articleId: string; articleVersion: string; channel: DeliveryChannel; recipientKey: string }) {
  return ["delivery", input.articleId, input.articleVersion, input.channel, input.recipientKey].map((value) => encodeURIComponent(value.trim().toLowerCase())).join(":");
}

export function canDistribute(input: { articleStatus: string; humanApproved: boolean; unresolvedClaims: number; disclosureCount: number; channel: DeliveryChannel }) {
  const reasons: string[] = [];
  if (input.articleStatus !== "published") reasons.push("Article is not published.");
  if (!input.humanApproved) reasons.push("Human approval is missing.");
  if (input.unresolvedClaims > 0) reasons.push("Material claims remain unresolved.");
  if (input.disclosureCount < 1) reasons.push("At least one disclosure is required.");
  if (input.channel === "linkedin") reasons.push("LinkedIn distribution requires manual confirmation in the MVP.");
  return { allowed: reasons.length === 0, reasons };
}
