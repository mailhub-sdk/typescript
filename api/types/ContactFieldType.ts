export const ContactFieldType = {
    Text: "Text",
    Number: "Number",
    Date: "Date",
    Boolean: "Boolean",
} as const;
export type ContactFieldType = (typeof ContactFieldType)[keyof typeof ContactFieldType];
