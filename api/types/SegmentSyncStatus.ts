export const SegmentSyncStatus = {
    Idle: "Idle",
    Processing: "Processing",
    Completed: "Completed",
    Failed: "Failed",
} as const;
export type SegmentSyncStatus = (typeof SegmentSyncStatus)[keyof typeof SegmentSyncStatus];
