export const SuppressionReason = {
    Bounce: "Bounce",
    Complaint: "Complaint",
} as const;
export type SuppressionReason = (typeof SuppressionReason)[keyof typeof SuppressionReason];
