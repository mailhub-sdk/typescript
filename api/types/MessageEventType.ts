/** 메시지 타임라인 이벤트 종류 */
export const MessageEventType = {
    Scheduled: "Scheduled",
    Sent: "Sent",
    Delivered: "Delivered",
    Opened: "Opened",
    Clicked: "Clicked",
    Bounced: "Bounced",
    Failed: "Failed",
    Held: "Held",
} as const;
export type MessageEventType = (typeof MessageEventType)[keyof typeof MessageEventType];
