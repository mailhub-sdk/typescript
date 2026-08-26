export const EditorType = {
    Html: "Html",
    Visual: "Visual",
} as const;
export type EditorType = (typeof EditorType)[keyof typeof EditorType];
