export const CampaignType = {
    Marketing: "Marketing",
    Operational: "Operational",
} as const;
export type CampaignType = (typeof CampaignType)[keyof typeof CampaignType];
