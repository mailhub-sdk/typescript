export const CampaignStatus = {
    Draft: "Draft",
    Scheduled: "Scheduled",
    Prepare: "Prepare",
    Running: "Running",
    Paused: "Paused",
    Finished: "Finished",
    Cancelled: "Cancelled",
} as const;
export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus];
