export const MessageSource = {
    Transactional: "Transactional",
    Campaign: "Campaign",
} as const;
export type MessageSource = (typeof MessageSource)[keyof typeof MessageSource];
