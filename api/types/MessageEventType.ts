export const MessageEventType = {
    Sent: "Sent",
    Delivered: "Delivered",
    Delayed: "Delayed",
    Bounced: "Bounced",
    Complained: "Complained",
    Rejected: "Rejected",
    Opened: "Opened",
    Clicked: "Clicked",
} as const;
export type MessageEventType = (typeof MessageEventType)[keyof typeof MessageEventType];
