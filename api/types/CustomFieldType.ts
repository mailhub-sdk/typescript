export const CustomFieldType = {
    Text: "Text",
    Number: "Number",
    Boolean: "Boolean",
    Date: "Date",
} as const;
export type CustomFieldType = (typeof CustomFieldType)[keyof typeof CustomFieldType];
