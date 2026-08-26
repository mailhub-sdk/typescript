/**
 * 세그먼트 필터의 단일 조건 규칙
 */
export interface SegmentFilterRuleModel {
    /** 조건을 적용할 필드명 */
    field?: (string | null) | undefined;
    /** 비교 연산자 */
    operator?: (string | null) | undefined;
    /** 비교할 값 */
    value?: (string | null) | undefined;
}
