import type * as MailhubApi from "../index.js";

/**
 * 세그먼트 필터의 규칙 그룹 (그룹 내 규칙은 AND로 결합)
 */
export interface SegmentFilterGroupModel {
    /** 그룹 내 규칙 결합 방식 */
    operator?: (string | null) | undefined;
    /** 그룹에 속한 필터 규칙 목록 */
    rules?: (MailhubApi.SegmentFilterRuleModel[] | null) | undefined;
}
