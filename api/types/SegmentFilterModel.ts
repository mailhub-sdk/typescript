import type * as MailhubApi from "../index.js";

/**
 * 세그먼트 필터 (그룹 간은 OR로 결합)
 */
export interface SegmentFilterModel {
    /** 필터 규칙 그룹 목록 */
    groups?: (MailhubApi.SegmentFilterGroupModel[] | null) | undefined;
}
