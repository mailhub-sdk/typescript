/** 연락처 가져오기 작업 상태 */
export const ContactImportStatus = {
    Pending: "Pending",
    Processing: "Processing",
    Completed: "Completed",
    Failed: "Failed",
} as const;
export type ContactImportStatus = (typeof ContactImportStatus)[keyof typeof ContactImportStatus];
