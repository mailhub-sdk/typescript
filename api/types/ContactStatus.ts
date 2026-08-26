export const ContactStatus = {
    Enabled: "Enabled",
    Blocked: "Blocked",
    Unsubscribed: "Unsubscribed",
} as const;
export type ContactStatus = (typeof ContactStatus)[keyof typeof ContactStatus];
