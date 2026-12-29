export const MessageStatus = {
    Queued: "Queued",
    Sending: "Sending",
    Sent: "Sent",
    Delivered: "Delivered",
    Bounced: "Bounced",
    Complained: "Complained",
    Failed: "Failed",
    Suppressed: "Suppressed",
    Cancelled: "Cancelled",
} as const;
export type MessageStatus = (typeof MessageStatus)[keyof typeof MessageStatus];
